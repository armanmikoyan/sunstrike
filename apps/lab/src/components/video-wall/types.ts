import type { ComponentProps } from "react";
import type { MediaItem } from "@/components/media-card/types";

export type VideoWallProps = {
  columns?: MediaItem[][];
};

export type VideoWallTileProps = {
  item: MediaItem;
  live: boolean;
  preload: ComponentProps<"video">["preload"];
  priority?: boolean;
};
