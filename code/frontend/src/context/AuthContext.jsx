"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loginApi, registerApi, fetchProfileFromToken } from "@/services/auth";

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
    const storedToken = localStorage.getItem("token");
    setToken(storedToken);
    console.log("Frontend-AccountContext.jsx: token", storedToken);
  }, []);


  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    const fetchUser = async () => {
      try {
        const data = await fetchProfileFromToken(token);
        setUser(data || null);
        console.log("Load profile thành công", data);
      } catch (err) {
        setToken(null);
        setUser(null);
        console.log("Token sai", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [token]);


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
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    router.push("/");
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook để sử dụng Auth ở mọi nơi
export const useAuth = () => useContext(AuthContext);
