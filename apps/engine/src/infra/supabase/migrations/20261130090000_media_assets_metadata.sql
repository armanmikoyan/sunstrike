-- Technical file metadata on media_assets: real dimensions and canonical aspect ratio.
alter table public.media_assets
  add column if not exists width integer check (width is null or width > 0),
  add column if not exists height integer check (height is null or height > 0),
  add column if not exists duration_ms integer check (duration_ms is null or duration_ms >= 0),
  add column if not exists aspect_ratio text
    check (aspect_ratio is null or aspect_ratio in ('21:9', '16:9', '4:3', '1:1', '3:4', '9:16'));
