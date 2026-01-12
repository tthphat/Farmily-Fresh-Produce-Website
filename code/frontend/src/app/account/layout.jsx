"use client";

import React from 'react';
import Header from '@/components/Header';
import Sidebar from '@/components/account/Sidebar';
import { AccountProvider } from '@/context/AccountContext';

export default function AccountLayout({ children }) {
    return (
        <AccountProvider>
            <div className="flex flex-col min-h-screen bg-white">
                <Header />
                <div className="flex w-full flex-1">
                    <Sidebar />
                    {children}
                </div>
            </div>
        </AccountProvider>
    );
}
