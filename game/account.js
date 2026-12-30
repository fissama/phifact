// Tài khoản: đăng ký, đăng nhập, và nối bản lưu với server qua sync.js.
const Account=(()=>{
const LIB=typeof KHO!=='undefined'&&KHO.sb||'vendor/supabase-2.121.0.js',SES='hon-co-vat-1:phien',WHO='hon-co-vat-1:ai',CLAIM='hon-co-vat-1:nhan',TIN='hon-co-vat-1:tin';
const enabled=()=>!!(CONFIG.supabaseUrl&&CONFIG.supabaseKey);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),$=q=>document.querySelector(q);
let app,sb=null,libP=null,user=null,sync=null,st='',pick=null,gone=false,vao=null,rec=false,chain=Promise.resolve();
const ST={dang:'Đang đồng bộ…',xong:'Đã đồng bộ',cho:'Có thay đổi, sắp đồng bộ','mat-mang':'Chưa đồng bộ: mất mạng. Tiến trình vẫn được giữ trong máy này.',loi:'Chưa đồng bộ được. Game sẽ tự thử lại.','game-cu':'Bản lưu trên tài khoản do bản game mới hơn tạo ra. Hãy tải lại trang.'};
const status=x=>{st=x;const e=$('#tkst');if(e)e.textContent=ST[x]||''};
const refresh=()=>{if($('#tk'))$('#tk').outerHTML=panel()};
const on=()=>!!Save.uid;

/* lỗi */
const ERR={invalid_credentials:'Email hoặc mật khẩu không đúng.',email_not_confirmed:'Email chưa được xác nhận. Hãy bấm liên kết trong thư đã gửi.',user_already_exists:'Email này đã có tài khoản. Hãy đăng nhập.',email_exists:'Email này đã có tài khoản. Hãy đăng nhập.',weak_password:'Mật khẩu quá yếu. Hãy chọn mật khẩu dài và khó đoán hơn.',same_password:'Mật khẩu mới phải khác mật khẩu cũ.',email_address_invalid:'Email không hợp lệ.',validation_failed:'Thông tin chưa đúng dạng.',over_email_send_rate_limit:'Đã gửi quá nhiều thư. Hãy đợi một lúc rồi thử lại.',over_request_rate_limit:'Bạn thử quá nhiều lần. Hãy đợi vài phút.',signup_disabled:'Hiện chưa mở đăng ký.',email_address_not_authorized:'Máy chủ chưa được cài dịch vụ gửi thư.',otp_expired:'Liên kết đã hết hạn hoặc đã dùng. Hãy yêu cầu thư mới.'};
const offline=e=>!navigator.onLine||e?.name==='AuthRetryableFetchError'||e?.status===0||/failed to fetch|networkerror|load failed|abort|timed? ?out/i.test(e?.message||'');
const say=e=>ERR[e?.code]||(offline(e)?'Không kết nối được máy chủ. Hãy kiểm tra mạng.':e?.status===429?ERR.over_request_rate_limit:'Có lỗi xảy ra. Hãy thử lại sau.');

/* nối Supabase */
const lib=()=>libP=libP||new Promise((ok,no)=>{const e=document.createElement('script');e.src=LIB;e.onload=ok;e.onerror=()=>{libP=null;e.remove();no(new Error('Failed to fetch'))};document.head.append(e)}).then(()=>{
 sb=window.supabase.createClient(CONFIG.supabaseUrl,CONFIG.supabaseKey,{auth:{storageKey:SES}});
 // Supabase yêu cầu không gọi lại chính nó ngay trong hàm này
 sb.auth.onAuthStateChange((ev,ses)=>setTimeout(()=>onAuth(ev,ses),0))});
function onAuth(ev,ses){if(ev==='PASSWORD_RECOVERY')newPass();
 if(ses&&ses.user){const u=ses.user;chain=chain.then(()=>attach(u)).catch(e=>{console.error(e);status('loi');if(vao)hong()})}
 else if(ev!=='SIGNED_OUT'&&ev!=='INITIAL_SESSION')return;
 // Mất mạng cũng có thể trả về "không có phiên". Chỉ rời tài khoản khi phiên đã bị xóa thật.
 else if(Save.get(SES)!=null){if(vao)hong()}
 else if(on())chain=chain.then(()=>detach(ev==='SIGNED_OUT'?'Đã đăng xuất.':'Phiên đăng nhập đã hết. Hãy đăng nhập lại.'));
 else if(vao&&$('#gate .tai'))actions.tkdn()}
const cloud={
 async load(){const{data,error,status:c}=await sb.from('saves').select('rev,data').maybeSingle();if(error)throw Object.assign(new Error(error.message),{offline:c===0||offline(error)});return data},
 async save(d,rev){const{data,error,status:c}=await sb.rpc('save_progress',{p_data:d,p_rev:rev});if(error)throw Object.assign(new Error(error.message),{offline:c===0||offline(error)});return data}};

/* vào và rời tài khoản */
const idle=async()=>{while(app.busy())await new Promise(r=>setTimeout(r,300))};
// Máy này từng đồng bộ xong tài khoản đang mở, nên vào chơi được cả khi mất mạng
const tung=()=>{const m=Save.json(Save.slot()+':m');return !!(m&&m.hash&&Save.read().s)};
async function attach(u){if(user&&user.id===u.id&&sync){user=u;return refresh()}
 if(sync)sync.stop();sync=null;if(vao&&rec)await rec;if(vao)tai('Đang lấy tiến trình…',30);
 if(Save.uid!==u.id){await idle();Save.use(null);const c=Save.json(CLAIM),g=Save.read().s,dung=!!(c&&g)&&c.h===Save.print(g);app.reload();
  Save.use(u.id);Save.put(WHO,u.id);
  // Còn bản riêng của tài khoản này trong máy (lần trước chưa kịp đồng bộ) thì dùng tiếp. Không thì mang
  // tiến trình cũ chưa gắn với ai lên tài khoản. Tiến trình đã gắn với tài khoản khác thì không đưa cho người mới.
  if(Save.read(u.id).s)app.reload();else{Save.put(Save.slot()+':m',null);if(dung)app.reload();else app.save()}}
 user=u;const co=tung();
 const me=sync=createSync({uid:u.id,api:cloud,get:app.get,set:app.put,idle,ask,status,ready(){const g=Save.read(null).s;if(g)Save.put(CLAIM,JSON.stringify({u:u.id,h:Save.print(g)}))}});
 refresh();me.go().then(ok=>{if(!vao||sync!==me)return;if(st==='game-cu')hong(ST['game-cu'],true);else if(ok||co)xong();else hong()})}
async function detach(msg){await idle();if(sync)sync.stop();sync=null;const id=Save.uid;user=null;st='';Save.put(WHO,null);
 if(id){const k=Save.slot(id),m=Save.json(k+':m'),d=Save.json(k);if(gone||m&&d&&m.hash===Save.print(d)){Save.put(k,null);Save.put(k+':m',null)}}
 Save.use(null);app.reload();const m=gone?'Đã xóa tài khoản.':msg;gone=false;
 if(vao)actions.tkdn('',m);else{try{sessionStorage.setItem(TIN,m)}catch(e){}location.reload()}}
const card=(t,d,x)=>{const i=Save.sum(d);return `<div class="opt"><b>${t}</b><small>Đã vượt ${i.clear} chương</small><small>${i.n} bảo vật, cấp cao nhất ${i.lv}</small>${app.btn('tkchon','Dùng bản này',x,'pri')}</div>`};
async function ask(mine,theirs){await idle();app.mod(`<h2>Chọn tiến trình</h2><p>Máy này và tài khoản đang có hai tiến trình khác nhau. Bản không chọn được cất vào Bản dự phòng trong máy này.</p><div class="two">${card('Trong máy này',mine,'may')}${card('Trên tài khoản',theirs,'tk')}</div>`);return new Promise(r=>pick=r)}

/* giao diện */
// Cổng vào: đăng nhập, rồi tải, rồi mới vào đình. vao là hàm mở game, có giá trị khi cổng đang mở.
const cong=h=>{$('#gate .to').innerHTML=h};
const tai=(m,p)=>{const e=$('#gate .tai');if(!e)cong(`<div class="tai"><p role="status"></p><div class="hp"><i style="width:0"></i></div></div>`);$('#gate .tai p').textContent=m;$('#gate .tai i').style.width=p+'%'};
const hong=(m='Không tải được tiến trình. Hãy kiểm tra mạng rồi thử lại.',cu)=>cong(`<h2>Chưa vào được đình</h2><p role="alert">${m}</p><div class="row">${app.btn('tkthu',cu?'Tải lại trang':'Thử lại','','pri')}${on()?app.btn('tkra','Đăng xuất'):''}</div>`);
async function xong(){const run=vao;if(!run||xong.dang)return;xong.dang=true;// Tranh của màn khác thì tải sau khi đã vào đình, không bắt người chơi chờ ở cổng
 const tat=app.tranh(),sau=u=>/\/ui-(?!dong|go\.|son|gom|cot|cuavong|logo)|\/bg-cuon/.test(u),l=tat.filter(u=>!sau(u));let n=0;const buoc=()=>tai('Đang mở cổng đình…',50+50*n/(l.length+1));buoc();
 const cho=[...l.map(src=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=src})),document.fonts?document.fonts.ready:0].map(p=>Promise.resolve(p).then(()=>{n++;buoc()}));
 await Promise.race([Promise.all(cho),new Promise(r=>setTimeout(r,8000))]);
 vao=null;xong.dang=false;$('#gate').hidden=true;$('#gate').innerHTML='';run();setTimeout(()=>tat.filter(sau).forEach(u=>new Image().src=u),1500);if(st&&st!=='xong'&&st!=='dang')app.toast(ST[st])}
