# Kiến trúc dự án Farmily Fresh Produce

## Tổng quan

- Mục tiêu: Website bán nông sản xây trên Next.js (app router), quản lý tài liệu và quy trình trong thư mục `docs`, bằng chứng PA trong `pa`.
- Nhánh làm việc hiện tại: `develop`.

## Cấu trúc thư mục gốc

```
Farmily-Fresh-Produce-Website/
├─ code/                  # Mã nguồn ứng dụng
├─ docs/                  # Tài liệu dự án (quy ước, phân tích, quản lý)
├─ pa/                    # Portfolio/PA các tuần/bài
├─ README.md              # Hướng dẫn tổng quan dự án
```

## Thư mục `code/`

```
code/
├─ frontend/              # Ứng dụng Next.js (FE)
└─ SETUPINSTRUCTION.md    # Hướng dẫn thiết lập môi trường/code
```

### `code/frontend/`

```
frontend/
├─ public/                # Tài nguyên tĩnh (ảnh, icons); truy cập qua URL gốc
├─ src/                   # Mã nguồn ứng dụng
│  ├─ app/               # App Router: layout và các route pages
│  ├─ components/        # React components tái sử dụng
│  └─ style/             # CSS global/module cho UI
├─ next.config.ts        # Cấu hình Next.js
├─ eslint.config.mjs     # Cấu hình ESLint
├─ postcss.config.mjs    # Cấu hình PostCSS/Tailwind (nếu dùng)
├─ package.json          # Dependency và scripts
├─ tsconfig.json         # Cấu hình TypeScript
└─ README.md             # Hướng dẫn chạy FE
```

- `public/`: đặt ảnh như `public/images/logo.png`, dùng đường dẫn `/images/logo.png` trong JSX.
- `src/app/`: chứa `layout.tsx`, `page.tsx` và các route con (ví dụ `product/page.tsx`, `news/new-detail/page.tsx`).
- `src/components/`: ví dụ `Header.jsx`, `ProductDisplay.jsx` — không tự tạo route, chỉ dùng trong pages.
- `src/style/`: ví dụ `globals.css`, `header.css` — CSS global nên import trong `src/app/layout.tsx`.

#### Mô tả chi tiết thư mục `src/`

```
src/
├─ app/                # App Router: định nghĩa route, layout, metadata
│  ├─ layout.tsx       # Root layout: import CSS global, fonts, Header/Footer
│  ├─ page.tsx         # Trang gốc "/"
│  ├─ login/
│  │  └─ page.tsx      # Route "/login"
│  ├─ product/
│  │  ├─ page.tsx      # Route "/product"
│  │  └─ product-detail/
│  │     └─ page.tsx   # Route "/product/product-detail"
│  ├─ news/
│  │  ├─ page.tsx      # Route "/news"
│  │  └─ new-detail/
│  │     └─ page.tsx   # Route "/news/new-detail"
│  ├─ account/
│  │  └─ page.tsx      # Route "/account"
│  ├─ receipt/
│  │  └─ page.tsx      # Route "/receipt"
│  └─ subscription/
│     └─ page.tsx      # Route "/subscription"
│
├─ components/         # Thành phần UI tái sử dụng (Client Components)
│  ├─ Header.jsx       # Header: tìm kiếm, logo, tiện ích người dùng, dropdown
│  ├─ ProductDisplay.jsx
│  ├─ QuantityStepper.jsx
│  ├─ NewsFrame.jsx
│  ├─ PageNumber.jsx
│  ├─ Devider.jsx
│  ├─ SectionTextDecor.jsx
│  ├─ account/         # (placeholder) thành phần theo domain account
│  ├─ contact/         # (placeholder) thành phần theo domain contact
│  ├─ home/            # (placeholder) thành phần theo domain home
│  ├─ login/           # (placeholder) thành phần theo domain login
│  ├─ news/            # (placeholder) thành phần theo domain news
│  ├─ product/         # (placeholder) thành phần theo domain product
│  ├─ receipt/         # (placeholder) thành phần theo domain receipt
│  ├─ register/        # (placeholder) thành phần theo domain register
│  └─ subscription/    # (placeholder) thành phần theo domain subscription
│
└─ style/              # CSS toàn cục hoặc theo component
  ├─ globals.css      # CSS toàn cục (được import tại app/layout.tsx)
  ├─ Header.css       # Style cho Header (nên import ở layout để áp dụng global)
  ├─ Footer.css
  ├─ Devider.css
  ├─ NewsFrame.css
  ├─ PageNumber.css
  ├─ ProductDisplay.css
  ├─ QuantityStepper.css
  ├─ SectionTextDecor.css
  ├─ account/         # (placeholder) style theo domain account
  ├─ contact/         # (placeholder) style theo domain contact
  ├─ home/            # (placeholder) style theo domain home
  ├─ login/           # (placeholder) style theo domain login
  ├─ news/            # (placeholder) style theo domain news
  ├─ product/         # (placeholder) style theo domain product
  ├─ receipt/         # (placeholder) style theo domain receipt
  ├─ register/        # (placeholder) style theo domain register
  └─ subscription/    # (placeholder) style theo domain subscription
```

