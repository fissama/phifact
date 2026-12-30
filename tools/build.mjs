// Đóng gói game/ thành dist/ để phát hành. Chạy: npm run build
//  - gộp và nén các script thường (giữ nguyên cách viết, không đổi sang module), đóng gói riêng phần three.js để tải sau
//  - băm tên mọi file: nội dung không đổi thì tên không đổi, trình duyệt giữ 1 năm, lên bản mới chỉ tải phần đã đổi
//  - tạo ảnh thu nhỏ và khung mặt cắt sẵn, nén gzip trước
//  - kiểm dung lượng theo tools/han-muc.json, vượt thì dừng
import{build,transform}from'esbuild';import sharp from'sharp';
import{createHash}from'node:crypto';import{gzipSync}from'node:zlib';import{execSync}from'node:child_process';
import{mkdirSync,readFileSync,readdirSync,rmSync,writeFileSync}from'node:fs';import{createRequire}from'node:module';import path from'node:path';import{fileURLToPath}from'node:url';
const ROOT=fileURLToPath(new URL('..',import.meta.url)),G=path.join(ROOT,'game'),D=path.join(ROOT,'dist'),doc=f=>readFileSync(path.join(G,f),'utf8');
const git=()=>{try{return execSync('git rev-parse --short=12 HEAD',{cwd:ROOT,stdio:['ignore','pipe','ignore']}).toString().trim()}catch{return'cuc-bo'}};
const BAN=process.env.BUILD_ID||git(),SO=JSON.parse(readFileSync(path.join(ROOT,'package.json'))).version,DICH=['es2020','safari14.1'];
const HM=JSON.parse(readFileSync(path.join(ROOT,'tools/han-muc.json')));
rmSync(D,{recursive:true,force:true});
const ds=[];
/** Ghi file có mã băm trong tên, trả về đường dẫn tương đối. */
const ghi=(ten,noi,nhom)=>{const b=Buffer.from(noi),h=createHash('sha256').update(b).digest('hex').slice(0,10),{dir,name,ext}=path.parse(ten),f=path.posix.join(dir,`${name}.${h}${ext}`);luu(f,b,nhom);return f};
const luu=(f,b,nhom)=>{const p=path.join(D,f);mkdirSync(path.dirname(p),{recursive:true});writeFileSync(p,b);let gz=b.length;if(/\.(js|css|html|json|txt)$/.test(f)&&f!=='config.js'){const z=gzipSync(b,{level:9});gz=z.length;writeFileSync(p+'.gz',z)}ds.push({f,nhom,b:b.length,gz})};

/* ảnh */
const{MAT}=createRequire(import.meta.url)(path.join(G,'tranh.js')),anh={};
await Promise.all(readdirSync(path.join(G,'tranh')).filter(f=>f.endsWith('.webp')).map(async f=>{const k=f.slice(0,-5),b=readFileSync(path.join(G,'tranh',f)),m=await sharp(b).metadata();
 const them=async(duoi,s,q)=>{const o=await s.webp({quality:q,effort:5,smartSubsample:true}).toBuffer();if(o.length<b.length)anh[`${k}@${duoi}`]=ghi(`tranh/${k}-${duoi}.webp`,o,'anh')};
 anh[k]=ghi('tranh/'+f,b,'anh');
 if(k.startsWith('bg-')&&m.width>1280)await them('nho',sharp(b).resize({width:1280}),74);
 else if(m.height>=1600)await them('nho',sharp(b).resize({height:840}),80);
 // Khung mặt: hệ 300x420 của game quy về kích thước ảnh thật
 if(MAT[k]){const t=m.width/300,[x,y,w]=MAT[k].map(v=>Math.round(v*t));await them('mat',sharp(b).extract({left:x,top:y,width:Math.min(w,m.width-x),height:Math.min(w,m.height-y)}).resize(200,200,{fit:'cover'}),78)}}));

