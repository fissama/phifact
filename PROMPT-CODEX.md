Bạn là art director kiêm lập trình viên của game web "Hồn cổ vật" (mã nguồn trong thư mục game/, HTML/CSS/JS thuần). Hãy thay toàn bộ tranh SVG tạm bằng tranh vẽ hoàn chỉnh rồi gắn vào game. Dùng công cụ tạo ảnh của bạn. Nếu có skill agent-sprite-forge thì dùng master_still.py để tạo, sửa và duyệt từng nhân vật.

## Quy tắc làm việc
1. Đọc data.js, art.js, app.js, style.css trước khi vẽ.
2. Tam Khí ĐÃ ĐƯỢC DUYỆT (thuong, chien, hien-linh, noi-vu và bảng weapon-tamkhi.png). Chỉ còn sửa thuong-tich: ngẩng đầu nhìn thẳng, phù hiệu ngực là rồng giống dáng thuong, bỏ vải rách tả tơi. Sau đó vẽ hàng loạt THEO ĐỢT, mỗi đợt ghép ảnh xem chung rồi DỪNG chờ duyệt:
   - Đợt 1: ngoclu, coloa, andan.
   - Đợt 2: nua, vinhtran, chuatram.
   - Đợt 3: enbac, t390, t843.
   - Đợt 4: NHÓM B gồm tamvong, huongkhe. Mở phiên vẽ mới, không đính kèm bất kỳ tranh nào của NHÓM A.
   - Đợt 5: kẻ địch, nền, icon. Đợt 6: gắn vào game và nghiệm thu.
   Với NHÓM A, đính kèm tamkhi-thuong và tamkhi-hien-linh để giữ nét, độ dày viền, cách tô bóng; KHÔNG chép gương mặt, tóc, vóc dáng hay hoa văn của Tam Khí. Mỗi người vẽ bảng vũ khí trước.
   Tách nền: vẽ trên một màu phẳng không có trong nhân vật rồi tách, xuất WebP có alpha. File .webp của Tam Khí đã trong suốt đúng, làm theo cách đó.
3. Ảnh gần đạt thì sửa bằng edit, không vẽ lại từ đầu.
4. Không đổi luật chơi, chỉ số, lời thoại, id và dữ liệu lưu.

## Phong cách chung
- Không dùng ảnh của họa sĩ khác làm tham chiếu và không bắt chước nét của một họa sĩ cụ thể. Style được mô tả bằng chữ dưới đây. Sau khi tôi duyệt Tam Khí, chính tranh đó là ảnh tham chiếu duy nhất cho nhóm trưởng thành.
- Anime kết hợp truyện tranh hành động: viền ngoài dày, nâu đỏ sẫm, nét trong mảnh hơn. Tô bóng cel 2-3 tầng, cạnh bóng rõ, ít chuyển sắc. Nét gạch ngắn tả cơ, vải, trầy xước.
- Biểu cảm mạnh, lông mày đậm, bàn tay to rõ, dáng động, hình khối đọc được ngay khi thu nhỏ.
- Bản sắc riêng của game: màu sơn mài đỏ son, đen then, vàng, ngọc; mảng nền phẳng và họa tiết gợi tranh khắc gỗ Việt.
- Gương mặt Việt Nam, mỗi người một khuôn mặt và vóc dáng riêng.
- Vũ khí và trang phục Việt Nam theo đúng thời kỳ. Không katana, kimono, giáp samurai hay giáp Trung Quốc chung chung.
- Không chữ, logo, watermark. Không giống nhân vật của Touken Ranbu hay tác phẩm khác.
- Tinh thần anh hùng, không gợi dục: không khỏa thân, không nhấn vùng kín, không tư thế khêu gợi.