- `app/`: mỗi thư mục con có `page.tsx` tạo ra một route; `layout.tsx` là root layout, bao bọc tất cả route và không reload khi điều hướng.

  - `login/`: màn hình đăng nhập.
  - `product/`: danh sách sản phẩm.
    - `product-detail/`: chi tiết sản phẩm cố định theo thiết kế hiện tại.
  - `news/`: danh sách bài viết/tin tức.
    - `new-detail/`: chi tiết bài viết.
  - `account/`: trang tài khoản người dùng.
  - `receipt/`: phiếu/hoá đơn.
  - `subscription/`: gói đăng ký.

- `components/`: chứa các React client components tái sử dụng; không tự tạo route, thường được import vào các `page.tsx`.

  - `Header.jsx`: thanh đầu trang gồm logo, thanh tìm kiếm, icon người dùng, menu dropdown.
  - `ProductDisplay.jsx`: hiển thị thông tin sản phẩm, dùng trong trang `product` hoặc khối sản phẩm.

- `style/`: chứa CSS phục vụ giao diện.
  - `globals.css`: stylesheet toàn cục, import tại `app/layout.tsx`.
  - `header.css`: stylesheet cho thành phần Header; khuyến nghị import tại `layout.tsx` nếu cần áp dụng toàn site.
  - `ProductDisplay.css`: stylesheet cho thành phần ProductDisplay.

Gợi ý mở rộng:

- Có thể chuyển một số stylesheet sang CSS Modules (ví dụ `Header.module.css`) để tránh xung đột toàn cục.
- Với chi tiết động (ví dụ sản phẩm theo `id`), cân nhắc dùng dynamic routes: `src/app/product/[id]/page.tsx`.

## Thư mục `docs/`

```
docs/
├─ analysis and design/   # Phân tích & thiết kế: mapping routes, Postman collections
│  ├─ mapping.md          # Ánh xạ file → URL trong App Router, cơ chế chuyển trang
│  └─ postmanCollection/  # Bộ sưu tập API (nếu có backend)
├─ management/            # Quản lý: hướng dẫn Git, kiến trúc
│  ├─ Github.md           # Quy trình làm việc Git (branches, merge, xử lý conflict)
│  └─ architecture.md     # (File này) Mô tả cấu trúc dự án
├─ requirements/          # Yêu cầu dự án (đặc tả, user stories)
├─ test/                  # Kế hoạch/kịch bản test
└─ coding_convention.md   # Quy ước code: naming, CSS/JS/React, Git commits
```

- `analysis and design/`: tập trung vào mối quan hệ cấu trúc → URL, và tài liệu hỗ trợ phân tích.
- `management/`: quy trình làm việc nhóm, guideline Git, overview kiến trúc.
- `requirements/`: tài liệu yêu cầu nghiệp vụ/kỹ thuật.
- `test/`: viết kế hoạch test, có thể đính kèm kết quả chạy.
- `coding_convention.md`: chuẩn hóa cách viết mã giữa các thành viên.

## Thư mục `pa/`

```
pa/
├─ pa0/
├─ pa1/
├─ pa2/
│  └─ Group06/
│     ├─ Evidence-.../    # Bằng chứng công việc
│     └─ Weekly Report/   # Báo cáo tuần
├─ pa3/
├─ pa4/
└─ pa5/
```

- Lưu trữ hồ sơ/bằng chứng tiến độ theo kỳ (pa0…pa5), nhóm, ngày, báo cáo tuần.

## Luồng phát triển tiêu chuẩn (tóm tắt)

- Làm việc trên nhánh tính năng: `feature/...` → tạo PR/merge vào `develop` → hợp nhất vào `main` khi ổn định.
- Trước khi merge: `git checkout develop`; `git pull`; `git merge feature/<name>`; xử lý conflict; `git push`.

## Gợi ý bổ sung

- Backend: nếu bổ sung sau này, tạo `code/backend/` với cấu trúc `src`, `routes`, `controllers`, `services`.
- CI/CD: thêm workflow trong `.github/workflows/` để lint, build, test tự động.
- Docs: thêm mục lục ở README tổng cho liên kết nhanh vào từng tài liệu.
