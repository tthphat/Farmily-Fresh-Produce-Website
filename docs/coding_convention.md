# CODING CONVENTION -- WEBSITE PROJECT

## 1. Cấu trúc dự án (Project Structure)

### FRONTEND FOLDER STRUCTURE
```
frontend/
├── public/
│   └── images/
│       ├── account/
│       │   ├── favorite/
│       │   └── history/
│       ├── contact/
│       ├── home/
│       ├── login/
│       ├── news/
│       │   └── new-detail/
│       ├── product/
│       │   └── product-detail/
│       ├── receipt/
│       ├── register/
│       └── subscription/
│
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   ├── page.tsx
    │   ├── account/
    │   │   ├── favorite/
    │   │   └── history/
    │   ├── contact/
    │   ├── home/
    │   ├── login/
    │   ├── news/
    │   │   └── new-detail/
    │   ├── product/
    │   │   └── product-detail/
    │   ├── receipt/
    │   ├── register/
    │   └── subscription/
    │
    ├── components/
    │   ├── account/
    │   │   ├── favorite/
    │   │   └── history/
    │   ├── contact/
    │   ├── home/
    │   ├── login/
    │   ├── news/
    │   │   └── new-detail/
    │   ├── product/
    │   │   └── product-detail/
    │   ├── receipt/
    │   ├── register/
    │   └── subscription/
    │
    └── style/
        ├── account/
        │   ├── favorite/
        │   └── history/
        ├── contact/
        ├── home/
        ├── login/
        ├── news/
        │   └── new-detail/
        ├── product/
        │   └── product-detail/
        ├── receipt/
        ├── register/
        └── subscription/
```

## 2. Quy tắc đặt tên (Naming Convention)

### 2.1 Biến và hàm

- **Quy tắc**: `camelCase` và tên rõ nghĩa
- **Ví dụ**:
  - `const maxItems = 20;`
  - `function calculateTotalPrice(cartItems) { ... }`

### 2.2 Class CSS

- **Quy tắc**: `kebab-case`
- **Ví dụ**:
  - `<div class="product-card">...` (CSS: `.product-card { ... }`)

### 2.3 Component React

- **Quy tắc**: `PascalCase`
- **Ví dụ**:
  - `ProductCard.jsx`, component `ProductCard`

### 2.4 Tên file

- **Component**: `PascalCase.jsx`(javascript) hoặc `PascalCase.tsx`(typescript)
- **CSS**: `kebab-case.css` hoặc `PascalCase.module.css` (nếu dùng CSS Modules)
- **Utils**: `camelCase.js` hoặc `camelCase.ts`

## 3. Quy tắc HTML

- Dùng thẻ semantic: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Luôn có `alt` cho ảnh, dùng `aria-*` khi cần hỗ trợ a11y, hỗ trợ trình đọc màn hình(screen-reader).
- **Ví dụ**:

```
<article class="news-item">
    <h2>Tiêu đề bài viết</h2>
    <img src="/images/news/1.jpg" alt="Mô tả ảnh" />
    <p>Đoạn mô tả...</p>
</article>
```

## 4. Quy tắc CSS / Tailwind

### Thứ tự thuộc tính (trong một block):

1. Layout (display, position, top/left, z-index)
2. Box model (width, height, padding, margin, border)
3. Typography (font-size, line-height, text-align)
4. Visual (background, color, box-shadow)
5. Animation / transition

- Không dùng `!important` trừ khi thật sự cần (kèm comment giải thích)
- **Ví dụ CSS**:

```css
.product-card {
  display: flex; /* layout */
  width: 300px; /* box model */
  padding: 16px;
  font-size: 14px; /* typography */
  color: #333; /* visual */
  transition: box-shadow 0.2s; /* animation */
}
```

## 5. JavaScript

- Luôn dùng `const` / `let` (không dùng `var`)
- So sánh dùng `===` / `!==` thay vì `==` / `!=`. Để đảm bảo so sánh chặt chẽ.
    - **VD:**
        ```js
        let a = 123;
        let b = "123";
        if(a == b){
            console.log("a = b");
        }
        // kết quả sẽ là a = b. Vì trong js == nó chỉ so sánh giá trị, === mới so sánh thêm data type(nghiêm ngặt) 
        ```
- Kết thúc câu lệnh với `;` theo style chung của dự án (hoặc theo Prettier)

### Comment

```js
// Một dòng
/*
    Nhiều dòng
*/
```

### Ví dụ ngắn

```js
const TAX_RATE = 0.1;

function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

if (calculateTotal(cart) === 0) {
  // xử lý
}
```

## 6. React Convention

- Thứ tự trong file component: imports → hooks (khởi tạo useState, useEffect) → helper functions(fetch, handle,...) → render/return(JSX)
- Component chỉ làm một nhiệm vụ (single responsibility)
- Tách logic phức tạp vào custom hooks hoặc utils

### Ví dụ component (functional)

```jsx
// ProductCard.jsx
import React from "react";

function ProductCard({ product }) {
  const { name, price } = product;

  return (
    <article className="product-card">
      <h3>{name}</h3>
      <p>{price}₫</p>
    </article>
  );
}

export default ProductCard;
```

### Ví dụ custom hook

```js
// useCart.js
import { useState } from "react";

export function useCart() {
  const [items, setItems] = useState([]);
  const add = (item) => setItems((prev) => [...prev, item]);
  return { items, add };
}
```

## 7. Backend Convention

- API theo RESTful: rõ ràng route, method, status code
- Tách layers: controller → service → repository
- Trả status code phù hợp (200, 201, 400, 401, 404, 500)

## 8. Git Convention

### Branch name

- Format: `<type>/<short-description>`
- `type` có thể là `feature`, `bugfix`, `hotfix`, `chore`, `refactor`
- **Ví dụ**:
  - `feature/login-page`
  - `bugfix/header-layout`

### Commit message chuẩn (conventional commits)

- Format: `<type>(scope?): description`
- `type`: `feat`, `fix`, `chore`, `docs`, `refactor`, `test`, `style`
- **Ví dụ**:
  - `feat(auth): add login with google`
  - `fix(cart): correct total price calculation`

## 9. Comment Convention

- Dùng tag: `TODO`, `FIXME`, `NOTE` khi cần chú thích
- **Ví dụ**:

```js
// TODO: handle edge case when product.stock === 0
// FIXME: có lỗi khi currency = 'USD'
```

## 10. Code Review Rules

- Không push code lỗi hoặc build fail
- PR phải có mô tả rõ ràng, link ticket (nếu có)
- Ít nhất 1 reviewer trước khi merge
- Không merge trực tiếp vào `main`; dùng pull request và CI pass

## 11. Tools

- Prettier: format code
- ESLint: lint JS/TS
- Stylelint: lint CSS
- Husky: pre-commit hooks (chạy lint, tests)

---

