// Tranh đã được duyệt. Muốn gắn tranh mới: chép file .webp vào game/tranh/ rồi thêm tên (không đuôi) vào CO.
// Tên file theo PROMPT-CODEX-ASSETS.md và PROMPT-CODEX.md. Tên nào chưa có ở đây thì game tự dùng hình vẽ tạm bằng code.
// Ảnh HUD ở đây đã cắt lề và thu nhỏ từ art-ref/. Khung kéo giãn dùng trong style.css, mục "tranh Codex".
const CO=new Set(['tamkhi-thuong','tamkhi-chien','tamkhi-hien-linh','tamkhi-noi-vu',
 'bac-dankhi','bac-quankhi','bac-danhkhi','bac-lekhi',
 'bg-binhxuong','bg-chuathuong','bg-cuon','bg-doi','bg-home','bg-map-1','bg-map-2-dung','bg-map-2-len','bg-map-2','bg-map-3','bg-map-4','bg-map-5','bg-phucdung','bg-title',
 'cs-cong','cs-linh','cs-mau','cs-thu','cs-toc','cs-trinhsat',
 'danh-manh','danh-nhanh','danh-toan','danh-xuyen',
 'foe-binh','foe-boss-1','foe-boss-2','foe-boss-3','foe-boss-4','foe-boss-5','foe-chuong','foe-guong','foe-luoi','foe-mat','foe-sach','foe-x',
 'ke-cc','ke-dd','ke-tc','ke-tp','ke-vk',
 'khung-bang','khung-caudoi','khung-giay','khung-hoanhphi','khung-nut','khung-nut-phu','khung-the',
 'linh-hd-bac','linh-hd-dong','linh-hd-vang','linh-kc','linh-kh-bac','linh-kh-dong','linh-kh-vang','linh-no-bac','linh-no-dong','linh-no-vang','linh-tu-bac','linh-tu-dong','linh-tu-vang',
 'lo-chay','lo-trong','lo-xong',
 'nav-caidat','nav-dinh','nav-doi','nav-luc','nav-nhiemvu','nav-xuattran','nav-xuong',
 'tt-1','tt-2','tt-3',
 'ui-bia','ui-chieu','ui-chutuong','ui-cot','ui-cuavong','ui-dong','ui-favicon','ui-go','ui-gom','ui-hienlinh','ui-khoa','ui-kinhnghiem','ui-logo','ui-manh','ui-ruonglinh','ui-son','ui-thang','ui-thua','ui-xu-ngua','ui-xu-sap',
 'thoi-co','thoi-hd','thoi-pk',
 'vat-binh','vat-chuong','vat-guong','vat-luoi','vat-mat','vat-sach']);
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
