"use server";

import { updateTag } from "next/cache";
import type { EngineAssetPage, MediaItem } from "@/components/media-card/types";
import { toMediaItem } from "@/components/media-card/utils";
import { ENGINE_PATHS } from "@/lib/engine/constants";
import { engineSend } from "@/lib/engine/data";
import { favoritesPath } from "@/lib/favorites/query";

export type SetFavoriteResult = { ok: true } | { ok: false; message: string };

export type FavoritePageResult =
  | { ok: true; items: MediaItem[]; nextCursor: string | null }
  | { ok: false; status: number; message: string };

/** One older page of liked assets, for the list that keeps loading in view. */
export async function loadFavoritePage(cursor: string | null): Promise<FavoritePageResult> {
  const result = await engineSend<EngineAssetPage>(favoritesPath(cursor), {});

  if (!result.ok) return { ok: false, status: result.status, message: result.message };

  return {
    ok: true,
    items: result.data.assets.map(toMediaItem).filter((item): item is MediaItem => item !== null),
    nextCursor: result.data.nextCursor,
  };
}

/** Like or unlike one asset for the signed-in user. */
export async function setFavorite(assetId: string, favorite: boolean): Promise<SetFavoriteResult> {
  const result = await engineSend(`${ENGINE_PATHS.favorites}/${encodeURIComponent(assetId)}`, {
    method: favorite ? "PUT" : "DELETE",
  });

  if (!result.ok) return { ok: false, message: result.message };

  updateTag("user-media");

  return { ok: true };
}
