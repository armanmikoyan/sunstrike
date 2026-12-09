import type { MediaItem } from "@/components/media-card/types";

export type MediaPosterProps = {
  item: Pick<MediaItem, "kind" | "title" | "poster" | "fallbackSrc"> & { id?: string; src?: string };
  /** Defaults to the title for images; a video poster is decorative under its player. */
  alt?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  onLoad?: () => void;
  onError?: () => void;
  /** Set false when the caller draws its own full-item skeleton. */
  skeleton?: boolean;
};
