-- Studio inputs: what a model does with files (text→video, first/last frame,
-- video→video, references) and which files each task expects. Slots are
-- synced from the provider schema; {} and [] mean "unknown, accept no inputs"
-- only for legacy rows, and the engine falls back to kind checks for those.
alter table public.generation_models
  add column if not exists supported_tasks text[] not null default '{}',
  add column if not exists input_slots jsonb not null default '[]'::jsonb;
