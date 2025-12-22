"use client";

import { useState } from "react";
import { useAccount } from "@/context/AccountContext";
import Receipts from '@/components/account/history/Receipts';
import SubscriptionReceipts from '@/components/account/history/SubscriptionReceipts';
import Loading from "@/components/Loading";

const History = () => {
    const { user, loading } = useAccount();

    if (loading) return <Loading />;
    return (
        <section className='w-full'>
            <div className="flex-1 p-10 bg-white">
                <h2 className="text-[var(--green)] font-bold text-xl mb-6 flex items-center gap-3">
                    <i className="bi bi-cart3 text-2xl"></i>
                    Lịch sử thanh toán
                </h2>
                <div className="flex flex-col gap-6">
                    {/* <SubscriptionReceipts /> */}
                    <Receipts />
                </div>
            </div>
        </section>
    );
};

export default History;
