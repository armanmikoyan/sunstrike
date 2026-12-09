import { PresenceList } from "@/motion/presence-list";
import { AssetTile } from "./asset-tile";
import type { AssetsGridProps } from "./types";

export function AssetsGrid({ groups, favoriteIds, onFavoriteChange }: AssetsGridProps) {
  return (
    <div className="mt-3 flex flex-col gap-7">
      {groups.map((group) => (
        <section key={group.key} aria-label={group.label}>
          <h3 className="sticky top-12 z-20 -mx-1 flex items-baseline gap-2 bg-background/90 px-1 py-2 text-xs font-medium text-muted-foreground backdrop-blur">
            {group.label}
            <span className="text-[0.6875rem] tabular-nums text-muted-foreground/60">{group.items.length}</span>
          </h3>
          {/* Columns keep each tile at the ratio it was generated or uploaded at. */}
          <div className="relative mt-2 columns-2 gap-2.5 sm:columns-3 lg:columns-4 xl:columns-6">
            <PresenceList items={group.items} itemClassName="mb-2.5 break-inside-avoid">
              {(asset) => (
                <AssetTile
                  asset={asset}
                  favorite={favoriteIds.has(asset.assetId ?? asset.id)}
                  onFavoriteChange={(favorite) => onFavoriteChange(asset.assetId ?? asset.id, favorite)}
                />
              )}
            </PresenceList>
          </div>
        </section>
      ))}
    </div>
  );
}
