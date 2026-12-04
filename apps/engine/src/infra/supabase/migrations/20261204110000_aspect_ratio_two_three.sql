-- 2:3 is the native ratio of the portrait showcase stills, so the library and
-- explore grids reserve the right box instead of cropping to 3:4.
alter table public.media_assets
  drop constraint if exists media_assets_aspect_ratio_check,
  add constraint media_assets_aspect_ratio_check
    check (aspect_ratio is null or aspect_ratio in ('21:9', '16:9', '4:3', '4:5', '2:3', '1:1', '3:4', '9:16'));

alter table public.media_assets
  drop constraint if exists media_assets_target_aspect_ratio_check,
  add constraint media_assets_target_aspect_ratio_check
    check (target_aspect_ratio is null or target_aspect_ratio in ('21:9', '16:9', '4:3', '4:5', '2:3', '1:1', '3:4', '9:16'));
