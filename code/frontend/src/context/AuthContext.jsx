"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loginApi, registerApi, fetchProfileFromToken, LogoutApi, verifyEmailApi } from "@/services/auth";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const AuthContext = createContext({
  user: null,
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
  const [ISLogout, setISLogout] = useState(false);
  const router = useRouter();

  // -------------------------------------------------------
  // FETCH PROFILE FROM TOKEN - COOKIE
  // -------------------------------------------------------
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await fetchProfileFromToken();

        if (!data) {
          setUser(null);
          return;
        }

        setUser(data || null);
        console.log("Frontend-AccountContext.jsx: Load profile thành công", data);
      } catch (err) {
        setUser(null);
        console.log("Frontend-AccountContext.jsx: Load profile thất bại", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);


  // -------------------------------------------------------
  // LOGIN
  // -------------------------------------------------------
  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await loginApi(email, password);

      setUser(data.user);
      //localStorage.setItem("user", JSON.stringify(data.user));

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

      setUser(data.user);

      return true
    } catch (error) {
      console.error("REGISTER ERROR:", error);

      // ném lại lỗi cho LoginForm xử lý UI
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // -------------------------------------------------------
  // LOGOUT
  // -------------------------------------------------------
  const logout = async () => {
    try {
      await LogoutApi();
      setUser(null);
      setISLogout(true);

      // Tự ẩn thông báo sau 3 giây
      setTimeout(() => {
        setISLogout(false);
      }, 3000);

      router.push("/");
    } catch (error) {
      console.error("LOGOUT ERROR:", error);
      throw error;
    }
  };

  // -------------------------------------------------------
  // VERIFY EMAIL
  // -------------------------------------------------------
  const verifyEmail = async (email, otp) => {
    setLoading(true);
    try {
      const data = await verifyEmailApi({ email, otp });

      setUser(data.user);

      return true
    } catch (error) {
      console.error("VERIFY EMAIL ERROR:", error);

      // ném lại lỗi cho LoginForm xử lý UI
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, verifyEmail }}>
      {ISLogout && (
        <div className="fixed top-0 right-0 z-50 logout-success-alert">
          <Alert className="logout-alert-message">
            <i className="bi bi-check2-circle"></i>
            <div>
              <AlertTitle className='text-[var(--green)] text-[20px]'>Bạn đã thoát tài khoản</AlertTitle>
              <AlertDescription>Hẹn gặp bạn lần sau</AlertDescription>
            </div>
          </Alert>
        </div>
      )}
      {children}
    </AuthContext.Provider>
  );
}

// Hook để sử dụng Auth ở mọi nơi
export const useAuth = () => useContext(AuthContext);
