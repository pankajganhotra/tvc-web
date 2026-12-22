-- Invoice site demand-test tables (TVC-24). Anon: insert only, no select.
create table if not exists public.invoice_waitlist (
  id bigint generated always as identity primary key,
  email text not null check (length(email) between 5 and 254 and email like '%@%'),
  would_pay text not null check (would_pay in ('yes','maybe','no')),
  utm_source text check (length(utm_source) <= 100),
  utm_medium text check (length(utm_medium) <= 100),
  utm_campaign text check (length(utm_campaign) <= 100),
  internal boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.invoice_downloads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  utm_source text check (length(utm_source) <= 100),
  utm_medium text check (length(utm_medium) <= 100),
  utm_campaign text check (length(utm_campaign) <= 100),
  visitor_id text check (length(visitor_id) <= 64),
  internal boolean not null default false
);
alter table public.invoice_waitlist enable row level security;
alter table public.invoice_downloads enable row level security;
drop policy if exists anon_insert on public.invoice_waitlist;
drop policy if exists anon_insert on public.invoice_downloads;
create policy anon_insert on public.invoice_waitlist for insert to anon with check (true);
create policy anon_insert on public.invoice_downloads for insert to anon with check (true);
revoke all on public.invoice_waitlist, public.invoice_downloads from anon, authenticated;
grant insert on public.invoice_waitlist, public.invoice_downloads to anon;
