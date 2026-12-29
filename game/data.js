// Dữ liệu game. Sửa số, lời thoại, sử liệu ở đây.
const TYPES={
 nhanh:{n:'Nhanh',d:'Đánh 1 mục tiêu, ra đòn sớm'},
 manh:{n:'Mạnh',d:'Đánh 1 mục tiêu và lan sang 1 người kề bên'},
 xuyen:{n:'Xuyên',d:'Bỏ qua lính, đánh thẳng vào máu'},
 toan:{n:'Toàn trận',d:'Đánh mọi kẻ địch, lực nhẹ hơn'}};
const ERAS={co:'Cổ đại',pk:'Phong kiến',hd:'Cận hiện đại'};
// Độ hiếm theo bản chất hiện vật, không theo mạnh yếu. Mỗi bậc một loại sức mạnh. Số cân bằng ở SUC.
const SUC={ben:1.2,ban:.5,chi:.3,cong:1.05,li:4};
const RARS={
 1:{n:'Dân khí',s:'Sức dân',d:'Có 3 ô lính, lính đi kèm bền hơn 20%'},
 2:{n:'Quân khí',s:'Hỏa lực',d:'Tự bắn một phát trong pha Trương cơ, bằng 50% công'},
 3:{n:'Danh khí',s:'Tuyệt kỹ',d:'Tỉ lệ chí mạng 30%, người khác 8%'},
 4:{n:'Lễ khí',s:'Uy linh',d:'Cả đội tăng 5% công và 4% cơ hội Hiển Linh, không cộng dồn'}};
