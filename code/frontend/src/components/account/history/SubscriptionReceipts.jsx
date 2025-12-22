"use client";

import { useState, useEffect } from 'react';
import Loading from '@/components/Loading';
import { fetchSubscriptionReceipts } from '@/services/user';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import formatMoney from '@/lib/formatPrice';

function SubscriptionReceipts() {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const limit = 9;

    const fetchSubscriptionReceiptsData = async () => {
        try {
            setLoading(true);
            const res = await fetchSubscriptionReceipts(page, limit);
            setData(res.data);
            setTotalPages(res.pagination.totalPages);
            console.log("Fontend-SubscriptionReceipts data", res);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (page < 1 || page > totalPages) return;
        fetchSubscriptionReceiptsData();
    }, [page]);

    if (loading) return <Loading />;
    return (
        <section className="w-full">
            {data.length === 0 ?
                (
                    <div className="text-gray-500">
                        Chưa có gói đăng ký nào.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6">
                        <h3 className="font-bold text-lg text-gray-800">Danh sách gói đăng ký</h3>
                        {data.map((item) => (
                            <div key={item.subscriptionid} className='flex flex-col gap-3 border p-6 rounded shadow-lg'>
                                <div className="flex justify-between items-center border-b pb-2 mb-2">
                                    <span className="font-bold text-lg text-[var(--green)]">Đăng ký #{item.subscriptionid}</span>
                                    <span className="text-gray-600 font-semibold">{item.package?.packagename}</span>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                                    <span><strong>Ghi chú:</strong> {item.usernote}</span>
                                    <span><strong>Tổng tiền:</strong> {formatMoney(item.totalmoney)}</span>
                                    <span><strong>Sản phẩm:</strong> {item.subscriptiondetail.length} món</span>
                                </div>

                                <ul className="flex flex-col gap-2 mt-2">
                                    {item.subscriptiondetail.map((productItem) => (
                                        <li key={productItem.product.productid} className="flex items-center gap-3 border px-2 rounded">
                                            <div className='border-r h-full'>
                                                <img className="w-20 h-20 object-cover" src={productItem.product.productimage} alt={productItem.product.productname} />
                                            </div>
                                            <div className="flex flex-col gap-2 py-2 text-sm">
                                                <span className="font-bold">{productItem.product.productname}</span>
                                                <span>Số lượng: {productItem.buyamount}</span>
                                                <span>Đơn giá: {formatMoney(productItem.product.priceperunit)}</span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>

                                <Dialog>
                                    <DialogTrigger asChild>
                                        <div className="mt-2">
                                            <Button variant="outline" className="bg-[var(--green)] text-white w-full md:w-auto">Xem chi tiết</Button>
                                        </div>
                                    </DialogTrigger>
                                    <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                                        <DialogHeader>
                                            <DialogTitle className="text-2xl font-bold text-[var(--green)]">
                                                Chi tiết đăng ký #{item.subscriptionid}
                                            </DialogTitle>
                                            <DialogDescription>
                                                Gói: {item.package?.packagename}
                                            </DialogDescription>
                                        </DialogHeader>

                                        <div className="flex flex-col gap-6 mt-4">
                                            {/* 1. Thông tin gói */}
                                            <div className="bg-gray-50 p-4 rounded-lg border">
                                                <h3 className="font-bold text-lg mb-2 text-gray-800 border-b pb-2">Thông tin gói</h3>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mt-2">
                                                    <div className='flex flex-col'>
                                                        <span className="text-gray-500">Tên gói</span>
                                                        <span className="font-semibold text-gray-900">{item.package?.packagename}</span>
                                                    </div>
                                                    <div className='flex flex-col'>
                                                        <span className="text-gray-500">Giá gói</span>
                                                        <span className="font-semibold text-gray-900">{formatMoney(item.package?.price)}</span>
                                                    </div>
                                                    <div className='flex flex-col'>
                                                        <span className="text-gray-500">Thời gian</span>
                                                        <span className="font-semibold text-gray-900">{item.package?.numberofdays} ngày (Tối đa {item.package?.maximumdays} ngày)</span>
                                                    </div>
                                                    <div className='flex flex-col'>
                                                        <span className="text-gray-500">Ghi chú của bạn</span>
                                                        <span className="font-semibold text-gray-900">{item.usernote || "Không có"}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* 2. Danh sách sản phẩm */}
                                            <div>
                                                <h3 className="font-bold text-lg mb-3 text-gray-800">Sản phẩm trong gói</h3>
                                                <div className="flex flex-col gap-3">
                                                    {item.subscriptiondetail.map((detail) => (
                                                        <div key={detail.product.productid} className="flex gap-4 p-3 border rounded-lg hover:shadow-sm transition-shadow bg-white">
                                                            <div className="w-20 h-20 flex-shrink-0 border rounded overflow-hidden">
                                                                <img
                                                                    src={detail.product.productimage}
                                                                    alt={detail.product.productname}
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            </div>
                                                            <div className="flex-1 flex flex-col justify-between">
                                                                <div className='flex justify-between items-start'>
                                                                    <h4 className="font-bold text-base line-clamp-1">{detail.product.productname}</h4>
                                                                    <span className="font-bold text-[var(--green)] whitespace-nowrap">{formatMoney(detail.productcost)}</span>
                                                                </div>
                                                                <div className="text-sm text-gray-500 flex justify-between items-end">
                                                                    <div className="flex flex-col">
                                                                        <span>Đơn vị: {detail.product.unit}</span>
                                                                        <span>Đơn giá: {formatMoney(detail.product.priceperunit)}</span>
                                                                    </div>
                                                                    <span className="font-semibold text-gray-900">x{detail.buyamount}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* 3. Tổng kết */}
                                            <div className="border-t pt-4 space-y-2 text-sm text-gray-700">
                                                <div className="flex justify-between text-lg text-[var(--green)] font-bold pt-2 border-t mt-2">
                                                    <span>Tổng cộng</span>
                                                    <span>{formatMoney(item.totalmoney)}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        ))}
                    </div>
                )}
        </section>
    );
}

export default SubscriptionReceipts;