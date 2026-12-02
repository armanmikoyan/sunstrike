import type { MediaItem } from "@/components/media-card/types";
import { PageShell } from "@/ui/page-shell";
import { ExploreGallery } from "./explore-gallery";
import { ExploreHeader } from "./explore-header";

export function Explore({ items = [] }: { items?: MediaItem[] }) {
  return (
    <PageShell>
      <ExploreHeader />
      <ExploreGallery items={items} />
    </PageShell>
  );
}