// base: hp máu, atk công, def thủ, spd tốc, sc trinh sát, li tỉ lệ Hiển Linh (%), slot ô lính
const CH=[
{id:'ngoclu',age:30,n:'Ngọc Lũ',it:'Trống đồng Ngọc Lũ',era:'co',p:'Văn hóa Đông Sơn',t:'toan',rar:4,b:[56,13,13,15,22,22,2],
 say:['Nghe nhịp trống mà bước. Vội thì hỏng việc.','Mặt trống có ngôi sao ở giữa. Mỗi người trong đình là một tia của nó.'],hl:'Trống đã nổi. Tổ tiên đang nghe!',
 su:'Trống được phát hiện khoảng năm 1893–1894 ở làng Ngọc Lũ, Hà Nam. Hiện lưu giữ tại Bảo tàng Lịch sử Quốc gia và là bảo vật quốc gia.',hu:'Người thầy trẻ, trụ cột của đình. Trầm tĩnh, luôn đếm nhịp bằng đầu ngón tay.'},
{id:'nua',age:26,n:'Nưa',it:'Kiếm ngắn núi Nưa',era:'co',p:'Văn hóa Đông Sơn',t:'nhanh',rar:3,b:[48,32.5,10,34,28,24,2],
 say:['Ta đi trước. Ngươi giữ ánh đèn.','Người tạc trên chuôi vẫn nhìn ta mỗi đêm.'],hl:'Bà chúa trên chuôi kiếm, xin mượn tay người!',
 su:'Kiếm ngắn thời Đông Sơn có chuôi tạc khối tượng người, là bảo vật quốc gia, trưng bày tại Bảo tàng tỉnh Thanh Hóa.',hu:'Cận vệ ít lời, tự nhận là người hầu của nhân vật trên chuôi kiếm.'},
{id:'coloa',age:28,n:'Cổ Loa',it:'Nỏ và mũi tên đồng Cổ Loa',era:'co',p:'Âu Lạc',t:'xuyen',rar:1,b:[46,29,10,24,32,18,3],
 say:['Cửa thành đã khóa. Ta kiểm lại lần nữa.','Đừng cho ai xem lẫy nỏ. Kể cả người thân.'],hl:'Lần này, thành sẽ không mất!',
 su:'Khảo cổ học tìm thấy ở khu thành Nội Cổ Loa lò đúc cùng hàng trăm khuôn đúc mũi tên đồng. Nỏ thần là truyền thuyết.',hu:'Đa nghi vì từng mất nước, nhưng nhớ hết tên từng người trong đình.'},
{id:'tamkhi',age:25,n:'Tam Khí',it:'Đao cẩn tam khí',era:'pk',p:'Nhà Trần',t:'manh',rar:3,b:[54,24,12,20,18,22,2],
 say:['Có trận nào không? Tay ta ngứa rồi.','Uống chén rượu đã. Giặc đến thì đánh.'],hl:'Hào khí còn đây, ai dám bước qua!',
 su:'Thanh đao thời Trần có trang trí cẩn (khảm) kim loại, đã được công nhận là bảo vật quốc gia.',hu:'Võ tướng trẻ phóng khoáng, cười to, đánh lớn, mê rượu.'},
{id:'vinhtran',age:23,n:'Vĩnh Trấn',it:'Ấn vàng “Đại Việt quốc Nguyễn chúa vĩnh trấn chi bảo”',era:'pk',p:'Chúa Nguyễn',t:'toan',rar:4,b:[50,16.5,14,14,26,20,2],
 say:['Chưa đóng ấn thì chưa thành lệnh.','Sổ sách của đình bừa bộn quá. Đưa đây ta xem.'],hl:'Ấn đã hạ. Lệnh này không thu lại!',
 su:'Ấn vàng đúc năm 1709, nặng khoảng 2,35 kg, là bảo vật quốc gia từ năm 2016, thuộc Bảo tàng Lịch sử Quốc gia.',hu:'Quý công tử nghiêm khắc, viết chữ đẹp, sợ lửa.'},
{id:'andan',age:19,n:'An Dân',it:'Bảo kiếm An dân',era:'pk',p:'Nhà Nguyễn',t:'nhanh',rar:3,b:[50,33.5,11,29,20,26,2],
 say:['Tên ta là An Dân. Ta vẫn đang học cách xứng với nó.','Đẹp để làm gì, nếu chưa từng che chở cho ai?'],hl:'Hôm nay ta sẽ xứng với tên mình!',
 su:'Thanh kiếm gắn với vua Khải Định, đã được công nhận là bảo vật quốc gia.',hu:'Đối thủ của Tầm Vông. Thiên tài kiêu ngạo, giấu nỗi sợ mình chỉ đẹp chứ không có ích.'},
{id:'huongkhe',age:21,n:'Hương Khê',it:'Súng trường của nghĩa quân Hương Khê',era:'hd',p:'Phong trào Cần Vương',t:'nhanh',rar:1,b:[45,27.5,9,28,28,22,3],
 say:['Hỏng thì tháo ra, học, rồi làm lại.','Người ta bảo không làm được. Nên mình phải làm.'],hl:'Lò rèn trong rừng chưa bao giờ tắt!',
 su:'Trong khởi nghĩa Hương Khê (1885–1896), nghĩa quân chế súng theo mẫu súng trường Pháp 1874. Hiện vật trưng bày tại Bảo tàng Lịch sử Quốc gia.',hu:'Anh thợ rèn thân với Tầm Vông. Tự học nghề máy, lì lợm, mặt lúc nào cũng lem muội than.'},
{id:'tamvong',age:17,n:'Tầm Vông',it:'Gậy tầm vông vạt nhọn',era:'hd',p:'Kháng chiến chống Pháp',t:'xuyen',rar:1,b:[48,26,11,25,20,28,3],
 say:['Em không quý hiếm gì đâu. Nhưng em không lùi!','Ăn cơm chưa? Ăn rồi mình đánh tiếp!'],hl:'Nhà nào cũng từng có một cây như em!',
 su:'Gậy tầm vông là vũ khí thô sơ của người dân, có mặt trong sưu tập hiện vật Cách mạng tháng Tám của Bảo tàng Lịch sử Quốc gia.',hu:'Nhân vật chính. Một cây gậy bình thường muốn chứng minh rằng thứ bình thường cũng đáng được nhớ.'},
{id:'chuatram',age:15,n:'Chùa Trầm',it:'Súng Bazooka do quân giới Việt Nam chế tạo',era:'hd',p:'Kháng chiến chống Pháp',t:'xuyen',rar:2,b:[46,32,10,16,24,20,2],
 say:['Tính lại lần thứ mười bảy. Lần này đúng.','Xin đừng chạm vào bàn thí nghiệm.'],hl:'Sai số bằng không. Khai hỏa!',
 su:'Những quả đạn đầu tiên ra trận rạng sáng 3/3/1947. Quân giới do kỹ sư Trần Đại Nghĩa dẫn dắt.',hu:'Thần đồng chế tạo ham thức khuya, lấy tên từ nơi mình ra trận lần đầu.'},
{id:'enbac',age:14,n:'Én Bạc',it:'Máy bay MiG-21 số hiệu 4324',era:'hd',p:'Kháng chiến chống Mỹ',t:'nhanh',rar:2,b:[44,26,9,38,30,20,2],
 say:['Chín chú phi công từng bay cùng em. Em nhớ giọng từng chú.','Trời hôm nay trong. Tầm nhìn tốt.'],hl:'Chín chú cùng cất cánh với em!',
 su:'Chín phi công đã lần lượt lái chiếc máy bay này. Hiện vật là bảo vật quốc gia, trưng bày tại Bảo tàng Lịch sử Quân sự Việt Nam.',hu:'Cậu bé điềm đạm, hay nhìn trời, giữ trong lòng chín giọng nói.'},
{id:'t390',age:12,n:'Ba Chín Mươi',it:'Xe tăng T-59 số hiệu 390',era:'hd',p:'Kháng chiến chống Mỹ',t:'manh',rar:2,b:[58,18,15,12,14,18,2],
 say:['Ai tới trước đâu quan trọng. Tới cùng nhau là được.','Tám Bốn Ba lại kẹt ở cửa rồi. Để em ra đẩy.'],hl:'Đường này để em mở!',
 su:'Trưa 30/4/1975, xe 390 vào sân Dinh Độc Lập trước. Hiện vật là bảo vật quốc gia, thuộc Bảo tàng Tăng Thiết giáp.',hu:'Người anh nhỏ mà già dặn, hay nhường, luôn đứng chắn trước đội. Đến trước nhưng ít khi kể.'},
{id:'t843',age:10,n:'Tám Bốn Ba',it:'Xe tăng T-54B số hiệu 843',era:'hd',p:'Kháng chiến chống Mỹ',t:'manh',rar:2,b:[55,19,14,14,14,22,2],
 say:['Ảnh em thì nhiều, nhưng anh em mới là người vào trước.','Lần sau em sẽ đo cửa kỹ hơn.'],hl:'Cửa nào cũng phải mở!',
 su:'Xe 843 bị kẹt ở cổng phụ bên trái của Dinh Độc Lập trưa 30/4/1975. Bảo vật quốc gia, thuộc Bảo tàng Lịch sử Quân sự Việt Nam.',hu:'Người em út ồn ào, nổi tiếng, luôn thấy mình nợ anh một lời.'}];
