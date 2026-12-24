-- apps/demo storage. Run once: psql "$DEMO_DATABASE_URL" -f sql/schema.sql
create table if not exists demo_prospects(
 slug text primary key, data jsonb not null,
 created_at timestamptz not null default now(),
 expires_at timestamptz not null default now()+interval '60 days',
 deleted_at timestamptz);
create table if not exists demo_opens(
 id bigserial primary key,
 slug text not null references demo_prospects(slug) on delete cascade,
 opened_at timestamptz not null default now(),
 day date not null default current_date);
create index if not exists demo_opens_slug on demo_opens(slug);
alter table demo_prospects enable row level security;
alter table demo_opens enable row level security;
