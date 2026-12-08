import { ENGINE_PATHS } from "@/lib/engine/constants";
import type { MediaKind, MediaOrigin } from "@/components/media-card/types";

export type MediaListQuery = {
  kind?: MediaKind;
  origin?: MediaOrigin;
  favorite?: boolean;
  limit?: number;
  cursor?: string | null;
};

/** Build one engine media-list URL so every caller sends the same filter names. */
export function mediaPath({ kind, origin, favorite, limit, cursor }: MediaListQuery = {}): string {
  const params = new URLSearchParams();

  if (origin) params.set("origin", origin);
  if (kind) params.set("kind", kind);
  if (favorite !== undefined) params.set("favorite", String(favorite));
  if (limit !== undefined) params.set("limit", String(limit));
  if (cursor) params.set("cursor", cursor);

  const query = params.toString();

  return query ? `${ENGINE_PATHS.media}?${query}` : ENGINE_PATHS.media;
}