const C=Object.fromEntries(CH.map(c=>[c.id,c]));
const TROOPS={
 no:{n:'Nỏ binh',d:'Bắn trước mỗi trận',hp:16,shot:9},
 hd:{n:'Hỏa đồng',d:'Bắn trước, phá lính gấp đôi',hp:13,shot:7,brk:2},
 tu:{n:'Tượng binh',d:'Tăng công 12%, có trống đồng thì 24%',hp:24,atk:.12},
 kh:{n:'Khiên binh',d:'Nhiều quân, tăng thủ 15%',hp:34,def:.15}};
// Mỗi loại có ba bậc, chỉ khác độ bền: đồng (khóa gốc), bạc (thêm 2), vàng (thêm 3). Kim Cương hộ giáp là lính hiếm nhất.
const BAC=[['đồng',1],['bạc',1.2],['vàng',1.4]];
for(const k of ['no','hd','tu','kh']){const g=TROOPS[k];g.goc=k;g.bac=1;[2,3].forEach(b=>TROOPS[k+b]={...g,n:g.n+' '+BAC[b-1][0],hp:Math.round(g.hp*BAC[b-1][1]),bac:b})}
TROOPS.kc={n:'Kim Cương hộ giáp',d:'Rất bền, tăng thủ 10% và công 5%',hp:52,atk:.05,def:.1,goc:'kc',bac:4};
const RES=['Đồng','Gỗ','Sơn','Gốm'];
// Mỗi trận khắc trận đứng ngay sau nó trong vòng
const FM=[
 {id:'xa',n:'Thường Sơn Xà',m:'Rắn Thường Sơn',d:'35% cơ hội đồng đội đỡ nửa đòn',pt:[[8,30],[20,16],[34,24],[48,38],[62,28],[74,14]]},
 {id:'yn',n:'Yển Nguyệt',m:'Trăng khuyết',d:'Tăng công 15%',pt:[[58,8],[38,12],[24,22],[24,34],[38,44],[58,48]]},
 {id:'nh',n:'Nhạn Hàng',m:'Nhạn bay sóng hàng',d:'Tăng tốc 30%',pt:[[10,46],[22,38],[34,30],[46,22],[58,14],[70,6]]},
 {id:'lc',n:'Liên Châu',m:'Chuỗi hạt châu',d:'Tăng thủ 20%',pt:[[8,28],[21,28],[34,28],[47,28],[60,28],[73,28]]},
 {id:'mt',n:'Mãn Thiên Tinh',m:'Sao đầy trời',d:'Giảm nửa sát thương bắn xa và toàn trận',pt:[[14,12],[40,8],[66,16],[20,42],[46,32],[70,44]]},
 {id:'th',n:'Trung Hư',m:'Trống giữa',d:'Tăng 12% cơ hội Hiển Linh',pt:[[40,6],[64,18],[64,40],[40,50],[16,40],[16,18]]}];
