-- Move RLS helper functions out of the API-exposed schema (Supabase security advisor 0028/0029)
create schema if not exists private;
grant usage on schema private to authenticated;

alter function public.app_role() set schema private;
alter function public.can_access_client(uuid) set schema private;

create or replace function private.can_access_client(client uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() = client
      or private.app_role() = 'admin'
      or exists (select 1 from public.profiles p where p.id = client and p.advisor_id = auth.uid())
$$;

revoke execute on function private.app_role() from public, anon;
revoke execute on function private.can_access_client(uuid) from public, anon;
grant execute on function private.app_role() to authenticated;
grant execute on function private.can_access_client(uuid) to authenticated;
