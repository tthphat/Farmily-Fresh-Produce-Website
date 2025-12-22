# Hướng dẫn Kiểm tra API Phân quyền Status Người dùng

Tài liệu này hướng dẫn cách kiểm tra tính năng thay đổi trạng thái người dùng (**Active** / **Lock**) chỉ dành cho quyền **Admin**.

## 1. Tổng quan
- **Chức năng:** Admin có quyền khóa hoặc mở khóa tài khoản người dùng.
- **Ràng buộc:** 
    - Người dùng ở trạng thái `Lock` sẽ không thể đăng nhập vào hệ thống.
    - Chỉ người dùng có role `Admin` mới có quyền gọi API thay đổi trạng thái.

## 2. API Chi tiết

### 2.1. Cập nhật trạng thái người dùng
- **Endpoint:** `PUT /api/user/update-status/:id`
- **Quyền truy cập:** Admin (Yêu cầu Bearer Token)
- **Body:**
```json
{
  "status": "Lock" // Hoặc "Active"
}
```

### 2.2. Kiểm tra đăng nhập
- **Endpoint:** `POST /api/auth/login`
- **Mô tả:** Nếu tài khoản bị `Lock`, API sẽ trả về lỗi.

---

## 3. Các bước kiểm tra (Manual Test)

### Bước 1: Đăng nhập quyền Admin
Sử dụng tài khoản Admin để lấy JWT Token.
- **Request:** `POST /api/auth/login`
- **Body:** Tài khoản admin.
- **Lưu lại:** `token` nhận được.

### Bước 2: Khóa người dùng
Chọn một `userId` của người dùng bình thường để khóa.
- **Request:** `PUT /api/user/update-status/<userId>`
- **Header:** `Authorization: Bearer <ADMIN_TOKEN>`
- **Body:** `{"status": "Lock"}`
- **Kết quả mong đợi:** Nhận được thông báo thành công và thông tin user có `state: "Lock"`.

### Bước 3: Kiểm tra chặn đăng nhập
Thử đăng nhập bằng tài khoản của người dùng vừa bị khóa.
- **Request:** `POST /api/auth/login`
- **Body:** Tài khoản của user bị khóa.
- **Kết quả mong đợi:** Lỗi `400` hoặc `500` với thông báo: `"Tài khoản của bạn đã bị khóa"`.

### Bước 4: Mở khóa người dùng
Sử dụng quyền Admin để mở lại tài khoản.
- **Request:** `PUT /api/user/update-status/<userId>`
- **Header:** `Authorization: Bearer <ADMIN_TOKEN>`
- **Body:** `{"status": "Active"}`

### Bước 5: Kiểm tra đăng nhập lại
Thử đăng nhập lại bằng tài khoản vừa được mở khóa.
- **Kết quả mong đợi:** Đăng nhập thành công.

---

## 4. Kiểm tra bảo mật
- **Thử nghiệm:** Sử dụng token của người dùng (không phải Admin) để gọi API `update-status`.
- **Kết quả mong đợi:** Trả về lỗi `403 Forbidden` ("Bạn không có quyền truy cập").