const PLANS=[
 {id:'tp',n:'Tiên phát chế nhân',f:'Lý Thường Kiệt',d:'Hiệp đầu của mỗi trận, cả đội ra đòn trước.'},
 {id:'vk',n:'Vườn không nhà trống',f:'Nhà Trần',d:'Càng vào sâu địch càng yếu: giảm 7% máu mỗi chặng.'},
 {id:'tc',n:'Tâm công',f:'Nguyễn Trãi',d:'Tăng 25% cơ hội cảm hóa bảo vật ở trận cuối.'},
 {id:'cc',n:'Đánh chắc, tiến chắc',f:'Điện Biên Phủ',d:'Tăng thủ 25%, giảm tốc 30%.'},
 {id:'dd',n:'Địa đạo',f:'Củ Chi',d:'Né hoàn toàn loạt bắn xa của địch.'}];
const MAPS=[
 {n:'Sương mù Cổ Loa',p:'Âu Lạc',lv:1,boss:'Lẫy Nỏ Gãy',d:'Ba vòng thành chìm trong sương. Có tiếng dây nỏ không ai kéo.',join:'coloa',pool:['coloa','nua','t843'],sky:['#24504b','#0f2a2a']},
 {n:'Cọc gỗ Bạch Đằng',p:'Nhà Trần',lv:4,boss:'Cọc Gỗ Vô Danh',d:'Nước đang rút. Những chiếc cọc hỏi vì sao không ai gọi tên chúng.',join:'andan',pool:['andan','tamkhi','coloa'],sky:['#35566e','#12202f']},
 {n:'Đêm Kỷ Dậu',p:'Tây Sơn',lv:7,boss:'Ống Lửa Tắt',d:'Pháo Tết và lửa trận lẫn vào nhau.',join:'tamkhi',pool:['vinhtran','andan','tamkhi'],sky:['#7a2a1c','#250d0c']},
 {n:'Lò rèn Vũ Quang',p:'Cần Vương',lv:10,boss:'Lò Rèn Nguội',d:'Rừng Hà Tĩnh, một lò rèn đã nguội hơn trăm năm.',join:'chuatram',pool:['chuatram','vinhtran','t390'],sky:['#3c4a2b','#14190f']},
 {n:'Lòng chảo Điện Biên',p:'Năm 1954',lv:13,boss:'Mảnh Pháo Han',d:'Mưa trong giao thông hào. Đường kéo pháo còn hằn trên núi.',join:'ngoclu',pool:['chuatram','enbac','t390','t843'],sky:['#57503f','#1c1914']}];
