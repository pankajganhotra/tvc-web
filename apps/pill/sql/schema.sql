-- Pill site demand-test table (TVC-45). Anon: insert only, no select.
create table if not exists public.pill_waitlist (
  id bigint generated always as identity primary key,
  email text not null check (length(email) between 5 and 254 and email like '%@%'),
  pack_pick text not null check (pack_pick in ('pro_all','gulal','neon_arcade','none_free_only')),
  tester_optin boolean not null default false,
  utm_source text check (length(utm_source) <= 100),
  utm_medium text check (length(utm_medium) <= 100),
  utm_campaign text check (length(utm_campaign) <= 100),
  internal boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.pill_waitlist enable row level security;
drop policy if exists anon_insert on public.pill_waitlist;
create policy anon_insert on public.pill_waitlist for insert to anon with check (true);
revoke all on public.pill_waitlist from anon, authenticated;
grant insert on public.pill_waitlist to anon;
