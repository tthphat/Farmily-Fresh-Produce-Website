// app/test-pagination/page.jsx
"use client"; 

import { useState, useEffect } from 'react';
import Pagination from '@/components/Pagination'; // Import component bạn vừa làm

export default function TestPage() {
  // 1. CÁC BIẾN STATE (TRẠNG THÁI)
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(20); // Giả sử có 20 trang để test dấu "..."
  const itemsPerPage = 5; // Giả sử mỗi trang hiện 5 món

  // 2. HÀM SINH DỮ LIỆU GIẢ (Dựa trên trang hiện tại)
  // Ví dụ: Trang 1 -> Sản phẩm 1..5, Trang 2 -> Sản phẩm 6..10
  const startIndex = (currentPage - 1) * itemsPerPage + 1;
  const dummyData = Array.from({ length: itemsPerPage }, (_, index) => {
    return `Sản phẩm mẫu số #${startIndex + index}`;
  });

  // Hàm thay đổi tổng số trang (để bạn test các trường hợp khác nhau)
  const handleChangeTotal = (e) => {
    const val = Number(e.target.value);
    setTotalPages(val);
    setCurrentPage(1); // Reset về trang 1 khi đổi tổng số trang
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial' }}>
      <h1>Môi trường Test Phân Trang</h1>
      
      {/* KHU VỰC CẤU HÌNH TEST */}
      <div style={{ marginBottom: '20px', padding: '15px', border: '1px dashed #ccc', background: '#fff9c4' }}>
        <h3>⚙️ Cấu hình thử nghiệm:</h3>
        <label>
          Nhập tổng số trang muốn test: 
          <input 
            type="number" 
            value={totalPages} 
            onChange={handleChangeTotal}
            style={{ marginLeft: '10px', padding: '5px', width: '60px' }} 
            min="1"
          />
        </label>
        <p style={{ fontSize: '14px', color: '#666' }}>
          (Hãy thử nhập 5, 10, hoặc 100 để xem dấu "..." thay đổi thế nào)
        </p>
      </div>

      {/* KHU VỰC HIỂN THỊ DỮ LIỆU GIẢ */}
      <div style={{ minHeight: '200px', border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
        <h3>📦 Dữ liệu trang {currentPage}:</h3>
        <ul>
          {dummyData.map((item, index) => (
            <li key={index} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* KHU VỰC COMPONENT CẦN TEST */}
      <div style={{ marginTop: '30px' }}>
        <p>👇 Component của bạn hiển thị ở dưới:</p>
        
        <Pagination 
          currentPage={currentPage} 
          totalPages={totalPages} 
          onPageChange={(page) => setCurrentPage(page)} 
        />
        
      </div>
    </div>
  );
}