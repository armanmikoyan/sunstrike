import { cn } from "cn";

const SKELETON_TILES = 12;

/**
 * The loading state for every page that renders media items. One identical
 * grid everywhere, so the library, assets and explore walls feel like the same
 * product while they load.
 */
export function MediaGridSkeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("grid animate-pulse grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6", className)}
    >
      {Array.from({ length: SKELETON_TILES }, (_, index) => (
        <div key={index} className="aspect-video rounded-lg border border-white/6 bg-surface-raised" />
      ))}
    </div>
  );
}
