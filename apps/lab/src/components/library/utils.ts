import type { EngineAsset, MediaItem } from "@/components/media-card/types";
import { shortDate, toMediaItem } from "@/components/media-card/utils";
import { microsToUSD } from "@/components/studio/utils";
import { LIBRARY_COPY, LIBRARY_TITLE_LENGTH } from "./constants";
import type { EngineGeneration } from "./types";

export function formatSeconds(total: number) {
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

/** A finished generation as a card, shaped by what was asked for; null until its output has a URL. */
export function toGenerationItem(generation: EngineGeneration, output: EngineAsset): MediaItem | null {
  const item = toMediaItem(output);

  if (!item) return null;

  const { aspectRatio, durationSeconds } = generation.settings;

  return {
    ...item,
    id: generation.id,
    title: generation.prompt?.slice(0, LIBRARY_TITLE_LENGTH) || LIBRARY_COPY.untitled,
    prompt: generation.prompt ?? "",
    aspect: aspectRatio ? aspectRatio.replace(":", " / ") : item.aspect,
    model: generation.modelId,
    cost: microsToUSD(generation.priceMicros),
    duration: durationSeconds === undefined ? undefined : formatSeconds(durationSeconds),
    createdAt: shortDate(generation.createdAt),
  };
}
