// Luật chiến đấu thuần: nhận hai đội, trả về danh sách sự kiện để giao diện phát lại.
const lvMul=l=>1+.07*(l-1);
function stats(id,o){const b=C[id].b,m=lvMul(o.lv)*(1+.02*o.dup);return{max:Math.round(b[0]*m),atk:b[1]*m,def:b[2]*m,spd:b[3]*(1+.02*(o.lv-1)),sc:b[4]*(1+.03*(o.lv-1)),li:b[5]+o.dup,slot:b[6]}}
const stage=(hp,max)=>{const r=hp/max;return r>.7?0:r>.5?1:r>.25?2:3};
const beats=(a,b)=>(FM.findIndex(f=>f.id===a)+1)%6===FM.findIndex(f=>f.id===b);
function bonus(ids){const n={};ids.forEach(i=>n[C[i].era]=(n[C[i].era]||0)+1);return{same:Object.values(n).some(v=>v>=3)?1.1:1,mix:Object.keys(n).length===3?8:0}}
function heroUnits(team,own){const bo=bonus(team),drum=team.includes('ngoclu'),uy=team.some(i=>C[i].rar===4);return team.map((id,i)=>{const o=own[id],s=stats(id,o),tr=o.tr.filter(Boolean).map(t=>({t:t.t,hp:t.hp,max:TROOPS[t.t].hp}));return{id,i,rar:C[id].rar,n:C[id].n,t:C[id].t,hp:o.hp,...s,atk:s.atk*bo.same*(uy?SUC.cong:1),li:s.li+bo.mix+(uy?SUC.li:0),lvv:o.lv,drum,tr,heavy:stage(o.hp,s.max)===3,hl:false,out:false}})}
function foeUnits(map,step,plan,lost,rnd=Math.random){const m=MAPS[map],boss=step===3,n=Math.min(6,(boss?4:3)+map+(rnd()<.3?1:0)),mul=lvMul(m.lv+step*.7)*[.96,1.14,1.03,.95,.93][map],w=plan==='vk'?1-.07*step:1;
 return Array.from({length:n},(_,i)=>{const f=FOES[Math.floor(rnd()*6)],b=boss&&i===0,e=(b?1.75:1)*mul,max=Math.round(30*e*w),k=['no','hd','kh'];
 return{i,n:b?(lost?'Bóng '+C[lost].n:m.boss):f.n,k:f.k,lost:b?lost:null,boss:b,t:b?'manh':f.t,hp:max,max,atk:14.5*(b?1.25:1)*mul,def:7*mul,spd:12+rnd()*18+m.lv,li:0,tr:rnd()<.25+map*.13?[k[Math.floor(rnd()*3)]].map(t=>({t,hp:TROOPS[t].hp,max:TROOPS[t].hp})):[],out:false}})}
