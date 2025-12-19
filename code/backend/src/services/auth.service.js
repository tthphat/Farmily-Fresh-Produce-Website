// auth.service.js
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { supabase } from "../config/supabase.js";
import { AuthRepository } from "../repositories/auth.repository.js";

export const AuthService = {
  // =========================
  // Register
  // =========================
  async register({ email, password, fullname }) {
    // 1️⃣ Check email trong bảng user
    const { data: existed } = await supabase
      .from("User")
      .select("userid")
      .eq("email", email)
      .maybeSingle();

    if (existed) {
      throw new Error("email đã tồn tại");
    }

    // 2️⃣ Hash password
    const hashed = await bcrypt.hash(password, 10);

    // 3️⃣ Insert user
    const { data, error } = await supabase
      .from("User")
      .insert({
        email,
        fullname,
        lockedpassword: hashed,
        role: "User",
        state: "Offline",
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

    console.log("LOGIN EMAIL:", email);
    console.log("USER FROM DB:", user);
    console.log("SUPABASE ERROR:", error);

    if (error || !user) {
      throw new Error("Email hoặc mật khẩu không đúng");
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
          .from("User")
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
        userId: user.userid,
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
  }

};
