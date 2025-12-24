"use client";

import { useAccount } from '@/context/AccountContext';
import Loading from '@/components/Loading';
import { useState, useEffect } from 'react';
import { fetchFavorite } from '@/services/user';
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardTitle,
} from "@/components/ui/card"
import { PaginationSection } from "@/components/PaginationSection"
import formatMoney from "@/lib/formatPrice";


const Favorite = () => {
    const { user, loading } = useAccount();
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [data, setData] = useState([]);
    const [favoriteLoading, setFavoriteLoading] = useState(false);

    const limit = 9;

    const fetchFavoriteData = async () => {
        try {
            setFavoriteLoading(true);
            const res = await fetchFavorite(page, limit);
            setData(res.data);
            setTotalPages(res.pagination.totalPages);
        } catch (error) {
            console.log(error);
        } finally {
            setFavoriteLoading(false);
        }
    };

    useEffect(() => {
        if (page < 1 || page > totalPages) return;
        fetchFavoriteData();
    }, [page]);

    // Debug logging
    console.log("Favorite Page State:", { loading, user, favoriteLoading });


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
                {data.length <= 0 ? (
                    <div className="text-gray-500">
                        Chưa có sản phẩm yêu thích nào.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {data.map((item) => (
                            <Card key={item.productid} product={item} >
                                <CardContent className='border-b'>
                                    <img src={item.productimage} alt={item.productname} className='w-full aspect-[4/3] object-cover' />
                                </CardContent>
                                <CardFooter>
                                    <div className='flex flex-col gap-2'>
                                        <CardTitle className='line-clamp-1 text-xl'>{item.productname}</CardTitle>
                                        <CardDescription className='line-clamp-1 text-sm'>{item.productdescription}</CardDescription>
                                        <div className='flex items-center gap-2'>
                                            <span className='text-[var(--green)] font-bold'>{formatMoney(item.priceperunit)} / {item.unit}</span>
                                        </div>
                                        <div className='flex items-center gap-2'>
                                            <i className="bi bi-star-fill text-[var(--yellow)]"></i>
                                            <span>{Number(item.rate).toFixed(1)} ({item.rate_count} bài đánh giá)</span>
                                        </div>
                                        <div className='flex items-center gap-2'>
                                            <span>Lượt mua: {item.purchases}</span>
                                        </div>
                                    </div>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
            <PaginationSection page={page} totalPages={totalPages} setPage={setPage} />
        </section>
    );
};

export default Favorite;
