export type MediaKind = "video" | "image" | "audio";
export type MediaFilter = "all" | MediaKind;
export type MediaSearchField = "title" | "prompt" | "model";
export type MediaCategory = "Portrait" | "Fashion" | "Abstract" | "City" | "Nature" | "Space" | "Cinematic";

export type MediaItem = {
  id: string;
  title: string;
  prompt: string;
  kind: MediaKind;
  category: MediaCategory;
  src: string;
  /** Lower-bitrate encode for small decorative tiles; same resolution. */
  wallSrc?: string;
  /** A still of the first frame; a video without one shows the frame itself. */
  poster?: string;
  aspect: string;
  model: string;
  cost: number;
  duration?: string;
  createdAt: string;
};

/** An asset as the engine returns it; `url` is a short-lived signed link once the upload is ready. */
export type EngineAsset = {
  id: string;
  kind: MediaKind;
  contentType: string;
  width: number | null;
  height: number | null;
  durationMs: number | null;
  aspectRatio: string | null;
  createdAt: string;
  url: string | null;
};

export type MediaCardProps = {
  item: MediaItem;
  className?: string;
  aspect?: string;
  fill?: boolean;
  priority?: boolean;
  showMeta?: boolean;
};

export type MediaCardItemProps = {
  item: MediaItem;
};

export type MediaCardMediaProps = MediaCardItemProps & {
  priority: boolean;
};

export type MediaCardOverlayProps = MediaCardItemProps & {
  showMeta: boolean;
};