## NHÓM A: 10 người trưởng thành (nam tính, vai rộng, ngực dày, tay chân lực lưỡng)
- nua, 19: thon, săn chắc. Tóc đuôi ngựa xanh đen, băng đầu đỏ, mắt ngọc. Khoác vải đỏ sẫm, tấm che ngực đồng Đông Sơn. Kiếm ngắn, chuôi hình người.
- andan, 20: vai rộng, kiêu hãnh. Tóc vàng nhạt buộc đuôi ngựa, mắt lam. Áo gấm lam thời Nguyễn, hoa văn phượng vàng. Bảo kiếm thẳng, chuôi ngà.
- enbac, 22: gọn, nhanh nhẹn. Tóc bạc, kính bay. Đồ bay xám lục thập niên 1960, khăn kem. Cánh tam giác màu bạc sau vai.
- t843, 24: vạm vỡ, cười lớn. Tóc nâu đỏ, mũ lính tăng đội lệch. Áo liền quần xanh ô liu. Vác nòng pháo.
- coloa, 26: rắn rỏi, đa nghi. Tóc nâu, vòng đồng trên trán. Khoác vải lục, tấm che ngực đồng. Nỏ lớn, hộp cò đồng.
- t390, 28: to cao nhất đội, hiền. Râu lún phún, mũ lính tăng. Áo liền quần cũ. Khiên thép lớn.
- chuatram, 30: gọn chắc, quầng mắt. Tóc xám, kính thợ. Sơ mi xắn tay, tạp dề da. Ống bazooka thập niên 1940.
- tamkhi, 34: đồ sộ, cười to. Tóc đỏ búi trâm vàng, sẹo ngang mắt, râu ngắn. Giáp vảy đỏ vàng thời Trần. Đao cong khảm ba màu kim loại.
- vinhtran, 37: cao lớn, nghiêm. Tóc đen dài, khăn vấn, ria mép và râu cằm. Áo gấm vàng thời chúa Nguyễn. Nâng ấn vàng vuông.
- ngoclu, 40: lực lưỡng, điềm tĩnh. Tóc dài, râu quai nón, hình xăm sóng nước. Mũ lông chim, khoác vải lục, tấm che ngực đồng. Vác trống đồng.

## Năm dáng của mỗi nhân vật
Mỗi dáng là một tranh TOÀN THÂN riêng, thấy trọn từ đỉnh đầu, mũ, trâm đến mũi giày hoặc bàn chân, kể cả vũ khí. Không cắt chân, tay hay vũ khí ở mép ảnh. Năm dáng phải khác nhau rõ về tư thế, trọng tâm và biểu cảm, không chỉ thay áo trên cùng một tư thế.
1. thuong (Dáng thường): đứng thư thái, thể hiện tính cách, vũ khí hạ xuống hoặc đeo bên người. Trang phục đầy đủ.
2. chien (Xuất trận): đang ra đòn hoặc thủ thế, vải và tóc chuyển động. Trang phục đầy đủ.
3. thuong-tich (Bị thương): khuỵu một gối hoặc chống vũ khí, đang đứng dậy, mắt vẫn nhìn thẳng về phía trước, không cúi gục. Giáp nứt và mất vài mảnh gọn gàng, không vải rách tả tơi, không băng vải.
4. hien-linh (Hiển Linh): dồn hết sức cho đòn quyết định, nét mặt dữ dội và tập trung, KHÔNG cười.
5. noi-vu (Việc đình): trang phục thường ngày, không giáp, không vũ khí, một việc nhỏ hợp tính cách.
Việc đình từng người: ngoclu dạy gõ nhịp trống; nua quét lá; coloa sửa cổng tre; tamkhi khiêng chum rượu; vinhtran chép sổ; andan vụng về nhóm bếp; tamvong gánh nước; huongkhe sửa xe đạp; chuatram ngủ gật bên bản vẽ; enbac ngắm trời, cho chim ăn; t390 thổi cơm; t843 bổ củi. Mặc áo nâu, áo bà ba hoặc sơ mi giản dị.

Riêng tamkhi: họa tiết giáp nên theo mỹ thuật thời Trần (rồng thân tròn uốn khúc, hoa sen, cúc dây, sóng nước) thay cho phù hiệu kỳ lân và khóa đai kiểu chung chung. Giữ nguyên gương mặt, tóc, màu và thanh đao đã duyệt.

