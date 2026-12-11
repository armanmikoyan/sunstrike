-- Refreshes the Runware catalog to the latest image and video models. The
-- previous placeholder rows are removed only when they have no generations, so
-- history keeps working; capabilities, vendor and availability still come from
-- `npm run catalog:sync`.
delete from public.generation_models as models
where models.provider = 'runware'
  and models.slug in (
    'seedance-2-0',
    'veo-3-1-fast',
    'kling-3-0-pro',
    'wan-2-6',
    'kling-2-5-turbo-pro',
    'nano-banana-pro',
    'nano-banana-2',
    'seedream-4-0',
    'seedream-5-0-lite'
  )
  and not exists (
    select 1 from public.generations as generations where generations.model_id = models.id
  );

insert into public.generation_models (slug, name, summary, provider, provider_model_key, sort_order, active)
values
  ('seedance-2-5', 'Seedance 2.5', 'Long multimodal takes with native audio and precise edits.', 'runware', 'bytedance:seedance@2.5', 10, false),
  ('kling-4-0', 'Kling 4.0', 'Cinematic motion with native audio and 4K output.', 'runware', 'klingai:kling-video@4.0', 20, false),
  ('wan-3-0', 'Wan 3.0', 'Multi-shot video with sound, references and extension.', 'runware', 'alibaba:wan@3.0', 30, false),
  ('veo-3-1', 'Veo 3.1', 'Google video with native audio and film-grade detail.', 'runware', 'google:3@2', 40, false),
  ('minimax-h3', 'MiniMax H3', 'Fast, reference-driven video with native sound.', 'runware', 'minimax:h3@0', 50, false),
  ('happywan', 'HappyWan', 'Playful motion and expressive character video.', 'runware', 'alibaba:happywan@0', 60, false),
  ('grok-video-1-5', 'Grok Imagine Video 1.5', 'Quick ideation video with audio and image starts.', 'runware', 'xai:grok-imagine@video-1.5', 70, false),
  ('ltx-2-5-fast', 'LTX 2.5 Fast', 'Low-cost drafts with audio and high frame rates.', 'runware', 'lightricks:ltx@2.5-fast', 80, false),
  ('nano-banana-3', 'Nano Banana 3', 'Google image generation and edits up to 8K.', 'runware', 'google:gemini-nano-banana@3', 90, false),
  ('seedream-5-5', 'Seedream 5.5', 'Detailed stills and edits from ByteDance.', 'runware', 'bytedance:seedream@5.5', 100, false),
  ('gpt-image-2-6-sunburst', 'GPT Image 2.6 Sunburst', 'OpenAI images with strong text and layout.', 'runware', 'openai:gpt-image@2.6-sunburst', 110, false),
  ('flux-3-1-image', 'FLUX 3.1 Image', 'High-fidelity stills and edits from Black Forest Labs.', 'runware', 'bfl:flux@3.1-image', 120, false),
  ('ideogram-4-6', 'Ideogram 4.6', 'Typography-led images and precise edits.', 'runware', 'ideogram:4.6@0', 130, false),
  ('kling-image-4-0', 'Kling Image 4.0', 'Product and editorial stills up to 8K.', 'runware', 'klingai:kling-image@4.0', 140, false),
  ('nano-banana-2-1', 'Nano Banana 2.1', 'Fast everyday images with reference control.', 'runware', 'google:nano-banana@2.1', 150, false),
  ('qwen-image-3-0', 'Qwen Image 3.0', 'Affordable stills with strong prompt following.', 'runware', 'alibaba:qwen-image@3.0', 160, false),
  ('seedream-5-0-pro', 'Seedream 5.0 Pro', 'High-detail stills and edits from ByteDance.', 'runware', 'bytedance:seedream@5.0-pro', 170, false),
  ('flux-2-pro', 'FLUX 2 Pro', 'Precise, high-fidelity images from Black Forest Labs.', 'runware', 'bfl:5@1', 180, false),
  ('recraft-v4-1', 'Recraft V4.1', 'Design-led stills, vectors and brand assets.', 'runware', 'recraft:v4.1@0', 190, false),
  ('grok-imagine-image-2-0', 'Grok Imagine Image 2.0', 'Fast, expressive images from xAI.', 'runware', 'xai:grok-imagine@image-2.0', 200, false),
  ('seedance-2-0', 'Seedance 2.0', 'Proven multimodal video with native audio.', 'runware', 'bytedance:seedance@2.0', 210, false),
  ('kling-4-0-flash', 'Kling 4.0 Flash', 'Fast 720p motion for quick iteration.', 'runware', 'klingai:kling-video@4.0-flash', 220, false),
  ('wan-3-0-prime', 'Wan 3.0 Prime', 'Reference-led video with sound and multi-shot control.', 'runware', 'alibaba:wan@3.0-prime', 230, false),
  ('vidu-q3', 'Vidu Q3', 'Character-consistent video with start and end frames.', 'runware', 'vidu:4@1', 240, false),
  ('pixverse-v6', 'PixVerse V6', 'Stylised motion with audio at low cost.', 'runware', 'pixverse:1@8', 250, false)