function enter(run){if(!enabled())return run();vao=run;const g=$('#gate');g.innerHTML=`${app.nen()}<div class="gt">${app.logo()}<h1>Hồn cổ vật</h1><div class="to"></div></div>`;g.hidden=false;
 const h=new URLSearchParams(location.hash.slice(1)),loi=h.get('error_code')||h.get('error');let tin='';try{tin=sessionStorage.getItem(TIN)||'';sessionStorage.removeItem(TIN)}catch(e){}
 if(loi){history.replaceState(null,'',here());tin=ERR[loi]||'Liên kết không dùng được. Hãy yêu cầu thư mới.'}
 if(h.get('type')==='recovery'&&h.get('access_token')){let ok;rec=new Promise(r=>ok=r);rec.ok=ok}
 const san=on()&&tung();
 if(Save.get(SES)||h.get('access_token')){tai('Đang nối tài khoản…',10);lib().catch(()=>san?xong():hong());
  // Đã có tiến trình trong máy thì mạng chậm cũng không bắt chờ lâu; đồng bộ chạy tiếp phía sau.
  if(san)setTimeout(()=>{if(vao&&!pick&&!rec)xong()},8000)}
 else actions.tkdn('',tin);
 const wake=()=>{if(vao)return;if(sync)sync.wake();else if(on())lib().then(()=>sb.auth.getSession()).then(r=>{if(r.data.session)onAuth('SIGNED_IN',r.data.session)}).catch(()=>{})};
 addEventListener('online',wake);document.addEventListener('visibilitychange',()=>document.hidden?sync&&!sync.synced()&&sync.go():wake())}
