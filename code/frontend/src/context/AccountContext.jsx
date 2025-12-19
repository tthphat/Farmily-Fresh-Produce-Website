"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { getUserInfo } from "@/services/auth";
import { useAuth } from "./AuthContext";

const AccountContext = createContext(null);

export const useAccount = () => {
    const ctx = useContext(AccountContext);
    if (!ctx) {
        throw new Error("useAccount must be used inside AccountProvider");
    }
    return ctx;
};

export function AccountProvider({ children }) {
    const { token } = useAuth();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!token) {
            setUser(null);
            setLoading(false);
            return;
        }

        getUserInfo(token)
            .then(setUser)
            .catch((error) => console.error("Frontend-AccountContext.jsx: getUserInfo failed", error))
            .finally(() => setLoading(false));
    }, [token]);

    return (
        <AccountContext.Provider value={{ user, loading }}>
            {children}
        </AccountContext.Provider>
    );
}
