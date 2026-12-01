import type { MediaItem } from "@/components/media-card/types";
import { formatUSD } from "@/components/pricing/utils";
import { formatSeconds } from "./utils";

export function libraryStats(items: readonly MediaItem[]) {
  const videoSeconds = items.reduce((total, item) => {
    if (!item.duration) return total;
    const [minutes, seconds] = item.duration.split(":").map(Number);
    return total + minutes * 60 + seconds;
  }, 0);

  const spent = items.reduce((total, item) => total + item.cost, 0);

  return [
    { label: "Generations", value: String(items.length) },
    { label: "Video seconds", value: formatSeconds(videoSeconds) },
    { label: "Spent", value: formatUSD(spent) },
  ];
}

export const LIBRARY_COPY = {
  eyebrow: "Your studio",
  title: "Library",
  description: "Every finished generation, with the prompt, model and cost attached.",
  newGeneration: "New generation",
  untitled: "Untitled generation",
};

export const LIBRARY_TITLE_LENGTH = 48;
