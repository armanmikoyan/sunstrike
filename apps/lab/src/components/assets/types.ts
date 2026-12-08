import type { RefObject } from "react";
import type { MediaItem, MediaSourceFilter } from "@/components/media-card/types";

export type AssetsHeaderProps = {
  fileInputRef: RefObject<HTMLInputElement | null>;
};

export type AssetsToolbarProps = {
  source: MediaSourceFilter;
  counts: Record<MediaSourceFilter, number>;
  onSourceChange: (source: MediaSourceFilter) => void;
};

export type AssetGroup = {
  key: string;
  label: string;
  items: MediaItem[];
};

export type AssetsGridProps = {
  groups: AssetGroup[];
  favoriteIds: ReadonlySet<string>;
  loadedIds: ReadonlySet<string>;
  onAssetLoaded: (id: string) => void;
};

export type AssetTileProps = {
  asset: MediaItem;
  favorite: boolean;
  loaded: boolean;
  onLoaded: () => void;
};
