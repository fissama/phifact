# Nối tài khoản với Supabase

Khi `game/config.js` đã điền, người chơi phải đăng nhập, game tải xong tiến trình rồi mới mở đình. Khi còn trống, game vào thẳng và chỉ lưu trong trình duyệt.

## Thử ngay trên máy, chưa cần Supabase
```
npm install
npm run thu
```
Mở http://localhost:8787. Đây là máy chủ giả, dữ liệu mất khi tắt. Thêm `-- --xac-nhan` để thử luồng xác nhận email, liên kết trong thư được in ra cửa sổ lệnh.

## Nối Supabase thật
1. Tạo dự án mới ở https://supabase.com, vùng Singapore.
2. Mở SQL Editor, dán toàn bộ `supabase/schema.sql`, bấm Run.
3. Trong phần Authentication:
   - Đặt mật khẩu tối thiểu 8 ký tự.
   - URL Configuration: đặt Site URL và Redirect URLs là địa chỉ web của game. Khi chạy trên máy thì thêm `http://localhost:8080/`.
4. Lấy Project URL và publishable key, điền vào `game/config.js`. Không dùng secret key hay service_role key.
5. Trước khi mời người khác chơi: cài SMTP riêng. Email có sẵn của Supabase chỉ gửi cho thành viên dự án, 2 thư mỗi giờ. Nếu chỉ tự thử, có thể tạm tắt xác nhận email.

Gói miễn phí tạm dừng sau 1 tuần không hoạt động và không có sao lưu tự động.

## File liên quan
| File | Vai trò |
|---|---|
| `game/save.js` | Ô lưu, kiểm tra, chuyển đổi phiên bản, dự phòng |
| `game/sync.js` | Đồng bộ và xử lý xung đột |
| `game/account.js` | Màn hình tài khoản, nối Supabase |
| `supabase/schema.sql` | Bảng, quyền và hàm trên server |

**Khi đổi cấu trúc bản lưu:** tăng `VER` và thêm hàm vào `MIG` trong `game/save.js`, sửa `fresh()` trong `game/app.js` cho khớp. Trường mới chỉ thêm vào thì không cần tăng `VER`. Chuỗi trong bản lưu chỉ được có chữ, số, dấu cách và `_ . -`.

Kiểm thử: `npm test`, và `npm run test:e2e` (cần `npx playwright install chromium`).
