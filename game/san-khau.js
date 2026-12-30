// Sân khấu trận đấu 2D vẽ bằng three.js. Không có mô hình 3D: camera trực giao, đơn vị là pixel CSS, gốc ở góc trên trái.
// Canvas trong suốt nằm trên giao diện HTML. Mỗi khung hình tối đa 5 lệnh vẽ: nền cut-in, 2 nhân vật, hoa bay, hiệu ứng.
//   nhân vật   : 1 tấm phẳng dán tranh, trượt vào, lao tới, thở nhẹ
//   hiệu ứng   : hình của fx-runtime.js (cùng dữ liệu với bản 2D) gom vào một BufferGeometry dùng lại
//   hoa bay    : vị trí tính trong vertex shader, CPU không phải làm gì
import{WebGLRenderer,OrthographicCamera,Scene,Mesh,Points,PlaneGeometry,BufferGeometry,BufferAttribute,DynamicDrawUsage,ShaderMaterial,Texture,ShapeUtils,Vector2,DoubleSide,LinearFilter,LinearMipmapLinearFilter}from'three';
import{shapes,effects,origin}from'./fx-runtime.js';

const VS='varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const DAI={};for(const e of effects)DAI[e.id]=e.durationMs;
const MAX_DINH=9000,GIU_TRANH=8,HOA=56;
const kep=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ra=x=>1-(1-kep(x))**3;
const vat=(vertexShader,fragmentShader,uniforms,them)=>new ShaderMaterial({vertexShader,fragmentShader,uniforms,transparent:true,depthTest:false,depthWrite:false,side:DoubleSide,...them});

