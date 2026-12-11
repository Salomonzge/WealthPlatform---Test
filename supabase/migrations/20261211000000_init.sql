-- WealthPower – initial schema (run in Supabase SQL editor or `supabase db push`)
-- Every table has Row Level Security: clients see only their data, advisors their clients, admins everything.

create type public.user_role as enum ('client', 'advisor', 'admin');
create type public.risk_profile as enum ('conservative', 'moderate', 'aggressive');

-- Profiles (1:1 with auth.users) ------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  role public.user_role not null default 'client',
  advisor_id uuid references public.profiles(id),
  risk_profile public.risk_profile,
  base_currency char(3) not null default 'CHF',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.app_role() returns public.user_role
language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid()
$$;

create or replace function public.can_access_client(client uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() = client
      or public.app_role() = 'admin'
      or exists (select 1 from public.profiles p where p.id = client and p.advisor_id = auth.uid())
$$;

-- Auto-create a profile on sign-up (role is always 'client'; promote via admin/SQL)
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', new.email));
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Portfolios / holdings / transactions -------------------------------------------
create table public.portfolios (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  currency char(3) not null default 'CHF',
  cash_balance numeric(18,2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.holdings (
  id uuid primary key default gen_random_uuid(),
  portfolio_id uuid not null references public.portfolios(id) on delete cascade,
  symbol text not null,
  isin text,
  name text not null,
  asset_type text not null check (asset_type in ('stock','bond','etf','mutual_fund','alternative','cash')),
  quantity numeric(20,6) not null,
  average_cost numeric(18,4) not null,
  current_price numeric(18,4),
  currency char(3) not null default 'CHF',
  updated_at timestamptz not null default now()
);

create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  portfolio_id uuid not null references public.portfolios(id) on delete cascade,
  type text not null check (type in ('buy','sell','dividend','deposit','withdrawal','fee')),
  symbol text,
  quantity numeric(20,6),
  price numeric(18,4),
  amount numeric(18,2) not null,
  currency char(3) not null default 'CHF',
  status text not null default 'pending' check (status in ('pending','completed','cancelled','rejected')),
  executed_at timestamptz,
  created_by uuid references public.profiles(id) default auth.uid(),
  created_at timestamptz not null default now()
);

-- Suitability questionnaire (FIDLEG / LSFin)
create table public.questionnaire_responses (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  answers jsonb not null,
  risk_score int,
  risk_profile public.risk_profile,
  submitted_at timestamptz not null default now()
);

-- Append-only audit trail (nLPD / FINMA record-keeping)
create table public.audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid default auth.uid(),
  action text not null,
  entity text not null,
  entity_id text,
  details jsonb,
  created_at timestamptz not null default now()
);

create index on public.portfolios (client_id);
create index on public.holdings (portfolio_id);
create index on public.transactions (portfolio_id, created_at desc);
create index on public.questionnaire_responses (client_id);

-- RLS ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.portfolios enable row level security;
alter table public.holdings enable row level security;
alter table public.transactions enable row level security;
alter table public.questionnaire_responses enable row level security;
alter table public.audit_log enable row level security;

create policy "profiles: read own/managed" on public.profiles for select using (public.can_access_client(id));
create policy "profiles: update own name" on public.profiles for update using (auth.uid() = id)
  with check (auth.uid() = id and role = public.app_role());
create policy "profiles: admin all" on public.profiles for all using (public.app_role() = 'admin');

create policy "portfolios: read" on public.portfolios for select using (public.can_access_client(client_id));
create policy "portfolios: staff write" on public.portfolios for all
  using (public.app_role() in ('advisor','admin') and public.can_access_client(client_id))
  with check (public.app_role() in ('advisor','admin') and public.can_access_client(client_id));

create policy "holdings: read" on public.holdings for select
  using (exists (select 1 from public.portfolios p where p.id = portfolio_id and public.can_access_client(p.client_id)));
create policy "holdings: staff write" on public.holdings for all
  using (public.app_role() in ('advisor','admin') and exists (select 1 from public.portfolios p where p.id = portfolio_id and public.can_access_client(p.client_id)));

create policy "transactions: read" on public.transactions for select
  using (exists (select 1 from public.portfolios p where p.id = portfolio_id and public.can_access_client(p.client_id)));
create policy "transactions: staff insert" on public.transactions for insert
  with check (public.app_role() in ('advisor','admin') and exists (select 1 from public.portfolios p where p.id = portfolio_id and public.can_access_client(p.client_id)));

create policy "questionnaire: read" on public.questionnaire_responses for select using (public.can_access_client(client_id));
create policy "questionnaire: client submit" on public.questionnaire_responses for insert with check (auth.uid() = client_id);

create policy "audit: insert own" on public.audit_log for insert with check (actor_id = auth.uid());
create policy "audit: admin read" on public.audit_log for select using (public.app_role() = 'admin');

-- Hardening: trigger function must not be callable through the API
revoke execute on function public.handle_new_user() from public, anon, authenticated;
