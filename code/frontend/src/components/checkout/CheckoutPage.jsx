'use client'
import React, { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import '@/style/checkout/Checkout.css'
import PageIntro from '@/components/PageIntro'
import { fetchProductById } from '@/services/product'
import Loading from '@/components/Loading'
import { useAuth } from '@/context/AuthContext'

export default function CheckoutPage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { user, loading: authLoading } = useAuth();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(false);
    const [quantity, setQuantity] = useState(1);

    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        address: '',
        note: ''
    });
    const [paymentMethod, setPaymentMethod] = useState('cod');

    useEffect(() => {
        if (!authLoading && !user) {
            router.replace('/login');
        }
    }, [authLoading, user, router]);

    useEffect(() => {
        const productId = searchParams.get('productId');
        const qty = parseInt(searchParams.get('quantity') || '1');
        setQuantity(qty);

        if (productId) {
            setLoading(true);
            fetchProductById(productId)
                .then(data => {
                    setProduct(data);
                })
                .catch(err => console.error(err))
                .finally(() => setLoading(false));
        }
    }, [searchParams]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        // TODO: Call API to create order
        alert('Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại Farmily.');
        router.push('/');
    }

    if (authLoading || loading) return <Loading />;

    const unitPrice = product ? (product.priceperunit || 0) : 0;
    const shippingFee = 30000;
    const totalProductPrice = unitPrice * quantity;
    const finalTotal = totalProductPrice + shippingFee;

    return (
        <div className="Checkout-page">
            <PageIntro text='Thanh toán' />

            <form className="Checkout-container" onSubmit={handleSubmit}>
                <div className="Checkout-left">
                    <div className="Checkout-section">
                        <h3 className="Checkout-title">Thông tin giao hàng</h3>
                        <div className="Checkout-form-group">
                            <label>Họ và tên</label>
                            <input
                                type="text"
                                className="Checkout-input"
                                name="fullName"
                                placeholder="Nhập họ tên của bạn"
                                required
                                value={formData.fullName}
                                onChange={handleInputChange}
                            />
                        </div>
                        <div className="Checkout-form-group">
                            <label>Số điện thoại</label>
                            <input
                                type="tel"
                                className="Checkout-input"
                                name="phone"
                                placeholder="Nhập số điện thoại"
                                required
                                value={formData.phone}
                                onChange={handleInputChange}
                            />
                        </div>
                        <div className="Checkout-form-group">
                            <label>Địa chỉ nhận hàng</label>
                            <input
                                type="text"
                                className="Checkout-input"
                                name="address"
                                placeholder="Nhập địa chỉ nhận hàng"
                                required
                                value={formData.address}
                                onChange={handleInputChange}
                            />
                        </div>
                        <div className="Checkout-form-group">
                            <label>Ghi chú (tùy chọn)</label>
                            <textarea
                                className="Checkout-input"
                                name="note"
                                rows="3"
                                placeholder="Ghi chú về đơn hàng, ví dụ: thời gian hay chỉ dẫn địa điểm giao hàng chi tiết hơn."
                                value={formData.note}
                                onChange={handleInputChange}
                            ></textarea>
                        </div>
                    </div>

                    <div className="Checkout-section">
                        <h3 className="Checkout-title">Phương thức thanh toán</h3>
                        <div className="Checkout-payment-methods">
                            <label className="Checkout-payment-method">
                                <input
                                    type="radio"
                                    name="paymentParams"
                                    value="cod"
                                    checked={paymentMethod === 'cod'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                />
                                <span>Thanh toán khi nhận hàng (COD)</span>
                            </label>
                            <label className="Checkout-payment-method">
                                <input
                                    type="radio"
                                    name="paymentParams"
                                    value="banking"
                                    checked={paymentMethod === 'banking'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                />
                                <span>Chuyển khoản ngân hàng (QR Code)</span>
                            </label>
                        </div>
                    </div>
                </div>

                <div className="Checkout-right">
                    <div className="Checkout-section">
                        <h3 className="Checkout-title">Đơn hàng của bạn</h3>

                        {product ? (
                            <div className="Checkout-product-item">
                                <img src={product.productimage || '/images/RedApple.jpg'} alt={product.productname} className="Checkout-product-img" />
                                <div className="Checkout-product-info">
                                    <h4>{product.productname}</h4>
                                    <p>Số lượng: {quantity * (product.unitamount || 1)} {product.unit || 'kg'}</p>
                                    <p>{unitPrice.toLocaleString('vi-VN')}đ / {product.unitamount || 1} {product.unit || 'kg'}</p>
                                </div>
                            </div>
                        ) : (
                            <p className="text-gray-500 italic">Chưa có sản phẩm nào được chọn.</p>
                        )}

                        <div className="Checkout-summary-row">
                            <span>Tạm tính</span>
                            <span>{totalProductPrice.toLocaleString('vi-VN')}đ</span>
                        </div>
                        <div className="Checkout-summary-row">
                            <span>Phí vận chuyển</span>
                            <span>{shippingFee.toLocaleString('vi-VN')}đ</span>
                        </div>

                        <div className="Checkout-total">
                            <span>Tổng cộng</span>
                            <span>{finalTotal.toLocaleString('vi-VN')}đ</span>
                        </div>

                        <button className="Checkout-btn" type="submit" disabled={!product}>
                            Đặt hàng
                        </button>
                    </div>
                </div>
            </form>
        </div>
    )
}
