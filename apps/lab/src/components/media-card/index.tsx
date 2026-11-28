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
  return (
    <article className={cn("group relative overflow-hidden rounded-xl bg-card", className)}>
      <div
        className={cn("relative w-full overflow-hidden bg-secondary", fill ? "h-full" : "aspect-3/4")}
        style={!fill && aspect ? { aspectRatio: aspect } : undefined}
      >
        <MediaCardMedia item={item} priority={priority} />
        <MediaCardOverlay item={item} showMeta={showMeta} />
      </div>
    </article>
  );
}
