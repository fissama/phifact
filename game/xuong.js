// Luật xưởng và đội: công thức phục dựng, binh xưởng, bậc lính, 4 đội. Số và công thức sửa ở đây.
// Bậc hiếm của cổ vật chỉ được đọc qua hàm này. Khi đổi cách xếp độ hiếm, sửa đúng một chỗ.
const bacCV=c=>c.rar;
const LO=2,CHO_CHUA=2,NL_MAX=999,TOI_THIEU={pd:160,bx:80},MAC_DINH={pd:[45,45,45,45],bx:[20,40,10,10]},GIO=[10,20,30,40],SO_MAX=30;
// Khuynh hướng: tỉ lệ bốn nguyên liệu (Đồng, Gỗ, Sơn, Gốm) càng gần thì càng dễ ra. Bí quyết: gần đúng từng số (lệch tối đa 40) thì tỉ lệ rất cao.
const PD={nhanh:{tl:[.4,.2,.3,.1],bq:[520,180,360,120]},manh:{tl:[.45,.15,.1,.3],bq:[720,240,150,480]},xuyen:{tl:[.2,.5,.2,.1],bq:[210,640,280,110]},toan:{tl:[.25,.1,.35,.3],bq:[330,120,560,450]}};
const BX={no:{tl:[.25,.5,.12,.13],bq:[160,420,90,110]},hd:{tl:[.45,.2,.23,.12],bq:[450,150,210,90]},tu:{tl:[.18,.27,.18,.37],bq:[150,260,170,430]},kh:{tl:[.1,.4,.3,.2],bq:[80,380,310,190]}};
const DO_NHAY=14,LECH=40;
const tong=a=>a.reduce((x,y)=>x+y,0),gan=(a,t)=>{const s=tong(a);return Math.exp(-DO_NHAY*t.reduce((x,v,i)=>x+(a[i]/s-v)**2,0))+.03},trung=(a,b)=>b.every((v,i)=>Math.abs(a[i]-v)<=LECH);
const hopLe=(k,a)=>Array.isArray(a)&&a.length===4&&a.every(n=>Number.isInteger(n)&&n>=0&&n<=NL_MAX)&&tong(a)>=TOI_THIEU[k];
// Bậc 0 (thường) đến 1 (hiếm nhất), tự co theo số bậc đang dùng.
function hang(c){const l=[...new Set(CH.map(bacCV))].sort((a,b)=>a-b);return l.length<2?0:l.indexOf(bacCV(c))/(l.length-1)}
function tiLePD(a,ids){const q=Math.min(1,tong(a)/2000);const w=ids.map(id=>{const c=C[id],f=PD[c.t],h=hang(c);return gan(a,f.tl)*(trung(a,f.bq)?4:1)*(1+(1-h)*3*(1-q)+h*3*q)}),s=tong(w);return ids.map((id,i)=>[id,w[i]/s])}
const boc=(l,r)=>{let x=r*tong(l.map(v=>v[1]));for(const[k,p]of l)if((x-=p)<0)return k;return l[l.length-1][0]};
/** Chọn người thức dậy. Ngọc Lũ chỉ về theo cốt truyện, người đang bị Quên Lãng không ra. */
function phucDung(s,a,rnd=Math.random){let ids=CH.filter(c=>c.id!=='ngoclu'&&s.lost[c.id]==null).map(c=>c.id);
 if(s.free>0){const m=ids.filter(i=>!s.own[i]&&!s.lo.some(f=>f&&f.id===i));if(m.length)ids=m}
 return boc(tiLePD(a,ids),rnd())}
const choPD=id=>GIO[Math.round(hang(C[id])*(GIO.length-1))]*1000;
/** Tỉ lệ từng loại lính theo khóa TROOPS. */
function tiLeBX(a){const q=Math.min(1,tong(a)/1500),ks=Object.keys(BX),bq=ks.find(k=>trung(a,BX[k].bq)),w=ks.map(k=>gan(a,BX[k].tl)*(k===bq?4:1)),s=tong(w),kc=.002+.028*q+(bq?.02:0),v=.03+.22*q+(bq?.2:0),b=.17+.23*q,r=[['kc',kc]];
 ks.forEach((k,i)=>{const p=w[i]/s*(1-kc);r.push([k,p*(1-v-b)],[k+2,p*b],[k+3,p*v])});return r}
