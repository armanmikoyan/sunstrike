import type { MediaItem } from "@/components/media-card/types";

export type MediaPosterProps = {
  item: Pick<MediaItem, "kind" | "title" | "poster"> & { src?: string };
  /** Defaults to the title for images; a video poster is decorative under its player. */
  alt?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};
