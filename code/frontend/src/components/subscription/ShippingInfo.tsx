import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';

export default function ShippingInfo({ shippingInfo, setShippingInfo, errors }: any) {
  const { user } = useAuth() as any;
  const [showEdit, setShowEdit] = useState(false);
  const [nameError, setNameError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [addressError, setAddressError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setShippingInfo({
        name: user.fullName || '',
        phone: user.phoneNumber || '',
        address: user.address || ''
      });
    }
  }, [user, setShippingInfo]);

  useEffect(() => {
    setNameError(errors.find((error: string) => error.includes('Tên người nhận')) || null);
    setPhoneError(errors.find((error: string) => error.includes('Số điện thoại')) || null);
    setAddressError(errors.find((error: string) => error.includes('Địa chỉ')) || null);
  }, [errors]);

  const handleSave = () => {
    setShowEdit(false);
  };

  return (
    <div className="box">
      <div className="box-title">Thông tin nhận hàng</div>
      {showEdit ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <input
            type="text"
            placeholder="Tên"
            value={shippingInfo.name}
            onChange={e => setShippingInfo({ ...shippingInfo, name: e.target.value })}
            style={{ 
              padding: '8px', 
              border: '2px solid #4CAF50', 
              borderRadius: '4px', 
              fontSize: '16px' 
            }}
          />
          {nameError && <div style={{ color: 'red', fontSize: '12px' }}>{nameError}</div>}

          <input
            type="text"
            placeholder="Số điện thoại"
            value={shippingInfo.phone}
            onChange={e => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
            style={{ 
              padding: '8px', 
              border: '2px solid #4CAF50', 
              borderRadius: '4px', 
              fontSize: '16px' 
            }}
          />
          {phoneError && <div style={{ color: 'red', fontSize: '12px' }}>{phoneError}</div>}

          <input
            type="text"
            placeholder="Địa chỉ"
            value={shippingInfo.address}
            onChange={e => setShippingInfo({ ...shippingInfo, address: e.target.value })}
            style={{ 
              padding: '8px', 
              border: '2px solid #4CAF50', 
              borderRadius: '4px', 
              fontSize: '16px' 
            }}
          />
          {addressError && <div style={{ color: 'red', fontSize: '12px' }}>{addressError}</div>}

          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              onClick={handleSave}
              style={{ 
                padding: '6px 12px', 
                cursor: 'pointer', 
                backgroundColor: '#4CAF50', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px' 
              }}
              onMouseEnter={(e) => (e.target as HTMLElement).style.backgroundColor = '#45a049'}
              onMouseLeave={(e) => (e.target as HTMLElement).style.backgroundColor = '#4CAF50'}
            >
              Lưu
            </button>
            <button 
              onClick={() => setShowEdit(false)}
              style={{ 
                padding: '6px 12px', 
                cursor: 'pointer', 
                backgroundColor: '#f44336', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px' 
              }}
              onMouseEnter={(e) => (e.target as HTMLElement).style.backgroundColor = '#d32f2f'}
              onMouseLeave={(e) => (e.target as HTMLElement).style.backgroundColor = '#f44336'}
            >
              Hủy
            </button>
          </div>
        </div>
      ) : (
        <div>
          <p>{shippingInfo.name}</p>
          <p>{shippingInfo.phone}</p>
          <p>{shippingInfo.address}</p>
          <button
            onClick={() => setShowEdit(true)}
            style={{ 
              padding: '6px 12px', 
              cursor: 'pointer', 
              backgroundColor: '#4CAF50', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              marginTop: '8px' 
            }}
            onMouseEnter={(e) => (e.target as HTMLElement).style.backgroundColor = '#45a049'}
            onMouseLeave={(e) => (e.target as HTMLElement).style.backgroundColor = '#4CAF50'}
          >
            Đổi thông tin
          </button>
        </div>
      )}
    </div>
  );
}
