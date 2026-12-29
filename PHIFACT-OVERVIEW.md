# Phifact: tổng quan dự án

Cập nhật: 29/12/2026, 19:52 (giờ Việt Nam). Khi tài liệu này khác với mã nguồn hoặc `PROMPT-CODEX.md`, lấy file trong repo làm chuẩn.

## 1. Tóm tắt
- **Phifact** là tên dự án và thư mục. **Hồn cổ vật** là tên game đang hiện trong bản MVP.
- Game web tiếng Việt, xếp đội tự động đánh theo khung Touken Ranbu (TKRB). Cổ vật và hiện vật Việt Nam hóa thành chiến binh nam, chống lại sự quên lãng.
- Trạng thái: MVP chơi được với tranh tạm vẽ bằng code. Tranh thật đang vẽ, chưa gắn vào game.

| Nơi | Vị trí |
|---|---|
| Repo trên Mac | `/Users/phileanh/rust/phifact` (nhánh `master`) |
| Bản chơi thử | https://claude.ai/artifact/JJgFb4x959ECnW72jMmCnd (riêng tư) |
| Hướng dẫn vẽ cho Codex | `PROMPT-CODEX.md` |

**Phân công:** Claude làm game (thiết kế, code, tích hợp). Codex chỉ vẽ tranh.

## 2. Quyết định của chủ dự án
1. Chiến đấu đơn giản như TKRB: 6 người, lính đi kèm, có giáp, bị thương nặng thì vào trạng thái đặc biệt. Không chia vai trò phức tạp.
2. Cơ chế đậm chất Việt, dựa trên binh pháp và lịch sử quân sự Việt Nam.
3. Trải suốt lịch sử: Việt cổ, các triều đại, chống Pháp, chống Mỹ.
4. Nhân vật anime, toàn nam, hướng shonen, 16 đến 40 tuổi.
5. Nhân vật trưởng thành theo hướng bara: cơ bắp, nam tính, vũ khí và trang phục Việt.
6. Tranh toàn thân, nhiều dáng như TKRB.
7. Hiển Linh: bị ép vào đường cùng, giáp vỡ, vẫn kiên cường xung phong. Lộ rõ cơ bắp, trầy xước nhẹ, không băng bó, không áo rách tả tơi.

Các phần còn lại (tên gọi, chỉ số, cốt truyện, kế sách...) là đề xuất của Claude đã đưa vào MVP, có thể đổi.

## 3. Thế giới và cốt truyện
- **Thủ từ:** người chơi, trông coi ngôi đình nơi cổ vật thức dậy.
- **Vô Danh:** cổ vật vỡ, thất lạc, không ai nhớ tên, đi nuốt ký ức. Địch luôn là Vô Danh, không phải một nước, một dân tộc hay lính Pháp, Mỹ.
- **Kẻ Không Tên:** phản diện chính, từng là vật bình thường bị quên, tấm gương đối lập với Tầm Vông.
- **Chủ đề:** thứ bình thường cũng đáng được nhớ.
- **Quan hệ chính:** Tầm Vông và An Dân (đối thủ thành bạn), Ngọc Lũ và Tầm Vông (thầy trò), Ba Chín Mươi và Tám Bốn Ba (anh em).

| Chương | Bối cảnh | Diễn biến | Trận cuối | Gia nhập khi vượt lần đầu |
|---|---|---|---|---|
| 1. Sương mù Cổ Loa | Âu Lạc | Gặp Cổ Loa đa nghi | Lẫy Nỏ Gãy | Cổ Loa |
| 2. Cọc gỗ Bạch Đằng | Trần | An Dân đánh một mình, Tầm Vông đỡ đòn | Cọc Gỗ Vô Danh | An Dân |
| 3. Đêm Kỷ Dậu | Tây Sơn | Ngọc Lũ biến mất | Ống Lửa Tắt | Tam Khí |
| 4. Lò rèn Vũ Quang | Cần Vương | Hương Khê rèn lại Tầm Vông | Lò Rèn Nguội | Chùa Trầm |
| 5. Lòng chảo Điện Biên | 1954 | Cứu Ngọc Lũ, hứa tìm tên cho Kẻ Không Tên | Mảnh Pháo Han | Ngọc Lũ |

## 4. Dàn 12 nhân vật

