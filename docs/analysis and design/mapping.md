# Mapping Routes to Files (Next.js App Router)

| File (đường dẫn)                          | URL tạo ra                |
| ----------------------------------------- | ------------------------- |
| `src/app/home/page.tsx`                   | `/home`                   |
| `src/app/login/page.tsx`                  | `/login`                  |
| `src/app/register/page.tsx`               | `/register`               |
| `src/app/contact/page.tsx`                | `/contact`                |
| `src/app/product/page.tsx`                | `/product`                |
| `src/app/product/product-detail/page.tsx` | `/product/product-detail` |
| `src/app/news/page.tsx`                   | `/news`                   |
| `src/app/news/new-detail/page.tsx`        | `/news/new-detail`        |
| `src/app/account/page.tsx`                | `/account`                |
| `src/app/receipt/page.tsx`                | `/receipt`                |
| `src/app/subscription/page.tsx`           | `/subscription`           |

## 1. `page.tsx` là Route

- Nếu file tên `page.tsx` → Next.js hiểu đây là một trang có URL riêng.
- Ví dụ:

```
src/app/login/page.tsx    → /login
src/app/product/page.tsx  → /product
src/app/news/page.tsx     → /news
```

- Bắt buộc phải là `page.tsx` (hoặc `page.jsx`). Nếu đặt tên khác, Next.js không xem đó là route.

## 2. File khác chỉ là Component (không phải Route)

- Ví dụ:

```
src/app/login/Login.tsx
src/app/product/ProductCard.tsx
src/app/news/Detail.tsx
```

- Những file này:
  - Không tự tạo URL
  - Không thể truy cập trực tiếp trên browser
  - Chỉ là component để import vào `page.tsx`

## 3. Cơ chế chuyển trang (App Router)

Mỗi lần chuyển trang, Next.js sẽ:

- Đọc URL bạn vừa chuyển đến
- Xác định folder tương ứng
- Tìm file `page.tsx` của route đó
- Render `layout.tsx`
- Gắn nội dung `page.tsx` vào `{children}` của layout

Kết quả giống như:

```
layout.tsx
└── page.tsx (tương ứng với URL)
```

### **Ví dụ chuyển trang**

Giả sử bạn đang ở `/` → `app/page.tsx`. Bạn nhấn vào liên kết đến `/product`.

Next.js sẽ thực hiện theo thứ tự:

1. Nhận URL: `/product`
2. Khớp với folder: `app/product/page.tsx`
3. Render layout `app/layout.tsx`
4. Gắn nội dung `product/page.tsx` vào `{children}` trong layout

Ví dụ layout:

```html
<body>
  <header />
  {children}
  <footer />
</body>
```

Sau khi gắn nội dung page:

```html
<body>
  <header />
  (nội dung của product/page.tsx)
  <footer />
</body>
```

### **Lưu ý quan trọng**

- Layout không reload lại khi chuyển trang.
- Chỉ `page.tsx` thay đổi; `Header`, `Footer` không nhấp nháy.
- Layout giữ nguyên state (nếu là client layout) → hiệu suất tốt hơn React Router.

### **Mô hình tổng quát**

```text
app/
 ├─ layout.tsx     (root layout – KHÔNG đổi khi chuyển trang)
 ├─ page.tsx       (route "/")
 ├─ login/
 │   └─ page.tsx   (route "/login")
 ├─ product/
 │   ├─ page.tsx   (route "/product")
 │   └─ [id]/
 │       └─ page.tsx  (route "/product/123")
```

Mỗi lần chuyển URL:

- Layout giữ nguyên
- `page.tsx` thay đổi
- Next.js tự gắn `page.tsx` vào `{children}` (không cần gọi thủ công)
