// auth.service.js
import bcrypt from "bcrypt";
import { supabase } from "../config/supabase.js";
import { AuthRepository } from "../repositories/auth.repository.js";
import { UserRepository } from "../repositories/user.repository.js";
import { signToken } from "../utils/jwt.js";
import jwt from "jsonwebtoken";
import crypto from "crypto";

export const AuthService = {
  // =========================
  // Register
  // =========================
  async register({ email, password, fullname, phonenumber, address, gender, username, date_of_birth }) {
    // Check email trong bảng user
    const { data: existed } = await supabase
      .from("user")
      .select("userid")
      .eq("email", email)
      .maybeSingle();

    if (existed) {
      throw new Error("email đã tồn tại");
    }

    console.log("Backend-auth.service Register attempt:", {
      email,
      fullname,
      phonenumber,
      address,
      gender,
      username,
      date_of_birth,
    });

    // Hash password
    const hashed = await bcrypt.hash(password, 10);

    // Insert user
    const { data, error } = await supabase
      .from("user")
      .insert({
        email,
        username,
        fullname,
        phonenumber,
        address,
        gender,
        date_of_birth,
        lockedpassword: hashed,
        role: "User",
        state: "Active",
      })
      .select()
      .single();

    if (error) throw error;

    // Tạo JWT
    const token = jwt.sign(
      {
        userid: data.userid,
        role: data.role,
        email: data.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    return {
      token,
      user: {
        userid: data.userid,
        username: data.username,
        email: data.email,
        role: data.role,
      },
    }
  },

  // =========================
  // Login
  // =========================
  async login({ email, password }) {
    // Tìm user
    const { data: user, error } = await AuthRepository.findUserByEmail(email);

    // Chỉ log thông tin cần thiết - không log password
    if (process.env.NODE_ENV === 'development') {
      console.log("LOGIN ATTEMPT:", {
        email: email,
        userFound: !!user,
        userid: user?.userid,
        hasError: !!error
      });
    }

    if (error || !user) {
      throw new Error("Email hoặc mật khẩu không đúng");
    }

    // Check Status
    if (user.state === 'Lock') {
      throw new Error("Tài khoản của bạn đã bị khóa");
    }

    // Lấy Đúng Field
    const hashedPassword = user.lockedpassword;

    if (!hashedPassword) {
      throw new Error("User chưa có mật khẩu");
    }

    let passwordMatch = false;

    // Kiểm tra password
    if (hashedPassword.length > 30) {
      // Đã hash
      passwordMatch = await bcrypt.compare(password, hashedPassword);
    } else {
      // Password cũ (chưa hash)
      passwordMatch = password === hashedPassword;

      // Hash lại sau khi login thành công
      if (passwordMatch) {
        const newHash = await bcrypt.hash(password, 10);
        await supabase
          .from("user")
          .update({ lockedpassword: newHash })
          .eq("userid", user.userid);
      }
    }

    if (!passwordMatch) {
      throw new Error("Email hoặc mật khẩu không đúng");
    }

    // Tạo JWT
    const token = jwt.sign(
      {
        userid: user.userid,
        role: user.role,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    return {
      token,
      user: {
        userid: user.userid,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    };
  },


  // =========================
  // Forgot Password
  // =========================
  async forgotPassword({ email }) {
    // Tìm user
    const { data: user, error } = await AuthRepository.findUserByEmail(email);

    if (error || !user) {
      throw new Error("Email không tồn tại");
    }

    // tạo otp
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Hash OTP
    user.otp_hash = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    user.otp_expires = Date.now() + 5 * 60 * 1000; // 5 phút
    user.otp_attempts = 0;

    const { error: updateError } = await UserRepository.updateUser(user.userid, {
      otp_hash: user.otp_hash,
      otp_expires: user.otp_expires,
      otp_attempts: user.otp_attempts,
    });

    if (updateError) {
      throw new Error("Lỗi khi cập nhật OTP");
    }

    // Gửi email
    // await sendForgotPasswordEmail(user.email, otp);
    console.log("OTP:", otp);

    return {
      message: "Gửi email thành công",
    };
  },

  // =========================
  // Verify OTP
  // =========================
  async verifyOtp({ otp }) {
    // Tìm user
    const { data: user, error } = await AuthRepository.findUserByEmail(email);

    if (error || !user) {
      throw new Error("Email không tồn tại");
    }

    // Kiểm tra OTP
    if (user.otp_hash !== otp) {
      throw new Error("OTP không đúng");
    }

    // Kiểm tra thời gian
    if (user.otp_expires < Date.now()) {
      throw new Error("OTP đã hết hạn");
    }

    // Kiểm tra số lần thử
    if (user.otp_attempts >= 3) {
      throw new Error("Quá số lần thử");
    }

    // Cập nhật OTP
    user.otp_hash = null;
    user.otp_expires = null;
    user.otp_attempts = 0;

    const { error: updateError } = await UserRepository.updateUser(user.userid, {
      otp_hash: user.otp_hash,
      otp_expires: user.otp_expires,
      otp_attempts: user.otp_attempts,
    });

    if (updateError) {
      throw new Error("Lỗi khi cập nhật OTP");
    }

    return {
      message: "Xác nhận OTP thành công",
    };
  },

};