| id | Tên | Tuổi | Hiện vật | Thời kỳ | Kiểu đánh | Tính cách |
|---|---|---|---|---|---|---|
| tamvong | Tầm Vông | 16 | Gậy tầm vông | Chống Pháp | Xuyên | Nhân vật chính, nhiệt huyết |
| huongkhe | Hương Khê | 17 | Súng trường nghĩa quân Hương Khê | Cần Vương | Nhanh | Thợ máy lì lợm, bạn thân |
| nua | Nưa | 19 | Kiếm ngắn núi Nưa | Đông Sơn | Nhanh | Ít lời, lạnh lùng |
| andan | An Dân | 20 | Bảo kiếm An dân | Nguyễn | Nhanh | Đối thủ kiêu ngạo |
| enbac | Én Bạc | 22 | MiG-21 số 4324 | Chống Mỹ | Nhanh | Điềm đạm, nhớ chín phi công |
| t843 | Tám Bốn Ba | 24 | Xe tăng T-54B số 843 | Chống Mỹ | Mạnh | Người em ồn ào, nổi tiếng |
| coloa | Cổ Loa | 26 | Nỏ và mũi tên đồng Cổ Loa | Âu Lạc | Xuyên | Đa nghi, sợ bị phản bội |
| t390 | Ba Chín Mươi | 28 | Xe tăng T-59 số 390 | Chống Mỹ | Mạnh | Người anh hiền, che chắn |
| chuatram | Chùa Trầm | 30 | Bazooka quân giới Việt Nam | Chống Pháp | Xuyên | Kỹ sư mất ngủ |
| tamkhi | Tam Khí | 34 | Đao cẩn tam khí | Trần | Mạnh | Võ tướng phóng khoáng |
| vinhtran | Vĩnh Trấn | 37 | Ấn vàng 1709 | Chúa Nguyễn | Toàn trận | Quý ông nghiêm khắc |
| ngoclu | Ngọc Lũ | 40 | Trống đồng Ngọc Lũ | Đông Sơn | Toàn trận | Người thầy trầm tĩnh |

Đội khởi đầu: Tầm Vông, Hương Khê, Nưa. Chỉ số, lời thoại, sử liệu và phần hư cấu nằm trong `game/data.js`.

## 5. Luật chơi trong MVP
**Vòng lặp:** lập đội, gắn lính, chọn kế sách, xuất trận, chọn trận hình, trận tự đánh, tiến hoặc lui, chữa thương, phục dựng.

**Kiểu đánh**
- Nhanh: 1 mục tiêu, tốc cao.
- Mạnh: 1 mục tiêu và lan 55% sang người kề bên.
- Xuyên: bỏ qua lính, đánh thẳng vào máu.
- Toàn trận: mọi địch, 52% lực.

**Trận đánh:** pha Trương cơ (lính bắn xa), rồi tối đa 3 hiệp Tương kích (cận chiến, nhanh đánh trước). Lính đỡ đòn trước. Hạng S, A, B là thắng; C, D là thua.

**Lính**

| Lính | Tác dụng |
|---|---|
| Nỏ binh | Bắn trước |
| Hỏa đồng | Bắn trước, phá lính gấp đôi |
| Tượng binh | Tăng công 12%, có Ngọc Lũ trong đội thì 24% |
| Khiên binh | Nhiều quân, tăng thủ 15% |

**Trận hình:** khắc theo vòng, mỗi trận khắc trận kế tiếp. Bên khắc tăng 20% công, bên bị khắc giảm 20%. Trinh sát thành công mới thấy trận địch.

| Thứ tự | Trận | Tác dụng |
|---|---|---|
| 1 | Thường Sơn Xà | 35% cơ hội đồng đội đỡ nửa đòn |
| 2 | Yển Nguyệt | Công +15% |
| 3 | Nhạn Hàng | Tốc +30% |
| 4 | Liên Châu | Thủ +20% |
| 5 | Mãn Thiên Tinh | Giảm nửa sát thương bắn xa và toàn trận |
| 6 | Trung Hư | Cơ hội Hiển Linh +12%; khắc lại Thường Sơn Xà |

**Kế sách (chọn một mỗi chuyến)**
- Tiên phát chế nhân: đánh trước ở hiệp đầu.
- Vườn không nhà trống: địch giảm 7% máu mỗi chặng.
- Tâm công: +25% cơ hội cảm hóa bảo vật ở trận cuối.
- Đánh chắc, tiến chắc: thủ +25%, tốc -30%.
- Địa đạo: né loạt bắn xa.

**Thương tích:** trên 70% nguyên vẹn; 50-70% giáp nứt; 25-50% giáp vỡ; từ 25% trở xuống trọng thương.

**Hiển Linh:** còn từ 50% máu trở xuống và trúng đòn cận chiến thì có cơ hội kích hoạt, trọng thương thêm 18%. Phản công ngay, chí mạng đến hết trận.

