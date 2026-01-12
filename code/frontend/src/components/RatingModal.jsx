'use client'
import React, { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { rateProduct, uploadReviewImage } from '@/services/product'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import '@/style/product/product-detail/RatingForm.css'

export default function RatingModal({ product, isOpen, onClose }) {
    const { user, token } = useAuth();
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [file, setFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleImageChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreviewUrl(URL.createObjectURL(selectedFile));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            let imageUrl = null;
            if (file) {
                imageUrl = await uploadReviewImage(file, token);
            }

            await rateProduct(product.productid, { rating, comment, image: imageUrl }, token);
            setMessage({ type: 'success', text: 'Đánh giá của bạn đã được gửi thành công!' });
            setComment('');
            setFile(null);
            setPreviewUrl(null);
            setTimeout(() => {
                onClose();
                setMessage({ type: '', text: '' });
            }, 1000);
        } catch (error) {
            setMessage({ type: 'error', text: error.message || 'Có lỗi xảy ra khi gửi đánh giá.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Đánh giá sản phẩm</DialogTitle>
                    <DialogDescription>
                        {product.productname}
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-4 py-4">
                    <div className="flex justify-center gap-2">
                        {/* Reuse star logic or simple loop */}
                        {[1, 2, 3, 4, 5].map((star) => (
                            <i
                                key={star}
                                className={`bi bi-star-fill text-2xl cursor-pointer transition-colors ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                onClick={() => setRating(star)}
                            />
                        ))}
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-700">Hình ảnh sản phẩm (tùy chọn)</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="block w-full text-sm text-gray-500
                                file:mr-4 file:py-2 file:px-4
                                file:rounded-full file:border-0
                                file:text-sm file:font-semibold
                                file:bg-green-50 file:text-green-700
                                hover:file:bg-green-100"
                        />
                        {previewUrl && (
                            <div className="mt-2 relative w-20 h-20">
                                <img src={previewUrl} alt="Preview" className="w-full h-full object-cover rounded-md border" />
                                <button
                                    type="button"
                                    onClick={() => {
                                        setFile(null);
                                        setPreviewUrl(null);
                                    }}
                                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs shadow-md"
                                >
                                    ×
                                </button>
                            </div>
                        )}
                    </div>

                    <textarea
                        className="w-full p-2 border rounded-md min-h-[100px]"
                        placeholder="Nhập nội dung đánh giá của bạn (tùy chọn)..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                    />

                    {message.text && (
                        <p className={`text-sm ${message.type === 'error' ? 'text-red-500' : 'text-green-500'}`}>
                            {message.text}
                        </p>
                    )}

                    <Button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="bg-[var(--green)] text-white w-full"
                    >
                        {loading ? 'Đang gửi...' : 'Gửi đánh giá'}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
