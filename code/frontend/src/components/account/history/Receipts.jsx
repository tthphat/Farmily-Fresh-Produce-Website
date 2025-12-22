"use client";

import { useState, useEffect } from 'react';
import Loading from '@/components/Loading';

function Receipts() {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const limit = 9;

    const fetchReceiptsData = async () => {
        try {
            setLoading(true);
            const res = await fetchReceipts(page, limit);
            setData(res.data);
            setTotalPages(res.pagination.totalPages);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (page < 1 || page > totalPages) return;
        fetchReceiptsData();
    }, [page]);

    if (loading) return <Loading />;
    return (
        <section className="w-full">
            {data.length === 0 ?
                (
                    <div className="text-gray-500">
                        Chưa có đơn hàng nào.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6">
                        {data.map((item) => (
                            <div key={item.id} className='flex flex-col gap-6'>
                                <div className='flex items-center gap-3'>
                                    <h2><strong>Ngày giờ mua:</strong> {item.createdat}</h2>
                                    <h2><strong>Phương thức thanh toán:</strong> {item.paymentmethod}</h2>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <h2><strong>Tổng tiền:</strong> {item.totalmoney}</h2>
                                </div>
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button variant="outline">Xem chi tiết</Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Chi tiết đơn hàng</DialogTitle>
                                        </DialogHeader>
                                        <DialogDescription>
                                            <p>Đơn hàng này được tạo vào {item.createdat}</p>
                                            <p>Phương thức thanh toán: {item.paymentmethod}</p>
                                            <p>Tổng tiền: {item.totalmoney}</p>
                                        </DialogDescription>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        ))}
                    </div>
                )}
        </section>
    );
}

export default Receipts;