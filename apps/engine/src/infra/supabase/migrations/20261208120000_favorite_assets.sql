-- A user's liked media assets. Favorites are private to the owner and disappear
-- with either the account or the asset. RLS is enabled without public policies;
-- the engine owns all reads and writes.
create table if not exists public.favorite_assets (
  user_id uuid not null references public.users (id) on delete cascade,
  asset_id uuid not null references public.media_assets (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, asset_id)
);

create index if not exists favorite_assets_user_created_idx
  on public.favorite_assets (user_id, created_at desc, asset_id desc);

alter table public.favorite_assets enable row level security;
