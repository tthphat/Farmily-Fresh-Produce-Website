"use client";
import React, { useState } from 'react';
import UserManagement from './UserManagement';
import ProductManagement from './ProductManagement';
import ComboManagement from './ComboManagement';
import NewsManagement from './NewsManagement';
import OrderManagement from './OrderManagement';

const AdminPanel = () => {
    const [activeTab, setActiveTab] = useState('user'); // user, product, news, order

    const tabs = [
        { id: 'user', label: 'Quản lý người dùng' },
        { id: 'product', label: 'Quản lý sản phẩm' },
        { id: 'combo', label: 'Quản lý combo' },
        { id: 'news', label: 'Quản lý tin tức' },
        { id: 'order', label: 'Quản lý đơn hàng' },
    ];


    return (
        <section className="flex-1 p-10 bg-white min-h-screen">
            <h2 className="text-[var(--green)] font-bold text-xl mb-6 flex items-center gap-3">
                <i className="bi bi-speedometer2 text-2xl"></i>
                Quản lý hệ thống
            </h2>

            {/* Tabs */}
            <div className="flex gap-6 mb-8 border-b border-gray-100 pb-2">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`font-bold text-lg pb-2 transition-colors ${activeTab === tab.id
                            ? 'text-white bg-[var(--green)] px-4 py-1 rounded-md'
                            : 'text-gray-500 hover:text-[var(--green)]'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="mt-6">
                {activeTab === 'user' && <UserManagement />}
                {activeTab === 'product' && <ProductManagement />}
                {activeTab === 'combo' && <ComboManagement />}
                {activeTab === 'news' && <NewsManagement />}
                {activeTab === 'order' && <OrderManagement />}
            </div>
        </section>
    );
};

export default AdminPanel;