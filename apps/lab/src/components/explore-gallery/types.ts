import type { MediaItem } from "@/components/media-card/types";
import type { useExploreGallery } from "./hooks";

export type ExploreGalleryState = ReturnType<typeof useExploreGallery>;

export type ExploreGalleryProps = {
  gallery: ExploreGalleryState;
};

export type ExploreWallTile = {
  item: MediaItem;
  height: number;
};

export type ExploreWallColumn = {
  tiles: ExploreWallTile[];
};

export type ExploreWallLayout = {
  columns: ExploreWallColumn[];
  columnWidth: number;
  height: number;
};
