import { cn } from "cn";

const SKELETON_TILES = 12;

/**
 * The loading state for every page that renders media items. It mirrors the
 * favorites masonry and card ratio so the swap does not shrink the wall.
 */
export function MediaGridSkeleton({ className, tiles = SKELETON_TILES }: { className?: string; tiles?: number }) {
  return (
    <div
      aria-hidden="true"
      data-media-grid-skeleton
      className={cn("columns-1 gap-3 sm:columns-2 lg:columns-3 xl:columns-4", className)}
    >
      {Array.from({ length: tiles }, (_, index) => (
        <div
          key={index}
          className="skeleton-pulse mb-3 aspect-3/4 break-inside-avoid rounded-xl border border-white/6 bg-surface-raised"
        />
      ))}
    </div>
  );
}
