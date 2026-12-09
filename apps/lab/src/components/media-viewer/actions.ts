"use server";

import { updateTag } from "next/cache";
import { ENGINE_PATHS } from "@/lib/engine/constants";
import { engineSend } from "@/lib/engine/data";
import type { AssetGeneration } from "./types";

export type RemoveAssetResult = { ok: true } | { ok: false; message: string };

/** Remove one of the signed-in user's assets from the library and its stored object. */
export async function removeAsset(assetId: string): Promise<RemoveAssetResult> {
  const result = await engineSend(`${ENGINE_PATHS.media}/${encodeURIComponent(assetId)}`, { method: "DELETE" });

  if (!result.ok) return { ok: false, message: result.message };

  updateTag("user-media");

  return { ok: true };
}

/** The generation that produced one of the signed-in user's assets, when there is one. */
export async function getAssetGeneration(assetId: string): Promise<AssetGeneration | null> {
  const result = await engineSend<{ generation: AssetGeneration }>(
    `${ENGINE_PATHS.generations}/by-asset/${encodeURIComponent(assetId)}`,
    {},
  );

  return result.ok ? result.data.generation : null;
}
