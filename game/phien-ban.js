// Bản mới và bảo trì. Chỉ chạy ở bản đã build (KHO.ban có giá trị); chạy thẳng từ thư mục game/ thì đứng yên.
// /version.json: mã bản đang phục vụ. /status.json: {"state":"open|soon|closed","msg":"..."} do ConfigMap trên cụm quyết định.
const PhienBan=(()=>{
const cu=typeof KHO!=='undefined'&&KHO.ban||'',CACH=5*60e3;let dong=false,hen=null,lan=0;
const lay=u=>fetch(u,{cache:'no-store'}).then(r=>r.ok?r.json():null).catch(()=>null);
const hien=(lop,chu,nut)=>{const e=document.querySelector('#ban');if(!e)return;e.className=lop;e.textContent='';const p=document.createElement('p');p.textContent=chu;
 if(lop==='dong'){const h=document.createElement('h2');h.textContent='Đình đang tu sửa';e.append(h)}
 e.append(p);if(nut){const b=document.createElement('button');b.className='pri';b.textContent=nut;b.onclick=()=>location.reload();e.append(b)}e.hidden=false};
async function xem(){clearTimeout(hen);lan=Date.now();const[tt,b]=await Promise.all([lay('status.json'),lay('version.json')]);
 if(tt&&tt.state==='closed'){dong=true;hien('dong',tt.msg||'Game đang bảo trì. Tiến trình của bạn vẫn được giữ, hãy quay lại sau ít phút.','Thử lại')}
 else if(dong&&tt)return location.reload();
 else if(b&&b.build&&b.build!==cu)hien('moi','Đã có bản cập nhật mới.','Tải lại');
 else if(tt&&tt.state==='soon')hien('soon',tt.msg||'Sắp bảo trì. Hãy đánh xong trận đang dở.');
 else{const e=document.querySelector('#ban');if(e)e.hidden=true}
 hen=setTimeout(xem,dong?30e3:CACH)}
if(cu){xem();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lan>60e3)xem()})}
return{ten:()=>cu?`Phiên bản ${KHO.so} (${cu})`:'Bản chạy từ mã nguồn'}})();
