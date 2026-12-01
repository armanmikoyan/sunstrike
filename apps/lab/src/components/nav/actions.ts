"use server";

import { ENGINE_PATHS } from "@/lib/engine/constants";
import { engineSend } from "@/lib/engine/data";

export async function markNotificationRead(id: string): Promise<void> {
  await engineSend(`${ENGINE_PATHS.notifications}/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: { read: true },
  });
}
