# Test case: màn hình đăng nhập

Kịch bản để AI kiểm thử trên trình duyệt thật bằng Playwright.

## Thông tin chung

- **URL:** `http://localhost:5173/login` (chạy `npm run dev` trước; nếu Vite báo cổng khác thì dùng cổng đó)
- **Tài khoản đúng:** `duyanh22211` / `duyanh123`

| Phần tử              | Cách tìm                            |
| -------------------- | ----------------------------------- |
| Ô username           | nhãn "Your Name"                    |
| Ô mật khẩu           | nhãn "Your password"                |
| Nút đăng nhập        | nút "Login"                         |
| Nút hiện/ẩn mật khẩu | nút "Hiện mật khẩu" / "Ẩn mật khẩu" |

## Quy tắc

1. Trước mỗi ca: xóa `userName` trong localStorage, rồi mở lại `/login`.
2. Thông báo của app là hộp thoại `alert`: ghi lại nội dung rồi đóng.
3. So kết quả thực tế với **từng** ý trong phần mong đợi. Sai một ý là FAIL.
4. Không ghi PASS nếu chưa kiểm chứng. Không thực hiện được bước nào (ví dụ thiếu phần tử) thì ghi FAIL và nêu lý do.
5. Chụp màn hình khi FAIL.
6. Kiểm tra Console Error ở mỗi ca.
7. Không sửa source code.

## Các ca kiểm thử

### TC01: Bỏ trống tất cả

- **Bước:** để trống cả hai ô, bấm "Login".
- **Mong đợi:**
  - Form không được gửi, không có `alert`.
  - Trình duyệt báo có ô bắt buộc chưa nhập.
  - Vẫn ở `/login`, localStorage không có `userName`.

### TC02: Thiếu username

- **Bước:** để trống username, nhập mật khẩu `duyanh123`, bấm "Login".
- **Mong đợi:**
  - Form không được gửi, không có `alert`.
  - Ô username báo bắt buộc nhập.
  - Vẫn ở `/login`, localStorage không có `userName`.

### TC03: Thiếu password

- **Bước:** nhập username `duyanh22211`, để trống mật khẩu, bấm "Login".
- **Mong đợi:**
  - Form không được gửi, không có `alert`.
  - Ô mật khẩu báo bắt buộc nhập.
  - Vẫn ở `/login`, localStorage không có `userName`.

### TC04: Sai mật khẩu

- **Bước:** nhập username `duyanh22211`, mật khẩu `saimatkhau`, bấm "Login".
- **Mong đợi:**
  - `alert` "Tài khoản hoặc mật khẩu không chính xác".
  - Vẫn ở `/login`, localStorage không có `userName`.

### TC05: Đúng tài khoản

- **Bước:** nhập username `duyanh22211`, mật khẩu `duyanh123`, bấm "Login".
- **Mong đợi:**
  - `alert` "Đăng nhập thành công".
  - localStorage có `userName` = `duyanh22211`.

### TC06: Ẩn/hiện mật khẩu

- **Bước:** nhập mật khẩu `duyanh123`, bấm "Hiện mật khẩu", rồi bấm "Ẩn mật khẩu".
- **Mong đợi:**
  - Ban đầu mật khẩu bị che (`type="password"`).
  - Sau lần bấm thứ nhất, mật khẩu hiện rõ (`type="text"`).
  - Sau lần bấm thứ hai, mật khẩu bị che lại.
  - Nội dung đã nhập không đổi, form không bị gửi.

### TC07: Chuyển đến /dashboard

- **Bước:** đăng nhập đúng như TC05, đóng `alert`. Sau đó mở lại `/login`.
- **Mong đợi:**
  - Sau đăng nhập, URL là `/dashboard`; header hiện `duyanh22211` và nút "Đăng xuất".
  - Khi mở lại `/login`, app tự chuyển đến `/dashboard`.

## Mẫu báo cáo

| Ca                              | Kết quả | Thực tế | Console Error |
| ------------------------------- | ------- | ------- | ------------- |
| TC01 Bỏ trống tất cả            |         |         |               |
| TC02 Thiếu username             |         |         |               |
| TC03 Thiếu password             |         |         |               |
| TC04 Sai mật khẩu               |         |         |               |
| TC05 Đúng tài khoản             |         |         |               |
| TC06 Ẩn/hiện mật khẩu           |         |         |               |
| TC07 Chuyển đến /dashboard      |         |         |               |

Tổng: 7 ca, … PASS, … FAIL
