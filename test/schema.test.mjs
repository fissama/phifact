// Chạy supabase/schema.sql trên Postgres thật (bản nhúng), kiểm tra quyền giữa các tài khoản.
import{test}from'node:test';import A from'node:assert/strict';import{openDb}from'./db.mjs';
const U1='00000000-0000-0000-0000-000000000001',U2='00000000-0000-0000-0000-000000000002';
test('schema',async t=>{const db=await openDb();for(const u of[U1,U2])await db.q('insert into auth.users(id,email) values($1,$2)',[u,u]);
 const save=(u,d,rev,role='authenticated')=>db.as(u,role,'select public.save_progress($1::jsonb,$2) r',[JSON.stringify(d),rev]).then(r=>r[0].r);
 await t.test('ghi lần đầu, ghi tiếp, và từ chối phiên bản cũ',async()=>{A.deepEqual(await save(U1,{a:1},0),{ok:true,rev:1});A.deepEqual(await save(U1,{a:2},1),{ok:true,rev:2});A.deepEqual(await save(U1,{a:9},1),{ok:false,rev:2,data:{a:2}});A.deepEqual(await save(U1,{a:9},0),{ok:false,rev:2,data:{a:2}});A.deepEqual(await save(U2,{a:9},5),{ok:false,rev:0,data:null})});
 await t.test('không đọc được bản của người khác',async()=>{await save(U2,{b:1},0);const r=await db.as(U2,'authenticated','select data from public.saves');A.deepEqual(r,[{data:{b:1}}])});
 await t.test('không ghi thẳng vào bảng',async()=>{for(const q of[`update public.saves set data='{}'`,`delete from public.saves`,`insert into public.saves(user_id,data) values('${U1}','{}')`])await A.rejects(db.as(U1,'authenticated',q),/permission denied/)});
 await t.test('khách không gọi được gì',async()=>{await A.rejects(save(null,{},0,'anon'),/permission denied/);await A.rejects(db.as(null,'anon','select * from public.saves'),/permission denied/);await A.rejects(db.as(null,'anon','select public.delete_account()'),/permission denied/);await A.rejects(save(null,{},0),/chua dang nhap/)});
 await t.test('từ chối dữ liệu quá lớn hoặc sai kiểu',async()=>{await A.rejects(save(U1,{a:'x'.repeat(70000)},2),/khong hop le/);await A.rejects(save(U1,[1],2),/khong hop le/)});
 await t.test('xóa tài khoản chỉ xóa đúng người',async()=>{await db.as(U1,'authenticated','select public.delete_account()');A.deepEqual(await db.q('select id from auth.users'),[{id:U2}]);A.equal((await db.q('select 1 from public.saves')).length,1)});
 await db.close()});
