# 🚀 HƯỚNG DẪN ĐẨY CODE LÊN GITHUB

## 📂 Trường hợp 1: ĐÃ CÓ PROJECT LOCAL VÀ **KHÔNG** TẠO README TRÊN GITHUB

### 🔹 Bước 1: Khởi tạo Git trong project

```bash
cd duong_dan_toi_du_an
git init
git add .
git commit -m "Initial commit"
```

### 🔹 Bước 2: Tạo repository trên GitHub

1. Vào [https://github.com](https://github.com)
2. Nhấn **New Repository**
3. Nhập tên (VD: `my-project`)
4. **KHÔNG tick “Add README file”**
5. Nhấn **Create repository**

### 🔹 Bước 3: Kết nối với GitHub

Sao chép lệnh GitHub cung cấp (ví dụ):

```bash
git remote add origin https://github.com/<username>/<repo-name>.git
git branch -M main
git push -u origin main
```

✅ **Kết quả:** Code local của bạn được đẩy lên GitHub (có thể thấy toàn bộ file trên trang repo).

---

## 📄 Trường hợp 2: ĐÃ CÓ PROJECT LOCAL VÀ **CÓ** TẠO README TRÊN GITHUB

### 🔹 Vấn đề

Repo GitHub có sẵn file `README.md`, trong khi project local chưa có Git.  
Nếu bạn `push` ngay → sẽ bị lỗi “non-fast-forward” do khác lịch sử commit.

### 🔹 Cách làm đúng

1. Khởi tạo Git trong project local:

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/<username>/<repo-name>.git
   ```

2. **Kéo README từ GitHub về trước** để hợp nhất:

   ```bash
   git pull origin main --rebase
   ```

3. Sau đó mới **đẩy code lên lại**:
   ```bash
   git push -u origin main
   ```

> ⚠️ Nếu muốn **ghi đè toàn bộ code local lên GitHub**, dùng lệnh sau (cẩn thận!):
>
> ```bash
> git push -u origin main --force
> ```

✅ **Kết quả:** Repo GitHub có README.md và code của bạn được cập nhật đầy đủ.

---

## 🌐 Trường hợp 3: **CLONE** PROJECT CÓ SẴN TRÊN GITHUB VỀ LOCAL

### 🔹 Bước 1: Clone repo

```bash
git clone https://github.com/<username>/<repo-name>.git
cd <repo-name>
```

### 🔹 Bước 2: Chỉnh sửa, thêm file

Làm việc bình thường, sau đó:

```bash
git add .
git commit -m "Cập nhật dự án"
git push
```

> 💡 Nếu GitHub repo có nhánh `main`, mọi thao tác sẽ mặc định thực hiện trên `main`.

✅ **Kết quả:** Code bạn sửa trên máy được cập nhật lên GitHub repo gốc.

---

## ⚙️ Lệnh Git cơ bản (áp dụng cho cả 3 trường hợp)

| Mục đích                    | Lệnh                            |
| --------------------------- | ------------------------------- |
| Kiểm tra trạng thái         | `git status`                    |
| Thêm file mới/chỉnh sửa     | `git add .`                     |
| Tạo commit mới              | `git commit -m "message"`       |
| Đẩy code lên GitHub         | `git push`                      |
| Kéo code mới nhất từ GitHub | `git pull origin main --rebase` |
| Kiểm tra remote             | `git remote -v`                 |

---

## ✅ Quy trình nhanh nhất cập nhật code lên GitHub

```bash
git add .
git commit -m "Cập nhật dự án"
git pull origin main --rebase
git push -u origin main
```

---

## 🧠 Ghi nhớ

- `origin`: tên mặc định của repo GitHub
- `main`: nhánh chính (thay cho “master”)
- `--rebase`: giữ lịch sử commit sạch sẽ
- `--force`: ghi đè toàn bộ code (chỉ dùng khi thật cần)

---

# 🧾 HƯỚNG DẪN VỀ NHÁNH (Branches)

## 1) Xóa nhánh local

- Xóa an toàn (chỉ khi đã merge):

```powershell
git branch -d <branch>
```

- Xóa cưỡng chế (dù chưa merge):

```powershell
git branch -D <branch>
```

## 2) Xóa nhánh remote trên GitHub

- Cách mới (khuyến nghị):

```powershell
git push origin --delete <branch>
```

- Dọn ref remote đã xóa:

```powershell
git fetch -p
```

## 3) Lấy (checkout) nhánh remote về local

Trường hợp local chưa có nhánh:

```powershell
git fetch origin
git checkout -b <branch> origin/<branch>
```

Hoặc để Git tự tạo tracking branch:

```powershell
git checkout <branch>
```

Hoặc dùng `git switch`:

```powershell
git switch -c <branch> origin/<branch>
```

## 4) Cập nhật nhánh local từ remote

```powershell
git checkout <branch>
git pull
```

## 5) Tạo nhánh (các cách thông dụng)

- Tạo nhánh mới (không chuyển):

```powershell
git branch <ten-nhanh>
# Ví dụ:
git branch feature/login
```

- Tạo nhánh mới và chuyển sang nhánh đó (thường dùng):

```powershell
git checkout -b <ten-nhanh>
# hoặc
git switch -c <ten-nhanh>

#Ví dụ:
git checkout -b lab03_syscall
```

- Tạo nhánh mới từ một nhánh khác (ví dụ từ `main`):

```powershell
git checkout -b <ten-nhanh> main

#Ví dụ:
git checkout -b fix-bug main
```

- Sau khi viết code xong, push lên bằng lệnh:

```powershell
git push -u origin <branch>
```

### Quy tắc & ví dụ(Tạo nhánh)

- Nhánh mới được tạo từ commit hiện tại của nhánh bạn đang đứng.
- Không tạo nhánh rỗng trừ khi cần (orphan branch).

Ví dụ:

```powershell
# Nếu đang ở main
git checkout main
git checkout -b lab02_tracing
# lab02_tracing sẽ copy code từ main tại thời điểm đó

# Nếu đang ở syscall
git checkout syscall
git checkout -b lab02_tracing
# lab02_tracing sẽ dựa trên syscall

# Nếu muốn chắc chắn tạo từ main
git checkout -b lab02_tracing main
```

### Tóm tắt nhanh

- `git checkout -b newBranch` → tạo từ nhánh đang đứng
- `git checkout -b newBranch main` → tạo từ `main`

---

# CÁCH MERGE CODE (Git/GitHub)

## Quy trình merge tiêu chuẩn

### Bước 1: Chuyển sang branch đích

- Bạn muốn merge branch B vào branch A → checkout branch A.
- Ví dụ merge vào `develop`:

```powershell
git checkout develop
```

### Bước 2: Kéo code mới nhất từ remote

- Luôn thực hiện để tránh conflict. Việc này nhằm mục đích đảm bảo bạn luôn có code mới nhất từ github. Vì lỡ đâu lúc bạn ngủ thì your temmate đã push code mới lên rồi, hẹ hẹ:

```powershell
git pull
```

### Bước 3: Merge branch nguồn

- Bây giờ bắt đầu merge branch B vào A.
- Ví dụ merge `feature/header` vào `develop`:

```powershell
git merge feature/header
```

## Hai trường hợp khi merge

### TH1: Không có conflict

- Git tự merge xong → mở editor (Vim) để xác nhận commit message.
- Thao tác xác nhận:

```text
nhấn phím `Esc`
gõ :wq
git push ->  Đẩy code lên remote sau khi merge
```

→ Merge hoàn tất.

- Nếu bạn không muốn merge nữa:

```text
nhấn phím `Esc`
gõ :q!
```

Khi này bạn sẽ đóng cửa sổ Vim, chưa thực sự hủy merge. Để hủy merge:

```text
git merge --abort
```

### TH2: Có conflict

- Git báo:

```text
CONFLICT (content): Merge conflict in ...
Automatic merge failed; fix conflicts and then commit the result.
```

#### Cách xử lý

**1. Mở file bị conflict. Git sẽ đánh dấu khu vực xung đột:**

```text
<<<<<<< HEAD
(code từ branch hiện tại - develop)
=======
(code từ branch feature/header)
>>>>>>> feature/header
```

**2. Chọn cách giải quyết (một trong ba):**

- Chọn code của `develop`: xóa phần sau `=======` và `>>>>>>> feature/header`.
- Chọn code của `feature/header`: xóa phần trước `=======` và `<<<<<<< HEAD`.
- Giữ cả hai: tự chỉnh lại nội dung cho phù hợp.

**3. Xóa toàn bộ dấu conflict (phải sạch hết):**

```text
<<<<<<<
=======
>>>>>>>
```

Trong Vim, xác nhận bằng nhấn `Esc` và gõ `:wq`.

**4. Add lại file và commit hoàn tất merge:**

```powershell
git add .
git commit
git push ->  Đẩy code lên remote sau khi merge
```

## Huỷ merge nếu làm sai

```powershell
git merge --abort
```

- Trạng thái git sẽ trở về như trước khi merge.
