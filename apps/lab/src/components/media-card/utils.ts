import { cssAspectFor } from "@/components/site/utils";
import { MEDIA_CARD_COPY, MEDIA_DATE_LOCALE, UPLOAD_CATEGORY } from "./constants";
import type { EngineAsset, MediaFilter, MediaItem, MediaSearchField } from "./types";

/** A stable app URL that resolves to a fresh signed storage URL on every request. */
export function assetSource(assetId: string): string {
  return `/api/media/${encodeURIComponent(assetId)}`;
}

export function shortDate(iso: string): string {
  return new Intl.DateTimeFormat(MEDIA_DATE_LOCALE, { month: "short", day: "numeric" }).format(new Date(iso));
}

/** An uploaded engine asset as a card; null until it has a signed URL. */
export function toMediaItem(asset: EngineAsset): MediaItem | null {
  if (!asset.url) return null;

  const generated = asset.origin === "generated";

  return {
    id: asset.id,
    title: `${asset.kind.charAt(0).toUpperCase()}${asset.kind.slice(1)} ${generated ? MEDIA_CARD_COPY.generation : MEDIA_CARD_COPY.upload}`,
    prompt: asset.contentType,
    kind: asset.kind,
    category: UPLOAD_CATEGORY,
    src: assetSource(asset.id),
    poster: asset.kind === "image" ? assetSource(asset.id) : undefined,
    aspect: cssAspectFor({ ...asset, url: asset.url }),
    model: generated ? MEDIA_CARD_COPY.generatedModel : MEDIA_CARD_COPY.uploadModel,
    cost: 0,
    createdAt: shortDate(asset.createdAt),
    uploadedAt: asset.createdAt,
    origin: asset.origin,
  };
}

export function mixMediaByKind(items: readonly MediaItem[]): MediaItem[] {
  const videos = items.filter((item) => item.kind === "video");
  const images = items.filter((item) => item.kind === "image");
  const mixed: MediaItem[] = [];

  for (let index = 0; index < Math.max(videos.length, images.length); index++) {
    if (videos[index]) mixed.push(videos[index]);
    if (images[index]) mixed.push(images[index]);
  }

  return mixed;
}

export function filterMedia(
  items: readonly MediaItem[],
  filter: MediaFilter,
  query = "",
  fields: readonly MediaSearchField[] = [],
): MediaItem[] {
  const normalized = query.trim().toLowerCase();

  return items.filter(
    (item) =>
      (filter === "all" || item.kind === filter) &&
      (!normalized || fields.some((field) => item[field].toLowerCase().includes(normalized))),
  );
}
