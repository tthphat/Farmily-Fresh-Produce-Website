'use client'
import { useState } from 'react'

export default function DeliveryDatePicker({ dates, setDates, packageType }: any) {
  const [message, setMessage] = useState<string | null>(null)

  const addDate = (date: string) => {
    setMessage(null)
    const selectedDate = new Date(date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    if (selectedDate < today) {
      setMessage('Không thể chọn ngày trong quá khứ.')
      return
    }

    if (dates.length > 0) {
      const firstDate = new Date(dates[0])
      const maxDays = packageType === 'week' ? 7 : 30
      const diffDays = Math.ceil(
        (selectedDate.getTime() - firstDate.getTime()) / (1000 * 60 * 60 * 24)
      )

      if (diffDays >= maxDays) {
        setMessage(`Chỉ có thể chọn các ngày trong vòng ${maxDays} ngày kể từ ngày đầu tiên.`)
        return
      }
    }

    if (!dates.includes(date)) {
      setDates([...dates, date])
    } else {
      setMessage('Ngày này đã được chọn.')
    }
  }

  const removeDate = (date: string) => {
    setDates(dates.filter((d: string) => d !== date))
  }

  return (
    <div>
      <label>Đăng ký các ngày giao</label>

      <div style={{ fontSize: '13px', color: '#555', marginBottom: '8px' }}>
        Chọn các ngày giao tùy ý. Bạn có thể thêm hoặc xóa ngày bất kỳ.
      </div>

      <input
        type="date"
        onChange={e => addDate(e.target.value)}
        style={{ 
          padding: '8px', 
          border: '2px solid #4CAF50', 
          borderRadius: '4px', 
          backgroundColor: '#f9f9f9', 
          fontSize: '16px', 
          width: '100%', 
          marginBottom: '16px' 
        }}
      />

      {message && (
        <div style={{ color: 'red', marginBottom: '8px' }}>{message}</div>
      )}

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
                marginLeft: '8px', 
                backgroundColor: '#f44336', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px' 
              }}
            >
              Xóa
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString('vi-VN')