function panel(){const h=!enabled()?'<p>Bản này chưa nối máy chủ tài khoản. Tiến trình chỉ nằm trong trình duyệt này.</p>'
 :`<p>${user?`<b>${esc(user.user_metadata?.name||'Thủ từ')}</b>, ${esc(user.email)}`:'Đang nối lại tài khoản…'}</p><p id="tkst" role="status">${ST[st]||''}</p><div class="row">${user?app.btn('tkdb','Đồng bộ ngay')+app.btn('tkmk','Đổi mật khẩu'):''}${app.btn('tkra','Đăng xuất')}${user?app.btn('tkxoa','Xóa tài khoản'):''}</div>`;
 return `<div class="band" id="tk"><h3>Tài khoản</h3>${h}<p class="nho">${PhienBan.ten()}</p></div>`}
const mail=`<label>Email<input name="email" type="email" autocomplete="username" required maxlength="254"></label>`;
const pass=(n,t,ac)=>`<label>${t}<input name="${n}" type="password" autocomplete="${ac}" required maxlength="72" ${ac==='new-password'?'minlength="8"':''}>${ac==='new-password'?'<small>Ít nhất 8 ký tự</small>':''}</label>`;
const form=(id,title,body,ok,extra='',tin='')=>{const h=`<form class="frm" data-form="${id}"><h2>${title}</h2>${body}<p class="err" role="alert">${esc(tin)}</p><div class="row"><button class="pri">${ok}</button>${vao?'':app.btn('x',id==='xoa'?'Giữ lại':'Đóng','','','type="button"')}</div>${extra}</form>`;
 vao?cong(h):app.mod(h);if(matchMedia('(pointer:fine)').matches)$('.frm input')?.focus()};