## Vũ khí: khóa thiết kế trước khi vẽ người
- Với mỗi nhân vật, vẽ trước art-ref/weapon-<id>.png: vũ khí đứng riêng, nhìn thẳng từ bên hông, thấy trọn, không người, không phối cảnh, nền trơn. Ghi lại tỉ lệ dài/rộng, hình lưỡi, chắn tay, chuôi, hoa văn. Vũ khí có hai mặt khác nhau thì vẽ cả hai mặt.
- Mọi dáng có vũ khí đều đính kèm bảng này và chép đúng hình. Chỉ thay góc nhìn, không đổi thiết kế.
- Lưỡi là MỘT đường cong liên tục, bề rộng thay đổi đều, sống và cạnh sắc không gãy khúc hay lượn sóng. Lưỡi, chắn tay và chuôi nằm trên cùng một trục. Phần khuất sau tay phải nối thẳng với phần lộ ra.
- Bàn tay ôm trọn chuôi, đủ năm ngón, cổ tay tự nhiên. Chừa khoảng trống quanh vũ khí, không để vải hay khói cắt ngang lưỡi.
- Hoa văn trên lưỡi đơn giản, chạy theo chiều lưỡi. Hình khối đúng quan trọng hơn chi tiết.
- Nếu vũ khí vẫn méo: vẽ người với tay ở tư thế nắm, rồi ghép vũ khí từ bảng chuẩn vào bằng xoay, thu phóng và che lớp, sau đó sửa sáng tối ở chỗ tiếp xúc.
- Riêng tamkhi: một thanh đao duy nhất, lưỡi cong bản rộng ở nửa đầu, dài khoảng 3/4 chiều cao người kể cả chuôi, chắn tay vàng, chuôi quấn da nâu, tua đỏ. Hiện chắn tay và bề rộng lưỡi đang khác nhau giữa các dáng.

### Hiển Linh của NHÓM A: chiến thần bất khuất (Battle-worn kết hợp Mythological Fantasy)
Ý chính: cổ vật bị ép vào đường cùng, giáp đã vỡ, nhưng vẫn kiên cường bất khuất và XUNG PHONG. Con người bên trong mạnh hơn giáp. Cảm giác phải là uy nghi, dũng mãnh, như tượng chiến thần vừa sống dậy. KHÔNG phải nạn nhân, KHÔNG rách rưới, KHÔNG khổ sở.

ƯU TIÊN SỐ 1, cơ bắp đậm chất đàn ông trưởng thành là trung tâm của tranh:
- Vóc dáng bara anh hùng: cổ dày, cơ cầu vai cao, vai tròn lớn, ngực nở, lưng xô rộng, bụng múi rõ, cẳng tay gân guốc, đùi to. Khối cơ đặc, nặng, đúng giải phẫu, không phồng vô lý. Vẫn giữ vóc riêng: tamkhi và ngoclu đồ sộ nhất, nua và chuatram gọn chắc.
- Thấy rõ từng nhóm cơ: cầu vai, vai, ngực, cơ răng cưa bên sườn, bụng múi, bắp tay trước và sau, cẳng tay nổi gân, bàn tay to. Chân cũng phải lộ khối: đùi trước và bắp chân căng khi đạp đất.
- Nét nam tính từng trải: hàm vuông, lông mày rậm, râu theo từng người, lông ngực và cẳng tay nhẹ bằng nét gạch ngắn ở nhóm từ 28 tuổi trở lên. Da rám nắng, bóng mồ hôi vừa phải.
- Thân trên để trần hoàn toàn. Ngực, bụng và HAI cánh tay lộ rõ, không vật gì che từ xương đòn đến thắt lưng: không tay, chuôi, lưỡi, tua, vải hay khói đi ngang.
- Thân người xoay về phía người xem ít nhất ba phần tư. Tay dang khỏi thân. Đai nằm ngang hông, dưới rốn, gọn bản để thấy trọn cơ bụng.
- Ánh sáng viền mạnh từ hai bên và mảng bóng cel dứt khoát để tách từng khối cơ.

Bỏ hẳn:
- KHÔNG băng vải ở cánh tay, bàn tay, thân hay chân.
- KHÔNG mảnh áo, vải vụn hay giáp rách còn dính trên người. KHÔNG vải tả tơi, vá víu, bẩn thỉu.
- Giáp vỡ chỉ xuất hiện dưới dạng mảnh sắc nét bay ra phía sau như một vụ nổ, không che người.

Trang phục còn lại phải lành lặn, sạch dáng, may đẹp: quần chiến ngắn trên gối hoặc khố có tà, cùng đai. Luôn che kín hông và đùi trên, để lộ phần đùi dưới và bắp chân. Gấu tung mạnh trong gió.

