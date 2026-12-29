// Chạy: node test/xuong.js
const fs=require('fs'),path=require('path'),A=require('assert');
const src=f=>fs.readFileSync(path.join(__dirname,'../game',f),'utf8').replace(/if\(typeof module.*$/m,'');
const L=new Function(src('data.js')+src('battle.js')+src('xuong.js')+';return{C,CH,TROOPS,QUESTS,PD,BX,hang,tiLePD,tiLeBX,phucDung,luyen,hopLe,soDoi,doiDoi,doiCua,xepDoi,chuan,LO}')();
const all=L.CH.filter(c=>c.id!=='ngoclu').map(c=>c.id),gop=(l,f)=>l.reduce((o,[k,p])=>(o[f(k)]=(o[f(k)]||0)+p,o),{}),sum=l=>l.reduce((a,x)=>a+x[1],0);
const moi=()=>L.chuan({own:{tamvong:{},nua:{},andan:{}},team:['tamvong','nua',null,null,null,null],lost:{},free:0,inv:{no:2,kh:4},q:{},forge:null});
// xác suất hợp lệ với mọi công thức
for(let i=0;i<4000;i++){const a=Array.from({length:4},()=>Math.random()*1000|0);if(!L.hopLe('pd',a))continue;for(const l of [L.tiLePD(a,all),L.tiLeBX(a)]){A(Math.abs(sum(l)-1)<1e-9);A(l.every(x=>x[1]>=0))}}
A(L.hopLe('pd',[160,0,0,0]));A(!L.hopLe('pd',[0,0,0,0]));A(!L.hopLe('bx',[1000,0,0,0]));A(!L.hopLe('bx',[-5,90,0,0]));A(!L.hopLe('bx',[80.5,0,0,0]));
// bí quyết cho tỉ lệ cao với đúng loại; nhiều nguyên liệu thì dễ ra bậc cao hơn
for(const k in L.PD){const p=gop(L.tiLePD(L.PD[k].bq,all),i=>L.C[i].t)[k];console.log('phục dựng',k,(p*100).toFixed(0)+'%');A(p>.6)}
for(const k in L.BX){const r=L.tiLeBX(L.BX[k].bq),p=gop(r,i=>L.TROOPS[i].goc)[k];console.log('binh xưởng',k,(p*100).toFixed(0)+'%',JSON.stringify(Object.fromEntries(Object.entries(gop(r,i=>L.TROOPS[i].bac)).map(([a,b])=>[a,+(b*100).toFixed(1)]))));A(p>.6)}
const cao=a=>L.tiLePD(a,all).filter(x=>L.hang(L.C[x[0]])===1).reduce((s,x)=>s+x[1],0);A(cao([600,600,600,600])>cao([45,45,45,45])+.1);console.log('bậc cao',cao([45,45,45,45]).toFixed(2),'>',cao([600,600,600,600]).toFixed(2));
// lượt miễn phí luôn ra người mới, hai lò không trùng nhau; Ngọc Lũ không ra; người bị Quên Lãng không ra
for(let i=0;i<500;i++){const s=moi();s.free=3;s.lost={t390:1};s.lo[0]={id:L.phucDung(s,[45,45,45,45]),end:0};const b=L.phucDung(s,[45,45,45,45]);A(!s.own[b]&&b!==s.lo[0].id&&b!=='ngoclu'&&b!=='t390')}
// đội
let s=moi();A.equal(L.soDoi(s),1);A(!L.doiDoi(s,1));s.q.d2=1;A(L.doiDoi(s,1));A.deepEqual(s.team.filter(Boolean),[]);L.xepDoi(s,0,'nua');A.equal(L.doiCua(s,'nua'),1);A.deepEqual(s.doi[0].filter(Boolean),['tamvong']);
s=L.chuan(JSON.parse(JSON.stringify(s)));A.equal(s.dc,1);A.deepEqual(s.team.filter(Boolean),['nua']);A(L.doiDoi(s,0));A.deepEqual(s.team.filter(Boolean),['tamvong']);A.deepEqual(s.doi[1].filter(Boolean),['nua']);
s.doi[1][1]='tamvong';s=L.chuan(JSON.parse(JSON.stringify(s)));A.equal(s.doi[1].includes('tamvong'),false);
// bản lưu cũ có một lò đang chạy
s=L.chuan({own:{tamvong:{}},team:['tamvong',null,null,null,null,null],lost:{},free:0,inv:{no:1},q:{},forge:{id:'nua',end:5}});A.deepEqual(s.lo,[{id:'nua',end:5},null]);A.equal(s.forge,null);A.equal(s.inv.no3,0);
s=L.chuan({own:{tamvong:{}},team:['tamvong'],lost:{},free:0,inv:{},q:{},lo:[{id:'__proto__',end:1},'x',3],so:[{x:'pd',a:[1,2,3,4],r:'khong'}],ct:{pd:'a'},dc:9,doi:'x'});A.deepEqual(s.lo,[null,null]);A.deepEqual(s.so,[]);A.equal(s.dc,0);
console.log('ok');
