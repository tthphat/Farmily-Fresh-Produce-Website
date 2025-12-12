"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase"; // Đảm bảo đường dẫn này trỏ đúng file tạo client ở Frontend

const AuthContext = createContext({
  user: null,
  session: null, // Thêm biến session để lấy token dễ dàng
  loading: true,
  login: async () => {},
  signup: async () => {},
  logout: async () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // 1. Kiểm tra phiên đăng nhập khi F5
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    };

    checkSession();

    // 2. Lắng nghe thay đổi (Đăng nhập/Đăng xuất)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
        
        if (_event === 'SIGNED_OUT') {
           router.push("/login");
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [router]);

  // --- LOGIN (Gửi thẳng lên Supabase) ---
  const login = async (email, password) => {
    // Không gọi localhost:4000 ở đây! Gọi Supabase SDK.
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw new Error(error.message);
    router.push("/");
  };

  // --- SIGNUP (Gửi thẳng lên Supabase) ---
  const signup = async (formData) => {
  const { email, password, confirmPassword, ...metaData } = formData;
    
  if (password !== confirmPassword) {
    alert('Mật khẩu không khớp!');
    return;
  }
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: metaData, // any extra fields you want to store in user metadata
    },
  });
  console.log('signUp →', { data, error });
  if (error) {
    // Show a user‑friendly message
    alert(`Đăng ký thất bại: ${error.message}`);
    return;
  }
  // If email confirmation is disabled, Supabase returns a session
  if (data?.session) {
    router.push('/');
  } else {
    alert('Đăng ký thành công! Vui lòng kiểm tra email để xác thực.');
    router.push('/login');
  }
};


  // --- LOGOUT ---
  const logout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);