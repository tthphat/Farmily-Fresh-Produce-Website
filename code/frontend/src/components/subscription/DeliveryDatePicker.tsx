'use client'
import { useState } from 'react'

export default function DeliveryDatePicker({ dates, setDates }: any) {
  const addDate = (date: string) => {
    const selectedDate = new Date(date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (selectedDate < today) {
      alert('Không thể chọn ngày trong quá khứ.')
      return
    }
    if (!dates.includes(date)) {
      setDates([...dates, date].sort())
    } else {
      alert('Ngày này đã được chọn.')
    }
  }

  const removeDate = (date: string) => {
    setDates(dates.filter((d: string) => d !== date))
  }

  return (
    <div>
      <label>Đăng ký các ngày giao</label>

      <input
        type="date"
        onChange={e => addDate(e.target.value)}
        style={{ 
          padding: '8px', 
          border: '2px solid #2196F3', 
          borderRadius: '4px', 
          backgroundColor: '#f9f9f9', 
          fontSize: '16px', 
          width: '100%', 
          marginBottom: '16px' 
        }}
      />

      <div className="delivery-box">
        {dates.map((d: string) => (
          <div 
            key={d} 
            className="delivery-item" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              marginBottom: '8px' 
            }}
          >
            {new Date(d).toLocaleDateString('vi-VN')}
            <button 
              onClick={() => removeDate(d)}
              style={{ 
                padding: '4px 8px', 
                cursor: 'pointer', 
                backgroundColor: '#f44336', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px', 
                marginLeft: '16px' 
              }}
              onMouseEnter={(e) => (e.target as HTMLElement).style.backgroundColor = '#d32f2f'}
              onMouseLeave={(e) => (e.target as HTMLElement).style.backgroundColor = '#f44336'}
            >
              Xóa
            </button>
          </div>
        ))}
        <b>Số ngày đăng ký giao: {dates.length}</b>
      </div>
    </div>
  )
}

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString('vi-VN')
