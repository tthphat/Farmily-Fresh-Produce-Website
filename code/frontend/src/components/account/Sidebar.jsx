"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from "next/navigation";
import { useAuth } from '@/context/AuthContext';
import { useAccount } from '@/context/AccountContext';

const Sidebar = () => {
    const { logout } = useAuth();
    const { user, loading } = useAccount();

    const pathname = usePathname();
    const isActive = (path) => pathname === path;

    if (loading) {
        return (
            <>
            </>
        ); // trả về rỗng vì general có loading rồi
    }

    return (
        <aside className="w-1/4 min-w-[250px] bg-[var(--light-yellow)] p-6 flex flex-col items-center border-r border-gray-100">
            <div className="flex flex-col items-center mb-8">
                {/* Accessing public image or using a placeholder. The image shows a default avatar. */}
                <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-white shadow-md bg-gradient-to-b from-teal-400 to-teal-100 flex items-center justify-center">
                    {user?.avatar ? (
                        <img src={user.avatar} alt="avatar" className="w-full h-full object-cover" />
                    ) : (
                        <i className="bi bi-person-fill text-6xl text-white opacity-80"></i>
                    )}
                </div>
                <div className="text-center">
                    <p className="text-gray-500 text-sm mb-1">Xin chào</p>
                    <h3 className="font-bold text-lg text-black">{user?.fullname || "Khách"}</h3>
                    <div className="flex items-center justify-center gap-2 mt-1">
                        <span className="text-sm text-gray-500">Vai trò</span>
                        <span className="font-bold text-black">{user?.role || "Khách hàng"}</span>
                    </div>
                </div>
            </div>

            <nav className="w-full space-y-2 font-medium">
                {/* Quản lý tài khoản */}
                <Link
                    href="/account"
                    className={`flex items-center gap-3 p-3 rounded-lg transition-colors
                    ${isActive("/account")
                            ? "bg-white/70 text-[var(--green)] font-bold"
                            : "text-gray-500 hover:text-[var(--green)] hover:bg-white/50"
                        }`}
                >
                    <i className="bi bi-gear-fill text-xl"></i>
                    <span>Quản lý tài khoản</span>
                </Link>

                {/* Yêu thích */}
                <Link
                    href="/account/favorite"
                    className={`flex items-center gap-3 p-3 rounded-lg transition-colors
                    ${isActive("/account/favorite")
                            ? "bg-white/70 text-[var(--green)] font-bold"
                            : "text-gray-500 hover:text-[var(--green)] hover:bg-white/50"
                        }`}
                >
                    <i className="bi bi-heart text-xl"></i>
                    <span>Danh sách yêu thích</span>
                </Link>

                {/* Lịch sử */}
                <Link
                    href="/account/history"
                    className={`flex items-center gap-3 p-3 rounded-lg transition-colors
                    ${isActive("/account/history")
                            ? "bg-white/70 text-[var(--green)] font-bold"
                            : "text-gray-500 hover:text-[var(--green)] hover:bg-white/50"
                        }`}
                >
                    <i className="bi bi-cart3 text-xl"></i>
                    <span>Lịch sử thanh toán</span>
                </Link>

                {user?.role === 'Admin' && (
                    <Link
                        href="/account/admin"
                        className={`flex items-center gap-3 p-3 rounded-lg transition-colors
                    ${isActive("/account/admin")
                                ? "bg-white/70 text-[var(--green)] font-bold"
                                : "text-gray-500 hover:text-[var(--green)] hover:bg-white/50"
                            }`}
                    >
                        <i className="bi bi-speedometer2 text-xl"></i>
                        <span>Admin Panel</span>
                    </Link>
                )}

                <button className="cursor-pointer w-full flex items-center gap-3 text-gray-500 p-3 hover:text-[var(--green)] hover:bg-white/50 rounded-lg transition-colors text-left"
                    onClick={logout}
                >
                    <i className="bi bi-box-arrow-right text-xl"></i>
                    <span>Đăng xuất</span>
                </button>
            </nav>
        </aside>
    );
};

export default Sidebar;
