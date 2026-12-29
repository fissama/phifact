// Nạp các file của game (vốn là script thường) vào một môi trường riêng, với localStorage giả.
const fs=require('fs'),path=require('path'),vm=require('vm');
module.exports=function(){
 const m=new Map(),localStorage={getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>void m.set(k,String(v)),removeItem:k=>void m.delete(k)};
 const ctx=vm.createContext({localStorage,atob,btoa,setTimeout,clearTimeout,console});
 const src=['data.js','bansac.js','xuong.js','save.js','sync.js'].map(f=>fs.readFileSync(path.join(__dirname,'../game',f),'utf8')).join('\n').replace(/if\(typeof module.*$/gm,'');
 vm.runInContext(src+';globalThis.X={Save,createSync,C}',ctx);
 return{...ctx.X,m,plain:o=>JSON.parse(JSON.stringify(o))}};
module.exports.state=(o={})=>({v:1,res:[220,220,220,220],tR:1e12,inv:{no:2,hd:0,tu:0,kh:4},own:{tamvong:{lv:1,xp:0,dup:0,tr:[{t:'kh',hp:34},null,null],hp:48}},team:['tamvong',null,null,null,null,null],sec:'tamvong',lost:{},clear:0,seen:{open:1},forge:null,rep:{},st:{win:0,forge:0,heal:0,hl:0},hlS:{},q:{},plan:'tp',snd:true,sp:1,free:3,...o});