/* kiểu dáng và font */
const html=doc('index.html'),font=[];
const cssMap=new Map();let css='';
for(const[,f]of html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g))css+=doc(f)+'\n';
css=css.replace(/url\((font|tranh)\/([^)]+)\)/g,(_,d,f)=>{const k=d+'/'+f;if(!cssMap.has(k)){const p=d==='tranh'?anh[f.replace(/\.webp$/,'')]:ghi(k,readFileSync(path.join(G,k)),'font');if(!p)throw new Error('CSS trỏ tới ảnh không có: '+k);cssMap.set(k,p);if(/bvp-(latin|vietnamese)-400|lalezar/.test(k))font.push(p)}return`url(${cssMap.get(k)})`});
const cssF=ghi('a.css',(await transform(css,{loader:'css',minify:true,target:DICH})).code,'dau');
for(const f of readdirSync(path.join(G,'font')).filter(f=>f.endsWith('.txt')))luu('font/'+f,readFileSync(path.join(G,'font',f)),'khac');

/* script */
const mod=async f=>(await build({entryPoints:[path.join(G,f)],bundle:true,minify:true,format:'esm',target:DICH,write:false,legalComments:'eof',nodePaths:[path.join(ROOT,'node_modules')]})).outputFiles[0].contents;
const san=ghi('san-khau.js',await mod('san-khau.js'),'san'),fx=ghi('fx-runtime.js',await mod('fx-runtime.js'),'khac');
const sbN=readdirSync(path.join(G,'vendor')).find(f=>/^supabase-.*\.js$/.test(f)),sb=ghi('vendor/'+sbN,doc('vendor/'+sbN),'sau');
luu('vendor/supabase-LICENSE.txt',readFileSync(path.join(G,'vendor/supabase-LICENSE.txt')),'khac');
const sc=[...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]);if(!sc.includes('config.js'))throw new Error('index.html thiếu config.js');
// san và fx nạp bằng import() nên bắt buộc có './' ở đầu
const KHO={ban:BAN,so:SO,anh,san:'./'+san,fx:'./'+fx,sb};
const js=`const KHO=${JSON.stringify(KHO)};\n`+sc.filter(f=>f!=='config.js').map(f=>doc(f).replace(/^if\(typeof module!=='undefined'\).*$/gm,'')).join('\n;');
const jsF=ghi('a.js',(await transform(js,{minify:true,target:DICH,charset:'utf8'})).code,'dau');

/* trang: config.js cố ý không băm, máy chủ sinh ra theo môi trường */
const dau=font.map(f=>`<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>`).join('')+`<link rel="stylesheet" href="${cssF}"><link rel="prefetch" href="${sb}" as="script"><script defer src="config.js"></script><script defer src="${jsF}"></script></head>`;
luu('index.html',Buffer.from(html.replace(/<link rel="stylesheet" href="[^"]+">\n?/g,'').replace(/<script src="[^"]+"><\/script>/g,'').replace(/(href|src)="tranh\/([^"]+)\.webp"/g,(_,t,k)=>{if(!anh[k])throw new Error('index.html trỏ tới ảnh không có: '+k);return`${t}="${anh[k]}"`}).replace('</head>',()=>dau)),'dau');
luu('config.js',readFileSync(path.join(G,'config.js')),'dau');luu('version.json',Buffer.from(JSON.stringify({build:BAN,version:SO})),'khac');

/* hạn mức */
const kb=n=>(n/1024).toFixed(1)+' KB',tong=n=>ds.filter(d=>d.nhom===n).reduce((a,d)=>a+d.gz,0);let loi=0;
const xet=(ten,co,han)=>{const x=co>han*1024;loi+=x;console.log(`${x?'VƯỢT':'  ok'}  ${ten.padEnd(44)}${kb(co).padStart(10)} / ${han} KB`)};
console.log(`Bản ${SO} (${BAN})`);
xet('Tải lần đầu: html, css, js (gzip)',tong('dau'),HM.dau);xet('Font',tong('font'),HM.font);xet('Sân khấu three.js (gzip, tải sau)',tong('san'),HM.san);xet('Thư viện tài khoản (gzip, tải sau)',tong('sau'),HM.sau);
for(const d of ds.filter(d=>d.nhom==='anh'&&d.b>HM.motAnh*1024*.9))xet('Ảnh '+d.f,d.b,HM.motAnh);
xet('Tổng ảnh',ds.filter(d=>d.nhom==='anh').reduce((a,d)=>a+d.b,0),HM.tongAnh);
if(loi){console.error(`::error::${loi} mục vượt hạn mức trong tools/han-muc.json. Giảm dung lượng, hoặc nới hạn mức trong cùng PR và nói rõ lý do.`);process.exit(1)}
