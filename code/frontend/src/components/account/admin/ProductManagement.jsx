"use client";
import React, { useEffect, useState } from 'react';
import { fetchProducts, updateProduct, fetchProductTypes, addProduct, uploadProductImage, deleteProduct } from '@/services/product';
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

const ProductManagement = () => {
    const { token } = useAuth();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingProduct, setEditingProduct] = useState(null);
    const [productTypes, setProductTypes] = useState([]);
    const [isSaving, setIsSaving] = useState(false);

    // Add Product State
    const [addingProduct, setAddingProduct] = useState(null);
    const [uploading, setUploading] = useState(false);

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedType, setSelectedType] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalProducts, setTotalProducts] = useState(0);
    const limit = 10;
    const [deleteId, setDeleteId] = useState(null);
    const [deleteName, setDeleteName] = useState('');
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);

    useEffect(() => {
        loadProducts();
    }, [page, selectedType]);

    useEffect(() => {
        loadProductTypes();
    }, []);

    // Debounced search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (page !== 1) {
                setPage(1);
            } else {
                loadProducts();
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    const loadProducts = async () => {
        setLoading(true);
        try {
            const data = await fetchProducts({
                keyword: searchTerm,
                ptypeId: selectedType,
                page: page,
                limit: limit,
                excludeCombo: true // Exclude Combo
            });
            const list = Array.isArray(data) ? data : (data.products || []);
            const total = data.total || list.length;
            setProducts(list);
            setTotalProducts(total);
            setTotalPages(Math.ceil(total / limit));
        } catch (error) {
            console.error("Failed to fetch products:", error);
        } finally {
            setLoading(false);
        }
    };

    const loadProductTypes = async () => {
        try {
            const types = await fetchProductTypes();
            // Filter out "Combo" type
            setProductTypes(types.filter(t => !t.ptypename.toLowerCase().includes('combo')));
        } catch (error) {
            console.error("Failed to fetch product types:", error);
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
            toast.success("Xóa sản phẩm thành công!");
            loadProducts();
        } catch (error) {
            toast.error(error.message);
        } finally {
            setShowDeleteDialog(false);
            setDeleteId(null);
            setDeleteName('');
        }
    };

    // EDIT HANDLERS
    const handleEditClick = (product) => {
        setEditingProduct({ ...product });
    };

    const handleUpdateChange = (e) => {
        const { name, value } = e.target;
        setEditingProduct(prev => ({
            ...prev,
            [name]: name === 'priceperunit' || name === 'storage' || name === 'ptypeid' ? parseInt(value) || 0 : value
        }));
    };

    const handleSaveUpdate = async (e) => {
        e.preventDefault();
        if (!editingProduct) return;

        setIsSaving(true);
        try {
            const updateData = {
                productname: editingProduct.productname,
                priceperunit: editingProduct.priceperunit,
                storage: editingProduct.storage,
                ptypeid: editingProduct.ptypeid,
                // you can add more fields if needed
            };
            await updateProduct(editingProduct.productid, updateData, token);
            toast.success("Cập nhật sản phẩm thành công!");
            setEditingProduct(null);
            loadProducts();
        } catch (error) {
            toast.error(error.message);
        } finally {
            setIsSaving(false);
        }
    };

    // ADD HANDLERS
    const handleAddClick = () => {
        setAddingProduct({
            productname: '',
            productdescription: '',
            unit: 'kg',
            unitamount: 1,
            priceperunit: 0,
            storage: 0,
            ptypeid: '',
            state: 1,
            imageFile: null
        });
    };

    const handleAddChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'imageFile') {
            setAddingProduct(prev => ({ ...prev, imageFile: files[0] }));
        } else {
            setAddingProduct(prev => ({
                ...prev,
                [name]: name === 'priceperunit' || name === 'storage' || name === 'ptypeid' || name === 'unitamount' ? parseInt(value) || 0 : value
            }));
        }
    };

    const handleSaveAdd = async (e) => {
        e.preventDefault();
        if (!addingProduct) return;
        if (!addingProduct.imageFile) {
            toast.warning("Vui lòng chọn ảnh sản phẩm");
            return;
        }

        setIsSaving(true);
        setUploading(true);
        try {
            // 1. Upload Image
            const imageUrl = await uploadProductImage(addingProduct.imageFile, token);

            // 2. Create Product
            const newProductData = {
                productname: addingProduct.productname,
                productdescription: addingProduct.productdescription,
                unit: addingProduct.unit,
                unitamount: addingProduct.unitamount,
                priceperunit: addingProduct.priceperunit,
                storage: addingProduct.storage,
                state: addingProduct.state,
                ptypeid: addingProduct.ptypeid,
                productimage: imageUrl
            };

            await addProduct(newProductData, token);
            toast.success("Thêm sản phẩm thành công!");
            setAddingProduct(null);
            loadProducts();
        } catch (error) {
            toast.error(error.message);
        } finally {
            setIsSaving(false);
            setUploading(false);
        }
    };

    // if (loading) return <div className="p-10 text-center text-gray-500">Loading products...</div>;

    return (
        <div className="bg-white rounded-lg border border-gray-100 relative">
            <div className="p-4 border-b border-gray-100 space-y-4">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <h3 className="font-bold text-gray-700 text-lg">Quản lý sản phẩm</h3>
                    <button
                        onClick={handleAddClick}
                        className="bg-[var(--green)] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-green-700 transition shadow-sm flex items-center gap-2"
                    >
                        <i className="bi bi-plus-lg"></i>
                        Thêm sản phẩm
                    </button>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                        <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                        <input
                            type="text"
                            placeholder="Tìm kiếm sản phẩm..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[var(--green)] focus:border-transparent transition outline-none"
                        />
                    </div>
                    <div className="sm:w-64">
                        <select
                            value={selectedType}
                            onChange={(e) => setSelectedType(e.target.value)}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[var(--green)] focus:border-transparent transition outline-none appearance-none cursor-pointer"
                        >
                            <option value="">Tất cả danh mục</option>
                            {productTypes.map(type => (
                                <option key={type.ptypeid} value={type.ptypeid}>
                                    {type.ptypename}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Header */}
            <div className="grid grid-cols-6 gap-4 p-4 font-bold text-gray-600 text-sm uppercase tracking-wider mb-2">
                <div className="col-span-2">NAME</div>
                <div className="col-span-1">CATEGORY</div>
                <div className="col-span-1">PRICE/UNIT</div>
                <div className="col-span-1">STOCK</div>
                <div className="col-span-1 text-center">ACTIONS</div>
            </div>

            {/* List */}
            <div className="space-y-2 relative min-h-[400px]">
                {loading && (
                    <div className="absolute inset-0 bg-white/60 z-10 flex items-center justify-center backdrop-blur-[1px]">
                        <div className="flex flex-col items-center gap-2">
                            <div className="w-10 h-10 border-4 border-[var(--green)] border-t-transparent rounded-full animate-spin"></div>
                            <span className="text-sm font-medium text-gray-500">Đang tải sản phẩm...</span>
                        </div>
                    </div>
                )}
                {products.map((item) => (
                    <div key={item.productid || item.id} className="grid grid-cols-6 gap-4 p-4 items-center hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0">
                        <div className="col-span-2 font-medium text-gray-800 truncate flex items-center gap-2" title={item.productname}>
                            <img src={item.productimage} alt="" className="w-8 h-8 rounded object-cover bg-gray-100" />
                            {item.productname}
                        </div>
                        <div className="col-span-1 text-gray-600">
                            {item.producttype?.ptypename || item.ptypeid || "N/A"}
                        </div>
                        <div className="col-span-1 font-bold text-[var(--green)]">
                            {item.priceperunit?.toLocaleString('vi-VN')}đ
                        </div>
                        <div className="col-span-1 text-gray-600">
                            {item.storage || 0}
                        </div>
                        <div className="col-span-1 text-center flex gap-2 justify-center">
                            <button
                                onClick={() => handleEditClick(item)}
                                className="text-blue-500 hover:underline font-medium"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleDeleteClick(item.productid || item.id, item.productname)}
                                className="text-red-500 hover:underline font-medium"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}

                {products.length === 0 && !loading && (
                    <div className="text-center py-20 text-gray-400">
                        <div className="mb-2 text-4xl">🔍</div>
                        Không tìm thấy sản phẩm nào phù hợp.
                    </div>
                )}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div className="flex items-center justify-between p-4 border-t border-gray-100">
                    <div className="text-sm text-gray-500">
                        Hiển thị <span className="font-medium text-gray-700">{(page - 1) * limit + 1}</span> - <span className="font-medium text-gray-700">{Math.min(page * limit, totalProducts)}</span> trong <span className="font-medium text-gray-700">{totalProducts}</span> sản phẩm
                    </div>
                    <div className="flex items-center gap-1">
                        <button
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            disabled={page === 1}
                            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent transition"
                        >
                            <i className="bi bi-chevron-left"></i>
                        </button>

                        {[...Array(totalPages)].map((_, i) => {
                            const p = i + 1;
                            // Only show first, last, and pages around current page
                            if (p === 1 || p === totalPages || (p >= page - 1 && p <= page + 1)) {
                                return (
                                    <button
                                        key={p}
                                        onClick={() => setPage(p)}
                                        className={`w-10 h-10 rounded-lg flex items-center justify-center font-medium transition ${page === p
                                            ? 'bg-[var(--green)] text-white shadow-md shadow-green-100'
                                            : 'text-gray-600 hover:bg-gray-100'
                                            }`}
                                    >
                                        {p}
                                    </button>
                                );
                            }
                            if (p === page - 2 || p === page + 2) {
                                return <span key={p} className="px-1 text-gray-400 text-sm">...</span>;
                            }
                            return null;
                        })}

                        <button
                            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                            disabled={page === totalPages}
                            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent transition"
                        >
                            <i className="bi bi-chevron-right"></i>
                        </button>
                    </div>
                </div>
            )}

            {/* Edit Modal */}
            {editingProduct && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 overflow-hidden animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-gray-800">Cập nhật sản phẩm</h3>
                            <button onClick={() => setEditingProduct(null)} className="text-gray-400 hover:text-gray-600 transition">
                                <i className="bi bi-x-lg text-xl"></i>
                            </button>
                        </div>

                        <form onSubmit={handleSaveUpdate} className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-600 mb-1">Tên sản phẩm</label>
                                <input
                                    type="text"
                                    name="productname"
                                    value={editingProduct.productname || ''}
                                    onChange={handleUpdateChange}
                                    className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[var(--green)] transition"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-600 mb-1">Danh mục</label>
                                <select
                                    name="ptypeid"
                                    value={editingProduct.ptypeid || ''}
                                    onChange={handleUpdateChange}
                                    className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[var(--green)] transition appearance-none"
                                    required
                                >
                                    <option value="">Chọn danh mục</option>
                                    {productTypes.map(type => (
                                        <option key={type.ptypeid} value={type.ptypeid}>
                                            {type.ptypename}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Giá (đ)</label>
                                    <input
                                        type="number"
                                        name="priceperunit"
                                        value={editingProduct.priceperunit || 0}
                                        onChange={handleUpdateChange}
                                        className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[var(--green)] transition"
                                        required
                                        min="0"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Tồn kho</label>
                                    <input
                                        type="number"
                                        name="storage"
                                        value={editingProduct.storage || 0}
                                        onChange={handleUpdateChange}
                                        className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[var(--green)] transition"
                                        required
                                        min="0"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setEditingProduct(null)}
                                    className="flex-1 px-4 py-3 rounded-lg font-bold text-gray-500 bg-gray-100 hover:bg-gray-200 transition"
                                >
                                    Hủy
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="flex-1 px-4 py-3 rounded-lg font-bold text-white bg-[var(--green)] hover:bg-green-700 transition flex items-center justify-center disabled:opacity-50"
                                >
                                    {isSaving ? (
                                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                    ) : (
                                        'Lưu thay đổi'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* ADD PRODUCT MODAL */}
            {addingProduct && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl p-6 overflow-hidden animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-gray-800">Thêm sản phẩm mới</h3>
                            <button onClick={() => setAddingProduct(null)} className="text-gray-400 hover:text-gray-600 transition">
                                <i className="bi bi-x-lg text-xl"></i>
                            </button>
                        </div>

                        <form onSubmit={handleSaveAdd} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Tên sản phẩm *</label>
                                    <input
                                        type="text"
                                        name="productname"
                                        value={addingProduct.productname}
                                        onChange={handleAddChange}
                                        className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[var(--green)] transition"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Danh mục *</label>
                                    <select
                                        name="ptypeid"
                                        value={addingProduct.ptypeid}
                                        onChange={handleAddChange}
                                        className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[var(--green)] transition appearance-none"
                                        required
                                    >
                                        <option value="">Chọn danh mục</option>
                                        {productTypes.map(type => (
                                            <option key={type.ptypeid} value={type.ptypeid}>
                                                {type.ptypename}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-600 mb-1">Mô tả</label>
                                <textarea
                                    name="productdescription"
                                    value={addingProduct.productdescription}
                                    onChange={handleAddChange}
                                    className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[var(--green)] transition h-20"
                                />
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Giá (đ) *</label>
                                    <input type="number" name="priceperunit" value={addingProduct.priceperunit} onChange={handleAddChange} className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[var(--green)]" required min="0" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Tồn kho *</label>
                                    <input type="number" name="storage" value={addingProduct.storage} onChange={handleAddChange} className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[var(--green)]" required min="0" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Đơn vị (VD: kg) *</label>
                                    <input type="text" name="unit" value={addingProduct.unit} onChange={handleAddChange} className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[var(--green)]" required />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-600 mb-1">Hình ảnh *</label>
                                <input
                                    type="file"
                                    name="imageFile"
                                    onChange={handleAddChange}
                                    accept="image/*"
                                    className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[var(--green)]"
                                    required
                                />
                                {addingProduct.imageFile && <p className="text-sm text-green-600 mt-1">Đã chọn: {addingProduct.imageFile.name}</p>}
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={() => setAddingProduct(null)} className="flex-1 px-4 py-3 rounded-lg font-bold text-gray-500 bg-gray-100 hover:bg-gray-200 transition">Hủy</button>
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
                                        'Thêm sản phẩm'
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
                        <AlertDialogTitle>Xác nhận xóa sản phẩm</AlertDialogTitle>
                        <AlertDialogDescription>
                            Bạn có chắc muốn xóa sản phẩm <strong>{deleteName}</strong>? Hành động này không thể hoàn tác.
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

export default ProductManagement;
