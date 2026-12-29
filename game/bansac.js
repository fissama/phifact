// Cơ chế bản sắc: Hội Diên Hồng, con nước Bạch Đằng, Khắc bia. Lời, số và manh mối sửa ở đây.
// Kế sách mỗi người ủng hộ. Người chưa có tên ở đây thì chọn theo kiểu đánh.
const UNG={
 tamkhi:['tp','Đánh trước đi! Chờ nữa rượu nguội mất.'],andan:['tp','Ra tay trước. Ta không thích bị động.'],t843:['tp','Lên trước! Lần này tôi đã đo cửa rồi.'],
 nua:['vk','Dọn sạch lối đi. Để chúng tự mệt.'],enbac:['vk','Nhìn từ trên cao, đường tiếp tế của chúng rất dài.'],
 tamvong:['tc','Mình nói chuyện với họ trước được không?'],ngoclu:['tc','Đánh vào lòng người. Lâu hơn, nhưng bền.'],
 t390:['cc','Cứ chậm mà chắc. Tôi đi đầu.'],chuatram:['cc','Tôi tính rồi. Tiến từng bước là ít sai số nhất.'],vinhtran:['cc','Có thứ tự thì mới có thắng lợi.'],
 huongkhe:['dd','Đào hầm đi. Tao đào nhanh lắm.'],coloa:['dd','Đi dưới đất. Không ai thấy, không ai báo.']};
const UNG_KIEU={nhanh:'tp',manh:'cc',xuyen:'dd',toan:'tc'},DONG_LONG=5;
const ungHo=id=>(UNG[id]||[UNG_KIEU[C[id].t]])[0];
// Đồng lòng: kế được nhiều người theo nhất, có ít nhất 2 người ủng hộ. Bằng phiếu thì kế nào cũng được.
function dienHong(ids){const n={};ids.forEach(i=>{const k=ungHo(i);(n[k]=n[k]||[]).push(i)});const m=Math.max(0,...Object.values(n).map(a=>a.length));return{phieu:n,top:m>=2?Object.keys(n).filter(k=>n[k].length===m):[]}}

// Con nước ở chương 2 đổi sau mỗi trận.
const NUOC=[{n:'Nước lên',d:'Cọc còn chìm.'},{n:'Nước đứng',d:'Mặt sông phẳng lặng.'},{n:'Nước rút',d:'Đầu cọc sắp nhô lên.'}];
const NHU={map:1,cong:.65,dich:.8,rut:{cong:1.5,toc:.7},doi:[20,20,20,20]};
const conNuoc=(dau,step)=>(dau+step)%3;

// Khắc bia: mỗi loại Vô Danh có tên thật, ba manh mối và một trang bia. Tên và chuyện là hư cấu.
const MANH=10,CHAT=['Đồng','Gốm','Sắt','Giấy','Gỗ'];
const BIA={
 guong:{ten:'Gương Trăng',mm:['Lau thì ta sáng, bỏ quên thì ta xỉn xanh.','Sáng nào cũng có một khuôn mặt nhìn vào ta.','Sau lưng ta khắc niên hiệu của một ông vua.'],chat:'Đồng',dung:'Để soi mặt',sai:['Để đựng nước','Để che mưa'],era:'pk',
  ke:'Tấm gương của một cô thợ dệt. Cô soi mỗi sáng trước khi ra chợ, đến khi mắt mờ vẫn cầm lên lau.'},
 chuong:{ten:'Chuông Sớm',mm:['Ta được rót ra từ lò, nguội rồi mới có tiếng.','Ta lên tiếng thì cả làng biết trời sắp sáng.','Trên thân ta có bài minh chữ Hán, ghi tên những người góp tiền đúc.'],chat:'Đồng',dung:'Để báo giờ',sai:['Để nấu ăn','Để cân thóc'],era:'pk',
  ke:'Quả chuông nhỏ của một ngôi chùa làng. Chùa không còn, nhưng người già vẫn dậy đúng giờ nó từng kêu.'},
 binh:{ten:'Bình Văn Thừng',mm:['Ta từng là đất mềm, qua lửa mới thành hình.','Mùa khô, cả nhà trông vào ta.','Vết dây thừng còn hằn trên vai ta. Ngày ấy chưa ai biết viết.'],chat:'Gốm',dung:'Để trữ nước',sai:['Để soi mặt','Để gõ nhịp'],era:'co',
  ke:'Chiếc bình của một gia đình ven sông. Dấu ngón tay người nặn vẫn còn ở đáy.'},
 luoi:{ten:'Liềm Mùa Gặt',mm:['Bỏ ngoài mưa, ta đỏ dần rồi mòn đi.','Lúa chín thì người ta mới tìm đến ta.','Ban đêm ta nằm dưới hầm với cả nhà, nghe máy bay bay qua.'],chat:'Sắt',dung:'Để gặt lúa',sai:['Để đánh trận','Để khắc chữ'],era:'hd',
  ke:'Lưỡi liềm của một bà mẹ. Bà gặt một mình suốt những năm các con đi xa.'},
 sach:{ten:'Vở Đèn Dầu',mm:['Người ta lật ta từng trang, tay còn dính bùn.','Trên ta có những chữ o tròn chưa đều.','Lớp học họp buổi tối, học trò có cả ông bà. Cả nước cùng diệt giặc dốt.'],chat:'Giấy',dung:'Để tập viết',sai:['Để ghi nợ','Để gói bánh'],era:'hd',
  ke:'Cuốn vở của một người học chữ ở tuổi sáu mươi. Trang cuối là tên của chính người ấy.'},
 mat:{ten:'Mặt Nạ Hội Làng',mm:['Ta lớn lên trong rừng trước khi có khuôn mặt.','Mỗi năm ta ra sân đình một lần, trẻ con vừa sợ vừa cười.','Năm ấy làng ta vừa đón đạo sắc vua ban.'],chat:'Gỗ',dung:'Để diễn trò',sai:['Để thờ trong nhà','Để che nắng'],era:'pk',
  ke:'Chiếc mặt nạ của người diễn trò trong hội. Khi ông mất, không ai còn nhớ điệu múa.'}};
const CAU=['Vật này làm bằng gì?','Dùng để làm gì?','Thuộc thời nào?'];
const dapAn=k=>[BIA[k].chat,BIA[k].dung,ERAS[BIA[k].era]];
function luaChon(k,cau){return cau===0?CHAT:cau===1?[BIA[k].dung,...BIA[k].sai].sort((a,b)=>a.localeCompare(b,'vi')):Object.values(ERAS)}
// Mỗi Vô Danh thường bị hạ trong trận thắng rơi một mảnh tên. Trùm chương thì không.
function nhatManh(s,E){const g={};E.forEach(u=>{if(u.out&&!u.boss&&BIA[u.k]&&!s.bia[u.k]&&(s.manh[u.k]||0)<MANH){s.manh[u.k]=(s.manh[u.k]||0)+1;g[u.k]=(g[u.k]||0)+1}});return g}
const doanDuoc=(s,k)=>!s.bia[k]&&(s.manh[k]||0)>=MANH&&!s.biaCho[k];
function khacBia(s,k,tra){if(!doanDuoc(s,k))return null;const ok=dapAn(k).every((v,i)=>v===tra[i]);if(ok)s.bia[k]=1;else s.biaCho[k]=1;return ok}
if(typeof module!=='undefined')module.exports={UNG,ungHo,dienHong,DONG_LONG,NUOC,NHU,conNuoc,MANH,BIA,CAU,dapAn,luaChon,nhatManh,doanDuoc,khacBia};
