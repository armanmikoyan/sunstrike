import type { AssetView } from "@/modules/media";
import type { ParseResult } from "@/shared/types";
import { isRecord, isUuid, parseFailure, toIsoString } from "@/shared/utils";
import { MAX_SITE_KEY_LENGTH, SITE_ERRORS, SITE_KEY_PATTERN } from "./constants";
import type { SiteAsset, SiteEntry, SiteEntryRow } from "./types";

export function isSiteKey(value: unknown): value is string {
  return typeof value === "string" && value.length <= MAX_SITE_KEY_LENGTH && SITE_KEY_PATTERN.test(value);
}

/** Optional `?keys=nav,sidebar,footer` filter; null when omitted (fetch all entries). */
export function parseKeysQuery(query: unknown): ParseResult<string[] | null> {
  if (!isRecord(query) || query.keys === undefined) return { ok: true, value: null };
  if (typeof query.keys !== "string") return parseFailure(SITE_ERRORS.invalidKeys);

  const parts = query.keys
    .split(",")
    .map((part) => part.trim())
    .filter((part) => part !== "");

  if (parts.length === 0) return parseFailure(SITE_ERRORS.invalidKeys);

  const unique: string[] = [];

  for (const key of parts) {
    if (!isSiteKey(key)) return parseFailure(SITE_ERRORS.invalidKeys);
    if (!unique.includes(key)) unique.push(key);
  }

  return { ok: true, value: unique };
}

/** Walk a site entry payload and collect every unique `*AssetId` / `assetId` UUID referenced anywhere inside it. */
export function collectAssetIds(value: unknown, into = new Set<string>()): string[] {
  if (Array.isArray(value)) {
    for (const item of value) collectAssetIds(item, into);
    return [...into];
  }

  if (isRecord(value)) {
    for (const [key, child] of Object.entries(value)) {
      if ((key === "assetId" || key.endsWith("AssetId")) && typeof child === "string" && isUuid(child)) {
        into.add(child);
      } else {
        collectAssetIds(child, into);
      }
    }
  }

  return [...into];
}

export function mapEntryRow(row: SiteEntryRow): SiteEntry {
  return {
    key: row.key,
    data: row.data,
    updatedAt: toIsoString(row.updated_at),
  };
}

export function toSiteAsset(asset: AssetView): SiteAsset | null {
  if (!asset.url) return null;

  return {
    id: asset.id,
    kind: asset.kind,
    url: asset.url,
    width: asset.width,
    height: asset.height,
    durationMs: asset.durationMs,
    aspectRatio: asset.aspectRatio,
  };
}

export function indexSiteAssets(assets: AssetView[]): {
  assets: Record<string, SiteAsset>;
  urlsExpireAt: string | null;
} {
  const map: Record<string, SiteAsset> = {};
  let earliest: string | null = null;

  for (const item of assets) {
    const view = toSiteAsset(item);
    if (!view) continue;

    map[view.id] = view;

    if (item.urlExpiresAt && (!earliest || item.urlExpiresAt < earliest)) {
      earliest = item.urlExpiresAt;
    }
  }

  return { assets: map, urlsExpireAt: earliest };
}
