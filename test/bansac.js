// Chạy: node test/bansac.js
const fs=require('fs'),path=require('path'),A=require('assert');
const src=f=>fs.readFileSync(path.join(__dirname,'../game',f),'utf8').replace(/if\(typeof module.*$/m,'');
const L=new Function(src('data.js')+src('bansac.js')+src('battle.js')+';return{CH,PLANS,FOES,FM,BIA,ungHo,dienHong,dapAn,luaChon,nhatManh,doanDuoc,khacBia,heroUnits,foeUnits,stats,simulate}')();
// lựa chọn luôn chứa đáp án, không trùng; loại địch khớp FOES
for(const f of L.FOES){A(L.BIA[f.k]);[0,1,2].forEach(i=>{const l=L.luaChon(f.k,i);A(l.includes(L.dapAn(f.k)[i]),f.k+i);A.equal(new Set(l).size,l.length)})}
for(const c of L.CH)A(L.PLANS.some(p=>p.id===L.ungHo(c.id)));
A.deepEqual(L.dienHong(['tamvong','huongkhe','nua']).top,[]);A.deepEqual(L.dienHong([]).top,[]);
A.deepEqual(L.dienHong(['huongkhe','coloa','nua']).top,['dd']);A.equal(L.dienHong(['huongkhe','coloa','tamvong','ngoclu']).top.length,2);
const s={manh:{},bia:{},biaCho:{}};L.nhatManh(s,[{k:'guong',out:true},{k:'guong',out:false},{k:'mat',out:true,boss:true}]);A.deepEqual(s.manh,{guong:1});
A.equal(L.khacBia(s,'guong',L.dapAn('guong')),null);s.manh.guong=10;A.equal(L.khacBia(s,'guong',['Gỗ','x','y']),false);A.equal(L.khacBia(s,'guong',L.dapAn('guong')),null);s.biaCho={};A.equal(L.khacBia(s,'guong',L.dapAn('guong')),true);A(!L.doanDuoc(s,'guong'));L.nhatManh(s,[{k:'guong',out:true}]);A.equal(s.manh.guong,10);
// nước rút: có lời báo ở hiệp hai, nhử sai con nước thì không
const own={};['tamvong','nua','coloa'].forEach(id=>{own[id]={lv:5,dup:0,tr:[]};own[id].hp=L.stats(id,own[id]).max});
const dem=nhu=>{let n=0;for(let i=0;i<200;i++)n+=L.simulate(L.heroUnits(Object.keys(own),own),L.foeUnits(1,0,'tp',null),{fh:'xa',fe:'xa',plan:'tp',map:1,nhu}).ev.some(e=>e.k==='note'&&e.e)?1:0;return n};
A(dem(2)>100);A.equal(dem(1),0);A.equal(dem(0),0);
console.log('ok');
