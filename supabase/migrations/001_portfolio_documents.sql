-- Portfolio JSON document store for Supabase / PostgreSQL.
-- Run this migration once in the Supabase SQL Editor (or via Supabase CLI)
-- before running: npm run migrate:data -- --target supabase

create table if not exists public.portfolio_documents (
  slug text primary key,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.portfolio_documents enable row level security;

-- Optional: allow read-only public access via anon key while keeping writes
-- restricted to the server-side SUPABASE_SERVICE_ROLE_KEY.
drop policy if exists "Allow public read of portfolio documents" on public.portfolio_documents;
create policy "Allow public read of portfolio documents"
  on public.portfolio_documents
  for select
  using (true);
