import { query } from "@/infra/database";
import type { AssetRow, MediaAsset, MediaKind, NewAsset } from "./types";
import { mapAssetRow } from "./utils";

const columns = `
  id,
  owner_user_id,
  kind,
  origin,
  content_type,
  size_bytes,
  storage_key,
  width,
  height,
  duration_ms,
  aspect_ratio,
  favorite,
  completed_at,
  created_at
`;

const selectColumns = `${columns},
  (
    select json_build_object(
      'id', g.id,
      'prompt', g.prompt,
      'modelId', g.model_id,
      'modelName', m.name,
      'inputs', coalesce((
        select json_agg(json_build_object(
          'assetId', elem->>'assetId',
          'role', elem->>'role',
          'kind', input_asset.kind
        ))
        from jsonb_array_elements(g.inputs) as elem
        left join media_assets input_asset on input_asset.id = (elem->>'assetId')::uuid
      ), '[]'::json)
    )
    from generations g
    left join generation_models m on m.id = g.model_id
    where g.output_asset_id = media_assets.id
      and g.user_id = media_assets.owner_user_id
      and g.status = 'succeeded'
    limit 1
  ) as generation
`;

/** Record an asset: pending until its upload is checked, or already complete for a file the server stored. */
export async function insert(asset: NewAsset, completed = false): Promise<MediaAsset> {
  const rows = await query<AssetRow>(
    `insert into media_assets
       (id, owner_user_id, kind, origin, content_type, size_bytes, storage_key, width, height, duration_ms, aspect_ratio, completed_at)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, case when $12::boolean then now() end)
     returning ${columns}`,
    [
      asset.id,
      asset.ownerUserId,
      asset.kind,
      asset.origin,
      asset.contentType,
      asset.sizeBytes,
      asset.storageKey,
      asset.width ?? null,
      asset.height ?? null,
      asset.durationMs ?? null,
      asset.aspectRatio ?? null,
      completed,
    ],
  );

  return mapAssetRow(rows[0]);
}

export async function findById(id: string): Promise<MediaAsset | null> {
  const rows = await query<AssetRow>(`select ${selectColumns} from media_assets where id = $1`, [id]);

  return rows[0] ? mapAssetRow(rows[0]) : null;
}

/** A user's ready assets, newest first, starting after the asset a previous page ended on. */
export async function listForOwner(
  ownerUserId: string,
  limit: number,
  afterId: string | null,
  kind: MediaKind | null,
  origin: NewAsset["origin"] | null,
  favorite: boolean | null,
): Promise<MediaAsset[]> {
  const rows = await query<AssetRow>(
    `select ${selectColumns}
     from media_assets
     where owner_user_id = $1
       and completed_at is not null
       and (
         $3::uuid is null
         or (created_at, id) < (
           select previous.created_at, previous.id
           from media_assets as previous
           where previous.id = $3 and previous.owner_user_id = $1
         )
       )
       and ($4::text is null or kind = $4)
       and ($5::text is null or origin = $5)
       and ($6::boolean is null or favorite = $6)
     order by created_at desc, id desc
     limit $2`,
    [ownerUserId, limit, afterId, kind, origin, favorite],
  );

  return rows.map(mapAssetRow);
}

/** A user's ready assets among `ids`, such as a generation's inputs and output. */
export async function findOwnedReady(ownerUserId: string, ids: string[]): Promise<MediaAsset[]> {
  const rows = await query<AssetRow>(
    `select ${selectColumns}
     from media_assets
     where owner_user_id = $1 and id = any($2::uuid[]) and completed_at is not null`,
    [ownerUserId, ids],
  );

  return rows.map(mapAssetRow);
}

/** Shared assets (no owner) whose upload has been checked. */
export async function findSharedReady(ids: string[]): Promise<MediaAsset[]> {
  const rows = await query<AssetRow>(
    `select ${selectColumns}
     from media_assets
     where id = any($1::uuid[]) and owner_user_id is null and completed_at is not null`,
    [ids],
  );

  return rows.map(mapAssetRow);
}

/** Ready assets a user may see: shared system assets plus their own uploads and generations. */
export async function findVisibleReady(ownerUserId: string, ids: string[]): Promise<MediaAsset[]> {
  const rows = await query<AssetRow>(
    `select ${selectColumns}
     from media_assets
     where id = any($2::uuid[])
       and completed_at is not null
       and (owner_user_id is null or owner_user_id = $1)`,
    [ownerUserId, ids],
  );

  return rows.map(mapAssetRow);
}

/** User uploads still pending well after their signed URL expired, oldest first. */
export async function findAbandoned(olderThanSeconds: number, limit: number): Promise<MediaAsset[]> {
  const rows = await query<AssetRow>(
    `select ${columns}
     from media_assets
     where completed_at is null
       and owner_user_id is not null
       and created_at < now() - make_interval(secs => $1)
     order by created_at
     limit $2`,
    [olderThanSeconds, limit],
  );

  return rows.map(mapAssetRow);
}

/** Drop a pending asset; a completed one is never removed here. */
export async function deletePending(id: string): Promise<void> {
  await query(`delete from media_assets where id = $1 and completed_at is null`, [id]);
}

/** Drop one of a user's assets, such as a removed generation's output. */
export async function deleteOwned(id: string, ownerUserId: string): Promise<void> {
  await query(`delete from media_assets where id = $1 and owner_user_id = $2`, [id, ownerUserId]);
}

/** Save or clear the owner's favorite marker. */
export async function setFavorite(id: string, favorite: boolean): Promise<void> {
  await query(`update media_assets set favorite = $2 where id = $1`, [id, favorite]);
}

/** Record the checked size and mark the upload complete; a second call keeps the first time. */
export async function markCompleted(id: string, sizeBytes: number): Promise<MediaAsset> {
  const rows = await query<AssetRow>(
    `update media_assets
     set size_bytes = $2, completed_at = coalesce(completed_at, now())
     where id = $1
     returning ${columns}`,
    [id, sizeBytes],
  );

  return mapAssetRow(rows[0]);
}
