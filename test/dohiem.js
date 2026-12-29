// Chạy: node test/dohiem.js [số chuyến mỗi chương]. Kiểm tra độ hiếm, tuổi, bản lưu cũ và cân bằng 12 cổ vật.
const fs=require('fs'),vm=require('vm'),assert=require('assert'),doc=f=>fs.readFileSync(__dirname+'/../game/'+f,'utf8');
const x={module:{exports:{}},Math,console};vm.createContext(x);
const app=doc('app.js'),khop=app.match(/\nfunction khop[^\n]*/)[0];
vm.runInContext(doc('data.js')+doc('bansac.js')+doc('battle.js')+khop+';this.G={C,CH,SUC,RARS,TROOPS,FM,stats,heroUnits,foeUnits,simulate,khop}',x);const G=x.G,{C,CH}=G;
// Tuổi: 10-30, cách nhau 1-2 tuổi, đúng thứ tự từ hiện vật mới nhất tới cổ nhất
assert.deepEqual([...CH].sort((a,b)=>a.age-b.age).map(c=>c.id).join(),'t843,t390,enbac,chuatram,tamvong,andan,huongkhe,vinhtran,tamkhi,nua,coloa,ngoclu');
const tuoi=CH.map(c=>c.age).sort((a,b)=>a-b);assert.equal(tuoi[0],10);assert.equal(tuoi[11],30);assert(tuoi.every((a,i)=>!i||a-tuoi[i-1]>0&&a-tuoi[i-1]<=2));
CH.forEach(c=>{assert(G.RARS[c.rar]);assert.equal(c.b[6],c.rar===1?3:2,c.id)});
// Bản lưu cũ: t390 từ 3 ô xuống 2, coloa từ 2 lên 3, lính thừa về kho, máu không vượt mức tối đa
const d={inv:{no:0,hd:0,tu:0,kh:1},own:{t390:{lv:1,dup:0,hp:70,tr:[{t:'kh',hp:34},null,{t:'no',hp:16}]},coloa:{lv:1,dup:0,hp:20,tr:[{t:'tu',hp:24},null]}}};G.khop(d);
assert.equal(d.own.t390.tr.length,2);assert.equal(d.inv.no,1);assert.equal(d.inv.kh,1);assert.equal(d.own.t390.hp,58);assert.equal(d.own.coloa.tr.length,3);assert.equal(d.own.coloa.hp,20);
// Sức mạnh riêng. Tắt Hiển Linh khi đo, vì đòn Hiển Linh luôn chí mạng.
const doi=ids=>Object.fromEntries(ids.map(i=>{const o={lv:5,dup:0,tr:[]};o.hp=G.stats(i,o).max;return[i,o]}));
const dem=(id,loc,n=600)=>{let r=0,t=0;for(let i=0;i<n;i++){const o=doi([id]),e=G.simulate(G.heroUnits([id],o).map(u=>({...u,li:0})),G.foeUnits(2,0,'tp',null),{fh:'lc',fe:'lc',plan:'tp',map:2}).ev.filter(v=>v.k==='hit'&&v.s===0);const[a,b]=loc(e);r+=a;t+=b}return r/t};
const ban=e=>[e.filter(v=>v.shot==='rieng').length,1],chi=e=>[e.filter(v=>v.crit&&!v.shot).length,e.filter(v=>!v.shot).length];
assert.equal(dem('t390',ban),1);assert.equal(dem('tamvong',ban),0);assert(dem('nua',chi)>dem('tamvong',chi)+.1);
const cong=ids=>G.heroUnits(ids,doi(ids))[0];assert(Math.abs(cong(['nua','ngoclu','vinhtran']).atk/cong(['nua']).atk-1.05)<1e-9);assert.equal(cong(['nua','ngoclu','vinhtran']).li-cong(['nua']).li,4);
console.log('Kiểm tra luật: đạt');
// Cân bằng: đội 6 ngẫu nhiên đầy lính, cấp thấp hơn khuyên dùng để tỉ lệ vượt quanh 50%
const N=+process.argv[2]||4000,ids=CH.map(c=>c.id),w={},n={};ids.forEach(i=>w[i]=n[i]=0);let W=0,T=0;const chuong=[];
for(const[map,lv]of[[2,2],[3,5],[4,8]]){let q=0;for(let k=0;k<N;k++){const own={},team=[...ids].sort(()=>Math.random()-.5).slice(0,6);
 for(const i of team){const o={lv,dup:0};o.hp=G.stats(i,o).max;o.tr=Array.from({length:C[i].b[6]},(_,j)=>{const t=['kh','no','tu'][j%3];return{t,hp:G.TROOPS[t].hp}});own[i]=o}
 let ok=1;for(let st=0;st<4&&ok;st++){const D=team.filter(i=>own[i].hp>1);if(!D.length){ok=0;break}const f=()=>G.FM[Math.random()*6|0].id,H=G.heroUnits(D,own),o=G.simulate(H,G.foeUnits(map,st,'tp',null),{fh:f(),fe:f(),plan:'tp',map});
  H.forEach(u=>{own[u.id].hp=Math.max(1,Math.round(u.hp));own[u.id].tr=u.tr.filter(t=>t.hp>0).map(t=>({t:t.t,hp:t.hp}))});if(!o.win)ok=0;
  else if(st<3&&Math.random()<.5)D.forEach(i=>{const m=G.stats(i,own[i]).max;own[i].hp=Math.min(m,Math.round(own[i].hp+m*.12))})}
 team.forEach(i=>{w[i]+=ok;n[i]++});W+=ok;T++;q+=ok}chuong.push(Math.round(100*q/N)+'%')}
const tb=100*W/T,lech=Object.fromEntries(ids.map(i=>[i,+(100*w[i]/n[i]-tb).toFixed(1)])),v=Object.values(lech),rong=Math.max(...v)-Math.min(...v);
console.log('Vượt chương 3, 4, 5:',chuong.join(', '));console.log('Lệch theo điểm phần trăm:',lech);console.log('Khoảng cách lớn nhất:',rong.toFixed(1));if(N>=4000)assert(rong<5,'Cổ vật chênh nhau quá 5 điểm');