const lnk=(a,t)=>app.btn(a,t,'','lnk','type="button"');
const notice=(t,p)=>cong(`<h2>${t}</h2><p>${p}</p><div class="row">${app.btn('tkdn','Về đăng nhập','','pri')}</div>`);
// Tiến trình chơi từ trước khi có tài khoản, chưa gắn với ai
const moi=()=>{const g=Save.read(null).s,c=Save.json(CLAIM);return g&&Save.played(g)&&!(c&&c.h===Save.print(g))?`<p class="nho">Máy này có tiến trình cũ (vượt ${Save.sum(g).clear} chương, ${Save.sum(g).n} bảo vật). Đăng ký để đưa lên tài khoản. Nếu tài khoản đã có tiến trình, game sẽ hỏi bạn chọn.</p>`:''};
const newPass=()=>form('mk','Đặt mật khẩu mới',pass('password','Mật khẩu mới','new-password'),'Lưu mật khẩu');
const here=()=>location.origin+location.pathname;
const must=r=>{if(r.error)throw r.error;return r.data};
const FORMS={
 async dk(f){const d=must(await sb.auth.signUp({email:f.email.trim(),password:f.password,options:{emailRedirectTo:here(),data:{name:f.name.trim(),du16:true}}}));
  if(!d.session)return notice('Kiểm tra hộp thư',`Nếu email này chưa có tài khoản, một thư xác nhận đã được gửi tới ${esc(f.email)}. Hãy mở liên kết trong thư bằng trình duyệt này để vào game.`);
},
 async dn(f){must(await sb.auth.signInWithPassword({email:f.email.trim(),password:f.password}))},
 async quen(f){must(await sb.auth.resetPasswordForEmail(f.email.trim(),{redirectTo:here()}));notice('Kiểm tra hộp thư','Nếu email này có tài khoản, thư đặt lại mật khẩu đã được gửi.')},
 async mk(f){must(await sb.auth.updateUser({password:f.password}));if(vao){if(rec&&rec.ok)rec.ok();rec=false}else app.mod('');app.toast('Đã đổi mật khẩu.')},
 async xoa(f){must(await sb.auth.signInWithPassword({email:user.email,password:f.password}));if(sync)sync.stop();
  try{must(await sb.rpc('delete_account'))}catch(e){sync=null;const u=user;user=null;await attach(u);throw e}
  gone=true;app.mod('');await sb.auth.signOut({scope:'local'})}};
