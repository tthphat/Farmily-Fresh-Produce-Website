"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { getUserInfo } from "@/services/user";

const AccountContext = createContext(null);

export const useAccount = () => {
    const ctx = useContext(AccountContext);
    if (!ctx) {
        throw new Error("useAccount must be used inside AccountProvider");
    }
    return ctx;
};

export function AccountProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchUser = async () => {
        setLoading(true);
        try {
            const user = await getUserInfo();
            setUser(user);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUser();
    }, []);


    return (
        <AccountContext.Provider value={{ user, loading, refetchUser: fetchUser }}>
            {children}
        </AccountContext.Provider>
    );
}
