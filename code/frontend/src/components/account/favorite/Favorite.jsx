
import React from 'react';

const Favorite = () => {
    return (
        <section className="w-full">
            <div className="flex-1 p-10 bg-white">
                <h2 className="text-[var(--green)] font-bold text-xl mb-6 flex items-center gap-3">
                    <i className="bi bi-heart text-2xl"></i>
                    Danh sách yêu thích
                </h2>
                <div className="text-gray-500">
                    Chưa có sản phẩm yêu thích nào.
                </div>
            </div>
        </section>
    );
};

export default Favorite;
