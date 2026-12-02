import { Compass, Heart } from "lucide-react";
import { Link } from "@/components/link";
import { MediaCard } from "@/components/media-card";
import type { MediaItem } from "@/components/media-card/types";
import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/ui/empty-state";
import { PageShell } from "@/ui/page-shell";
import { Button } from "@/ui/button";
import { FAVORITES_COPY } from "./constants";

export function Favorites({ items = [] }: { items?: MediaItem[] }) {
  return (
    <PageShell>
      <PageHeader
        eyebrow={FAVORITES_COPY.eyebrow}
        title={FAVORITES_COPY.title}
        description={FAVORITES_COPY.description}
        action={
          <Button asChild variant="subtle" size="cta-sm">
            <Link href="/create/video">{FAVORITES_COPY.openInStudio}</Link>
          </Button>
        }
      />

      {items.length === 0 ? (
        <EmptyState
          icon={Heart}
          title={FAVORITES_COPY.emptyTitle}
          description={FAVORITES_COPY.emptyDescription}
          action={
            <Button asChild size="cta-xs">
              <Link href="/explore">
                <Compass className="size-3.5" />
                {FAVORITES_COPY.browseExplore}
              </Link>
            </Button>
          }
          className="mt-6"
        />
      ) : (
        <div className="mt-5 columns-1 gap-3 sm:columns-2 lg:columns-3 xl:columns-4">
          {items.map((item) => (
            <div key={item.id} className="mb-3 break-inside-avoid">
              <MediaCard item={item} aspect={item.aspect} />
            </div>
          ))}
        </div>
      )}
    </PageShell>
  );
}
