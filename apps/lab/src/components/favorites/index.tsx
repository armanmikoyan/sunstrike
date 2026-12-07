import { Compass, Heart } from "@phosphor-icons/react/ssr";
import { Link } from "@/components/link";
import { MediaCard } from "@/components/media-card";
import type { MediaItem } from "@/components/media-card/types";
import { EmptyState } from "@/ui/empty-state";
import { PageShell } from "@/ui/page-shell";
import { Button } from "@/ui/button";
import { FAVORITES_COPY } from "./constants";
import { FavoriteButton } from "./favorite-button";
import { FavoritesHeader } from "./favorites-header";

export function Favorites({ items = [] }: { items?: MediaItem[] }) {
  return (
    <PageShell>
      <FavoritesHeader />

      {items.length === 0 ? (
        <EmptyState
          icon={Heart}
          title={FAVORITES_COPY.emptyTitle}
          description={FAVORITES_COPY.emptyDescription}
          action={
            <Button asChild size="cta-xs">
              <Link href="/explore">
                <Compass weight="bold" className="size-3.5" />
                {FAVORITES_COPY.browseExplore}
              </Link>
            </Button>
          }
          className="mt-6"
        />
      ) : (
        <div className="mt-5 columns-1 gap-3 sm:columns-2 lg:columns-3 xl:columns-4">
          {items.map((item) => (
            <div key={item.id} className="relative mb-3 break-inside-avoid">
              <MediaCard item={item} aspect={item.aspect} />
              <FavoriteButton
                key={`${item.id}-true`}
                assetId={item.id}
                favorite
                className="absolute right-2 top-2 z-10"
              />
            </div>
          ))}
        </div>
      )}
    </PageShell>
  );
}
