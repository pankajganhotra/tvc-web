-- Setup Lab waitlist (TVC-157). Same Supabase project as invoice-site. Anon: insert only, no select.
create table if not exists public.setup_lab_waitlist (
  id bigint generated always as identity primary key,
  email text not null unique check (length(email) between 5 and 254 and email = lower(email) and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  source text check (length(source) <= 100),
  created_at timestamptz not null default now()
);
alter table public.setup_lab_waitlist enable row level security;
drop policy if exists anon_insert on public.setup_lab_waitlist;
create policy anon_insert on public.setup_lab_waitlist for insert to anon with check (true);
revoke all on public.setup_lab_waitlist from anon, authenticated;
grant insert on public.setup_lab_waitlist to anon;