async function submit(e){const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();const b=f.querySelector('.pri'),er=f.querySelector('.err');if(b.disabled)return;b.disabled=true;er.textContent='';
 try{await lib();await FORMS[f.dataset.form](Object.fromEntries(new FormData(f)))}catch(x){if(!x?.code&&!offline(x))console.error(x);er.textContent=say(x)}finally{b.disabled=false}}
const actions={
 tkdk(){form('dk','Đăng ký',`${moi()}<label>Tên Thủ từ<input name="name" autocomplete="nickname" required maxlength="24" pattern=".*\\S.*"><small>Tên hiện trong game</small></label>${mail}${pass('password','Mật khẩu','new-password')}<label class="ck"><input type="checkbox" required><span>Tôi đã đủ 16 tuổi</span></label>`,'Tạo tài khoản',lnk('tkdn','Đã có tài khoản? Đăng nhập'))},
 tkdn(_,tin=''){form('dn','Đăng nhập',moi()+mail+pass('password','Mật khẩu','current-password'),'Vào đình',`<div class="row">${lnk('tkdk','Chưa có tài khoản? Đăng ký')}${lnk('tkquen','Quên mật khẩu')}</div>`,tin)},
 tkquen(){form('quen','Quên mật khẩu',mail,'Gửi thư đặt lại',lnk('tkdn','Về đăng nhập'))},
 tkthu(){location.reload()},
 tkmk(){newPass()},
 tkxoa(){form('xoa','Xóa tài khoản?','<p>Tài khoản và tiến trình trên máy chủ sẽ mất hẳn, không lấy lại được. Sau đó game quay về màn đăng nhập.</p>'+pass('password','Nhập mật khẩu để xác nhận','current-password'),'Xóa vĩnh viễn')},
 async tkdb(){if(!sync)return;app.toast(await sync.wake()?'Đã đồng bộ.':ST[st]||'Chưa đồng bộ được.')},
 async tkra(){const ok=sync?await sync.go():false;if(!ok&&!actions.tkra.ok){actions.tkra.ok=true;setTimeout(()=>actions.tkra.ok=false,8000);return app.toast('Chưa đồng bộ hết. Bấm Đăng xuất lần nữa nếu vẫn muốn rời, phần đó được giữ trong máy này.')}
  actions.tkra.ok=false;try{await lib();await sb.auth.signOut({scope:'local'})}catch(e){console.error(e)}
  if(on()){Save.put(SES,null);await detach('Đã đăng xuất.')}},
 tkchon(x){const p=pick;pick=null;app.mod('');if(p)p(x)},
 tkdp(){const l=Save.backups();app.mod(`<h2>Bản dự phòng</h2><p>Giữ 5 bản gần nhất trong trình duyệt này. Khi lấy lại một bản, tiến trình đang chơi cũng được cất vào đây.</p><div class="plans">${l.map((b,i)=>{let n;try{n=Save.sum(Save.clean(b.data))}catch(e){return''}return `<div class="opt"><b>${esc(new Date(b.at).toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'}))}</b><small>${esc(b.why)}</small><small>Vượt ${n.clear} chương, ${n.n} bảo vật, cấp ${n.lv}</small>${app.btn('tklay','Lấy lại bản này',i)}</div>`}).join('')}</div>${app.btn('x','Đóng')}`)},
 tklay(i){const b=Save.backups()[i];if(!b)return;let d;try{d=Save.clean(b.data)}catch(e){return app.toast('Bản này không đọc được.')}Save.backup(app.get(),'Trước khi lấy lại bản dự phòng');app.mod('');app.put(d);app.toast('Đã lấy lại bản dự phòng.')}};

return{actions,panel,on,
 name:()=>String(user?.user_metadata?.name||''),
 init(a){app=a;document.addEventListener('submit',submit)},
 /** Trước khi đọc bản lưu: mở lại đúng ô lưu của người đang đăng nhập, không chờ mạng. */
 boot(){const id=Save.get(WHO);if(enabled()&&id&&Save.get(SES))Save.use(id)},
 enter,
 touch(){if(sync)sync.touch()}}})();
