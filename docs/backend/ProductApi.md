```markdown
# 📦 PRODUCT MODULE – BACKEND FLOW DOCUMENTATION
**Project:** Farmily Fresh Produce Website  
**Backend:** Express.js + Supabase  
**Architecture:** 3-Layer (Route → Controller → Service)

---

## 1️⃣ MỤC TIÊU

Xây dựng **API lấy danh sách Product từ database (Supabase PostgreSQL)**  
để **Frontend (Next.js)** có thể gọi và hiển thị sản phẩm.

---

## 2️⃣ TỔNG QUAN LUỒNG HOẠT ĐỘNG (HIGH-LEVEL FLOW)

```

Frontend (Next.js)
│
│  HTTP GET /api/products
▼
Backend - Express
│
▼
Routes (product.routes.js)
│
▼
Controller (product.controller.js)
│
▼
Service (product.service.js)
│
▼
Supabase Client
│
▼
PostgreSQL Database

```

---

## 3️⃣ CẤU TRÚC THƯ MỤC PRODUCT MODULE

```

backend/src/
├── routes/
│   └── product.routes.js
├── controllers/
│   └── product.controller.js
├── services/
│   └── product.service.js
├── config/
│   └── supabase.js
├── middlewares/
│   └── auth.middleware.js

````

---

## 4️⃣ CHI TIẾT TỪNG LAYER

---

## 4.1 📌 Route Layer
📁 `src/routes/product.routes.js`

### 🎯 Nhiệm vụ
- Định nghĩa **endpoint (URL)**
- Gắn middleware (auth, role)
- Chuyển request đến Controller

### 📄 Ví dụ
```js
import express from "express";
import { ProductController } from "../controllers/product.controller.js";

const router = express.Router();

// Public API
router.get("/", ProductController.getAll);
router.get("/:id", ProductController.getById);

export default router;
````

### 📥 Nhận

* HTTP request từ frontend

### 📤 Gửi

* Gọi hàm trong Controller

---

## 4.2 📌 Controller Layer

📁 `src/controllers/product.controller.js`

### 🎯 Nhiệm vụ

* Nhận request từ Route
* Validate dữ liệu (nếu cần)
* Gọi Service
* Trả JSON response cho frontend

### 📄 Ví dụ

```js
import { ProductService } from "../services/product.service.js";

export const ProductController = {
  async getAll(req, res, next) {
    try {
      const products = await ProductService.getAll();
      res.json(products);
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const product = await ProductService.getById(id);
      res.json(product);
    } catch (err) {
      next(err);
    }
  },
};
```

### 📥 Nhận

* Request object (`req`)
* Params (`req.params.id`)

### 📤 Gửi

* JSON data cho frontend

---

## 4.3 📌 Service Layer

📁 `src/services/product.service.js`

### 🎯 Nhiệm vụ

* Chứa **business logic**
* Kết nối Supabase
* Truy vấn database
* Không liên quan HTTP

### 📄 Ví dụ

```js
import { supabase } from "../config/supabase.js";

export const ProductService = {
  async getAll() {
    const { data, error } = await supabase
      .from("product")
      .select("*")
      .eq("state", 1);

    if (error) throw error;
    return data;
  },

  async getById(id) {
    const { data, error } = await supabase
      .from("product")
      .select("*")
      .eq("productid", id)
      .single();

    if (error) throw error;
    return data;
  },
};
```

### 📥 Nhận

* Tham số logic (id, filter…)

### 📤 Gửi

* Dữ liệu thuần (Array / Object)

---

## 4.4 📌 Supabase Config

📁 `src/config/supabase.js`

### 🎯 Nhiệm vụ

* Tạo Supabase client
* Dùng chung toàn backend

### 📄 Ví dụ

```js
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);
```

---

## 5️⃣ LUỒNG HOẠT ĐỘNG CHI TIẾT (STEP-BY-STEP)

### 🔹 Bước 1: Frontend gọi API

```ts
fetch("http://localhost:5000/api/products")
```

---

### 🔹 Bước 2: Express nhận request

```
GET /api/products
```

---

### 🔹 Bước 3: Route xử lý

```js
router.get("/", ProductController.getAll);
```

---

### 🔹 Bước 4: Controller gọi Service

```js
const products = await ProductService.getAll();
```

---

### 🔹 Bước 5: Service truy vấn Supabase

```sql
SELECT * FROM product WHERE state = 1;
```

---

### 🔹 Bước 6: Trả dữ liệu về Frontend

```json
[
  {
    "productid": 1,
    "productname": "Apple",
    "priceperunit": 20000
  }
]
```

---

## 6️⃣ LÝ DO TÁCH 3 LAYER

| Layer      | Lý do                  |
| ---------- | ---------------------- |
| Route      | Dễ quản lý URL         |
| Controller | Dễ validate & response |
| Service    | Tái sử dụng & test     |

👉 **Chuẩn kiến trúc đồ án / thực tế công ty**

---

## 7️⃣ FRONTEND SẼ DÙNG NHƯ THẾ NÀO

```ts
// services/productApi.ts
export async function getProducts() {
  const res = await fetch("/api/products");
  return res.json();
}
```

---

## 8️⃣ TỔNG KẾT

✔ Backend đã cung cấp API
✔ Frontend chỉ cần gọi API
✔ Database tách biệt hoàn toàn
✔ Dễ mở rộng (filter, paging, search)

