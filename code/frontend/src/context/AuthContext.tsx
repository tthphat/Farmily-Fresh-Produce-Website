"use client"

import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loginApi, registerApi, fetchProfile } from "../services/auth";

type User = any | null;

type AuthContextValue = {
  user: User;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: { name: string; email: string; password: string }) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: false,
  login: async () => {},
  register: async () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
   
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const data = await loginApi(email, password);
      if (data.token) {
        try { localStorage.setItem("token", data.token); } catch {}
      }
      setUser(data.user ?? null);
      router.push("/");
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload: { name: string; email: string; password: string }) => {
    setLoading(true);
    try {
      await registerApi(payload);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    try { localStorage.removeItem("token"); } catch {}
    setUser(null);
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
