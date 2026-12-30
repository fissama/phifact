# Đồ họa và hiệu năng

## Hướng: 2D kiểu Touken Ranbu, three.js là bộ vẽ

Trận đấu của Touken Ranbu là 2D phẳng: nền tĩnh, hai cột thẻ, tranh nhân vật trượt vào, vệt chém, cut-in, banner thắng. Không có mô hình 3D hay camera xoay. Vì vậy ở đây three.js dùng như bộ vẽ 2D bằng GPU: camera trực giao, đơn vị là pixel.

| Phần | Vẽ bằng | Vì sao |
|---|---|---|
| Nhân vật ra đòn, vệt chém, cut-in Hiển Linh, hoa bay | three.js, `game/san-khau.js` | Chuyển động nhiều, cần GPU |
| Thẻ máu, menu, form, chữ | HTML | Chữ Việt nét, đọc được bằng trình đọc màn hình, test được |
| Nền trận | Ảnh HTML phía dưới canvas | Đứng yên, không cần vẽ lại |

Không có WebGL, mất context hoặc tải lỗi: trận tự lùi về cách vẽ HTML cũ. Hai đường dùng chung dữ liệu hiệu ứng `fx-runtime.js`.

Khi có ý định thêm cảnh 3D thật, hãy cân nhắc lại từ đầu: tranh vẽ tay 1200x1680 là điểm mạnh của game, còn mô hình 3D cần một quy trình làm art khác hẳn.

## Quy tắc hiệu năng

- **Tải theo lúc cần.** Lần đầu chỉ html, css, js chính. three.js tải khi vào màn chọn trận hình, cùng lúc giải mã và đẩy tranh của đội lên GPU.
- **Tên file băm theo nội dung**, trình duyệt giữ 1 năm. Lên bản mới chỉ tải file đã đổi.
- **Ảnh nhiều cỡ**, tạo lúc build: `@nho` cho điện thoại và cột đội hình, `@mat` là khung mặt cắt sẵn 200 px thay vì giải mã cả tấm 1200x1680.
- **Vẽ tối đa 5 lệnh mỗi khung hình.** Không cấp phát geometry trong vòng lặp. Đứng yên thì vẽ khoảng 30 hình/giây.
- **Tự hạ độ phân giải** khi máy không theo kịp, cuối cùng tắt hoa bay.
- **Hạn mức** ở `tools/han-muc.json`. Vượt thì CI đỏ.

## Thêm tranh

Chép `.webp` vào `game/tranh/`, thêm tên vào `CO` trong `game/tranh.js`; có khung mặt thì thêm vào `MAT`. Bước build tự tạo các cỡ nhỏ.

## Số đo ngày 30/12/2026

Chrome giả lập điện thoại, mạng 1,6 Mbps trễ 150 ms, CPU chậm 4 lần, dùng 86 ảnh HUD của nhánh `feat/gan-tranh`. Trung bình 3 lần đo.

| | Trước | Sau |
|---|---|---|
| Từ đăng nhập đến vào đình | 4,9 giây | 2,0 giây |
| Ảnh tải trước khi vào đình | 1.055 KB | 368 KB |
| Mở lại game | 1,8 giây | 0,7 giây |

Hiện màn đăng nhập chưa so được: bản cũ lấy font từ Google, máy đo chặn địa chỉ đó. **Tốc độ khung hình trong trận chưa đo trên GPU thật**, máy đo giả lập GPU bằng CPU. Cần thử trên điện thoại thật khi có bản thử.
