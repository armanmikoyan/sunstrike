import type { MediaFilter, MediaItem } from "@/components/media-card/types";
import type { useExploreGallery } from "./hooks";

export type ExploreGalleryState = ReturnType<typeof useExploreGallery>;

export type ExploreGalleryProps = {
  gallery: ExploreGalleryState;
  favoriteIds?: string[];
};

export type ExploreToolbarProps = {
  kind: MediaFilter;
  onKindChange: (kind: MediaFilter) => void;
  counts: Record<MediaFilter, number>;
  query: string;
  onQueryChange: (query: string) => void;
};

export type ExploreGalleryItemsProps = {
  items?: MediaItem[];
  favoriteIds?: string[];
};
