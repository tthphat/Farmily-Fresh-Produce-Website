"use client";

import { useState, useEffect } from 'react';
import Loading from '@/components/Loading';
import { fetchReceipts } from '@/services/user';
import { confirmOrderReceived } from '@/services/receipt';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import formatMoney from '@/lib/formatPrice';
import RatingModal from '@/components/RatingModal';

function Receipts() {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [confirmReceiptId, setConfirmReceiptId] = useState(null);

    // Rating state
    const [ratingOrder, setRatingOrder] = useState(null);
    const [selectedProductToRate, setSelectedProductToRate] = useState(null);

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

    const handleConfirmReceived = async () => {
        if (!confirmReceiptId) return;
        try {
            await confirmOrderReceived(confirmReceiptId);
            toast.success("Đã xác nhận nhận hàng thành công!");
            fetchReceiptsData(); // Refresh list
        } catch (error) {
            console.error(error);
            toast.error(error.message || "Có lỗi xảy ra");
        } finally {
            setConfirmReceiptId(null);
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
                        <h3 className="font-bold text-lg text-gray-800">Danh sách đơn hàng</h3>
                        {data.map((item) => (
                            <div key={item.receiptid} className='flex flex-col gap-3 border p-6 rounded shadow-lg'>
                                <div className="flex justify-between">
                                    <div className='flex flex-col gap-2'>
                                        <span><strong>Ngày giờ mua:</strong> {new Date(item.createdat).toLocaleString("vi-VN")}</span>
                                        <span><strong>Tổng tiền:</strong> {formatMoney(item.totalmoney)}</span>
                                        <span><strong>Sản phẩm:</strong> {item.receiptdetail.length}</span>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        <div className='p-3 border rounded bg-green-100 text-green-600 font-semibold'>
                                            <span>{item.receipt_state.toUpperCase()}</span>
                                        </div>
                                        {/* Received Button for Users */}
                                        {item.receipt_state === 'đang giao' && (
                                            <Button
                                                size="sm"
                                                className="bg-[var(--green)] hover:bg-green-700 text-white"
                                                onClick={() => setConfirmReceiptId(item.receiptid)}
                                            >
                                                <i className="bi bi-check-circle mr-1"></i> Đã nhận hàng
                                            </Button>
                                        )}
                                    </div>
                                </div>
                                <ul className="flex flex-col gap-2">
                                    {item.receiptdetail.map((productItem) => (
                                        <li key={productItem.product.productid} className="flex items-center gap-3 border px-2 rounded">
                                            <div className='border-r h-full'>
                                                <img className="w-20 h-20" src={productItem.product.productimage} alt={productItem.product.productname} />
                                            </div>
                                            <div className="flex flex-col gap-2 py-2">
                                                <span className="font-bold">{productItem.product.productname}</span>
                                                <span>Số lượng: {productItem.buyamount}</span>
                                                <span>Đơn giá: {formatMoney(productItem.product.priceperunit)}</span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>

                                <Dialog>
                                    <DialogTrigger asChild>
                                        <div className="flex gap-2">
                                            <Button variant="outline" className="bg-[var(--green)] text-white hover:bg-green-700 hover:text-white">Xem chi tiết</Button>
                                            <Button
                                                variant="outline"
                                                className="border-[var(--green)] text-[var(--green)] hover:bg-green-50"
                                                onClick={(e) => {
                                                    e.stopPropagation(); // Prevent trigger if nested
                                                    setRatingOrder(item);
                                                }}
                                            >
                                                Đánh giá
                                            </Button>
                                        </div>
                                    </DialogTrigger>
                                    <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                                        <DialogHeader>
                                            <DialogTitle className="text-2xl font-bold text-[var(--green)]">
                                                Chi tiết đơn hàng
                                            </DialogTitle>
                                            <DialogDescription>
                                                Ngày đặt: {new Date(item.createdat).toLocaleString("vi-VN")}
                                            </DialogDescription>
                                        </DialogHeader>

                                        <div className="flex flex-col gap-6 mt-4">
                                            {/* 1. Thông tin kách hàng */}
                                            <div className="bg-gray-50 p-4 rounded-lg border">
                                                <h3 className="font-bold text-lg mb-2 text-gray-800 border-b pb-2">Thông tin nhận hàng</h3>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mt-2">
                                                    <div className='flex flex-col'>
                                                        <span className="text-gray-500">Người nhận</span>
                                                        <span className="font-semibold text-gray-900">{item.usercontact?.receiver}</span>
                                                    </div>
                                                    <div className='flex flex-col'>
                                                        <span className="text-gray-500">Số điện thoại</span>
                                                        <span className="font-semibold text-gray-900">{item.usercontact?.phonenumber}</span>
                                                    </div>
                                                    <div className='flex flex-col md:col-span-2'>
                                                        <span className="text-gray-500">Địa chỉ</span>
                                                        <span className="font-semibold text-gray-900">{item.usercontact?.address}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* 2. Danh sách sản phẩm */}
                                            <div>
                                                <h3 className="font-bold text-lg mb-3 text-gray-800">Sản phẩm đã mua</h3>
                                                <div className="flex flex-col gap-3">
                                                    {item.receiptdetail.map((detail) => (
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

                                            {/* 3. Tổng kết thanh toán */}
                                            <div className="border-t pt-4 space-y-2 text-sm text-gray-700">
                                                <div className="flex justify-between">
                                                    <span>Phương thức thanh toán</span>
                                                    <span className="font-semibold">{item.paymentmethod}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>Trạng thái</span>
                                                    <span className="font-semibold">{item.paymentmethod === "E-banking" ? "Đã thanh toán" : "Thanh toán khi nhận hàng"}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>Phí vận chuyển</span>
                                                    <span className="font-semibold">{formatMoney(item.shipcost)}</span>
                                                </div>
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
            {/* Modal to Select Product to Rate */}
            <Dialog open={!!ratingOrder} onOpenChange={(open) => !open && setRatingOrder(null)}>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle>Chọn sản phẩm để đánh giá</DialogTitle>
                        <DialogDescription>
                            Đơn hàng ngày {ratingOrder && new Date(ratingOrder.createdat).toLocaleString("vi-VN")}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-3 mt-4 max-h-[60vh] overflow-y-auto">
                        {ratingOrder?.receiptdetail.map((detail) => (
                            <div key={detail.product.productid} className="flex items-center gap-3 p-2 border rounded hover:bg-gray-50 cursor-pointer"
                                onClick={() => {
                                    setSelectedProductToRate(detail.product);
                                    // Keep ratingOrder open? No, switch modals. 
                                    // Actually, we can keep this open or close it. 
                                    // Let's close this one and open the actual RatingModal via state change.
                                    setRatingOrder(null);
                                }}
                            >
                                <img src={detail.product.productimage} alt={detail.product.productname} className="w-12 h-12 object-cover rounded" />
                                <div className="flex-1">
                                    <p className="font-semibold text-sm">{detail.product.productname}</p>
                                    <p className="text-xs text-gray-500">{formatMoney(detail.productcost)}</p>
                                </div>
                                <Button size="sm" variant="ghost" className="text-[var(--green)]">Chọn</Button>
                            </div>
                        ))}
                    </div>
                </DialogContent>
            </Dialog>

            {/* Actual Rating Form Modal */}
            {
                selectedProductToRate && (
                    <RatingModal
                        product={selectedProductToRate}
                        isOpen={!!selectedProductToRate}
                        onClose={() => setSelectedProductToRate(null)}
                    />
                )
            }

            {/* Confirmation Dialog for Order Received */}
            <AlertDialog open={!!confirmReceiptId} onOpenChange={(open) => !open && setConfirmReceiptId(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Xác nhận đã nhận hàng</AlertDialogTitle>
                        <AlertDialogDescription>
                            Bạn xác nhận đã nhận được đơn hàng này và muốn hoàn tất đơn hàng?
                            <br />Hành động này không thể hoàn tác.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Hủy</AlertDialogCancel>
                        <AlertDialogAction onClick={handleConfirmReceived} className="bg-[var(--green)] hover:opacity-90">
                            Xác nhận
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </section >
    );
}

export default Receipts;