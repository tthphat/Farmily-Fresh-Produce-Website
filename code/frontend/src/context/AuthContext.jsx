"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loginApi, registerApi } from "@/services/auth";

const AuthContext = createContext({
  user: null,
  token: null,
  loading: true,
  login: async () => { },
  register: async () => { },
  logout: () => { },
});

export function AuthProvider({ children }) {
  // const [user, setUser] = useState({
  //   fullName: "Trương Thành Phát",
  //   role: "Admin",
  //   email: "ThanhPhatMail@gmail.com",
  //   gender: "Nam",
  //   dateOfBirth: "11/03/2005",
  //   phoneNumber: "0987654321",
  //   address: "123 Đường ABC, Quận XYZ, TP.HCM",
  //   avatar: null
  // });
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(null);
  const router = useRouter();

  // -------------------------------------------------------
  // LẤY TOKEN TỪ LOCAL STORAGE KHI VỪA VÀO TRANG
  // -------------------------------------------------------
  useEffect(() => {
    setToken(localStorage.getItem("token"));

    if (!token) {
      setLoading(false);
      return;
    }

    // Nếu có token → fetch profile
    fetchProfileFromToken(token)
      .then((data) => {
        setUser(data || null);
      })
      .catch((err) => {
        // Token sai → logout
        setToken(null);
        setUser(null);
        console.log("Frontend-AccountContext.jsx: Load token từ localStorage thất bại", err);
      })
      .finally(() => setLoading(false));
  }, []);

  // -------------------------------------------------------
  // LOGIN
  // -------------------------------------------------------
  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await loginApi(email, password);

      setToken(data.token);
      setUser(data.user);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      router.push("/");
    } catch (err) {
      console.error("Frontend-AccountContext.jsx: login failed", err);

      // ném lại lỗi cho LoginForm xử lý UI
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // -------------------------------------------------------
  // REGISTER
  // -------------------------------------------------------
  const signup = async (input) => {
    setLoading(true);
    try {
      const data = await registerApi(input);
      localStorage.setItem("token", data.token);
      setUser(data.user);
      setToken(data.token);

      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("token", data.token);

      router.push("/");
    } catch (error) {
      console.error("REGISTER ERROR:", err);

      // ném lại lỗi cho LoginForm xử lý UI
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // -------------------------------------------------------
  // LOGOUT
  // -------------------------------------------------------
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    router.push("/login"); //TODO: chuyển về đâu là hợp lí?
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook để sử dụng Auth ở mọi nơi
export const useAuth = () => useContext(AuthContext);
