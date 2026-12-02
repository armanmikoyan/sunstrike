import Image from "next/image";
import { cn } from "cn";
import { POSTER_FIRST_FRAME } from "./constants";
import type { MediaPosterProps } from "./types";

/**
 * Full-resolution PNG exports outrun the image optimizer's upstream fetch
 * budget, so the browser pulls those originals straight from storage.
 */
function isDirectOriginal(src: string | undefined): boolean {
  return src !== undefined && /\.png(?:[?#]|$)/i.test(src);
}

/** The poster image; a video without one shows its own first frame. */
export function MediaPoster({ item, alt, sizes, priority = false, className }: MediaPosterProps) {
  const fill = cn("absolute inset-0 size-full object-cover", className);

  if (item.poster) {
    return (
      <Image
        src={item.poster}
        alt={alt ?? (item.kind === "video" ? "" : item.title)}
        fill
        priority={priority}
        sizes={sizes}
        unoptimized={isDirectOriginal(item.poster)}
        className={cn("object-cover", className)}
      />
    );
  }

  if (item.kind === "video" && item.src) {
    return (
      <video
        aria-hidden
        src={`${item.src}${POSTER_FIRST_FRAME}`}
        muted
        playsInline
        preload="metadata"
        className={fill}
      />
    );
  }

  return null;
}
