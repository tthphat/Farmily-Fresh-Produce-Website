**README / tài liệu chuẩn** mô tả **flow Register & Login API** của bạn, viết **đúng cho người mới + frontend đọc là dùng**.

---

# 🔐 Authentication API – Register & Login Flow

## 📌 Tổng quan

Module **Auth** chịu trách nhiệm:

* Đăng ký người dùng (Register)
* Đăng nhập (Login)
* Phát hành JWT Token
* Xác thực request từ Frontend bằng JWT

Backend sử dụng:

* **ExpressJS**
* **Supabase (PostgreSQL)**
* **bcrypt** (hash mật khẩu)
* **jsonwebtoken (JWT)**

---

## 📂 Cấu trúc thư mục

```
src/
├── controllers/
│   └── auth.controller.js     # Nhận request, trả response
│
├── services/
│   └── auth.service.js        # Xử lý nghiệp vụ (login/register)
│
├── repositories/
│   └── auth.repository.js     # (Optional) thao tác DB
│
├── routes/
│   └── auth.routes.js         # Khai báo endpoint
│
├── middlewares/
│   └── auth.middleware.js    # verifyToken (JWT)
```

---

## 🧩 Database Schema (User)

```sql
CREATE TABLE "User" (
  userid SERIAL PRIMARY KEY,
  username TEXT,
  fullname TEXT,
  email TEXT UNIQUE NOT NULL,
  lockedpassword TEXT NOT NULL,
  role TEXT DEFAULT 'User',
  state TEXT DEFAULT 'Offline',
  createdate TIMESTAMP DEFAULT NOW()
);
```

⚠️ **Lưu ý**

* Tên cột **viết thường** (`email`, `lockedpassword`)
* Supabase **phân biệt chữ hoa – thường**

---

## 🔁 FLOW: REGISTER

### ➤ Endpoint

```
POST http://localhost:5000/api/auth/register
```

### ➤ Request body

```json
{
  "email": "email@example2.com",     // Bắt buộc
  "password": "matkhaucuaban",      // Bắt buộc
  "fullname": "Tên Đầy Đủ 2",         // Tùy chọn
  "username": "kingssmither",
  "phonenumber": "0123456789",       // Tùy chọn
  "address": "sample address",       // Tùy chọn
  "gender": "Nam"                    // Tùy chọn
}
```

### ➤ Response thành công

```json
{
  "message": "Đăng ký thành công",
  "user": {
    "userid": 18,
    "email": "email@example2.com",
    "role": "User"
  }
}
```

### ➤ Response lỗi (trùng email)

```json
{
  "error": "Email này đã tồn tại trong hệ thống"
}
```

### ➤ Response lỗi (mật khẩu yếu)

```json
{
  "error": "Mật khẩu phải có ít nhất 6 ký tự"
}
```
---

## 🔁 FLOW: LOGIN

### ➤ Endpoint

```
POST /api/auth/login
```

### ➤ Request body

```json
{
  "email": "test1@gmail.com",
  "password": "123456"
}
```

---

### ➤ Flow xử lý

1. Controller nhận email + password
2. Service:

   * Lấy user từ DB theo email
   * So sánh mật khẩu:

     * Nếu password đã hash → `bcrypt.compare`
     * Nếu password cũ (chưa hash) → so sánh string

       * Sau khi đúng → **hash lại và update DB**
   * Tạo JWT Token
3. Trả token cho frontend

---

### ➤ Response thành công

```json
{
  "message": "Đăng nhập thành công",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "userid": 7,
    "email": "test1@gmail.com",
    "role": "User"
  }
}
```

---

## 🔐 JWT TOKEN

### Payload JWT

```json
{
  "userId": 7,
  "email": "test1@gmail.com",
  "role": "User",
  "iat": 1765651767,
  "exp": 1765738167
}
```

### ENV config

```env
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

---

## 🛡️ verifyToken Middleware

```js
Authorization: Bearer <TOKEN>
```

Middleware:

* Kiểm tra token hợp lệ
* Gắn `req.user` cho request

---

## 🧪 Test API bằng Postman

### Login

```
POST http://localhost:5000/api/auth/login
```

Headers:

```
Content-Type: application/json
```

Body:

```json
{
  "email": "test1@gmail.com",
  "password": "123456"
}
```

---

## 🖥️ HƯỚNG DẪN FRONTEND SỬ DỤNG

### 1️⃣ Login (React / Next / Vue)

```js
const res = await fetch("http://localhost:5000/api/auth/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    email,
    password
  })
});

const data = await res.json();
localStorage.setItem("token", data.token);
```

---

### 2️⃣ Gọi API có bảo vệ

```js
const token = localStorage.getItem("token");

fetch("http://localhost:5000/api/products", {
  headers: {
    Authorization: `Bearer ${token}`
  }
});
```

---

### 3️⃣ Logout

```js
localStorage.removeItem("token");
```

---

## ✅ Best Practices

✔ Không trả password về frontend
✔ Hash password bằng bcrypt
✔ JWT chỉ lưu thông tin cần thiết
✔ Backend không tin frontend