const FOES=[{n:'Gương Vỡ',t:'nhanh',k:'guong'},{n:'Chuông Câm',t:'toan',k:'chuong'},{n:'Bình Sứt',t:'manh',k:'binh'},{n:'Lưỡi Han',t:'xuyen',k:'luoi'},{n:'Sách Cháy',t:'nhanh',k:'sach'},{n:'Mặt Nạ Mờ',t:'manh',k:'mat'}];
const QUESTS=[
 {id:'q1',n:'Lập đội có ít nhất 3 bảo vật',v:s=>s.team.filter(Boolean).length,m:3},
 {id:'q2',n:'Gắn 2 đơn vị lính cho đội',v:s=>Object.values(s.own).reduce((a,c)=>a+c.tr.filter(Boolean).length,0),m:2},
 {id:'q3',n:'Thắng 1 trận',v:s=>s.st.win,m:1},
 {id:'q4',n:'Phục dựng 3 lần',v:s=>s.st.forge,m:3},
 {id:'q5',n:'Chữa thương 1 lần',v:s=>s.st.heal,m:1},
 {id:'q6',n:'Chứng kiến Hiển Linh',v:s=>s.st.hl,m:1},
 {id:'q7',n:'Vượt qua “Sương mù Cổ Loa”',v:s=>s.clear>0?1:0,m:1},
 {id:'q8',n:'Đủ đội 6 bảo vật',v:s=>s.team.filter(Boolean).length,m:6},
 {id:'q9',n:'Thu thập 9 bảo vật',v:s=>Object.keys(s.own).length,m:9},
 {id:'q10',n:'Vượt qua “Lòng chảo Điện Biên”',v:s=>s.clear>4?1:0,m:1},
 {id:'d2',n:'Mở thêm đội: vượt chương 1',v:s=>s.clear>0?1:0,m:1,mo:1},
 {id:'d3',n:'Mở thêm đội: vượt chương 3',v:s=>s.clear>2?1:0,m:1,mo:1},
 {id:'d4',n:'Mở thêm đội: thắng 25 trận',v:s=>s.st.win,m:25,mo:1}];