Dấu tích trận chiến:
- Trầy xước NHẸ rải trên vai, ngực, sườn, cánh tay và đùi: khoảng 8-12 vết mảnh, ngắn, hơi ửng đỏ, chạy theo khối cơ. Thêm 1-2 sẹo cũ và chút bụi đất. Không vết thương hở sâu, không máu chảy, không che hoa văn hay khối cơ.
- Vết nứt vàng ngọc chạy theo rãnh cơ như gốm trám vàng, làm nổi khối cơ, không phủ kín da. Hoa văn cổ vật phát sáng ở vai và cánh tay.

Tư thế và nét mặt: đang lao lên xung phong về phía địch, một chân đạp mạnh ra sau, một chân bước tới, thân đổ về trước nhưng ngực vẫn mở về phía người xem, bụi và mảnh đất bật lên dưới chân. Trọng tâm thấp, cằm hạ, mắt sáng vàng nhìn thẳng đối thủ, hàm nghiến hoặc gầm lên. Không cúi đầu, không co người, không cười. Tư thế chiến đấu, không tạo dáng khêu gợi.

Linh ảnh cổ vật ở phía sau, nhạt hơn người, đặt cao hoặc lệch sang bên để không tranh chỗ với đầu và thân.

Từng người:
- tamkhi: quần chiến đen ngắn trên gối, đai đỏ sẫm thêu sen vàng, ủng thấp. Lao lên xung phong, tay phải vung đao cao ra sau vai, tay trái nắm chặt dang thấp bên hông, thân mở hoàn toàn. Mắt nhìn thẳng địch, gầm lên. Linh ảnh thanh đao dựng đứng sau lưng.
- ngoclu: khố Đông Sơn tà dài, đai đồng, vòng đồng ở bắp tay. Hai tay dang rộng như gọi sấm, trống đồng treo phía sau. Linh ảnh mặt trống và chim Lạc.
- vinhtran: quần lụa đen, đai vàng. Một tay nâng ấn cao, tay kia chỉ xuống ra lệnh, tóc xõa bay. Linh ảnh dấu ấn vuông, hoa văn trừu tượng, không chữ.
- chuatram: quần thợ sẫm, thắt lưng da. Ống bazooka vác trên một vai, tay kia nắm chặt. Linh ảnh bản vẽ kỹ thuật phát sáng, không chữ.
- coloa: khố lục và váy chiến da, vòng đồng trên trán. Nỏ giơ ngang ra một bên bằng một tay. Linh ảnh thành xoắn ốc và mưa tên.
- andan: quần lụa trắng, đai gấm lam. Kiếm chỉ chếch xuống bên hông, ngực mở. Linh ảnh phượng.
- nua: khố đỏ sẫm tà trước sau. Hạ thấp trọng tâm, kiếm ngắn cầm ngược đưa ra sau, tay kia chống phía trước. Linh ảnh thanh kiếm ngắn.
- enbac, t843, t390: gắn với hiện vật chiến tranh gần đây nên giữ áo ba lỗ LÀNH LẶN, ôm người, vẫn thấy rõ khối vai, ngực, tay. Đồ bay hoặc áo liền quần buộc gọn ngang hông. Linh ảnh đôi cánh bạc với enbac, bánh xích và cánh cổng mở với t843, t390.

## NHÓM B: hai nhân vật tuổi thiếu niên, làm theo luật riêng
Vẽ bằng lượt riêng, KHÔNG đính kèm tranh của NHÓM A, KHÔNG áp dụng vóc dáng bara, thân trên để trần và mô tả Hiển Linh của NHÓM A.
- tamvong, 16: nhân vật chính shonen, dáng thiếu niên. Tóc đen rối, băng cá nhân trên mũi, cười hăng hái. Áo bà ba đen, khăn rằn, gậy tầm vông vạt nhọn.
- huongkhe, 17: thợ rèn trẻ, dáng thiếu niên. Tóc nâu, khăn đầu rìu, má lem than. Áo nâu cổ kín, đai đạn, súng trường tự rèn.
- Ở CẢ 5 dáng, kể cả Bị thương và Hiển Linh, hai em mặc đủ áo quần kín đáo. Hiển Linh chỉ gồm hoa văn phát sáng trên áo và vũ khí, mắt sáng, khăn tung bay, mảnh tre hoặc tia lửa lò rèn. Áo lấm bụi nhưng không rách hở da.

