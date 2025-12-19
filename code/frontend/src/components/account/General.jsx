"use client";

import React from 'react';
import Copyright from '@/components/Copyright';
import { ChangePassword } from '@/components/account/ChangePassword';
import { useAccount } from '@/context/AccountContext';
import Loading from '@/components/Loading';
import formatDateTime from '@/lib/formatDateTime';

const General = () => {
    const { user, loading } = useAccount();

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full w-full">
                <Loading />
            </div>
        );
    }

    return (
        <section className='w-full'>
            <section className="flex-1 p-10 bg-white border-b border-gray-200">
                {/* Account Management Section */}
                <section className="mb-10">
                    <h2 className="text-[var(--green)] font-bold text-xl mb-6 flex items-center gap-3">
                        <i className="bi bi-flower1 text-2xl"></i>
                        Quản lý tài khoản
                    </h2>
                    <div className="bg-white border border-gray-200 rounded-[var(--radius)] p-8 shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Mail</label>
                                <input
                                    type="email"
                                    value={user?.email || ""}
                                    readOnly
                                    disabled={true}
                                    className="w-full border border-gray-300 rounded-md px-4 py-3 text-gray-600 bg-gray-50 outline-none focus:border-[var(--green)]"
                                />
                            </div>
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="block text-sm font-bold text-gray-700">Mật khẩu</label>
                                </div>
                                <input
                                    type="password"
                                    value="**********"
                                    readOnly
                                    disabled={true}
                                    className="w-full border border-gray-300 rounded-md px-4 py-3 text-gray-600 outline-none focus:border-[var(--green)] mb-1"
                                />
                                {/* TODO: chưa có chức năng */}
                                <div className="text-right mt-1">
                                    <ChangePassword />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Detailed Info Section */}
                <section>
                    <h2 className="text-[var(--green)] font-bold text-xl mb-6 flex items-center gap-3">
                        <i className="bi bi-flower1 text-2xl"></i>
                        Quản lý thông tin chi tiết
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        {/* Basic Info */}
                        <div className="bg-white border border-gray-200 rounded-[var(--radius)] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.05)] flex flex-col">
                            <h3 className="font-bold text-black text-lg mb-6">Thông tin cơ bản</h3>

                            <div className="space-y-6 flex-1">
                                {/* Field */}
                                <div className="group">
                                    <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Họ và tên</label>
                                    <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
                                        <span className="flex-1 text-black font-semibold">{user?.fullname || "Chưa cập nhật"}</span>
                                        <button className="text-gray-400 hover:text-[var(--green)]"><i className="bi bi-pencil text-lg"></i></button>
                                    </div>
                                </div>
                                <div className="group">
                                    <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Giới tính</label>
                                    <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
                                        <span className="flex-1 text-black font-semibold">{user?.gender || "Chưa cập nhật"}</span>
                                        <button className="text-gray-400 hover:text-[var(--green)]"><i className="bi bi-pencil text-lg"></i></button>
                                    </div>
                                </div>
                                <div className="group">
                                    <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Ngày sinh</label>
                                    <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
                                        <span className="flex-1 text-black font-semibold">{new Date(user?.date_of_birth).toLocaleDateString("vi-VN") || "Chưa cập nhật"}</span>
                                        <button className="text-gray-400 hover:text-[var(--green)]"><i className="bi bi-pencil text-lg"></i></button>
                                    </div>
                                </div>
                                <div className="group">
                                    <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Số điện thoại</label>
                                    <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
                                        <span className="flex-1 text-black font-semibold">{user?.phonenumber || "Chưa cập nhật"}</span>
                                        <button className="text-gray-400 hover:text-[var(--green)]"><i className="bi bi-pencil text-lg"></i></button>
                                    </div>
                                </div>
                                <div className="group">
                                    <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Địa chỉ</label>
                                    <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
                                        <span className="flex-1 text-black font-semibold">{user?.address || "Chưa cập nhật"}</span>
                                        <button className="text-gray-400 hover:text-[var(--green)]"><i className="bi bi-pencil text-lg"></i></button>
                                    </div>
                                </div>
                                <div className="group">
                                    <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">Ngày tạo</label>
                                    <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
                                        <span className="flex-1 text-black font-semibold">{formatDateTime(user?.createdate) || "Chưa cập nhật"}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Shipping Info */}
                        <div className="flex flex-col">
                            <h3 className="font-bold text-black text-lg mb-4">Thông tin nhận hàng</h3>

                            <div className="bg-gray-50 border border-gray-200 rounded-[var(--radius)] p-5 mb-4 relative hover:border-[var(--green)] transition-all">
                                <div className="absolute top-3 right-3 flex gap-3 text-gray-400">
                                    <button className="hover:text-[var(--green)]"><i className="bi bi-pencil text-lg"></i></button>
                                    <button className="hover:text-red-500"><i className="bi bi-trash text-lg"></i></button>
                                </div>
                                <h4 className="font-bold text-gray-900 mb-3 text-base">Thông tin 1 (Mặc định)</h4>
                                <div className="grid grid-cols-[110px_1fr] gap-x-2 gap-y-2 text-sm text-gray-600">
                                    <span className="font-bold text-gray-800">Địa chỉ</span>
                                    <span>{user?.address || "Chưa cập nhật"}</span>

                                    <span className="font-bold text-gray-800">Số điện thoại</span>
                                    <span>{user?.phonenumber || "Chưa cập nhật"}</span>

                                    <span className="font-bold text-gray-800">Người nhận</span>
                                    <span>{user?.fullname || "Chưa cập nhật"}</span>
                                </div>
                            </div>

                            {/* TODO: chưa có chức năng */}
                            <button className="w-full bg-[var(--green)] text-white font-bold py-3.5 rounded-[var(--radius)] hover:bg-[#4a9c24] transition-colors shadow-md mt-auto">
                                Thêm thông tin mới
                            </button>
                        </div>
                    </div>
                </section>
            </section>
            <Copyright />
        </section>
    );
};

export default General;
