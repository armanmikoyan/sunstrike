import type { EngineAsset } from "@/components/media-card/types";

export type FavoriteAssetsResponse = {
  assets: EngineAsset[];
  nextCursor: string | null;
};

export type FavoriteButtonProps = {
  assetId: string;
  favorite: boolean;
  className?: string;
};
