"use client";

import React from 'react';
import Header from '@/components/Header';
import Sidebar from '@/components/account/Sidebar';

export default function AccountLayout({ children }) {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header />

            <div className="flex w-full flex-1">
                <Sidebar />
                {children}
            </div>
        </div>
    );
}
