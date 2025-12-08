# Mapping Routes to Files (Next.js App Router)

| URL tạo ra                                |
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
