import type { MediaItem } from "@/components/media-card/types";

/** Keep only one medium, so a section never mixes images and motion. */
export function itemsOfKind(items: readonly MediaItem[], kind: MediaItem["kind"]): MediaItem[] {
  return items.filter((item) => item.kind === kind);
}
