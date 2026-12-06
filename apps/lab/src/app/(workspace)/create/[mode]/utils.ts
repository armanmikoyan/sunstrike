import type { SitePayload } from "@/components/site/types";
import { resolveAudioTakes, resolveMediaItems } from "@/components/site/utils";
import { GENERATION_MODES } from "@/components/studio/constants";
import type { GenerationMode, StudioTake } from "@/components/studio/types";

export function isGenerationMode(value: string): value is GenerationMode {
  return GENERATION_MODES.includes(value as GenerationMode);
}

export function studioTakes(mode: GenerationMode, site: SitePayload): StudioTake[] {
  const studio = site.entries.studio;

  if (mode === "audio") return resolveAudioTakes(studio?.audioTakes, site.assets);

  return resolveMediaItems(mode === "video" ? studio?.videoTakes : studio?.imageTakes, site.assets);
}
