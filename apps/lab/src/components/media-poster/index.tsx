"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "cn";
import { MediaSkeleton } from "@/components/media-skeleton";
import { POSTER_FIRST_FRAME } from "./constants";
import type { MediaPosterProps } from "./types";

/**
 * Full-resolution PNG exports outrun the image optimizer's upstream fetch
 * budget, so the browser pulls those originals straight from storage. Account
 * media uses a stable app URL that redirects to a fresh signed storage URL;
 * the optimizer cannot carry the session cookie, so skip it there too.
 */
function isDirectOriginal(src: string | undefined): boolean {
  return src !== undefined && (src.startsWith("/api/media/") || /\.png(?:[?#]|$)/i.test(src));
}

/** The poster image; a video without one shows its own first frame. */
export function MediaPoster({
  item,
  alt,
  sizes,
  priority = false,
  className,
  onLoad,
  onError,
  skeleton = true,
}: MediaPosterProps) {
  const key = item.poster ?? item.src ?? item.kind;
  const imageRef = useRef<HTMLImageElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const onLoadRef = useRef(onLoad);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [failedKey, setFailedKey] = useState<string | null>(null);
  const loaded = loadedKey === key;
  const failed = failedKey === key;
  const markLoaded = useCallback(() => setLoadedKey(key), [key]);
  const markFailed = useCallback(() => {
    setFailedKey(key);
    onError?.();
  }, [key, onError]);

  useEffect(() => {
    onLoadRef.current = onLoad;
  }, [onLoad]);

  useEffect(() => {
    if (loaded) onLoadRef.current?.();
  }, [loaded]);

  useEffect(() => {
    const image = imageRef.current;
    const video = videoRef.current;

    if (image?.complete && image.naturalWidth > 0) setLoadedKey(key);
    if (video && video.readyState >= 2) setLoadedKey(key);
  }, [key]);

  if (item.poster) {
    return (
      <>
        <span
          className={cn(
            "absolute inset-0 transition-opacity duration-200 motion-reduce:transition-none",
            loaded ? "opacity-100" : "opacity-0",
          )}
        >
          <Image
            ref={imageRef}
            src={item.poster}
            alt={alt ?? (item.kind === "video" ? "" : item.title)}
            fill
            priority={priority}
            sizes={sizes}
            unoptimized={isDirectOriginal(item.poster)}
            onLoad={markLoaded}
            onError={markFailed}
            className={cn("object-cover", className)}
          />
        </span>
        {!loaded && !failed && skeleton ? <MediaSkeleton /> : null}
        {failed ? <span aria-hidden="true" className="absolute inset-0 bg-surface-raised" /> : null}
      </>
    );
  }

  if (item.kind === "video" && item.src) {
    return (
      <>
        <span
          className={cn(
            "absolute inset-0 transition-opacity duration-200 motion-reduce:transition-none",
            loaded ? "opacity-100" : "opacity-0",
          )}
        >
          <video
            ref={videoRef}
            aria-hidden
            src={`${item.src}${POSTER_FIRST_FRAME}`}
            muted
            playsInline
            preload="metadata"
            onLoadedData={markLoaded}
            onError={markFailed}
            className={cn("absolute inset-0 size-full object-cover", className)}
          />
        </span>
        {!loaded && !failed && skeleton ? <MediaSkeleton /> : null}
        {failed ? <span aria-hidden="true" className="absolute inset-0 bg-surface-raised" /> : null}
      </>
    );
  }

  return null;
}
