// Đồng bộ một bản lưu với server. Không biết gì về Supabase hay giao diện, nên thử được bằng server giả.
// Server cấp số phiên bản (rev). Máy chỉ ghi được khi đang giữ đúng rev mới nhất.
function createSync({uid,api,get,set,ask,idle,status=()=>{},ready=()=>{},ignoreLocal=false,gap=30000,now=Date.now,later=(f,ms)=>setTimeout(f,ms),cancel=t=>clearTimeout(t)}){
const MK=Save.slot(uid)+':m';let m={rev:0,hash:null,sent:null,...Save.json(MK)},timer=null,run=null,stopped=false,pulled=false,first=true,last=-1e15,lastPull=0;
const keep=()=>{if(!stopped)Save.put(MK,JSON.stringify(m))},fp=()=>Save.print(get()),dirty=()=>fp()!==m.hash;
const adopt=(rev,hash)=>{m={rev,hash,sent:null};keep()};
// Game có thể thêm trường mới khi nhận bản lưu, nên lấy dấu vân tay sau khi nhận.
const take=(rev,data)=>{set(data);adopt(rev,fp())};
async function reconcile(r){
 if(!r||!r.data){m={rev:0,hash:null,sent:null};return}
 if(r.rev===m.rev)return;
 const data=Save.clean(r.data),h=Save.print(data);
 // Lần ghi trước đã tới server nhưng máy chưa nhận được trả lời
 if(h===m.sent||h===fp())return adopt(r.rev,h);
 await idle();if(stopped)return;
 const known=m.hash!==null;
 if(known?!dirty():ignoreLocal||!Save.played(get())){take(r.rev,data);return}
 if(known||Save.played(data)){const pick=await ask(get(),data);if(stopped)return;
  if(pick==='tk'){Save.backup(get(),'Bản trong máy, không chọn khi đồng bộ');take(r.rev,data);return}
  Save.backup(data,'Bản trên tài khoản, không chọn khi đồng bộ')}
 m={rev:r.rev,hash:null,sent:null};keep()}
async function push(){for(let i=0;i<4&&!stopped&&dirty();i++){const s=JSON.parse(JSON.stringify(get())),h=Save.print(s);m.sent=h;keep();
  const r=await api.save(s,m.rev);if(stopped)return;last=now();
  if(r.ok)return adopt(r.rev,h);
  await reconcile(r)}}
function go(){if(stopped)return Promise.resolve(false);if(run)return run;cancel(timer);timer=null;
 return run=(async()=>{try{status('dang');
   if(!pulled){const r=await api.load();if(stopped)return false;await reconcile(r);if(stopped)return false;pulled=true;lastPull=now()}
   await push();if(stopped)return false;if(first){first=false;ready()}
   status(dirty()?'cho':'xong');return !dirty()}
  catch(e){if(!stopped)status(e.code==='moi'?'game-cu':e.offline?'mat-mang':'loi');return false}
  finally{run=null;if(!stopped&&dirty())plan()}})()}
function plan(){if(stopped||timer||run)return;timer=later(()=>{timer=null;go()},Math.max(2000,last+gap-now()))}
return{
 go,
 /** Gọi sau mỗi lần game lưu. */
 touch(){if(!stopped&&!timer&&!run&&dirty()){status('cho');plan()}},
 /** Quay lại tab hoặc có mạng lại: hỏi server xem máy khác có bản mới không. */
 wake(){if(now()-lastPull>15000)pulled=false;return go()},
 synced:()=>!dirty(),
 /** Bỏ hẳn: mọi việc đang chạy dở không được đụng vào bản lưu nữa. */
 stop(){stopped=true;cancel(timer)}}}
if(typeof module!=='undefined')module.exports=createSync;