export function taoSan({ve,hong}){
const cv=document.createElement('canvas');cv.className='san3';
const gl=new WebGLRenderer({canvas:cv,alpha:true,antialias:false,powerPreference:'high-performance',stencil:false,depth:false});
gl.setClearColor(0,0);
const nhe=matchMedia('(prefers-reduced-motion:reduce)').matches;
const scene=new Scene(),cam=new OrthographicCamera(0,1,0,1,-10,10),O={value:0};

/* nền cut-in: tối dần và vệt tốc độ */
const uC={t:O,a:{value:0},tl:{value:1}};
const cut=new Mesh(new PlaneGeometry(1,1),vat(VS,`varying vec2 u;uniform float t,a,tl;
float r(float x){return fract(sin(x*91.7)*4375.5);}
void main(){vec2 p=(u-vec2(.3,.5))*vec2(tl,1.);float g=atan(p.y,p.x)*24.,k=floor(g),d=length(p);
float v=step(.62,r(k+floor(t*14.)))*smoothstep(.22,.75,d)*smoothstep(.5,.0,abs(fract(g)-.5));
vec3 c=mix(vec3(.05,.12,.14),vec3(.11,.40,.34),smoothstep(.9,.0,d));c=mix(c,vec3(1.,.87,.58),v*.75);
float b=smoothstep(.0,.05,u.y-.06-.06*u.x)*smoothstep(.0,.05,.94-.06*(1.-u.x)-u.y);gl_FragColor=vec4(c,a*mix(.55,.94,b));}`,uC));

/* nhân vật */
const trong=new Texture();
const tam=()=>{const m=new Mesh(new PlaneGeometry(1,1),vat(VS,`varying vec2 u;uniform sampler2D m;uniform float a,s;
void main(){vec4 c=texture2D(m,u);gl_FragColor=vec4(mix(c.rgb,vec3(c.a),s),c.a)*a;}`,{m:{value:trong},a:{value:0},s:{value:0}},{premultipliedAlpha:true}));m.visible=false;return m};
const nv=tam(),cu=tam();

/* hoa bay */
const hg=new BufferGeometry(),hp=new Float32Array(HOA*3),hs=new Float32Array(HOA*3);
for(let i=0;i<HOA;i++){hp[i*3]=Math.random();hp[i*3+1]=Math.random();hs[i*3]=Math.random();hs[i*3+1]=.4+Math.random()*.6;hs[i*3+2]=Math.random()}
hg.setAttribute('position',new BufferAttribute(hp,3));hg.setAttribute('h',new BufferAttribute(hs,3));
const uH={t:O,w:{value:1},hh:{value:1},px:{value:1},m:{value:0},k:{value:0}};
const hoa=new Points(hg,vat(`attribute vec3 h;uniform float t,w,hh,px,m;varying float q,o;
void main(){float v=mix(.035,.2,m)*h.y,y=fract(position.y+t*v),x=fract(position.x+t*v*.45+sin(t*.8+h.x*6.3)*.015);
q=t*(1.+h.y)+h.x*6.3;o=smoothstep(0.,.1,y)*smoothstep(1.,.85,y);if(m<.5&&h.z>.45)o=0.;
gl_Position=projectionMatrix*modelViewMatrix*vec4(x*w,y*hh,0.,1.);gl_PointSize=mix(9.,17.,m)*h.y*px;}`,
`varying float q,o;uniform float k;void main(){vec2 p=gl_PointCoord-.5;float c=cos(q),s=sin(q);p=mat2(c,-s,s,c)*p;p.y*=1.5+.9*sin(q*1.7);
float d=length(p)*2.;if(d>1.)discard;gl_FragColor=vec4(mix(vec3(.95,.72,.67),vec3(1.,.87,.58),k),o*.8*smoothstep(1.,.7,d));}`,uH));
hoa.frustumCulled=false;hoa.visible=!nhe;

/* hiệu ứng */
const fg=new BufferGeometry(),fp=new Float32Array(MAX_DINH*3),fc=new Float32Array(MAX_DINH*4);
for(const[k,a,n]of[['position',fp,3],['mau',fc,4]]){const b=new BufferAttribute(a,n);b.setUsage(DynamicDrawUsage);fg.setAttribute(k,b)}
const hu=new Mesh(fg,vat('attribute vec4 mau;varying vec4 c;void main(){c=mau;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}','varying vec4 c;void main(){gl_FragColor=c;}',{}));
hu.frustumCulled=false;fg.setDrawRange(0,0);
[cut,cu,nv,hoa,hu].forEach((m,i)=>{m.renderOrder=i;scene.add(m)});cut.visible=false;

let dinh=0,X=0,Y=0,S=1,F=1;const MAU=new Map();
const mau=h=>{let c=MAU.get(h);if(!c){const n=parseInt(h.slice(1),16);MAU.set(h,c=[(n>>16)/255,(n>>8&255)/255,(n&255)/255])}return c};
const them=(x,y,c,a)=>{if(dinh>=MAX_DINH)return;fp[dinh*3]=X+(x-origin[0])*S*F;fp[dinh*3+1]=Y+(y-origin[1])*S;fc.set(c,dinh*4);fc[dinh*4+3]=a;dinh++};
const quat=(cx,cy,r,c,a,b=a)=>{const n=Math.max(10,Math.min(40,r*S*.6|0));for(let i=0;i<n;i++){const p=i/n*6.2832,q=(i+1)/n*6.2832;them(cx,cy,c,a);them(cx+Math.cos(p)*r,cy+Math.sin(p)*r,c,b);them(cx+Math.cos(q)*r,cy+Math.sin(q)*r,c,b)}};
function hinh(s){const c=mau(s.color);
 if(s.kind==='disc')quat(s.cx,s.cy,s.r,c,1);
 else if(s.kind==='ring'){const n=48;for(let i=0;i<n;i++){const p=i/n*6.2832,q=(i+1)/n*6.2832,P=[Math.cos(p),Math.sin(p)],Q=[Math.cos(q),Math.sin(q)],d=(v,o)=>them(s.cx+v[0]*(o?s.rx:s.irx),s.cy+v[1]*(o?s.ry:s.iry),c,1);d(P,1);d(P,0);d(Q,1);d(Q,1);d(P,0);d(Q,0)}}
 else if(s.kind==='capsule'){const dx=s.x2-s.x1,dy=s.y2-s.y1,l=Math.hypot(dx,dy)||1,x=-dy/l*s.w/2,y=dx/l*s.w/2;for(const[a,b,o]of[[s.x1,s.y1,.2],[s.x2+x,s.y2+y,1],[s.x2-x,s.y2-y,1]])them(a,b,c,o)}
 else{const P=s.points.map(([x,y])=>new Vector2(x,y));for(const t of ShapeUtils.triangulateShape(P,[]))for(const i of t)them(P[i].x,P[i].y,c,1)}}

/* kho tranh: giải mã ngoài luồng chính, đẩy lên GPU trước khi vào trận, giữ tối đa GIU_TRANH tấm */
const kho=new Map();
async function giaiMa(n){
 if(n.url){const b=await(await fetch(n.url)).blob();return createImageBitmap(b,{premultiplyAlpha:'premultiply'})}
 const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(n.svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="600" height="840" '));await i.decode();
 const c=document.createElement('canvas');c.width=600;c.height=840;c.getContext('2d').drawImage(i,0,0,600,840);return createImageBitmap(c,{premultiplyAlpha:'premultiply'})}
function lay(id,hl){const n=ve(id,hl);let t=kho.get(n.k);if(t){kho.delete(n.k);kho.set(n.k,t);return t}
 t=giaiMa(n).then(b=>{const x=new Texture(b);x.flipY=false;x.minFilter=LinearMipmapLinearFilter;x.magFilter=LinearFilter;x.generateMipmaps=true;x.needsUpdate=true;gl.initTexture(x);b.close&&b.close();return x});
 t.catch(()=>kho.delete(n.k));kho.set(n.k,t);
 for(const[k,v]of kho){if(kho.size<=GIU_TRANH)break;kho.delete(k);v.then(x=>{if(x!==nv.material.uniforms.m.value&&x!==cu.material.uniforms.m.value)x.dispose()}).catch(()=>{})}
 return t}

/* trạng thái và vòng lặp */
let chay=0,W=1,H=1,khung=null,ti=1,R=[0,0,1,1],A={},C=null,M=0,ds=[],truoc=0,veCuoi=0,dem=0,tong=0,luot=0;
const doCo=()=>{const e=cv.parentNode;if(!e)return;W=e.clientWidth||1;H=e.clientHeight||1;gl.setPixelRatio(Math.min(devicePixelRatio||1,2)*ti);gl.setSize(W,H,false);cam.right=W;cam.bottom=H;cam.updateProjectionMatrix();
 cut.scale.set(W,H,1);cut.position.set(W/2,H/2,0);uC.tl.value=W/H;uH.w.value=W;uH.hh.value=H;uH.px.value=gl.getPixelRatio();
 const a=e.getBoundingClientRect(),b=khung.getBoundingClientRect(),h=b.height*(W>640?1.12:1.25);R=[b.left-a.left+b.width/2,b.bottom-a.top-h/2,h*300/420,h]};
const ro=new ResizeObserver(()=>{if(chay)doCo()});
const dat=(m,x,y,h,a,s=0)=>{m.visible=a>.004;m.position.set(x,y,0);m.scale.set(h*300/420,h,1);m.material.uniforms.a.value=a;m.material.uniforms.s.value=s};
// Máy yếu thì hạ dần độ phân giải, cuối cùng tắt hoa bay. Bỏ qua khung dài bất thường (đổi tab, giải mã).
function canChinh(d){if(d>250)return;tong+=d;if(++dem<45)return;const tb=tong/dem;dem=tong=0;if(tb<24)return;if(ti>.45){ti=Math.max(.45,ti*.78);doCo()}else hoa.visible=false}
function ve1(n){if(!chay)return;try{ve2(n)}catch(e){console.error(e);dung();cv.remove();hong()}}
function ve2(n){chay=requestAnimationFrame(ve1);canChinh(n-truoc);truoc=n;
 // Chỉ còn hoa bay và nhịp thở thì vẽ khoảng 30 hình/giây cho đỡ nóng máy; có chuyển động thật thì vẽ đủ.
 const dong=ds.length||C||n-A.t0<260||A.lao&&n-A.lao<260||M&&n-M<1800;if(!dong&&n-veCuoi<28)return;veCuoi=n;O.value=n/1000;
 const k=ra((n-A.t0)/200),tho=nhe?0:Math.sin(n/900)*.004,l=A.lao?kep((n-A.lao)/230):1,lx=Math.sin(l*Math.PI)*(A.huong||1)*R[2]*.13;
 if(C){const q=(n-C.t0)/C.dai,v=ra(q*5),r=kep((1-q)*7);cut.visible=true;uC.a.value=Math.min(v,r);const h=H*1.32;if(C.x){nv.material.uniforms.m.value=C.x;dat(nv,W*.27-(1-v)*W*.35+q*W*.025,H*.74,h,Math.min(v,r),kep(1-q*7))}else nv.visible=false;cu.visible=false;if(q>=1){C=null;cut.visible=false;if(A.x)nv.material.uniforms.m.value=A.x;else nv.visible=false}}
 else{if(A.x)dat(nv,R[0]-(1-k)*R[2]*.22+lx,R[1],R[3]*(1+tho),k);if(A.cu&&k<1){cu.material.uniforms.m.value=A.cu;dat(cu,R[0]+k*R[2]*.12,R[1],R[3],1-k)}else cu.visible=false}
 const mm=M?kep((n-M)/250)*kep((M+1700-n)/400):0;uH.m.value=mm;uH.k.value=mm;
 dinh=0;ds=ds.filter(f=>{const t=(performance.now()-f.t)*f.v;if(t>=DAI[f.id])return false;X=f.x;Y=f.y;S=f.s;F=f.f;const q=t/DAI[f.id];quat(origin[0],origin[1],34,f.id==='hienlinh'?[.56,.94,.81]:f.id==='enemy'?[.5,.55,.54]:[1,.8,.4],.42*(1-q),0);for(const s of shapes(f.id,t,{seed:f.seed}))hinh(s);return true});
 fg.setDrawRange(0,dinh);hu.visible=dinh>0;if(dinh)for(const x of['position','mau']){const b=fg.attributes[x];b.clearUpdateRanges();b.addUpdateRange(0,dinh*b.itemSize);b.needsUpdate=true}
 gl.render(scene,cam)}
const dung=()=>{if(chay)cancelAnimationFrame(chay);chay=0};
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();dung();cv.remove();hong()});
gl.compile(scene,cam);

