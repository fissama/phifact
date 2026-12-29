// Bản lưu: ô lưu, kiểm tra, chuyển đổi phiên bản, dự phòng. Không đụng tới giao diện hay mạng.
const Save=(()=>{
const GUEST='hon-co-vat-1',VER=1,MAX=65536;
// Khi đổi cấu trúc bản lưu: tăng VER và thêm hàm chuyển đổi, ví dụ MIG[1]=d=>({...d,v:2,moi:0})
const MIG={};
let uid=null;
const ls=()=>globalThis.localStorage;
const get=k=>{try{return ls().getItem(k)}catch(e){return null}},put=(k,v)=>{try{v==null?ls().removeItem(k):ls().setItem(k,v);return true}catch(e){return false}};
const json=k=>{try{return JSON.parse(get(k))}catch(e){return null}};
const slot=(u=uid)=>u?`${GUEST}:tk:${u}`:GUEST;
const bad=(m,code)=>{throw Object.assign(new Error(m),{code:code||'hong'})};
const isO=o=>!!o&&typeof o==='object'&&!Array.isArray(o),num=(n,a=0,b=1e15)=>typeof n==='number'&&n>=a&&n<=b;
// Giá trị trong bản lưu được ghép thẳng vào HTML, nên chỉ cho chữ, số và vài dấu vô hại.
// Trường lạ vẫn được giữ, để bản lưu mới hơn không mất dữ liệu.
function plain(v,d=0){if(d>8)bad('quá sâu');if(v===null||typeof v==='boolean')return v;
 if(typeof v==='number')return Number.isFinite(v)?v:bad('số lạ');
 if(typeof v==='string')return /^[\p{L}\p{N} _.-]{0,64}$/u.test(v)?v:bad('chữ lạ');
 if(Array.isArray(v))return v.map(x=>plain(x,d+1));
 if(isO(v)){const o={};for(const k of Object.keys(v)){if(!/^[\w-]{1,40}$/.test(k)||k==='__proto__')bad('khóa lạ');o[k]=plain(v[k],d+1)}return o}
 return bad('kiểu lạ')}
/** Trả về bản lưu an toàn, hoặc ném lỗi (code 'moi' nếu do bản game mới hơn tạo ra). */
function clean(raw){let d=plain(raw);if(!isO(d)||!num(d.v,1))bad('không phải bản lưu');
 if(d.v>VER)bad('bản lưu mới hơn game','moi');
 while(d.v<VER){const v=d.v;if(!MIG[v])bad('không chuyển đổi được');d=MIG[v](d);if(!(d.v>v))bad('chuyển đổi lỗi')}
 if(!isO(d.own)||!Object.keys(d.own).length||!Array.isArray(d.team))bad('thiếu đội');
 for(const id in d.own){const o=d.own[id];if(!Object.hasOwn(C,id)||!isO(o)||!num(o.lv,1,999)||!num(o.xp)||!num(o.dup,0,99)||!num(o.hp)||!Array.isArray(o.tr))bad('nhân vật '+id);
  if(!o.tr.every(t=>t===null||isO(t)&&Object.hasOwn(TROOPS,t.t)&&num(t.hp)))bad('lính của '+id)}
 const opt=(k,f)=>{if(d[k]!==undefined&&!f(d[k]))bad(k)},nums=o=>isO(o)&&Object.values(o).every(n=>num(n));
 opt('res',a=>Array.isArray(a)&&a.length===RES.length&&a.every(n=>num(n)));opt('tR',n=>num(n));opt('inv',nums);opt('st',nums);
 opt('clear',n=>num(n,0,MAPS.length)&&Number.isInteger(n));opt('free',n=>num(n));opt('sp',n=>num(n,1,8));opt('snd',b=>typeof b==='boolean');
 opt('lost',o=>nums(o)&&Object.keys(o).every(i=>Object.hasOwn(C,i)));opt('rep',nums);['seen','q','hlS','lv','bia','biaCho'].forEach(k=>opt(k,isO));opt('manh',nums);
 opt('forge',f=>f===null||isO(f)&&num(f.end)&&Object.hasOwn(C,f.id));
 const co=id=>Object.hasOwn(d.own,id);if(!co(d.sec))d.sec=Object.keys(d.own)[0];
 if(d.doi!==undefined)d.doi=Array.isArray(d.doi)?d.doi.map(l=>Array.isArray(l)?l.map(i=>co(i)?i:null):[]):[];
 if(d.tR>Date.now())d.tR=Date.now();
 if(d.rep)for(const id in d.rep)if(!co(id))delete d.rep[id];
 const t=[...new Set(d.team.filter(i=>typeof i==='string'&&co(i)))];
 d.team=d.team.length===6&&t.length===d.team.filter(Boolean).length?d.team:[...t,...Array(6).fill(null)].slice(0,6);
 if(!d.team.some(Boolean))d.team[0]=Object.keys(d.own)[0];
 return d}
const decode=code=>{const t=String(code).trim();if(t.length>MAX*2)bad('quá dài');let d;try{d=JSON.parse(atob(t))}catch(e){bad('không đọc được')}return clean(d)};
/** Dấu vân tay của tiến trình. Bỏ nguyên liệu tự sinh để tab bỏ quên không bị coi là có thay đổi. */
const canon=v=>Array.isArray(v)?'['+v.map(canon).join()+']':isO(v)?'{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canon(v[k])).join()+'}':JSON.stringify(v);
function print(s){const{tR,res,...r}=s,t=canon(r);let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}return t.length+'.'+(a>>>0).toString(36)+(b>>>0).toString(36)}
/** Game tự chỉnh bản lưu khi mở (thêm trường mới...). Việc đó không tính là người chơi có thay đổi. */
function rehash(cu,s){const k=slot()+':m',m=json(k);if(m&&m.hash===cu)put(k,JSON.stringify({...m,hash:print(s)}))}
/** Đã chơi thật chưa, hay chỉ mới mở game? */
const played=s=>!!s&&((s.st&&(s.st.win>0||s.st.forge>0))||s.clear>0||Object.keys(s.own).length>3||Object.values(s.own).some(o=>o.lv>1));
const sum=s=>({clear:s.clear||0,n:Object.keys(s.own).length,lv:Math.max(...Object.values(s.own).map(o=>o.lv))});
// Dự phòng: giữ 5 bản gần nhất cho mỗi chủ (khách hoặc tài khoản) trong trình duyệt này.
const BK=GUEST+':du-phong',list=()=>{const l=json(BK);return Array.isArray(l)?l:[]};
const backups=()=>list().filter(b=>b&&b.u===uid);
function backup(data,why){if(!data)return;const l=[{at:Date.now(),why,u:uid,data},...list()];let n=0;put(BK,JSON.stringify(l.filter(b=>b.u!==uid||n++<5).slice(0,20)))}
/** Đọc ô lưu. Bản không đọc được thì được cất riêng, không bị ghi đè. err: null | 'hong' | 'moi' */
function read(u=uid){const raw=get(slot(u));if(raw==null)return{s:null,err:null};try{return{s:clean(JSON.parse(raw)),err:null}}catch(e){put(`${GUEST}:hong:${Date.now()}`,raw);return{s:null,err:e.code==='moi'?'moi':'hong'}}}
return{GUEST,VER,get,put,json,slot,clean,decode,print,played,sum,backup,backups,rehash,read,use(u){uid=u||null},get uid(){return uid}}})();
if(typeof module!=='undefined')module.exports=Save;
