import{PGlite}from'@electric-sql/pglite';import{readFileSync}from'node:fs';
const SQL=readFileSync(new URL('../supabase/schema.sql',import.meta.url),'utf8');
/** Postgres nhúng, dựng sẵn phần tối thiểu mà Supabase có: vai trò, auth.users, auth.uid(). */
export async function openDb(){const pg=new PGlite();await pg.exec(`create role anon;create role authenticated;create schema auth;grant usage on schema auth,public to anon,authenticated;
 create table auth.users(id uuid primary key,email text unique);
 create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
 alter default privileges in schema public grant all on tables to anon,authenticated;alter default privileges in schema public grant execute on functions to anon,authenticated;`);
 await pg.exec(SQL);await pg.exec(SQL);// chạy hai lần: phải an toàn
 return{q:async(s,p)=>(await pg.query(s,p)).rows,close:()=>pg.close(),
  as:(uid,role,s,p)=>pg.transaction(async tx=>{await tx.query(`select set_config('request.jwt.claim.sub',$1,true)`,[uid||'']);await tx.exec(`set local role ${role}`);return(await tx.query(s,p)).rows})}}