## Danh sách ảnh (WebP)
- art/char/<id>-<thuong|chien|thuong-tich|hien-linh|noi-vu>.webp: 1200x1680, nền trong suốt, toàn thân. Nhân vật cao khoảng 80-88% khung, bàn chân ở cùng một đường đất cách đáy 5%, chừa lề ít nhất 3% mỗi cạnh. Cùng tỉ lệ cơ thể ở cả 5 dáng. Linh ảnh của Hiển Linh cũng phải nằm trọn trong khung. 12 nhân vật x 5 = 60 ảnh.
- art/char/crops.json: với mỗi ảnh ghi khung mặt "face" và khung nửa người "bust" dạng [x, y, rộng, cao] theo pixel, để game cắt thẻ và cảnh Hiển Linh từ tranh toàn thân.
- art/foe/<guong|chuong|binh|luoi|sach|mat>.webp: 640x640, nền trong. Cổ vật vỡ, khói đen, một con mắt ngọc.
- art/foe/boss-1.webp đến boss-5.webp: Lẫy Nỏ Gãy, Cọc Gỗ Vô Danh, Ống Lửa Tắt, Lò Rèn Nguội, Mảnh Pháo Han.
- art/foe/x.webp: 1200x1680 toàn thân, Kẻ Không Tên, người trưởng thành, áo choàng ghép từ mảnh gốm, mặt nạ nứt.
- art/bg/home.webp: 1920x1080, đình làng mái cong bên ao sen, trăng vàng, nền đỏ sơn mài. Bên phải thoáng để đặt menu.
- art/bg/map-1.webp đến map-5.webp: 1920x1080. Thành Cổ Loa trong sương; sông Bạch Đằng với bãi cọc lúc triều rút; đêm Kỷ Dậu rực lửa; lò rèn trong rừng Vũ Quang; lòng chảo Điện Biên trong mưa. Không có người, xác, cờ hay quân lính.
- art/ui/<no|hd|tu|kh>.webp: 256x256, nền trong. Nỏ binh, hỏa đồng, tượng binh, khiên binh.

## Gắn vào game
- Trong data.js, khai báo đường dẫn cho 5 dáng, địch, boss, nền và icon.
- Giữ ảnh gốc 1200x1680 cho chỗ hiện lớn, tạo thêm bản nhỏ cho thẻ. Thay vẽ vết nứt SVG bằng các dáng thật.
- Chọn dáng: sảnh dùng thuong, thỉnh thoảng noi-vu, và thuong-tich khi máu từ 50% trở xuống; lập đội dùng thuong hoặc thuong-tich; giữa màn trận dùng chien, thuong-tich hoặc hien-linh theo trạng thái.
- Sảnh, bảo vật lục và truyện hiện TOÀN THÂN. Thẻ trong trận cắt theo "face", cảnh Hiển Linh cắt theo "bust".
- Bảo vật lục: thêm hàng 5 nút Dáng thường, Xuất trận, Bị thương, Hiển Linh, Việc đình; bấm ảnh để xem lớn. Hiển Linh chỉ mở sau khi gặp trong trận như hiện tại. Nhân vật chưa mở vẫn là bóng đen.
- Giữ SVG cũ làm dự phòng khi ảnh thiếu hoặc lỗi. Tải trễ ảnh lớn. Mỗi ảnh nhân vật toàn thân dưới 450 KB, mỗi nền dưới 500 KB.
- Chỉ dùng đường dẫn tương đối.

## Nghiệm thu
- Chạy bằng máy chủ tĩnh, kiểm tra cỡ 1200x760 và 390x780: sảnh, lập đội, bảo vật lục, trận đấu, cảnh Hiển Linh, truyện.
- Không lỗi console, không chữ đè lên mặt, không viền nền quanh nhân vật.
- Xuất art/contact-sheet.png gồm đủ 60 tranh nhân vật, mỗi hàng một người, mỗi cột một dáng.
- Kiểm tra lại bằng mắt: tamvong và huongkhe mặc kín ở cả 5 dáng. Mọi tranh thấy trọn bàn chân và vũ khí.
- Đặt mọi dáng cạnh bảng vũ khí: sai hình lưỡi, trục chuôi hoặc chắn tay thì làm lại.
- Hiển Linh NHÓM A: thấy trọn ngực, bụng và hai cánh tay; không băng vải, không mảnh áo rách. Có trầy xước nhẹ và tư thế xung phong.
- Nền trong suốt thật: thử trên nền đỏ, đen và trắng.
- Báo cáo ảnh nào chưa đạt và vì sao.
