"use client";

import { Compass, Heart } from "@phosphor-icons/react/ssr";
import { useCallback, useState } from "react";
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
  const [removed, setRemoved] = useState<ReadonlySet<string>>(() => new Set());
  const setFavorite = useCallback((assetId: string, favorite: boolean) => {
    setRemoved((current) => {
      const next = new Set(current);

      if (favorite) next.delete(assetId);
      else next.add(assetId);

      return next;
    });
  }, []);
  const visible = items.filter((item) => !removed.has(item.id));

  return (
    <PageShell>
      <FavoritesHeader />

      {visible.length === 0 ? (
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
          {visible.map((item) => (
            <div key={item.id} className="relative mb-3 break-inside-avoid">
              <MediaCard item={item} aspect={item.aspect} />
              <FavoriteButton
                key={`${item.id}-true`}
                assetId={item.id}
                favorite
                className="absolute right-2 top-2 z-10"
                onChange={(favorite) => setFavorite(item.id, favorite)}
              />
            </div>
          ))}
        </div>
      )}
    </PageShell>
  );
}
