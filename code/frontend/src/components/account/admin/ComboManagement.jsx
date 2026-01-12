"use client";
import React, { useEffect, useState } from 'react';
import { fetchCombos, deleteProduct } from '@/services/product';
import { useAuth } from '@/context/AuthContext';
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

const ComboManagement = () => {
    const { token } = useAuth();
    const [combos, setCombos] = useState([]);
    const [loading, setLoading] = useState(true);

    // Delete State
    const [deleteId, setDeleteId] = useState(null);
    const [deleteName, setDeleteName] = useState('');
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);

    // Add Combo State
    const [addingCombo, setAddingCombo] = useState(null);
    const [availableProducts, setAvailableProducts] = useState([]);
    const [isSaving, setIsSaving] = useState(false);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        loadCombos();
    }, []);

    const loadCombos = async () => {
        setLoading(true);
        try {
            const data = await fetchCombos();
            setCombos(data || []);
        } catch (error) {
            console.error("Failed to fetch combos:", error);
            toast.error("Không thể tải danh sách combo");
        } finally {
            setLoading(false);
        }
    };

    // DELETE HANDLER
    const handleDeleteClick = (id, name) => {
        setDeleteId(id);
        setDeleteName(name);
        setShowDeleteDialog(true);
    };

    const confirmDelete = async () => {
        if (!deleteId) return;
        try {
            await deleteProduct(deleteId, token);
            toast.success("Xóa combo thành công!");
            loadCombos();
        } catch (error) {
            toast.error(error.message || "Xóa thất bại");
        } finally {
            setShowDeleteDialog(false);
            setDeleteId(null);
            setDeleteName('');
        }
    };

    // Product Selection/Calculator State (within modal)
    // We'll manage this via 'addingCombo.items' but validation logic is here.

    // Load available products for selection
    const loadAvailableProducts = async () => {
        try {
            // Fetch all active products (exclude existing combos ideally, but for now just general list)
            const data = await import('@/services/product').then(m => m.fetchProducts({ limit: 1000, excludeCombo: true }));
            const list = Array.isArray(data) ? data : (data.products || []);
            setAvailableProducts(list);
        } catch (error) {
            console.error("Failed to load products for selection", error);
        }
    };

    const handleAddClick = () => {
        loadAvailableProducts();
        setAddingCombo({
            productname: '',
            productdescription: '',
            priceperunit: 0, // Total price
            storage: 100, // Default storage for combo? actually check items stock? simpler to set manual
            imageFile: null,
            items: [] // { productid, amount, productname }
        });
    };

    const handleStartAddingItem = () => {
        // Logic to add a row to items
        setAddingCombo(prev => ({
            ...prev,
            items: [...prev.items, { productid: '', amount: 1 }]
        }));
    };

    const handleRemoveItem = (index) => {
        setAddingCombo(prev => ({
            ...prev,
            items: prev.items.filter((_, i) => i !== index)
        }));
    };

    const handleItemChange = (index, field, value) => {
        setAddingCombo(prev => {
            const newItems = [...prev.items];
            newItems[index] = { ...newItems[index], [field]: value };
            return { ...prev, items: newItems };
        });
    };

    const handleComboChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'imageFile') {
            setAddingCombo(prev => ({ ...prev, imageFile: files[0] }));
        } else {
            setAddingCombo(prev => ({
                ...prev,
                [name]: name === 'priceperunit' || name === 'storage' ? parseInt(value) || 0 : value
            }));
        }
    };

    const handleSaveCombo = async (e) => {
        e.preventDefault();
        if (!addingCombo) return;

        // Validation
        if (!addingCombo.productname) return toast.warning("Vui lòng nhập tên combo");
        if (addingCombo.items.length === 0) return toast.warning("Vui lòng thêm ít nhất 1 sản phẩm vào combo");
        if (!addingCombo.imageFile) return toast.warning("Vui lòng chọn ảnh combo");

        // Validate items
        const validItems = addingCombo.items.filter(i => i.productid && i.amount > 0);
        if (validItems.length < addingCombo.items.length) return toast.warning("Vui lòng kiểm tra lại danh sách sản phẩm (chọn sản phẩm và số lượng > 0)");

        setIsSaving(true);
        setUploading(true);

        try {
            // 1. Upload Image
            const { uploadProductImage, createCombo } = await import('@/services/product');
            const imageUrl = await uploadProductImage(addingCombo.imageFile, token);

            // 2. Create Payload
            const payload = {
                productname: addingCombo.productname,
                productdescription: addingCombo.productdescription,
                priceperunit: addingCombo.priceperunit,
                storage: addingCombo.storage,
                productimage: imageUrl,
                items: validItems.map(i => ({
                    productid: i.productid,
                    amount: parseInt(i.amount)
                }))
            };

            // 3. Call API
            await createCombo(payload, token);
            toast.success("Tạo combo thành công!");
            setAddingCombo(null);
            loadCombos();

        } catch (error) {
            toast.error(error.message);
        } finally {
            setIsSaving(false);
            setUploading(false);
        }
    };

    return (
        <div className="bg-white rounded-lg border border-gray-100 relative">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-gray-700 text-lg">Quản lý Combo</h3>
                <button
                    onClick={handleAddClick}
                    className="bg-[var(--green)] text-white px-4 py-2 rounded-lg font-bold hover:bg-green-700 transition flex items-center gap-2"
                >
                    <i className="bi bi-plus-lg"></i> Thêm Combo
                </button>
            </div>

            {/* Header */}
            <div className="grid grid-cols-6 gap-4 p-4 font-bold text-gray-600 text-sm uppercase tracking-wider mb-2">
                <div className="col-span-2">COMBO NAME</div>
                <div className="col-span-2">ITEMS</div>
                <div className="col-span-1">PRICE</div>
                <div className="col-span-1 text-center">ACTIONS</div>
            </div>

            {/* List */}
            <div className="space-y-2 relative min-h-[400px]">
                {loading && (
                    <div className="absolute inset-0 bg-white/60 z-10 flex items-center justify-center backdrop-blur-[1px]">
                        <div className="flex flex-col items-center gap-2">
                            <div className="w-10 h-10 border-4 border-[var(--green)] border-t-transparent rounded-full animate-spin"></div>
                            <span className="text-sm font-medium text-gray-500">Đang tải combo...</span>
                        </div>
                    </div>
                )}

                {!loading && combos.length === 0 && (
                    <div className="text-center py-20 text-gray-400">
                        <div className="mb-2 text-4xl">🧺</div>
                        Hiện chưa có combo nào.
                    </div>
                )}

                {combos.map((combo) => (
                    <div key={combo.productid} className="grid grid-cols-6 gap-4 p-4 items-center hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0">
                        <div className="col-span-2 font-medium text-gray-800 truncate flex items-center gap-2">
                            <img src={combo.productimage || '/images/RedApple.jpg'} alt="" className="w-10 h-10 rounded object-cover bg-gray-100" />
                            {combo.productname}
                        </div>
                        <div className="col-span-2 text-sm text-gray-600">
                            {combo.items && combo.items.length > 0 ? (
                                <div className="flex flex-wrap gap-1">
                                    {combo.items.map((item, idx) => (
                                        <span key={idx} className="bg-green-50 text-[var(--green)] px-2 py-0.5 rounded text-xs border border-green-100">
                                            {item.product?.productname} (x{item.amount})
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <span className="italic text-gray-400">Không có sản phẩm</span>
                            )}
                        </div>
                        <div className="col-span-1 font-bold text-[var(--green)]">
                            {combo.priceperunit?.toLocaleString('vi-VN')}đ
                        </div>
                        <div className="col-span-1 text-center flex gap-2 justify-center">
                            <button
                                onClick={() => handleDeleteClick(combo.productid, combo.productname)}
                                className="text-red-500 hover:underline font-medium"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* ADD COMBO MODAL */}
            {addingCombo && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl p-6 overflow-hidden animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-gray-800">Tạo Combo Mới</h3>
                            <button onClick={() => setAddingCombo(null)} className="text-gray-400 hover:text-gray-600 transition">
                                <i className="bi bi-x-lg text-xl"></i>
                            </button>
                        </div>

                        <form onSubmit={handleSaveCombo} className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-600 mb-1">Tên Combo *</label>
                                <input
                                    type="text"
                                    name="productname"
                                    value={addingCombo.productname}
                                    onChange={handleComboChange}
                                    className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[var(--green)]"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-600 mb-1">Mô tả</label>
                                <textarea
                                    name="productdescription"
                                    value={addingCombo.productdescription}
                                    onChange={handleComboChange}
                                    className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[var(--green)] h-20"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Giá trọn gói (đ) *</label>
                                    <input
                                        type="number"
                                        name="priceperunit"
                                        value={addingCombo.priceperunit}
                                        onChange={handleComboChange}
                                        className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[var(--green)]"
                                        required
                                        min="0"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Tồn kho (Set ước lượng) *</label>
                                    <input
                                        type="number"
                                        name="storage"
                                        value={addingCombo.storage}
                                        onChange={handleComboChange}
                                        className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[var(--green)]"
                                        required
                                        min="0"
                                    />
                                </div>
                            </div>

                            {/* Product Selection Area */}
                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                <div className="flex justify-between items-center mb-2">
                                    <label className="block text-sm font-bold text-gray-700">Thành phần Combo</label>
                                    <button
                                        type="button"
                                        onClick={handleStartAddingItem}
                                        className="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded-lg border border-blue-100 font-medium hover:bg-blue-100 transition"
                                    >
                                        + Thêm sản phẩm
                                    </button>
                                </div>

                                {addingCombo.items.length === 0 && (
                                    <div className="text-center text-gray-400 text-sm py-4 italic">Chưa có sản phẩm nào trong combo này</div>
                                )}

                                <div className="space-y-2">
                                    {addingCombo.items.map((item, index) => (
                                        <div key={index} className="flex gap-2 items-center">
                                            <select
                                                value={item.productid}
                                                onChange={(e) => handleItemChange(index, 'productid', e.target.value)}
                                                className="flex-1 border border-gray-200 rounded-lg p-2 text-sm outline-none focus:border-[var(--green)]"
                                                required
                                            >
                                                <option value="">-- Chọn sản phẩm --</option>
                                                {availableProducts.map(p => (
                                                    <option key={p.productid} value={p.productid}>{p.productname} ({p.unit})</option>
                                                ))}
                                            </select>
                                            <input
                                                type="number"
                                                placeholder="SL"
                                                value={item.amount}
                                                onChange={(e) => handleItemChange(index, 'amount', e.target.value)}
                                                className="w-20 border border-gray-200 rounded-lg p-2 text-sm outline-none focus:border-[var(--green)]"
                                                min="1"
                                                required
                                            />
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveItem(index)}
                                                className="text-red-400 hover:text-red-600 p-2"
                                            >
                                                <i className="bi bi-trash"></i>
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>


                            <div>
                                <label className="block text-sm font-semibold text-gray-600 mb-1">Hình ảnh Combo *</label>
                                <input
                                    type="file"
                                    name="imageFile"
                                    onChange={handleComboChange}
                                    accept="image/*"
                                    className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[var(--green)]"
                                    required
                                />
                                {addingCombo.imageFile && <p className="text-sm text-green-600 mt-1">Đã chọn: {addingCombo.imageFile.name}</p>}
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={() => setAddingCombo(null)} className="flex-1 px-4 py-3 rounded-lg font-bold text-gray-500 bg-gray-100 hover:bg-gray-200 transition">Hủy</button>
                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="flex-1 px-4 py-3 rounded-lg font-bold text-white bg-[var(--green)] hover:bg-green-700 transition flex items-center justify-center disabled:opacity-50"
                                >
                                    {isSaving ? (
                                        <span className="flex items-center gap-2">
                                            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                            {uploading ? 'Đang upload...' : 'Đang lưu...'}
                                        </span>
                                    ) : (
                                        'Tạo Combo'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Xác nhận xóa Combo</AlertDialogTitle>
                        <AlertDialogDescription>
                            Bạn có chắc muốn xóa combo <strong>{deleteName}</strong>? Hành động này không thể hoàn tác.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Hủy</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700">
                            Xác nhận xóa
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
};

export default ComboManagement;
