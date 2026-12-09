import type { AssetView } from "@/modules/media";

export interface Favorite {
  userId: string;
  assetId: string;
  createdAt: string;
}

export interface FavoriteRow {
  user_id: string;
  asset_id: string;
  created_at: Date | string;
}

export interface FavoritePage {
  assets: AssetView[];
  nextCursor: string | null;
}

export interface FavoriteIds {
  ids: string[];
}
