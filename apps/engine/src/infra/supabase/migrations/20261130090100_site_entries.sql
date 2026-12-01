-- Static site configuration owned by the site module: navigation, sidebar,
-- footer, hero wall, mosaics, login hero and other seeded site entries. Any
-- object inside `data` carrying an `assetId` UUID is hydrated by the site
-- service with signed URLs and measured dimensions from media_assets.
-- RLS is enabled without public policies; the engine owns all reads and writes.
create table if not exists public.site_entries (
  key text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_entries enable row level security;
