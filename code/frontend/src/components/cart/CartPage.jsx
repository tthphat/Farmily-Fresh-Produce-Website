"use client";
import React, { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import '@/style/cart/Cart.css';
import PageIntro from '@/components/PageIntro';
import Link from 'next/link';

export default function CartPage() {
    const {
        cartItems,
        updateQuantity,
        removeFromCart,
        toggleSelection,
        toggleAllSelection,
        getSelectedItems
    } = useCart();

    const router = useRouter();

    const selectedItems = useMemo(() => cartItems.filter(item => item.isSelected), [cartItems]);
    const totalPrice = useMemo(() => {
        return selectedItems.reduce((total, item) => {
            return total + (item.product.priceperunit || 0) * item.quantity;
        }, 0);
    }, [selectedItems]);

    const isAllSelected = cartItems.length > 0 && cartItems.every(item => item.isSelected);

    const handleCheckout = () => {
        if (selectedItems.length === 0) {
            alert('Vui lòng chọn ít nhất một sản phẩm để thanh toán');
            return;
        }
        router.push('/checkout');
    };

    if (cartItems.length === 0) {
        return (
            <div className="Cart-page">
                <PageIntro text='Giỏ hàng' />
                <div className="Cart-container">
                    <div className="Cart-empty">
                        <i className="bi bi-cart-x"></i>
                        <p>Giỏ hàng của bạn đang trống</p>
                        <Link href="/product">
                            <button className="Cart-empty-btn">Tiếp tục mua sắm</button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="Cart-page">
            <PageIntro text='Giỏ hàng' />
            <div className="Cart-container">
                <div className="Cart-content">
                    <div className="Cart-list">
                        <div className="Cart-header-row">
                            <input
                                type="checkbox"
                                className="Cart-checkbox"
                                checked={isAllSelected}
                                onChange={(e) => toggleAllSelection(e.target.checked)}
                            />
                            <span style={{ flex: 1 }}>Sản phẩm</span>
                            <span style={{ width: '120px', textAlign: 'center' }}>Đơn giá</span>
                            <span style={{ width: '120px', textAlign: 'center' }}>Số lượng</span>
                            <span style={{ width: '120px', textAlign: 'right' }}>Thành tiền</span>
                            <span style={{ width: '50px' }}></span>
                        </div>

                        {cartItems.map((item) => (
                            <div key={item.product.productid || item.product._id} className="Cart-item">
                                <input
                                    type="checkbox"
                                    className="Cart-checkbox"
                                    checked={item.isSelected}
                                    onChange={() => toggleSelection(item.product.productid || item.product._id)}
                                />
                                <div className="Cart-product-info">
                                    <img
                                        src={item.product.productimage || '/images/RedApple.jpg'}
                                        alt={item.product.productname}
                                        className="Cart-product-img"
                                    />
                                    <div className="Cart-product-details">
                                        <h4>{item.product.productname}</h4>
                                        <p>{item.product.unitamount || 1} {item.product.unit || 'kg'}</p>
                                    </div>
                                </div>
                                <div style={{ width: '120px', textAlign: 'center' }} className="Cart-price">
                                    {(item.product.priceperunit || 0).toLocaleString('vi-VN')}đ
                                </div>
                                <div className="Cart-quantity">
                                    <button onClick={() => updateQuantity(item.product.productid || item.product._id, item.quantity - 1)}>-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.product.productid || item.product._id, item.quantity + 1)}>+</button>
                                </div>
                                <div className="Cart-total-item">
                                    {((item.product.priceperunit || 0) * item.quantity).toLocaleString('vi-VN')}đ
                                </div>
                                <div className="Cart-actions">
                                    <button
                                        className="Cart-remove-btn"
                                        onClick={() => removeFromCart(item.product.productid || item.product._id)}
                                    >
                                        <i className="bi bi-trash"></i>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="Cart-summary">
                        <h3>Tổng cộng</h3>
                        <div className="Cart-summary-row">
                            <span>Đã chọn:</span>
                            <span>{selectedItems.length} sản phẩm</span>
                        </div>
                        <div className="Cart-summary-row">
                            <span>Tạm tính:</span>
                            <span>{totalPrice.toLocaleString('vi-VN')}đ</span>
                        </div>
                        <div className="Cart-summary-total">
                            <span>Tổng tiền:</span>
                            <span>{totalPrice.toLocaleString('vi-VN')}đ</span>
                        </div>
                        <button
                            className="Cart-checkout-btn"
                            onClick={handleCheckout}
                            disabled={selectedItems.length === 0}
                        >
                            Mua hàng
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
