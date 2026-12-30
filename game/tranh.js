// Tranh đã được duyệt. Muốn gắn tranh mới: chép file .webp vào game/tranh/ rồi thêm tên (không đuôi) vào CO.
// Tên file theo PROMPT-CODEX-ASSETS.md và PROMPT-CODEX.md. Tên nào chưa có ở đây thì game tự dùng hình vẽ tạm bằng code.
const CO=new Set(['tamkhi-thuong','tamkhi-chien','tamkhi-hien-linh','tamkhi-noi-vu']);
// Khung mặt trong hệ 300x420: x, y, cạnh. Tranh nhân vật nào cũng phải có ít nhất dáng thuong.
const MAT={'tamkhi-thuong':[105,9,72],'tamkhi-chien':null,'tamkhi-hien-linh':null};
// Bước build đặt KHO: tên file đã băm, và các bản thu nhỏ (k@nho để xem nhỏ, k@mat là khung mặt đã cắt sẵn). Chạy từ mã nguồn thì dùng ảnh gốc. ban có thể là số khi gọi qua map(tranh), lúc đó bỏ qua.
const khoAnh=typeof KHO==='undefined'?{}:KHO.anh;
// Điện thoại: bản thu nhỏ đủ nét, nhẹ hơn khoảng 3 lần khi tải và 4 lần trong bộ nhớ.
const manNho=typeof innerWidth==='number'&&Math.min(innerWidth,innerHeight)<=500;
const tranh=(k,ban)=>!CO.has(k)?'':khoAnh[k+'@'+(typeof ban==='string'&&ban||(manNho?'nho':''))]||khoAnh[k]||`tranh/${k}.webp`;
const coTranh=id=>CO.has(id+'-thuong');
const anh=(k,c='')=>CO.has(k)?`<img class="${c}" src="${tranh(k)}" alt="">`:'';
if(typeof module!=='undefined')module.exports={CO,MAT,tranh,coTranh,anh};
