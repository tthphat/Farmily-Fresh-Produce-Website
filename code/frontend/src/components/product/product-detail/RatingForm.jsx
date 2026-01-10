'use client'
import React, { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { rateProduct } from '@/services/product'
import '@/style/product/product-detail/RatingForm.css'

export default function RatingForm({ productId, onRatingSuccess }) {
    const { user, token } = useAuth();
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    if (!user) {
        return (
            <div className="rating-form-container">
                <p>Vui lòng <a href="/login" style={{ color: 'var(--green)', fontWeight: 'bold' }}>đăng nhập</a> để đánh giá sản phẩm này.</p>
            </div>
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            await rateProduct(productId, { rating, comment }, token);
            setMessage({ type: 'success', text: 'Đánh giá của bạn đã được gửi thành công!' });
            setComment('');
            if (onRatingSuccess) onRatingSuccess();
        } catch (error) {
            setMessage({ type: 'error', text: error.message || 'Có lỗi xảy ra khi gửi đánh giá.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="rating-form-container">
            <h3 className="rating-form-title">Gửi đánh giá của bạn</h3>
            <form onSubmit={handleSubmit}>
                <div className="rating-stars-input">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <i
                            key={star}
                            className={`bi bi-star-fill star-input ${star <= rating ? 'active' : ''}`}
                            onClick={() => setRating(star)}
                        />
                    ))}
                </div>
                <div className="rating-comment-input">
                    <textarea
                        placeholder="Nhập nội dung đánh giá của bạn..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="rating-submit-btn"
                    disabled={loading}
                >
                    {loading ? 'Đang gửi...' : 'Gửi đánh giá'}
                </button>
                {message.text && (
                    <p className={`rating-message ${message.type}`}>
                        {message.text}
                    </p>
                )}
            </form>
        </div>
    )
}