const luyen=(a,rnd=Math.random)=>boc(tiLeBX(a),rnd());
const ghiSo=(s,x,a,r)=>{s.so=[{x,a:[...a],r},...s.so].slice(0,SO_MAX)};
// Bốn đội: s.team là đội đang chọn, s.doi giữ cả bốn. Mỗi cổ vật chỉ ở một đội.
const MO_DOI=QUESTS.filter(q=>q.mo).map(q=>q.id),soDoi=s=>1+MO_DOI.filter(i=>s.q[i]).length,trong=()=>Array(6).fill(null);
function doiDoi(s,x){if(x===s.dc||!(x>=0&&x<soDoi(s)))return false;s.doi[s.dc]=s.team;s.dc=x;s.team=s.doi[x];return true}
const doiCua=(s,id)=>s.team.includes(id)?s.dc:s.doi.findIndex((d,i)=>i!==s.dc&&d.includes(id));
function xepDoi(s,o,id){const k=doiCua(s,id);if(k>=0){const d=k===s.dc?s.team:s.doi[k];d[d.indexOf(id)]=null;if(k!==s.dc)s.doi[k]=[...d.filter(Boolean),...trong()].slice(0,6)}s.team[o]=id}
/** Đưa bản lưu cũ hoặc lệch về đúng dạng: một lò thành hai lò, một đội thành bốn đội. */
function chuan(s){const f=x=>x&&typeof x==='object'&&Object.hasOwn(C,x.id)&&typeof x.end==='number'?{id:x.id,end:x.end,...(Array.isArray(x.a)&&x.a.length===4&&x.a.every(Number.isInteger)?{a:x.a}:{})}:null;
 s.lo=(Array.isArray(s.lo)?s.lo:[]).slice(0,LO).map(f);while(s.lo.length<LO)s.lo.push(null);
 if(s.forge){const i=s.lo.indexOf(null);if(i>=0){s.lo[i]=f(s.forge);s.forge=null}}
 s.so=(Array.isArray(s.so)?s.so:[]).filter(r=>r&&Array.isArray(r.a)&&r.a.length===4&&r.a.every(Number.isInteger)&&(r.x==='pd'?Object.hasOwn(C,r.r):Object.hasOwn(TROOPS,r.r))).slice(0,SO_MAX);
 s.ct={pd:[...MAC_DINH.pd],bx:[...MAC_DINH.bx],...(s.ct||{})};for(const k in MAC_DINH)if(!Array.isArray(s.ct[k])||s.ct[k].length!==4||!s.ct[k].every(n=>Number.isInteger(n)&&n>=0&&n<=NL_MAX))s.ct[k]=[...MAC_DINH[k]];
 for(const k in TROOPS)if(typeof s.inv[k]!=='number')s.inv[k]=0;
 if(!Number.isInteger(s.dc)||s.dc<0||s.dc>=soDoi(s))s.dc=0;
 const co=new Set(s.team.filter(Boolean)),d=Array.isArray(s.doi)?s.doi:[];
 s.doi=Array.from({length:4},(_,i)=>{if(i===s.dc)return s.team;const l=(Array.isArray(d[i])?d[i]:[]).filter(x=>x&&s.own[x]&&!co.has(x)&&co.add(x));return[...l,...trong()].slice(0,6)});return s}
if(typeof module!=='undefined')module.exports={bacCV,LO,CHO_CHUA,NL_MAX,TOI_THIEU,PD,BX,hopLe,tiLePD,tiLeBX,phucDung,luyen,choPD,soDoi,doiDoi,doiCua,xepDoi,chuan,ghiSo};
