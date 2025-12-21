"use client";

import { useAccount } from '@/context/AccountContext';
import Loading from '@/components/Loading';
import { useState, useEffect } from 'react';
import { fetchFavorite } from '@/services/user';

const Favorite = () => {
    const { user, loading } = useAccount();
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [data, setData] = useState([]);
    const [favoriteLoading, setFavoriteLoading] = useState(false);

    const fetchFavorite = async () => {
        try {
            setFavoriteLoading(true);
            const res = await fetchFavorite(page);
            const data = await res.json();
            setData(data);
            setTotalPages(res.totalPages);
        } catch (error) {
            console.log(error);
        } finally {
            setFavoriteLoading(false);
        }
    };

    useEffect(() => {
        fetchFavorite();
    }, [page]);

    if (loading || !user || favoriteLoading) {
        return (
            <div className="flex items-center justify-center h-full w-full">
                <Loading />
            </div>
        );
    }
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
