"use client";
import React, { useEffect, useState } from 'react';
import { getAllReceipts, updateReceiptState } from '@/services/receipt';
import { toast } from 'sonner';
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

const RECEIPT_STATES = [
    { value: '', label: 'Tất cả' },
    { value: 'đã đặt', label: 'Đã đặt' },
    { value: 'đang giao', label: 'Đang giao' },
    { value: 'đã giao', label: 'Đã giao' },
];

const STATE_COLORS = {
    'đã đặt': 'bg-yellow-100 text-yellow-700',
    'đang giao': 'bg-blue-100 text-blue-700',
    'đã giao': 'bg-green-100 text-green-700',
};

const OrderManagement = () => {
    const [receipts, setReceipts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({ page: 1, limit: 10, totalPages: 1, totalItems: 0 });
    const [stateFilter, setStateFilter] = useState('');

    // Dialog state
    const [showStateDialog, setShowStateDialog] = useState(false);
    const [selectedReceipt, setSelectedReceipt] = useState(null);
    const [newState, setNewState] = useState('');

    useEffect(() => {
        fetchReceipts();
    }, [pagination.page, stateFilter]);

    const fetchReceipts = async () => {
        try {
            setLoading(true);
            const { data, pagination: pag } = await getAllReceipts(
                pagination.page,
                pagination.limit,
                stateFilter || null
            );
            setReceipts(data || []);
            setPagination(prev => ({ ...prev, ...pag }));
        } catch (error) {
            console.error("Failed to fetch receipts:", error);
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleStateChange = (receipt) => {
        setSelectedReceipt(receipt);
        setNewState(receipt.receipt_state === 'đã đặt' ? 'đang giao' : 'đã giao');
        setShowStateDialog(true);
    };

    const confirmStateChange = async () => {
        if (!selectedReceipt || !newState) return;

        try {
            await updateReceiptState(selectedReceipt.receiptid, newState);
            toast.success(`Đã cập nhật trạng thái thành "${newState}"`);
            fetchReceipts();
        } catch (error) {
            toast.error(error.message);
        } finally {
            setShowStateDialog(false);
            setSelectedReceipt(null);
            setNewState('');
        }
    };

    const formatMoney = (value) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value || 0);
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '-';
        return new Date(dateStr).toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading && receipts.length === 0) {
        return <div className="p-10 text-center text-gray-500">Đang tải đơn hàng...</div>;
    }

    return (
        <div className="bg-white rounded-lg border border-gray-100">
            {/* Filter Bar */}
            <div className="p-4 border-b border-gray-100 flex items-center gap-4">
                <label className="font-medium text-gray-600">Lọc theo trạng thái:</label>
                <select
                    value={stateFilter}
                    onChange={(e) => {
                        setStateFilter(e.target.value);
                        setPagination(prev => ({ ...prev, page: 1 }));
                    }}
                    className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--green)] bg-white"
                >
                    {RECEIPT_STATES.map(s => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                </select>
                <span className="ml-auto text-sm text-gray-500">
                    Tổng: {pagination.totalItems} đơn hàng
                </span>
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-6 gap-4 bg-[var(--light-gray)] p-4 font-bold text-gray-600 text-sm uppercase tracking-wider">
                <div className="col-span-1">Mã đơn</div>
                <div className="col-span-1">Khách hàng</div>
                <div className="col-span-1">Tổng tiền</div>
                <div className="col-span-1">Ngày tạo</div>
                <div className="col-span-1">Trạng thái</div>
                <div className="col-span-1 text-center">Thao tác</div>
            </div>

            {/* Table Body */}
            <div className="space-y-1">
                {receipts.map((item) => (
                    <div key={item.receiptid} className="grid grid-cols-6 gap-4 p-4 items-center hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0">
                        <div className="col-span-1 text-gray-700 font-mono text-sm">
                            #{String(item.receiptid || '').slice(-8)}
                        </div>
                        <div className="col-span-1">
                            <div className="text-gray-700 font-medium truncate" title={item.user?.email}>
                                {item.user?.fullname}
                            </div>
                            <div className="text-xs text-gray-400 truncate">{item.user?.email}</div>
                        </div>
                        <div className="col-span-1 font-bold text-[var(--green)]">
                            {formatMoney(item.totalmoney)}
                        </div>
                        <div className="col-span-1 text-gray-500 text-sm">
                            {formatDate(item.createdat)}
                        </div>
                        <div className="col-span-1">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${STATE_COLORS[item.receipt_state] || 'bg-gray-100 text-gray-700'}`}>
                                {item.receipt_state}
                            </span>
                        </div>
                        <div className="col-span-1 text-center">
                            {item.receipt_state === 'đã đặt' && (
                                <button
                                    onClick={() => handleStateChange(item)}
                                    className="px-3 py-1.5 rounded-md bg-[var(--green)] text-white font-bold text-sm hover:opacity-90 transition-opacity"
                                >
                                    Giao hàng
                                </button>
                            )}
                            {item.receipt_state === 'đang giao' && (
                                <span className="text-blue-600 text-sm italic">Đang giao hàng...</span>
                            )}
                            {item.receipt_state === 'đã giao' && (
                                <span className="text-gray-400 text-sm">Đã hoàn thành</span>
                            )}
                        </div>
                    </div>
                ))}

                {receipts.length === 0 && (
                    <div className="text-center py-10 text-gray-400">
                        Không tìm thấy đơn hàng nào.
                    </div>
                )}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 p-4 border-t border-gray-100">
                    <button
                        onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                        disabled={pagination.page <= 1}
                        className="px-4 py-2 rounded-lg border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                    >
                        ← Trước
                    </button>
                    <span className="px-4 py-2 text-gray-600">
                        Trang {pagination.page} / {pagination.totalPages}
                    </span>
                    <button
                        onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                        disabled={pagination.page >= pagination.totalPages}
                        className="px-4 py-2 rounded-lg border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                    >
                        Sau →
                    </button>
                </div>
            )}

            {/* State Change Dialog */}
            <AlertDialog open={showStateDialog} onOpenChange={setShowStateDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Xác nhận thay đổi trạng thái</AlertDialogTitle>
                        <AlertDialogDescription>
                            Bạn có chắc muốn chuyển đơn hàng <strong>#{String(selectedReceipt?.receiptid || '').slice(-8)}</strong> sang trạng thái <strong>"{newState}"</strong>?
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Hủy</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmStateChange} className="bg-[var(--green)] hover:opacity-90">
                            Xác nhận
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
};

export default OrderManagement;
