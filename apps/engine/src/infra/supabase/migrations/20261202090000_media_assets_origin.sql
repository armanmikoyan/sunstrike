-- How an asset entered the library: a file the user uploaded, or output the
-- platform generated. Existing rows were uploads by definition; shared site
-- media has no owner and is produced by the platform.
alter table public.media_assets
  add column if not exists origin text not null default 'uploaded'
    check (origin in ('uploaded', 'generated'));

update public.media_assets
set origin = 'generated'
where owner_user_id is null;
