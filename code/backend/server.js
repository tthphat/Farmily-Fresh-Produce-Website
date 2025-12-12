const express = require('express');
const cors = require('cors');
const requireAuth = require('./authMiddleware'); // Import middleware vừa viết
require('dotenv').config();

const app = express();

app.use(cors()); // Cho phép Frontend gọi sang
app.use(express.json());

// --- API KHÔNG CẦN ĐĂNG NHẬP (Public) ---
app.get('/', (req, res) => {
  res.send('Server Express đang chạy!');
});

// --- API CẦN ĐĂNG NHẬP (Protected) ---
// Thêm requireAuth vào giữa
app.get('/api/my-profile', requireAuth, (req, res) => {
  // Lúc này req.user đã có dữ liệu nhờ middleware
  res.json({
    message: `Xin chào user ${req.user.email}`,
    secretData: 'Đây là dữ liệu mật chỉ user login mới thấy',
    user_id: req.user.id
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server chạy tại http://localhost:${PORT}`);
});