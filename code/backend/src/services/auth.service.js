// auth.service.js
import bcrypt from "bcrypt";
import { supabase } from "../config/supabase.js";
import { AuthRepository } from "../repositories/auth.repository.js";
import { signToken } from "../utils/jwt.js";
import jwt from "jsonwebtoken";

export const AuthService = {
  // =========================
  // Register
  // =========================
  async register({ email, password, fullname, phonenumber, address, gender, username, date_of_birth }) {
    // 1️⃣ Check email trong bảng user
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

    // 2️⃣ Hash password
    const hashed = await bcrypt.hash(password, 10);

    // 3️⃣ Insert user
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

    return {
      userid: data.userid,
      email: data.email,
      role: data.role,
    };
  },

  // =========================
  // Login
  // =========================
  async login({ email, password }) {
    // 1️⃣ Tìm user
    const { data: user, error } = await AuthRepository.findUserByEmail(email);

    // 🔒 CHỈ LOG THÔNG TIN CẦN THIẾT - KHÔNG LOG PASSWORD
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

    // 🔒 Check Status
    if (user.state === 'Lock') {
      throw new Error("Tài khoản của bạn đã bị khóa");
    }

    // 🔑 LẤY ĐÚNG FIELD
    const hashedPassword = user.lockedpassword;

    if (!hashedPassword) {
      throw new Error("User chưa có mật khẩu");
    }

    let passwordMatch = false;

    // 2️⃣ Kiểm tra password
    if (hashedPassword.length > 30) {
      // Đã hash
      passwordMatch = await bcrypt.compare(password, hashedPassword);
    } else {
      // Password cũ (chưa hash)
      passwordMatch = password === hashedPassword;

      // 🔥 Hash lại sau khi login thành công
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

    // 3️⃣ Tạo JWT
    const token = jwt.sign(
      {
        userid: user.userid,
        role: user.role,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    // // 3️⃣ Tạo JWT (dùng helper, expiresIn = "7d")
    // const token = signToken({
    //   userId: user.userid,
    //   role: user.role,
    //   email: user.email,
    // });


    return {
      token,
      user: {
        userid: user.userid,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    };
  }

};
