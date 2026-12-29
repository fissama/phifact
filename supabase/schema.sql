-- Chạy một lần trong Supabase: SQL Editor > New query > dán cả file > Run. Chạy lại cũng an toàn.
-- Mỗi tài khoản có đúng một bản lưu. Người chơi chỉ đọc được bản của mình và chỉ ghi qua save_progress().

create table if not exists public.saves (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  rev        integer not null default 1,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.saves enable row level security;

drop policy if exists "doc ban luu cua minh" on public.saves;
create policy "doc ban luu cua minh" on public.saves
  for select to authenticated using ((select auth.uid()) = user_id);

revoke all on public.saves from public, anon, authenticated;
grant select on public.saves to authenticated;

-- Chỉ ghi khi máy đang giữ đúng phiên bản mới nhất. Nếu không, trả về bản hiện có để người chơi chọn.
create or replace function public.save_progress(p_data jsonb, p_rev integer)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  u uuid := auth.uid();
  r public.saves;
begin
  if u is null then
    raise exception 'chua dang nhap' using errcode = '42501';
  end if;
  if p_rev is null or jsonb_typeof(p_data) is distinct from 'object'
     or octet_length(p_data::text) > 65536 then
    raise exception 'ban luu khong hop le' using errcode = '22023';
  end if;

  if p_rev = 0 then
    insert into public.saves (user_id, data) values (u, p_data)
      on conflict (user_id) do nothing returning * into r;
  else
    update public.saves set data = p_data, rev = rev + 1, updated_at = now()
      where user_id = u and rev = p_rev returning * into r;
  end if;
  if found then
    return jsonb_build_object('ok', true, 'rev', r.rev);
  end if;

  select * into r from public.saves where user_id = u;
  return jsonb_build_object('ok', false, 'rev', coalesce(r.rev, 0), 'data', r.data);
end $$;

-- Xóa tài khoản đang đăng nhập. Bản lưu bị xóa theo.
create or replace function public.delete_account()
returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then
    raise exception 'chua dang nhap' using errcode = '42501';
  end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke execute on function public.save_progress(jsonb, integer) from public, anon;
revoke execute on function public.delete_account() from public, anon;
grant execute on function public.save_progress(jsonb, integer) to authenticated;
grant execute on function public.delete_account() to authenticated;