**Quên Lãng:** ai vào trận khi đã trọng thương rồi gục sẽ bị bắt. Thắng trận cuối chương đó để cứu về. Gục trong trường hợp khác thì còn 1 máu.

**Khác**
- Cộng hưởng: 3 người cùng thời kỳ tăng 10% công; đủ ba thời kỳ tăng 8% cơ hội Hiển Linh.
- Mỗi chương 4 trận. Giữa các trận có xin keo âm dương, được keo thì hồi 12% máu và nhận nguyên liệu.
- Phục dựng tốn 45 mỗi loại nguyên liệu, mất 6 giây. Ba lượt đầu chắc chắn ra người mới. Trùng thì +5% chỉ số, tối đa 5 lần.
- Nguyên liệu: Đồng, Gỗ, Sơn, Gốm.
- Lên cấp cần `40 + cấp x 22` kinh nghiệm.

**Cân bằng (mô phỏng 1.500 lượt, trận hình ngẫu nhiên, chưa có người thật chơi)**

| Chương, cấp, đội | Tỉ lệ vượt |
|---|---|
| 1, cấp 1, 3 người không lính | 0% |
| 1, cấp 1, 3 người có khiên | 59% |
| 2, cấp 4, 6 người có lính | 98% |
| 3, cấp 7 | 82% |
| 4, cấp 10 | 65% |
| 5, cấp 13 | 47% |

## 6. Kỹ thuật
HTML, CSS, JavaScript thuần, không cần build.

| File trong `game/` | Vai trò |
|---|---|
| `data.js` | Nhân vật, lính, trận hình, chương, truyện, nhiệm vụ |
| `battle.js` | Luật chiến đấu thuần, trả về danh sách sự kiện |
| `app.js` | Màn hình, tiến trình, phát lại trận, âm thanh |
| `art.js` | Tranh SVG tạm; `portrait()` và `face()` |
| `fx-runtime.js` | Hiệu ứng, sinh từ `codeart2d` của repo agent-sprite-forge |
| `style.css`, `index.html` | Giao diện |

- Chạy thử: `python3 -m http.server 8080 -d game`, mở `http://localhost:8080`.
- Lưu bằng `localStorage`, khóa `hon-co-vat-1`; có mã sao lưu trong Cài đặt. Không đổi khóa hay id nhân vật nếu không chuyển đổi dữ liệu cũ.
- Màn hình: Đình, Xuất trận, Lập đội, Phục dựng, Chữa thương, Binh xưởng, Bảo vật lục, Nhiệm vụ, Cài đặt (có Công cụ chơi thử).
- `portrait()` hiện chỉ nhận một ảnh cho mỗi nhân vật, cần sửa để hỗ trợ 5 dáng và khung cắt.

## 7. Định hướng tranh
**Style:** viền nâu đỏ sẫm dày, tô bóng cel 2-3 tầng, màu sơn mài (đỏ son, đen then, vàng, ngọc), gương mặt Việt. Không katana, kimono hay giáp Trung Quốc chung chung.

**Năm dáng toàn thân, 1200x1680, nền trong suốt:** `thuong`, `chien`, `thuong-tich`, `hien-linh`, `noi-vu`. Tổng 60 tranh nhân vật. Mỗi người vẽ bảng vũ khí chuẩn trước.

**Nhóm A, 10 người trưởng thành:** Hiển Linh để trần thân trên, quần hoặc khố lành lặn che kín hông và đùi trên, tinh thần anh hùng, không gợi dục. Riêng Én Bạc, Ba Chín Mươi, Tám Bốn Ba giữ áo ba lỗ vì gắn với hiện vật chiến tranh gần đây.

**Nhóm B, Tầm Vông 16 tuổi và Hương Khê 17 tuổi:** quy tắc cố định. Dáng thiếu niên, mặc kín ở mọi dáng kể cả Hiển Linh, không style bara, không lãng mạn, không gợi cảm. Vẽ phiên riêng, không đính kèm tranh Nhóm A.

**Ảnh tham chiếu:** không đưa tranh của họa sĩ khác vào AI. Ảnh từng xem xét có ghi rõ không cho dùng với AI. Chuẩn nét là tranh Tam Khí đã duyệt.

## 8. Tiến độ tranh (theo file trong `art-ref/`)

