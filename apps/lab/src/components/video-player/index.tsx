"use client";

import { cn } from "cn";
import { useVideoPlayer } from "./hooks";
import type { VideoPlayerProps } from "./types";

/** A muted loop that stays hidden over its poster until it has a frame, then shows at once. */
export function VideoPlayer({ src, className, preload = "none" }: VideoPlayerProps) {
  const { videoRef, failed, setFailed, ready } = useVideoPlayer();

  if (failed) return null;

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      loop
      playsInline
      disablePictureInPicture
      preload={preload}
      onError={() => setFailed(true)}
      className={cn(className, ready ? "opacity-100" : "opacity-0")}
    />
  );
}
