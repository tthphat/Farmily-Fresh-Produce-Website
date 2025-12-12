const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

// Tạo client Supabase cho Backend
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

const requireAuth = async (req, res, next) => {
  // 1. Lấy token từ header "Authorization: Bearer <token>"
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return res.status(401).json({ error: 'Bạn chưa đăng nhập (Thiếu Token)' });
  }

  const token = authHeader.split(' ')[1]; // Lấy phần chuỗi token sau chữ "Bearer"

  // 2. Nhờ Supabase kiểm tra xem token này của user nào
  const { data: { user }, error } = await supabase.auth.getUser(token);

  if (error || !user) {
    return res.status(403).json({ error: 'Token không hợp lệ hoặc đã hết hạn' });
  }

  // 3. Nếu ok, gắn thông tin user vào biến req để dùng ở các bước sau
  req.user = user;
  
  // 4. Cho phép đi tiếp
  next();
};

module.exports = requireAuth;