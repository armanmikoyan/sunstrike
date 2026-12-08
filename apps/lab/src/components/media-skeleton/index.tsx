import { cn } from "cn";

/** The blank frame a media surface shows until its image or first video frame is ready. */
export function MediaSkeleton({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      data-media-skeleton
      className={cn("skeleton-pulse absolute inset-0 bg-surface-raised", className)}
    />
  );
}
