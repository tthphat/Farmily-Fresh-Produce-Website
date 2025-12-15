import DeliveryDatePicker from './DeliveryDatePicker'
import { useState } from 'react'

export default function RegisterInfo({ dates, setDates, packageType, setPackageType }: any) {
  return (
    <div className="box">
      <div className="box-title">Thông tin đăng ký</div>

      <label>Gói đăng ký</label>
      <select 
        value={packageType} 
        onChange={e => setPackageType(e.target.value)}
        style={{ 
          padding: '8px', 
          border: '2px solid #2196F3', 
          borderRadius: '4px', 
          backgroundColor: '#f9f9f9', 
          fontSize: '16px', 
          width: '100%', 
          marginBottom: '16px' 
        }}
      >
        <option value="week">Tuần (7 ngày) - 50.000đ</option>
        <option value="month">Tháng (30 ngày) - 170.000đ</option>
      </select>

      <DeliveryDatePicker dates={dates} setDates={setDates} />
    </div>
  )
}
