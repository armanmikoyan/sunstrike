-- A saved marker on the owner's own media. Favorites are just the account's
-- media filtered by this flag, so there is no separate favorites table.
alter table public.media_assets
  add column if not exists favorite boolean not null default false;

create index if not exists media_assets_owner_favorite_created_idx
  on public.media_assets (owner_user_id, created_at desc, id desc)
  where favorite and completed_at is not null;