on conflict (provider, provider_model_key) do nothing;

insert into public.model_prices (model_id, unit_price_micros, pricing_rules)
select models.id, prices.unit_price_micros, prices.pricing_rules::jsonb
from (
  values
    ('seedance-2-5', 155490, '{"resolution_multipliers": {"720p": 2.25, "1080p": 5.92, "4k": 8.89}}'),
    ('kling-4-0', 235500, '{"resolution_multipliers": {"1080p": 1.5, "4k": 3.5}}'),
    ('wan-3-0', 75000, '{"resolution_multipliers": {"720p": 2, "1080p": 4}}'),
    ('veo-3-1', 300000, '{"resolution_multipliers": {"4K": 2}, "audio_multiplier": 2}'),
    ('minimax-h3', 120000, '{"resolution_multipliers": {"2K": 1.63}}'),
    ('happywan', 75000, '{"resolution_multipliers": {"720p": 2, "1080p": 4}}'),
    ('grok-video-1-5', 120000, '{"resolution_multipliers": {"720p": 1.75, "1080p": 3.13}}'),
    ('ltx-2-5-fast', 135000, '{"resolution_multipliers": {"1080p": 1.44, "2K": 2.11, "4K": 3.33}}'),
    ('nano-banana-3', 50400, '{"resolution_multipliers": {"2K": 1.5, "4K": 3.38, "8K": 10.13}}'),
    ('seedream-5-5', 30000, '{"resolution_multipliers": {"2K": 1.75, "4K": 3.95}}'),
    ('gpt-image-2-6-sunburst', 64650, '{}'),
    ('flux-3-1-image', 45000, '{"resolution_multipliers": {"1.5K": 1.4, "2K": 2, "2.5K": 4.33, "3.5K": 6.77, "4K": 9.33}}'),
    ('ideogram-4-6', 45000, '{"resolution_multipliers": {"4K": 2}}'),
    ('kling-image-4-0', 94500, '{"resolution_multipliers": {"4K": 1.49, "8K": 2.49}}'),
    ('nano-banana-2-1', 50400, '{"resolution_multipliers": {"2K": 1.5, "4K": 2.25}}'),
    ('qwen-image-3-0', 45000, '{}'),
    ('seedream-5-0-pro', 48150, '{"resolution_multipliers": {"2K": 2}}'),
    ('flux-2-pro', 30000, '{}'),
    ('recraft-v4-1', 35000, '{}'),
    ('grok-imagine-image-2-0', 40000, '{"resolution_multipliers": {"2K": 1.5}}'),
    ('seedance-2-0', 73930, '{"resolution_multipliers": {"720p": 2.15, "1080p": 5.5, "4K": 11.13}}'),
    ('kling-4-0-flash', 94000, '{}'),
    ('wan-3-0-prime', 68000, '{"resolution_multipliers": {"720p": 2.06, "1080p": 4.12}}'),
    ('vidu-q3', 29250, '{"resolution_multipliers": {"720p": 2.22, "1080p": 2.67}}'),
    ('pixverse-v6', 22000, '{"resolution_multipliers": {"540p": 1.41, "720p": 1.82, "1080p": 3.64}}')
) as prices (slug, unit_price_micros, pricing_rules)
join public.generation_models as models on models.slug = prices.slug
on conflict (model_id) do nothing;
