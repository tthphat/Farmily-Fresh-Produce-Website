"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { getUserInfo } from "@/services/user";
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

    const fetchUser = async () => {
        setLoading(true);
        try {
            const user = await getUserInfo(token);
            setUser(user);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        console.log("token", token);
        if (token) {
            fetchUser();
        } else {
            setLoading(false);
        }
    }, [token]);


    return (
        <AccountContext.Provider value={{ user, loading, refetchUser: fetchUser }}>
            {children}
        </AccountContext.Provider>
    );
}
