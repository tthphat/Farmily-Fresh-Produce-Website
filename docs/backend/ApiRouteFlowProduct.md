# 📦 Backend Architecture & API Flow

**Farmily – Fresh Produce Website**

---

## 🧱 Tổng quan kiến trúc

Backend được xây dựng theo mô hình **3-Layer Architecture**:

```
Route → Controller → Service → Supabase
```

### Mục tiêu

* Tách rõ **request / business logic / data access**
* Dễ bảo trì – mở rộng – test
* Frontend chỉ cần gọi API, không phụ thuộc DB

---

## 📁 Cấu trúc thư mục

```
backend/
├── server.js
├── src/
│   ├── app.js
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── tests/
│   └── utils/
```

---

## 🚀 Luồng xử lý tổng quát (API Flow)

Ví dụ:
Frontend gọi API:

```
GET /api/products?ptypeId=2
```

Luồng backend diễn ra như sau:

```
1️⃣ routes/product.routes.js
    ↓
2️⃣ controllers/product.controller.js
    ↓
3️⃣ services/product.service.js
    ↓
4️⃣ Supabase (PostgreSQL)
    ↓
5️⃣ Trả JSON về frontend
```

---

## 📄 Giải thích CHI TIẾT từng folder

---

## 🟦 `server.js`

```js
import app from "./src/app.js";
app.listen(5000);
```

### Nhiệm vụ

* Entry point
* Start server
* Không chứa business logic

---

## 🟦 `src/app.js`

```js
app.use("/api/products", productRoutes);
```

### Nhiệm vụ

* Khởi tạo Express
* Đăng ký middleware (cors, json)
* Mount routes
* Global error handler

---

## 🟦 `config/`

### `supabase.js`

```js
export const supabase = createClient(URL, KEY);
```

### Nhiệm vụ

* Kết nối Supabase
* Dùng chung cho toàn bộ service

---

## 🟦 `routes/` (API ENDPOINT)

📌 **Chỉ định nghĩa URL + HTTP method**

| File                   | Endpoint             | Chức năng        |
| ---------------------- | -------------------- | ---------------- |
| auth.routes.js         | `/api/auth`          | Login / Register |
| user.routes.js         | `/api/users`         | User profile     |
| product.routes.js      | `/api/products`      | Product API      |
| receipt.routes.js      | `/api/receipts`      | Order            |
| news.routes.js         | `/api/news`          | News             |
| subscription.routes.js | `/api/subscriptions` | Subscription     |

### Ví dụ `product.routes.js`

```js
router.get("/", ProductController.getAll);
```

❌ Không xử lý logic
❌ Không query DB

---

## 🟦 `controllers/` (ĐIỀU PHỐI)

📌 **Nhận request – validate – gọi service – trả response**

### Ví dụ `product.controller.js`

```js
async getAll(req, res) {
  const products = await ProductService.search(req.query);
  res.json(products);
}
```

Controller:

* Không query DB
* Không chứa business phức tạp
* Không xử lý token

---

## 🟦 `services/` (BUSINESS LOGIC)

📌 **Nơi xử lý logic chính + Supabase**

### Ví dụ `product.service.js`

```js
supabase
  .from("product")
  .select("*")
  .eq("ptypeid", ptypeId);
```

Service:

* Query Supabase
* Search / Filter / Sort
* Hash password
* Generate JWT

---

## 🟦 `repositories/` (DATA ACCESS – OPTIONAL)

📌 Dùng khi logic DB phức tạp

```js
AuthRepository.findUserByEmail(email);
```

Hiện tại:

* AuthRepository
* UserRepository

👉 Có thể bỏ nếu service đơn giản

---

## 🟦 `middlewares/`

### `auth.middleware.js`

```js
verifyToken
```

* Xác thực JWT
* Gán `req.user`

### `role.middleware.js`

```js
allowRoles("Admin")
```

* Phân quyền Admin / User

### `error.middleware.js`

* Xử lý lỗi tập trung

---

## 🟦 `utils/`

### `jwt.js`

* Helper cho JWT (sign / verify)
* Tránh lặp code

---

## 🟦 `tests/`

* Unit test service
* API test
* (sẽ mở rộng sau)

---

## 🔐 Authentication & Authorization Flow

### 🔹 Login

```
POST /api/auth/login
```

Flow:

```
Route → Controller → AuthService
→ Check password
→ Generate JWT
→ Return token
```

JWT payload:

```json
{
  "userId": 7,
  "role": "User",
  "email": "test@gmail.com"
}
```

---

### 🔹 Phân quyền Admin/User

```js
router.post(
  "/products",
  verifyToken,
  allowRoles("Admin"),
  ProductController.create
);
```

Frontend:

* Lưu token
* Gửi header:

```http
Authorization: Bearer <token>
```

---

## 🧑‍💻 Frontend sử dụng API như thế nào?

### Ví dụ Product

```js
fetch("/api/products?ptypeId=1")
```

### Login

```js
fetch("/api/auth/login", {
  method: "POST",
  body: JSON.stringify({ email, password })
});
```

### Gọi API cần quyền

```js
fetch("/api/products", {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});
```

---

## ✅ Tổng kết

✔ Kiến trúc rõ ràng
✔ Chuẩn backend thực tế
✔ Frontend dùng dễ
✔ Dễ mở rộng
✔ Không phụ thuộc Supabase trực tiếp

---
