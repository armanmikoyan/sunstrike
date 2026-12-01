"use client";

import type { MediaItem } from "@/components/media-card/types";
import { ExploreResults } from "./explore-results";
import { ExploreToolbar } from "./explore-toolbar";
import { useExploreGallery } from "./hooks";

export function ExploreGallery({ items = [] }: { items?: MediaItem[] }) {
  const gallery = useExploreGallery(items);

  return (
    <div>
      <ExploreToolbar gallery={gallery} />
      <ExploreResults gallery={gallery} />
    </div>
  );
}
