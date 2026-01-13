// auth.service.js
import bcrypt from "bcrypt";
import { supabase } from "../config/supabase.js";
import { AuthRepository } from "../repositories/auth.repository.js";
import { UserRepository } from "../repositories/user.repository.js";
import { signToken } from "../utils/jwt.js";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import dotenv from "dotenv";
dotenv.config();

export const AuthService = {
  // =========================
  // Register
  // =========================
  async register({ email, password, fullname, phonenumber, address, gender, username, date_of_birth }) {
    // Check email trong bảng user
    const { data: existed } = await AuthRepository.checkExistedUser(email);

    if (existed) {
      if (existed.state === 'Pending') {
        // User created but not verified -> Overwrite (delete old & create new)
        await UserRepository.deleteUser(existed.userid);
      } else {
        throw new Error("email đã tồn tại");
      }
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

    // tạo otp
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Hash OTP
    const otp_hash = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    const otp_expires = Date.now() + 5 * 60 * 1000; // 5 phút
    const otp_attempts = 0;

    // Insert user
    await AuthRepository.createUser({
      email,
      username,
      fullname,
      phonenumber,
      address,
      gender,
      date_of_birth,
      lockedpassword: hashed,
      role: "User",
      state: "Pending", // Default state is Pending
      otp_hash,
      otp_expires,
      otp_attempts,
    });

    // Gửi email
    await this.sendOtpEmail(email, otp);

    return {
      user: {
        email,
      }
    }
  },

  // =========================
  // Verify Email Register
  // =========================
  async verifyEmail({ email, otp }) {
    // Tìm user
    const { data: user, error } = await AuthRepository.findUserByEmail(email);

    if (error || !user) {
      throw new Error("Email không tồn tại");
    }

    // Kiểm tra số lần thử trước khi check OTP
    if (user.otp_attempts >= 3) {
      await UserRepository.deleteUser(user.userid);
      throw new Error("Quá số lần thử. Tài khoản đã bị xóa, vui lòng đăng ký lại.");
    }

    // Kiểm tra OTP
    const hashedOtp = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    if (hashedOtp !== user.otp_hash) {
      // Tăng số lần thử
      const newAttempts = (user.otp_attempts || 0) + 1;
      await UserRepository.updateUser(user.userid, { otp_attempts: newAttempts });

      if (newAttempts >= 3) {
        await UserRepository.deleteUser(user.userid);
        throw new Error("Quá số lần thử. Vui lòng đăng ký lại.");
      }

      throw new Error(`OTP không đúng. Bạn còn ${3 - newAttempts} lần thử.`);
    }

    // Kiểm tra thời gian
    if (user.otp_expires < Date.now()) {
      throw new Error("OTP đã hết hạn. Vui lòng bấm 'Gửi lại mã'.");
    }

    // Cập nhật OTP
    user.otp_hash = null;
    user.otp_expires = null;
    user.otp_attempts = 0;

    const { error: updateError } = await UserRepository.updateUser(user.userid, {
      otp_hash: user.otp_hash,
      otp_expires: user.otp_expires,
      otp_attempts: user.otp_attempts,
      state: "Active", // Activate user
    });

    if (updateError) {
      throw new Error("Lỗi khi cập nhật OTP");
    }

    // create default usercontact
    await UserRepository.addShippingInfo(user.userid, {
      phonenumber: user.phonenumber,
      address: user.address,
      receiver: user.fullname,
      is_default: true,
    });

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
        await UserRepository.updateUser(user.userid, {
          lockedpassword: newHash,
        });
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
    await this.sendOtpEmail(user.email, otp);

    return {
      message: "Gửi email thành công",
    };
  },


  // =========================
  // Verify OTP
  // =========================
  async verifyOtp({ email, otp }) {
    console.log("email, OTP " + email + otp);

    // Tìm user
    const { data: user, error } = await AuthRepository.findUserByEmail(email);
    console.log("attempts: " + user.otp_attempts);

    if (error || !user) {
      throw new Error("Email không tồn tại");
    }

    // Kiểm tra số lần thử trước
    if (user.otp_attempts >= 3) {
      throw new Error("Quá số lần thử. Vui lòng thử lại sau.");
    }

    // Kiểm tra OTP
    const hashedOtp = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    if (hashedOtp !== user.otp_hash) {
      // Tăng số lần thử
      const newAttempts = (user.otp_attempts || 0) + 1;
      await UserRepository.updateUser(user.userid, { otp_attempts: newAttempts });

      if (newAttempts >= 3) {
        await UserRepository.updateUser(user.userid, { otp_hash: null, otp_expires: null, otp_attempts: 0 });
        throw new Error("Quá số lần thử");
      }
      throw new Error("OTP không đúng");
    }

    // Kiểm tra thời gian
    if (user.otp_expires < Date.now()) {
      await UserRepository.updateUser(user.userid, { otp_hash: null, otp_expires: null, otp_attempts: 0 });
      throw new Error("OTP đã hết hạn");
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

    const resetToken = jwt.sign(
      { email: user.email, purpose: "reset-password" },
      process.env.JWT_SECRET,
      { expiresIn: "10m" }
    );

    return {
      message: "Xác nhận OTP thành công",
      resetToken,
    };
  },

  // =========================
  // Send OTP Email
  // =========================
  async sendOtpEmail(email, otp) {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "accept": "application/json",
        "api-key": process.env.BREVO_API_KEY,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        sender: {
          name: process.env.BREVO_SENDER_NAME,
          email: process.env.BREVO_SENDER_EMAIL,
        },
        to: [{ email }],
        subject: "Mã xác nhận OTP",
        htmlContent: `
          <p>Bạn vừa yêu cầu đặt lại mật khẩu.</p>
          <h2 style="letter-spacing:2px">${otp}</h2>
          <p>Mã có hiệu lực trong <b>5 phút</b>.</p>
          <p>Nếu không phải bạn, hãy bỏ qua email này.</p>
        `,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error("Brevo send mail failed: " + err);
    }
  },

  // =========================
  // Reset Password
  // =========================
  async resetPassword({ resetToken, password }) {
    const payload = jwt.verify(resetToken, process.env.JWT_SECRET);

    if (payload.purpose !== "reset-password") {
      throw new Error("Invalid token");
    }

    // Tìm user
    const { data: user, error } = await AuthRepository.findUserByEmail(payload.email);

    if (error || !user) {
      throw new Error("Email không tồn tại");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Cập nhật password
    const { error: updateError } = await UserRepository.updateUser(user.userid, {
      lockedpassword: hashedPassword,
    });

    if (updateError) {
      throw new Error("Lỗi khi cập nhật mật khẩu");
    }

    return {
      message: "Đổi mật khẩu thành công",
    };
  },

  // =========================
  // Resend OTP
  // =========================
  async resendOtp({ email }) {
    // Tìm user
    const { data: user, error } = await AuthRepository.findUserByEmail(email);

    if (error || !user) {
      throw new Error("Email không tồn tại");
    }

    // tạo otp mới
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Hash OTP
    const otp_hash = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    const otp_expires = Date.now() + 5 * 60 * 1000; // 5 phút mới
    const otp_attempts = 0; // Reset số lần thử

    // Cập nhật User
    const { error: updateError } = await UserRepository.updateUser(user.userid, {
      otp_hash,
      otp_expires,
      otp_attempts,
    });

    if (updateError) {
      throw new Error("Lỗi khi cập nhật OTP mới");
    }

    // Gửi email
    await this.sendOtpEmail(email, otp);

    return {
      message: "Gửi lại OTP thành công",
    };
  },

};
