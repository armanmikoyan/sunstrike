import { type AssetView, media } from "@/modules/media";
import type { PageQuery } from "@/shared/types";
import { isUuid, notFound, toPage, unprocessable } from "@/shared/utils";
import { FAVORITE_ERRORS } from "./constants";
import * as repository from "./repository";
import type { Favorite, FavoritePage } from "./types";

function assertAssetId(assetId: string): void {
  if (!isUuid(assetId)) throw notFound(FAVORITE_ERRORS.notFound);
}

async function signedAssets(userId: string, favorites: Favorite[]): Promise<AssetView[]> {
  const ids = favorites.map((favorite) => favorite.assetId);
  const [owned, shared] = await Promise.all([media.getOwnedAssets(userId, ids), media.getSharedAssets(ids)]);
  const byId = new Map([...owned, ...shared].map((asset) => [asset.id, asset]));

  return ids.map((id) => byId.get(id)).filter((asset): asset is AssetView => Boolean(asset));
}

/** One page of the user's liked assets, newest first, with fresh signed URLs. */
export async function listFavorites(userId: string, query: PageQuery): Promise<FavoritePage> {
  const favorites = await repository.listForUser(userId, query.limit + 1, query.cursor);
  const page = toPage(
    favorites.map((favorite) => ({ ...favorite, id: favorite.assetId })),
    query.limit,
  );

  return { assets: await signedAssets(userId, page.items), nextCursor: page.nextCursor };
}

/** Like an asset the user can see and that is ready to use. */
export async function addFavorite(userId: string, assetId: string): Promise<void> {
  assertAssetId(assetId);

  const asset = await media.getAsset(userId, assetId);

  if (asset.status !== "ready") throw unprocessable(FAVORITE_ERRORS.notReady);

  await repository.add(userId, assetId);
}

export async function removeFavorite(userId: string, assetId: string): Promise<void> {
  assertAssetId(assetId);
  await repository.remove(userId, assetId);
}
