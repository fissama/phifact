// Tài khoản: đăng ký, đăng nhập, và nối bản lưu với server qua sync.js.
const Account=(()=>{
const LIB='vendor/supabase-2.121.0.js',SES='hon-co-vat-1:phien',WHO='hon-co-vat-1:ai',CLAIM='hon-co-vat-1:nhan';
const enabled=()=>!!(CONFIG.supabaseUrl&&CONFIG.supabaseKey);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),$=q=>document.querySelector(q);
let app,sb=null,libP=null,user=null,sync=null,st='',pick=null,gone=false,chain=Promise.resolve();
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
function onAuth(ev,ses){if(ev==='PASSWORD_RECOVERY')setTimeout(()=>newPass(),0);
 if(ses&&ses.user){const u=ses.user;chain=chain.then(()=>attach(u)).catch(e=>{console.error(e);status('loi')})}
 // Mất mạng cũng có thể trả về "không có phiên". Chỉ rời tài khoản khi phiên đã bị xóa thật.
 else if((ev==='SIGNED_OUT'||ev==='INITIAL_SESSION')&&on()&&Save.get(SES)==null)chain=chain.then(()=>detach(ev==='SIGNED_OUT'?'Đã đăng xuất.':'Phiên đăng nhập đã hết. Hãy đăng nhập lại.'))}
const cloud={
 async load(){const{data,error,status:c}=await sb.from('saves').select('rev,data').maybeSingle();if(error)throw Object.assign(new Error(error.message),{offline:c===0||offline(error)});return data},
 async save(d,rev){const{data,error,status:c}=await sb.rpc('save_progress',{p_data:d,p_rev:rev});if(error)throw Object.assign(new Error(error.message),{offline:c===0||offline(error)});return data}};

/* vào và rời tài khoản */
const idle=async()=>{while(app.busy())await new Promise(r=>setTimeout(r,300))};
async function attach(u){if(user&&user.id===u.id&&sync){user=u;return refresh()}
 if(sync)sync.stop();sync=null;
 let skip=false;
 if(Save.uid!==u.id){await idle();const g=app.get(),c=Save.json(CLAIM);skip=!!c&&c.u===u.id&&c.h===Save.print(g);
  app.save();Save.use(u.id);Save.put(WHO,u.id);
  // Còn bản riêng của tài khoản này trong máy (lần trước chưa kịp đồng bộ) thì dùng tiếp bản đó
  const own=Save.read(u.id).s;if(own)app.put(own);else{Save.put(Save.slot()+':m',null);app.save()}}
 user=u;
 const me=sync=createSync({uid:u.id,api:cloud,get:app.get,set:app.put,idle,ask,status,ignoreLocal:skip,ready(){const g=Save.read(null).s;if(g)Save.put(CLAIM,JSON.stringify({u:u.id,h:Save.print(g)}))}});
 refresh();me.go()}
async function detach(msg){await idle();if(sync)sync.stop();sync=null;const id=Save.uid;user=null;st='';Save.put(WHO,null);
 if(id){const k=Save.slot(id),m=Save.json(k+':m'),d=Save.json(k);if(gone||m&&d&&m.hash===Save.print(d)){Save.put(k,null);Save.put(k+':m',null)}}
 Save.use(null);app.reload();app.toast(gone?'Đã xóa tài khoản.':msg);gone=false}
const card=(t,d,x)=>{const i=Save.sum(d);return `<div class="opt"><b>${t}</b><small>Đã vượt ${i.clear} chương</small><small>${i.n} bảo vật, cấp cao nhất ${i.lv}</small>${app.btn('tkchon','Dùng bản này',x,'pri')}</div>`};
async function ask(mine,theirs){await idle();app.mod(`<h2>Chọn tiến trình</h2><p>Máy này và tài khoản đang có hai tiến trình khác nhau. Bản không chọn được cất vào Bản dự phòng trong máy này.</p><div class="two">${card('Trong máy này',mine,'may')}${card('Trên tài khoản',theirs,'tk')}</div>`);return new Promise(r=>pick=r)}

/* giao diện */
function panel(){let h;if(!enabled())h='<p>Bản này chưa nối máy chủ tài khoản. Tiến trình chỉ nằm trong trình duyệt này.</p>';
 else if(!on())h=`<p>Tạo tài khoản để giữ tiến trình khi đổi máy hoặc xóa trình duyệt. Tiến trình hiện tại sẽ được đưa lên tài khoản.</p><div class="row">${app.btn('tkdk','Đăng ký','','pri')}${app.btn('tkdn','Đăng nhập')}</div>`;
 else h=`<p>${user?`<b>${esc(user.user_metadata?.name||'Thủ từ')}</b>, ${esc(user.email)}`:'Đang nối lại tài khoản…'}</p><p id="tkst" role="status">${ST[st]||''}</p><div class="row">${user?app.btn('tkdb','Đồng bộ ngay')+app.btn('tkmk','Đổi mật khẩu'):''}${app.btn('tkra','Đăng xuất')}${user?app.btn('tkxoa','Xóa tài khoản'):''}</div>`;
 return `<div class="band" id="tk"><h3>Tài khoản</h3>${h}</div>`}
const mail=`<label>Email<input name="email" type="email" autocomplete="username" required maxlength="254"></label>`;
const pass=(n,t,ac)=>`<label>${t}<input name="${n}" type="password" autocomplete="${ac}" required maxlength="72" ${ac==='new-password'?'minlength="8"':''}>${ac==='new-password'?'<small>Ít nhất 8 ký tự</small>':''}</label>`;
const form=(id,title,body,ok,extra='',close='Đóng')=>{app.mod(`<form class="frm" data-form="${id}"><h2>${title}</h2>${body}<p class="err" role="alert"></p><div class="row"><button class="pri">${ok}</button>${app.btn('x',close,'','','type="button"')}</div>${extra}</form>`);$('.frm input')?.focus()};
const lnk=(a,t)=>app.btn(a,t,'','lnk','type="button"');
const notice=(t,p)=>app.mod(`<h2>${t}</h2><p>${p}</p>${app.btn('x','Đã hiểu','','pri')}`);
const newPass=()=>form('mk','Đặt mật khẩu mới',pass('password','Mật khẩu mới','new-password'),'Lưu mật khẩu');
const here=()=>location.origin+location.pathname;
const must=r=>{if(r.error)throw r.error;return r.data};
const FORMS={
 async dk(f){const d=must(await sb.auth.signUp({email:f.email.trim(),password:f.password,options:{emailRedirectTo:here(),data:{name:f.name.trim(),du16:true}}}));
  if(!d.session)return notice('Kiểm tra hộp thư',`Nếu email này chưa có tài khoản, một thư xác nhận đã được gửi tới ${esc(f.email)}. Hãy mở liên kết trong thư bằng trình duyệt này. Trong lúc chờ, bạn vẫn chơi tiếp được.`);
  app.mod('');app.toast('Đã tạo tài khoản.')},
 async dn(f){must(await sb.auth.signInWithPassword({email:f.email.trim(),password:f.password}));app.mod('');app.toast('Đã đăng nhập.')},
 async quen(f){must(await sb.auth.resetPasswordForEmail(f.email.trim(),{redirectTo:here()}));notice('Kiểm tra hộp thư','Nếu email này có tài khoản, thư đặt lại mật khẩu đã được gửi.')},
 async mk(f){must(await sb.auth.updateUser({password:f.password}));app.mod('');app.toast('Đã đổi mật khẩu.')},
 async xoa(f){must(await sb.auth.signInWithPassword({email:user.email,password:f.password}));if(sync)sync.stop();
  try{must(await sb.rpc('delete_account'))}catch(e){sync=null;const u=user;user=null;await attach(u);throw e}
  gone=true;app.mod('');await sb.auth.signOut({scope:'local'})}};
async function submit(e){const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();const b=f.querySelector('.pri'),er=f.querySelector('.err');if(b.disabled)return;b.disabled=true;er.textContent='';
 try{await lib();await FORMS[f.dataset.form](Object.fromEntries(new FormData(f)))}catch(x){if(!x?.code&&!offline(x))console.error(x);er.textContent=say(x)}finally{b.disabled=false}}
const actions={
 tkdk(){form('dk','Đăng ký',`<label>Tên Thủ từ<input name="name" autocomplete="nickname" required maxlength="24" pattern=".*\\S.*"><small>Tên hiện trong game</small></label>${mail}${pass('password','Mật khẩu','new-password')}<label class="ck"><input type="checkbox" required><span>Tôi đã đủ 16 tuổi</span></label>`,'Tạo tài khoản',lnk('tkdn','Đã có tài khoản? Đăng nhập'))},
 tkdn(){form('dn','Đăng nhập',mail+pass('password','Mật khẩu','current-password'),'Đăng nhập',`<div class="row">${lnk('tkquen','Quên mật khẩu')}${lnk('tkdk','Chưa có tài khoản? Đăng ký')}</div>`)},
 tkquen(){form('quen','Quên mật khẩu',mail,'Gửi thư đặt lại')},
 tkmk(){newPass()},
 tkxoa(){form('xoa','Xóa tài khoản?','<p>Tài khoản và tiến trình trên máy chủ sẽ mất hẳn, không lấy lại được. Máy này sẽ quay về tiến trình của khách.</p>'+pass('password','Nhập mật khẩu để xác nhận','current-password'),'Xóa vĩnh viễn','','Giữ lại')},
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
 start(){if(!enabled())return;const h=new URLSearchParams(location.hash.slice(1));
  if(h.get('error_code')||h.get('error')){history.replaceState(null,'',here());setTimeout(()=>app.toast(ERR[h.get('error_code')]||'Liên kết không dùng được. Hãy yêu cầu thư mới.'),800)}
  if(Save.get(SES)||h.get('access_token'))lib().catch(()=>status('mat-mang'));
  const wake=()=>{if(sync)sync.wake();else if(on())lib().then(()=>sb.auth.getSession()).then(r=>{if(r.data.session)onAuth('SIGNED_IN',r.data.session)}).catch(()=>{})};
  addEventListener('online',wake);document.addEventListener('visibilitychange',()=>document.hidden?sync&&!sync.synced()&&sync.go():wake())},
 touch(){if(sync)sync.touch()},
 /** Nhắc một lần sau khi vượt chương 1. */
 nudge(){const s=app.get();if(!enabled()||on()||s.seen.tk)return;s.seen.tk=1;app.save();app.mod(`<h2>Giữ lại tiến trình</h2><p>Tiến trình đang chỉ nằm trong trình duyệt này. Tạo tài khoản để không mất khi đổi máy.</p><div class="row">${app.btn('tkdk','Đăng ký','','pri')}${app.btn('x','Để sau')}</div>`)}}})();
