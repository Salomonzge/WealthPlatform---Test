-- Demo accounts are sandboxed: a demo user (even admin) can only see/modify demo profiles and their data.
alter table public.profiles add column if not exists is_demo boolean not null default false;

create or replace function private.is_demo() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_demo from public.profiles where id = auth.uid()), false)
$$;
revoke execute on function private.is_demo() from public, anon;
grant execute on function private.is_demo() to authenticated;

create or replace function private.can_access_client(client uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() = client
      or (private.app_role() = 'admin'
          and (not private.is_demo() or exists (select 1 from public.profiles t where t.id = client and t.is_demo)))
      or exists (select 1 from public.profiles p where p.id = client and p.advisor_id = auth.uid())
$$;

drop policy "profiles: admin all" on public.profiles;
create policy "profiles: admin all" on public.profiles for all
  using (private.app_role() = 'admin' and (not private.is_demo() or is_demo))
  with check (private.app_role() = 'admin' and (not private.is_demo() or is_demo));

drop policy "profiles: update own name" on public.profiles;
create policy "profiles: update own name" on public.profiles for update using (auth.uid() = id)
  with check (auth.uid() = id and role = private.app_role() and is_demo = private.is_demo());

drop policy "audit: admin read" on public.audit_log;
create policy "audit: admin read" on public.audit_log for select
  using (private.app_role() = 'admin' and not private.is_demo());

-- Demo users (client.demo / advisor.demo / admin.demo @wealthpower.ch) are created with SQL in the
-- Supabase project, not in this file, so no password is stored in the repository history beyond the demo one.
