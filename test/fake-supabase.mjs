// Máy chủ thử trên máy mình: phục vụ game và giả lập phần Supabase mà game dùng.
// Chạy: npm install && npm run thu, rồi mở http://localhost:8787. Dữ liệu mất khi tắt. Không dùng để phát hành.
import http from'node:http';import{readFile}from'node:fs/promises';import{randomUUID}from'node:crypto';import{pathToFileURL}from'node:url';import path from'node:path';import{openDb}from'./db.mjs';
// Thêm --dist (hoặc biến GOC=dist) để chạy bản đã đóng gói thay vì mã nguồn.
const MIME={'.woff2':'font/woff2','.json':'application/json','.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp'};
export async function serve({port=8787,confirm=false,log=()=>{},goc=process.env.GOC||'game'}={}){
 const GAME=new URL(`../${goc}/`,import.meta.url);let san=null;
 // Mã nguồn dùng 'three' từ node_modules nên phải đóng gói ngay lúc gọi; bản dist đã có sẵn.
 const goiSan=()=>san=san||import('esbuild').then(e=>e.build({entryPoints:[new URL('san-khau.js',GAME).pathname],bundle:true,format:'esm',write:false})).then(r=>r.outputFiles[0].contents);
 const db=await openDb(),users=new Map(),tok=new Map(),S={down:false,mail:[],status:{state:'open'},ban:null},b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
 const pub=u=>({id:u.id,aud:'authenticated',role:'authenticated',email:u.email,user_metadata:u.meta,app_metadata:{},identities:[{}],created_at:u.at});
 const ses=u=>{const exp=Math.floor(Date.now()/1000)+3600,a=`${b64({alg:'none'})}.${b64({sub:u.id,exp,n:randomUUID()})}.eA`,r=randomUUID();tok.set(a,u);tok.set(r,u);return{access_token:a,refresh_token:r,token_type:'bearer',expires_in:3600,expires_at:exp,user:pub(u)}};
 const link=(u,type,to)=>{const s=ses(u),l=`${to}#access_token=${s.access_token}&refresh_token=${s.refresh_token}&expires_in=3600&expires_at=${s.expires_at}&token_type=bearer&type=${type}`;S.mail.push({to:u.email,type,link:l});log(`Thư giả gửi ${u.email} (${type}):\n${l}`)};
 const srv=http.createServer(async(q,res)=>{const url=new URL(q.url,'http://x'),p=url.pathname,out=(c,o)=>{res.writeHead(c,{'content-type':'application/json'});res.end(o===undefined?'':JSON.stringify(o))},err=(c,code)=>out(c,{code:c,error_code:code,msg:code});
  try{
   if(!/^\/(auth|rest)\//.test(p)){if(p==='/config.js'){res.writeHead(200,{'content-type':'text/javascript'});return res.end(`const CONFIG={supabaseUrl:location.origin,supabaseKey:'gia-lap'};`)}
    if(p==='/status.json')return out(200,S.status);if(p==='/version.json'&&S.ban)return out(200,{build:S.ban});
    if(p==='/san-khau.js'&&goc==='game'){const b=await goiSan();res.writeHead(200,{'content-type':'text/javascript'});return res.end(b)}
    const f=new URL('.'+(p==='/'?'/index.html':p),GAME);if(!f.href.startsWith(GAME.href))return out(404,{});const d=await readFile(f).catch(()=>null);if(!d)return out(404,{});res.writeHead(200,{'content-type':MIME[path.extname(f.pathname)]||'application/octet-stream'});return res.end(d)}
   if(S.down)return q.socket.destroy();
   let raw='';for await(const c of q)raw+=c;const b=raw?JSON.parse(raw):{},a=(q.headers.authorization||'').replace('Bearer ',''),me=tok.get(a),to=url.searchParams.get('redirect_to');
   if(p==='/auth/v1/signup'){const email=b.email.toLowerCase();if(users.has(email))return confirm?out(200,{...pub({id:randomUUID(),email,meta:{}}),identities:[]}):err(422,'user_already_exists');if(b.password.length<8)return err(422,'weak_password');
    const u={id:randomUUID(),email,pw:b.password,meta:b.data||{},ok:!confirm,at:new Date().toISOString()};users.set(email,u);await db.q('insert into auth.users(id,email) values($1,$2)',[u.id,email]);if(confirm){link(u,'signup',to);return out(200,pub(u))}return out(200,ses(u))}
   if(p==='/auth/v1/token'){if(url.searchParams.get('grant_type')==='refresh_token'){const u=tok.get(b.refresh_token);return u?out(200,ses(u)):err(400,'refresh_token_not_found')}
    const u=users.get(b.email.toLowerCase());return!u||u.pw!==b.password?err(400,'invalid_credentials'):!u.ok?err(400,'email_not_confirmed'):out(200,ses(u))}
   if(p==='/auth/v1/recover'){const u=users.get(b.email.toLowerCase());if(u)link(u,'recovery',to);return out(200,{})}
   if(p==='/auth/v1/logout'){tok.delete(a);return out(204)}
   if(p==='/auth/v1/user'){if(!me)return err(403,'bad_jwt');me.ok=true;if(q.method==='PUT'){if(b.password===me.pw)return err(422,'same_password');if(b.password)me.pw=b.password}return out(200,pub(me))}
   const role=me?'authenticated':'anon',as=(s,v)=>db.as(me?.id,role,s,v);
   if(p==='/rest/v1/saves')return out(200,await as('select rev,data from public.saves'));
   if(p==='/rest/v1/rpc/save_progress')return out(200,(await as('select public.save_progress($1::jsonb,$2) r',[JSON.stringify(b.p_data),b.p_rev]))[0].r);
   if(p==='/rest/v1/rpc/delete_account'){await as('select public.delete_account()');users.delete(me.email);for(const[k,u]of tok)if(u===me)tok.delete(k);return out(204)}
   out(404,{message:'không có'})}
  catch(e){if(!res.headersSent)out(400,{message:e.message,code:e.code})}});
 await new Promise(r=>srv.listen(port,'127.0.0.1',r));return Object.assign(S,{db,url:`http://localhost:${srv.address().port}/`,close:()=>{srv.closeAllConnections();srv.close();return db.close()}})}
if(import.meta.url===pathToFileURL(process.argv[1]).href){const s=await serve({confirm:process.argv.includes('--xac-nhan'),...(process.argv.includes('--dist')?{goc:'dist'}:{}),log:console.log});console.log('Mở '+s.url)}
