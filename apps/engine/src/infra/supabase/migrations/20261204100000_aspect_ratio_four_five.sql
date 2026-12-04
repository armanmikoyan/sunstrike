-- 4:5 is the hero wall tile ratio: wall encodes are cropped to it so the
-- browser never has to download or decode pixels the tile cannot show.
alter table public.media_assets
  drop constraint if exists media_assets_aspect_ratio_check,
  add constraint media_assets_aspect_ratio_check
    check (aspect_ratio is null or aspect_ratio in ('21:9', '16:9', '4:3', '4:5', '1:1', '3:4', '9:16'));

alter table public.media_assets
  drop constraint if exists media_assets_target_aspect_ratio_check,
  add constraint media_assets_target_aspect_ratio_check
    check (target_aspect_ratio is null or target_aspect_ratio in ('21:9', '16:9', '4:3', '4:5', '1:1', '3:4', '9:16'));
