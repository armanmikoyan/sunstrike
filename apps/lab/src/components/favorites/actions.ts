"use server";

import { revalidatePath } from "next/cache";
import { ENGINE_PATHS } from "@/lib/engine/constants";
import { engineSend } from "@/lib/engine/data";

export type SetFavoriteResult = { ok: true } | { ok: false; message: string };

/** Like or unlike one asset for the signed-in user. */
export async function setFavorite(assetId: string, favorite: boolean): Promise<SetFavoriteResult> {
  const result = await engineSend(`${ENGINE_PATHS.media}/${encodeURIComponent(assetId)}/favorite`, {
    method: favorite ? "PUT" : "DELETE",
  });

  if (!result.ok) return { ok: false, message: result.message };

  revalidatePath("/assets");
  revalidatePath("/favorites");
  revalidatePath("/create/video");
  revalidatePath("/create/image");
  revalidatePath("/create/audio");

  return { ok: true };
}