function simulate(H,E,o,rnd=Math.random){const ev=[],r=(a,b)=>a+(b-a)*rnd(),live=a=>a.filter(u=>!u.out&&u.hp>0),side=[H,E],fm=[o.fh,o.fe],adv=beats(o.fh,o.fe)?1:beats(o.fe,o.fh)?-1:0;
 const ak=s=>(s===0?adv:-adv)*.2+1,start=E.reduce((a,u)=>a+u.hp,0),startH=H.reduce((a,u)=>a+u.hp,0);
 const snap=u=>({hp:Math.max(0,Math.round(u.hp)),tr:u.tr.map(t=>({...t})),out:u.out,hl:u.hl,lostNow:u.lostNow});
 const tbon=(u,k)=>u.tr.reduce((a,t)=>a+(t.hp>0&&TROOPS[t.t][k]?TROOPS[t.t][k]*(TROOPS[t.t].goc==='tu'&&u.drum?2:1):0),0);
 // o.nhu: 1 là nhử, 2 là nhử đúng lúc nước rút. Hiệp đầu nhịn đòn, nước rút thì địch mắc cạn từ hiệp hai.
 let rd=0;const rut=o.nhu===2,nhuCong=s=>!o.nhu||!rd?1:rd===1?(s?NHU.dich:NHU.cong):rut&&!s?NHU.rut.cong:1;
 const eff=(u,s)=>({atk:u.atk*ak(s)*(fm[s]==='yn'?1.15:1)*(1+tbon(u,'atk'))*nhuCong(s),def:u.def*(fm[s]==='lc'?1.2:1)*(1+tbon(u,'def'))*(s===0&&o.plan==='cc'?1.25:1),spd:u.spd*(fm[s]==='nh'?1.3:1)*(s===0&&o.plan==='cc'?.7:1)*(s===1&&rut&&rd>1?NHU.rut.toc:1)});
 function hit(s,u,v,raw,op={}){const d=1-s;let dmg=raw*100/(100+eff(v,d).def*3.2),crit=op.crit||rnd()<(u.rar===3&&!op.shot?SUC.chi:.08);if(crit)dmg*=1.5;let guard=null;
  if(fm[d]==='mt'&&(op.shot||u.t==='toan'))dmg*=.5;
  if(fm[d]==='xa'&&!op.shot&&rnd()<.35){const m=live(side[d]).filter(x=>x!==v);if(m.length){guard=m[Math.floor(rnd()*m.length)].i;dmg*=.5}}
  dmg=Math.max(1,Math.round(dmg));let left=dmg,brk=0;const pha=(op.brk||1)/(v.rar===1?SUC.ben:1);
  if(!op.pierce)for(const t of v.tr){if(t.hp<=0)continue;const p=left*pha,a=Math.min(t.hp,p);t.hp=Math.round(t.hp-a);left=Math.max(0,Math.round((p-a)/pha));if(t.hp<=0)brk++;if(!left)break}
  v.hp-=left;if(v.hp<=0){v.hp=0;v.out=true;if(d===0){if(v.heavy)v.lostNow=true;else v.hp=1}}
  ev.push({k:'hit',s,u:u.i,v:v.i,dmg,crit,brk,guard,shot:op.shot,fx:op.fx,first:op.first!==false,to:snap(v)});return !v.out}
 function awaken(v,u){if(v.out||v.hl||v.hp/v.max>.5||u.out)return;const p=v.li+(o.li||0)+(v.hp/v.max<=.25?18:0)+(o.fh==='th'?12:0);if(rnd()*100<p){v.hl=true;ev.push({k:'hl',v:v.i,to:snap(v)});strike(0,v,u,true)}}
 function strike(s,u,forced,counter){const foes=live(side[1-s]);if(!foes.length)return;const a=eff(u,s).atk*r(.88,1.12)*(u.hl&&!counter?1.1:1),crit=!!u.hl;let v=forced&&!forced.out?forced:foes[Math.floor(rnd()*foes.length)],hits=[];
  if(u.t==='toan')foes.forEach((x,i)=>{hits.push(x);hit(s,u,x,a*.52,{crit,fx:'wave',first:i===0})});
  else{hits.push(v);hit(s,u,v,a,{crit,pierce:u.t==='xuyen',fx:u.t==='xuyen'?'pierce':u.t==='manh'?'double':'slash'});if(u.t==='manh'){const nx=foes[foes.indexOf(v)+1]||foes[foes.indexOf(v)-1];if(nx){hits.push(nx);hit(s,u,nx,a*.55,{crit,fx:'double',first:false})}}}
  if(s===1)for(const x of hits)awaken(x,u)}
 ev.push({k:'phase',n:'Trương cơ',d:'Hai bên bắn xa',adv});
 const shots=[];[0,1].forEach(s=>live(side[s]).forEach(u=>u.tr.forEach(t=>{if(TROOPS[t.t].shot&&t.hp>0)shots.push([s,u,t.t])})));
 live(H).forEach(u=>{if(u.rar===2)shots.push([0,u,null])});
 if(!shots.length)ev.push({k:'note',n:'Không bên nào bắn xa'});
 for(const[s,u,t]of shots){if(s===1&&o.plan==='dd'){if(!shots.dd){shots.dd=1;ev.push({k:'note',n:'Cả đội xuống địa đạo, né loạt bắn'})}continue}const f=live(side[1-s]);if(!f.length)break;const v=f[Math.floor(rnd()*f.length)];if(!t){hit(s,u,v,eff(u,s).atk*SUC.ban,{shot:'rieng',fx:'volley'});continue}hit(s,u,v,TROOPS[t].shot*(1+.05*((s?MAPS[o.map].lv:u.lvv||1)-1)),{shot:t,brk:TROOPS[t].brk,fx:'volley'})}
 for(rd=1;rd<=3&&live(H).length&&live(E).length;rd++){ev.push({k:'phase',n:'Tương kích',d:'Cận chiến, hiệp '+rd,adv});
  if(rut&&rd===2){live(E).forEach(u=>u.tr.forEach(t=>t.hp=Math.floor(t.hp/2)));ev.push({k:'note',n:'Nước rút! Thuyền địch mắc cọc',e:E.map(snap)})}
  const ord=[...live(H).map(u=>[0,u]),...live(E).map(u=>[1,u])].map(([s,u])=>[s,u,eff(u,s).spd*r(.9,1.1)+(rd===1&&s===0&&o.plan==='tp'?999:0)]).sort((a,b)=>b[2]-a[2]);
  for(const[s,u]of ord){if(u.out)continue;if(!live(side[1-s]).length)break;strike(s,u)}}
 const eL=E.reduce((a,u)=>a+u.hp,0),all=!live(E).length,none=!live(H).length,hL=H.reduce((a,u)=>a+u.hp,0),ratio=1-eL/start;
 const rank=all?(hL>=startH*.98?'S':'A'):none?'D':ratio>1-hL/startH&&ratio>=.5?'B':'C';
 return{ev,rank,win:'SAB'.includes(rank),adv}}
if(typeof module!=='undefined')module.exports={simulate,heroUnits,foeUnits,stats,stage,beats};
