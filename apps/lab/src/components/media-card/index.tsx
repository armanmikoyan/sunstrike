"use client";

import { useState } from "react";
import { cn } from "cn";
import { MediaCardMedia } from "./media-card-media";
import { MediaCardOverlay } from "./media-card-overlay";
import type { MediaCardProps } from "./types";

export function MediaCard({
  item,
  className,
  aspect,
  fill = false,
  priority = false,
  showMeta = true,
}: MediaCardProps) {
  const [loaded, setLoaded] = useState(item.kind === "audio");

  return (
    <article className={cn("group relative overflow-hidden rounded-xl bg-card", className)}>
      <div
        className={cn("relative w-full overflow-hidden", fill ? "h-full" : "aspect-3/4")}
        style={!fill && aspect ? { aspectRatio: aspect } : undefined}
      >
        <MediaCardMedia item={item} priority={priority} loaded={loaded} onLoad={() => setLoaded(true)} />
        <MediaCardOverlay item={item} showMeta={showMeta} loaded={loaded} />
      </div>
    </article>
  );
}