// Cảnh truyện: [người nói, câu]. '' là lời dẫn, 'x' là Kẻ Không Tên
const SCENES={
 open:[['','Ở một ngôi đình không có trên bản đồ, những món đồ cổ thức dậy thành người.'],['ngoclu','Tầm Vông. Dậy đi. Thủ từ mới của đình đã đến.'],['tamvong','Em là Tầm Vông! Em không phải bảo vật quốc gia, nhưng em đánh được!'],['huongkhe','Nó nói thật đấy. Hôm qua nó vừa đánh gãy cái cối xay của em.'],['ngoclu','Ngoài kia, Vô Danh đang nuốt dần ký ức. Vật nào bị quên hẳn sẽ thành một trong số chúng.'],['tamvong','Vậy thì mình đi nhắc cho cả nước nhớ lại!']],
 a0:[['','Chương 1. Sương mù Cổ Loa.'],['nua','Trong sương có dây nỏ đang căng. Đi sát vào nhau.'],['tamvong','Ai đó đang gác thành một mình kìa!']],
 b0:[['coloa','Các ngươi… không phải gián điệp?'],['tamvong','Gián điệp nào mà ồn như em, anh ơi.'],['coloa','…Cũng đúng. Ta theo. Nhưng ta ngủ gần cửa.']],
 a1:[['','Chương 2. Cọc gỗ Bạch Đằng.'],['andan','Một cây gậy cũng ra trận à? Đứng sau ta mà nhìn.'],['tamvong','Đánh cả đội đi! Một mình anh không xong đâu!'],['andan','Ta chưa bao giờ cần ai.']],
 b1:[['andan','Lúc nãy… sao cậu lại đỡ đòn cho tôi?'],['tamvong','Thì anh ở trước mặt em mà.'],['andan','Đồ ngốc. Lần sau tôi trả.']],
 a2:[['','Chương 3. Đêm Kỷ Dậu.'],['ngoclu','Nghe này Tầm Vông. Trống có vỡ thì nhịp vẫn còn, miễn là có người nhớ.'],['tamvong','Sao tự nhiên thầy nói vậy?']],
 b2:[['x','Ngươi là cây gậy đó à? Ta cũng từng là vật thường. Không ai nhớ ta cả.'],['ngoclu','Lùi lại, Tầm Vông!'],['','Tiếng trống tắt giữa chừng. Ngọc Lũ biến mất trong khói.'],['tamkhi','…Khóc xong thì đứng lên, nhóc. Anh đi cùng.']],
 a3:[['','Chương 4. Lò rèn Vũ Quang.'],['huongkhe','Em nứt từ đầu tới chân rồi mà còn đòi đi.'],['tamvong','Thầy đang đợi.'],['huongkhe','Thì vào lò. Anh rèn lại cho. Không ai làm được thì mình làm.']],
 b3:[['tamvong','Lửa này ấm ghê. Như có cả làng ngồi quanh.'],['chuatram','Theo tính toán, anh phải gãy rồi. Em muốn đi theo để xem mình sai ở đâu.']],
 a4:[['','Chương 5. Lòng chảo Điện Biên.'],['x','Ngươi cứu được ai? Rồi ngươi cũng sẽ bị quên.'],['tamvong','Có thể. Nhưng hôm nay em nhớ anh. Vậy là có một người rồi.']],
 b4:[['','Một nhịp trống vang lên trong mưa.'],['ngoclu','Nhịp của con vẫn còn vội lắm, Tầm Vông.'],['tamvong','Thầy!'],['x','Nhớ ta… thì gọi ta là gì?'],['tamvong','Để em đi tìm tên cho anh. Hứa đấy.'],['','Hết phần 1. Cảm ơn bạn đã chơi thử.']]};
const TALKS=[
 ['t390','t843','Anh vào trước mà báo toàn đăng ảnh em.','Ảnh em đẹp hơn. Anh treo một tấm trong tháp pháo đấy.'],
 ['ngoclu','enbac','Trên mặt trống của ta cũng có chim bay.','Vậy ra thầy đã nhìn lên trời trước em hai nghìn năm.'],
 ['andan','tamvong','Ngươi chỉ là một cây gậy, sao ai cũng nhớ?','Chắc tại nhà nào cũng có một cây.'],
 ['coloa','nua','Đêm qua có người đi qua cổng thành.','Là ta. Ta đi tuần giúp ngươi.'],
 ['huongkhe','chuatram','Cậu có bản vẽ hẳn hoi cơ à?','Bản vẽ này bắt đầu từ những người như anh.'],
 ['tamkhi','vinhtran','Đóng cho ta một dấu, ta xin ba vò rượu.','Bác bỏ.']];
// Đặt tranh thật vào thư mục art/ rồi khai báo, ví dụ: {ngoclu:'art/ngoclu.png'}
const ART={};
if(typeof module!=='undefined')module.exports={SUC,RARS,TYPES,ERAS,CH,C,TROOPS,RES,FM,PLANS,MAPS,FOES,QUESTS,TALKS,SCENES};
