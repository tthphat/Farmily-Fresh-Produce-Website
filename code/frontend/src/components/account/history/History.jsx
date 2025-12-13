
import React from 'react';

const History = () => {
    return (
        <section className="flex-1 p-10 bg-white">
            <h2 className="text-[var(--green)] font-bold text-xl mb-6 flex items-center gap-3">
                <i className="bi bi-cart3 text-2xl"></i>
                Lịch sử thanh toán
            </h2>
            <div className="text-gray-500">
                Chưa có lịch sử thanh toán nào.
            </div>
        </section>
    );
};

export default History;