return{
 canvas:cv,so:()=>({lenh:gl.info.render.calls,tam:gl.info.render.triangles,anh:gl.info.memory.textures,ti}),
 /** Tải và đẩy sẵn tranh của cả đội lên GPU để không khựng giữa trận. */
 nap:l=>Promise.allSettled(l.slice(0,GIU_TRANH).map(([i,h])=>lay(i,h))),
 mo(e,o){khung=o;A={t0:0};C=null;M=0;ds=[];dem=tong=0;nv.visible=cu.visible=false;e.append(cv);ro.disconnect();ro.observe(e);truoc=performance.now();chay=requestAnimationFrame(ve1);doCo()},
 async nhanVat(id,hl,nhanh){if(nhanh)return;const l=++luot,x=await lay(id,hl).catch(()=>null);if(!x||l!==luot||!chay)return;A={t0:performance.now(),x,cu:A.x};if(!C)nv.material.uniforms.m.value=x},
 hieuUng(f,v){const s=f.id==='enemy'?1:f.id==='volley'||f.id==='hienlinh'?0:-1;if(s&&!(A.lao&&performance.now()-A.lao<230)){A.lao=performance.now();A.huong=s<0?1:-.6}if(!nhe||f.id!=='wave')ds.push({...f,v})},
 async hienLinh(id,dai){const c=C={t0:performance.now(),dai,x:null};const x=await lay(id,true).catch(()=>null);if(x&&C===c)c.x=x},
 mung(){if(!nhe)M=performance.now()},
 /** Bỏ qua trận: xóa ngay mọi hiệu ứng đang chạy. */
 xoa(){ds=[];C=null;cut.visible=false;A={t0:0};nv.visible=cu.visible=false;luot++},
 dong(){dung();ro.disconnect();cv.remove()}}}
