import React from 'react';
import './PaymentMethod.css';

const PaymentMethod = ({ paymentMethod, setPaymentMethod }) => {
  return (
    <div className="payment-method-container">
      <h3 className="payment-method-title">Phương thức thanh toán</h3>
      <div className="payment-method-options">
        <label className="payment-method-option">
          <input
            type="radio"
            name="paymentMethod"
            value="COD"
            checked={paymentMethod === 'COD'}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <span>Thanh toán khi nhận hàng (COD)</span>
        </label>
        <label className="payment-method-option">
          <input
            type="radio"
            name="paymentMethod"
            value="BankTransfer"
            checked={paymentMethod === 'BankTransfer'}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <span>Chuyển khoản</span>
        </label>
      </div>
    </div>
  );
};

export default PaymentMethod;
