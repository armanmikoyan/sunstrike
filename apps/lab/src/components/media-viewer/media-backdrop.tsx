"use client";

import { MediaFrost } from "./media-frost";
import type { MediaItem } from "@/components/media-card/types";

export function MediaBackdrop({ item }: { item: MediaItem }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 isolate overflow-hidden bg-background">
      {item.kind === "audio" ? (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.16),transparent_45%),radial-gradient(circle_at_75%_85%,rgba(255,255,255,0.07),transparent_50%)]" />
      ) : (
        <MediaFrost item={item} />
      )}
    </div>
  );
}
