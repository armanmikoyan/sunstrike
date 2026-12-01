import type { MediaItem } from "@/components/media-card/types";
import type { useExploreGallery } from "./hooks";

export type ExploreGalleryState = ReturnType<typeof useExploreGallery>;

export type ExploreGalleryProps = {
  gallery: ExploreGalleryState;
};

export type ExploreGridTile = {
  item: MediaItem;
  left: number;
  top: number;
  width: number;
  height: number;
};

export type ExploreGridLayout = {
  tiles: ExploreGridTile[];
  height: number;
};
