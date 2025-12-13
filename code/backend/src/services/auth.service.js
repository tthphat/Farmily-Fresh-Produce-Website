// auth.service.js
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { supabase } from "../config/supabase.js";

export const AuthService = {
  async register({ email, password, fullname }) {
    // 1️⃣ Check email trong bảng user
    const { data: existed } = await supabase
      .from("User")
      .select("userid")
      .eq("email", email)
      .maybeSingle();

    if (existed) {
      throw new Error("Email đã tồn tại");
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

  async login({ email, password }) {
    // 1️⃣ Tìm user
    const { data: user, error } = await supabase
      .from("User")
      .select("*")
      .eq("Email", email)
      .maybeSingle();

    if (error || !user) {
      throw new Error("Email hoặc mật khẩu không đúng");
    }

    let passwordMatch = false;

    // 2️⃣ Kiểm tra password
    if (user.LockedPassword.length > 30) {
      // Đã hash
      passwordMatch = await bcrypt.compare(
        password,
        user.LockedPassword
      );
    } else {
      // Password cũ chưa hash
      passwordMatch = password === user.LockedPassword;

      // 🔥 Hash lại ngay sau khi login thành công
      if (passwordMatch) {
        const newHash = await bcrypt.hash(password, 10);
        await supabase
          .from("User")
          .update({ LockedPassword: newHash })
          .eq("UserID", user.UserID);
      }
    }

    if (!passwordMatch) {
      throw new Error("Email hoặc mật khẩu không đúng");
    }

    // 3️⃣ Tạo JWT
    const token = jwt.sign(
      {
        userId: user.UserID,
        role: user.Role,
        email: user.Email,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    return {
      token,
      user: {
        UserID: user.UserID,
        Email: user.Email,
        Role: user.Role,
      },
    };
  },
};