| Nhân vật | Trạng thái |
|---|---|
| Tam Khí | Đã duyệt. `thuong-tich` vừa được vẽ lại, chưa kiểm tra và chưa commit |
| Ngọc Lũ | Đủ 5 dáng và bảng vũ khí, chưa duyệt, chưa commit |
| An Dân | Mới có bảng vũ khí |
| Cổ Loa | Chưa có file |
| 8 người còn lại, địch, nền, icon | Chưa bắt đầu |

Thứ tự vẽ: (1) Ngọc Lũ, Cổ Loa, An Dân; (2) Nưa, Vĩnh Trấn, Chùa Trầm; (3) Én Bạc, Ba Chín Mươi, Tám Bốn Ba; (4) Tầm Vông, Hương Khê; (5) địch, nền, icon. Duyệt xong từng đợt mới vẽ tiếp.

## 9. Sử liệu và pháp lý
- Tách rõ **sử liệu** và **hư cấu** cho từng nhân vật. Không nhân hóa lãnh tụ, liệt sĩ hay kỷ vật của người có thật. Không lấy số người chết làm thành tích.
- 9 phép thủy trận thời Lê Thánh Tông là tên có trong sử. Hiệu ứng và việc đưa lên bộ là hư cấu. Nguồn ghi lệch nhau năm 1465 hoặc 1466.
- "Trương cơ, Tương kích, Kỳ binh" là ba phép bộ trận thời Lê. Cách dùng làm pha trận là diễn giải của game.
- *Vạn Kiếp tông bí truyền thư* đã thất lạc. *Binh thư yếu lược* bản hiện còn có phần do người sau thêm. Không gán mọi câu cho Trần Hưng Đạo.
- Nỏ thần là truyền thuyết. Giáp cổ Việt còn rất ít hiện vật, tạo hình là phỏng dựng.
- Phần lớn sử liệu lấy từ báo, bài tạp chí và Wikipedia, chưa đối chiếu bản gốc. Cần người chuyên sử duyệt trước khi phát hành.
- Không dùng tên, tạo hình, thuật ngữ, giao diện của TKRB.
- Phát hành game nhiều người chơi tại Việt Nam có thể cần quyết định phát hành G1 theo Nghị định 147/2024. Phải kiểm tra lại quy định và hỏi luật sư.

**Nguồn chính**
- Trận đồ thời Lê: https://antgct.cand.com.vn/Khoa-hoc-Van-Minh/luyen-tap-thao-dien-thuy-quan-thoi-xua-i764641 và https://nghiencuuquocte.org/2023/06/03/dai-viet-duoi-thoi-vua-le-thanh-tong-p2/
- Thường Sơn Xà: https://cand.vn/ran-trong-binh-phap-viet-post755989.html
- Cổ Loa: https://kienthuc.net.vn/di-san/tan-mat-nhin-bang-chung-lich-su-ve-no-than-an-duong-vuong-2011320.html
- Bazooka: https://baolamdong.vn/tu-bazooka-tran-dai-nghia-den-phao-nhiet-ap-pna-2-80-nam-tu-chu-vu-khi-cua-quan-gioi-viet-nam-479412.html
- MiG-21 số 4324: https://vnexpress.net/12-bao-vat-quoc-gia-moi-3135467.html
- Xe tăng 390 và 843: https://vnexpress.net/bao-vat-quoc-gia-doc-dao-2244776.html
- Luật chiến đấu TKRB: https://touken-ranbu.fandom.com/wiki/Combat_Mechanism
- Giấy phép G1: https://thuvienphapluat.vn/hoi-dap-phap-luat/thu-tuc-cap-quyet-dinh-phat-hanh-tro-choi-dien-tu-g1-tren-mang-138048046.html

## 10. Việc tiếp theo
1. Duyệt `tamkhi-thuong-tich` và 5 dáng Ngọc Lũ, rồi commit.
2. Hoàn tất Cổ Loa và An Dân.
3. Sửa game hỗ trợ 5 dáng, sảnh và Bảo vật lục hiện toàn thân. Có thể thử trước với Tam Khí.
4. Chơi thử thật để chỉnh độ khó, nhất là chương 4 và 5.

**Cần thống nhất:** `PROMPT-CODEX.md` vẫn có mục "Gắn vào game" và Đợt 6 giao Codex tích hợp, trái với phân công ở mục 1. Nên bỏ hai chỗ đó.

**Còn mở:** tên chính thức của game; cách kiếm tiền (Claude đề xuất trang phục và chương truyện, tránh gacha nặng); nền tảng phát hành; sau chương 5; bảo vật cho Bắc thuộc, Ngô - Đinh - Tiền Lê, Lý, Lê sơ, Champa, Óc Eo.
