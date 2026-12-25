-- Flit signalling (TVC-259). Service role only: RLS on, no policies. Rows hold only code + WebRTC connection data.
create table if not exists public.flit_rooms (
  code text primary key,
  ip_hash text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.flit_signals (
  id bigint generated always as identity primary key,
  code text not null references public.flit_rooms(code) on delete cascade,
  from_id text not null,
  to_id text,
  payload jsonb not null,
  created_at timestamptz not null default now()
);
create index if not exists flit_signals_code_id on public.flit_signals (code, id);
create index if not exists flit_rooms_ip on public.flit_rooms (ip_hash, created_at);
alter table public.flit_rooms enable row level security;
alter table public.flit_signals enable row level security;
revoke all on public.flit_rooms, public.flit_signals from anon, authenticated;
-- expire rooms after 10 minutes (cascade deletes signals); called opportunistically by the API
create or replace function public.flit_sweep() returns void language sql security definer as
$$ delete from public.flit_rooms where created_at < now() - interval '10 minutes' $$;
revoke all on function public.flit_sweep() from public, anon, authenticated;
