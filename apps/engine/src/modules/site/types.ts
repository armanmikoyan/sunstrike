import type { AssetView } from "@/modules/media";

export interface SiteEntryRow {
  key: string;
  data: unknown;
  updated_at: Date | string;
}

export interface SiteEntry {
  key: string;
  data: unknown;
  updatedAt: string;
}

export interface SiteAsset extends Pick<AssetView, "id" | "kind" | "width" | "height" | "durationMs" | "aspectRatio"> {
  url: string;
}

export interface SiteEntryResponse {
  key: string;
  data: unknown;
  updatedAt: string;
  assets: Record<string, SiteAsset>;
  urlsExpireAt: string | null;
}

export interface SiteEntriesResponse {
  entries: Record<string, unknown>;
  assets: Record<string, SiteAsset>;
  urlsExpireAt: string | null;
}
