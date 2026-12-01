import { media } from "@/modules/media";
import { notFound } from "@/shared/utils";
import { SITE_ERRORS } from "./constants";
import * as repository from "./repository";
import type { SiteEntriesResponse, SiteEntryResponse } from "./types";
import { collectAssetIds, indexSiteAssets, isSiteKey } from "./utils";

async function hydrateAssets(payload: unknown) {
  const ids = collectAssetIds(payload);

  if (ids.length === 0) return { assets: {}, urlsExpireAt: null };

  return indexSiteAssets(await media.getSharedAssets(ids, media.sharedUrlTtlSeconds));
}

/** Return all seeded site entries (or a requested subset), with referenced shared assets signed in one batch. */
export async function getEntries(keys: string[] | null = null): Promise<SiteEntriesResponse> {
  const rows = keys === null ? await repository.findAll() : await repository.findByKeys(keys);
  const byKey = new Map(rows.map((row) => [row.key, row.data]));
  const entries: Record<string, unknown> = {};

  if (keys === null) {
    for (const row of rows) entries[row.key] = row.data;
  } else {
    for (const key of keys) entries[key] = byKey.get(key) ?? null;
  }

  const { assets, urlsExpireAt } = await hydrateAssets(entries);

  return { entries, assets, urlsExpireAt };
}

/** Return one seeded site entry with its referenced shared assets signed in one batch. */
export async function getEntry(key: string): Promise<SiteEntryResponse> {
  const entry = isSiteKey(key) ? await repository.findByKey(key) : null;

  if (!entry) throw notFound(SITE_ERRORS.notFound);

  const { assets, urlsExpireAt } = await hydrateAssets(entry.data);

  return { key: entry.key, data: entry.data, updatedAt: entry.updatedAt, assets, urlsExpireAt };
}
