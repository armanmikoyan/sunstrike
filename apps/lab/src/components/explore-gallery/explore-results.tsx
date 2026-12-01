"use client";

import { Search } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/ui/button";
import { EmptyState } from "@/ui/empty-state";
import { MediaCard } from "@/components/media-card";
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll";
import { INSTANT_TRANSITION, LAYOUT_SPRING } from "@/motion/constants";
import { PresenceList } from "@/motion/presence-list";
import { EXPLORE_FALLBACK_CLASS, EXPLORE_RESULTS_COPY, EXPLORE_TILE_CLASS, EXPLORE_WALL_CLASS } from "./constants";
import { useExploreGrid } from "./hooks";
import type { ExploreGalleryProps } from "./types";

export function ExploreResults({
  gallery: { filtered, visible, hasMore, loadMore, kind, setKind, setQuery },
}: ExploreGalleryProps) {
  const { ref, layout } = useExploreGrid(visible);
  const reduceMotion = useReducedMotion();
  const sentinelRef = useInfiniteScroll(loadMore, { enabled: hasMore });
  const justified = layout.tiles.length > 0;
  const placements = new Map(layout.tiles.map((tile) => [tile.item.id, tile] as const));

  return (
    <div ref={ref} className="pt-6">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs text-muted-foreground lg:text-[0.6875rem]">
          {filtered.length} {filtered.length === 1 ? EXPLORE_RESULTS_COPY.frame : EXPLORE_RESULTS_COPY.frames}
          {kind !== "all" ? ` · ${kind}` : ""}
        </p>
      </div>

      {filtered.length ? (
        justified ? (
          <motion.div
            initial={false}
            animate={{ height: layout.height }}
            transition={reduceMotion ? INSTANT_TRANSITION : LAYOUT_SPRING}
            className={EXPLORE_WALL_CLASS}
          >
            <PresenceList
              items={layout.tiles.map((tile) => tile.item)}
              itemClassName="absolute"
              itemStyle={(item) => {
                const placement = placements.get(item.id);

                return placement ?? { left: 0, top: 0, width: 0, height: 0 };
              }}
            >
              {(item) => <MediaCard item={item} fill className={EXPLORE_TILE_CLASS} />}
            </PresenceList>
          </motion.div>
        ) : (
          <div className={EXPLORE_FALLBACK_CLASS}>
            <PresenceList items={visible} itemClassName="mb-3 break-inside-avoid">
              {(item) => <MediaCard item={item} aspect={item.aspect} />}
            </PresenceList>
          </div>
        )
      ) : (
        <EmptyState
          icon={Search}
          title={EXPLORE_RESULTS_COPY.emptyTitle}
          description={EXPLORE_RESULTS_COPY.emptyDescription}
          action={
            <Button
              variant="outline"
              className="h-9 border-white/10 lg:h-8"
              onClick={() => {
                setKind("all");
                setQuery("");
              }}
            >
              {EXPLORE_RESULTS_COPY.clearFilters}
            </Button>
          }
        />
      )}

      {filtered.length ? <div ref={sentinelRef} aria-hidden className="h-10 w-full" /> : null}
    </div>
  );
}
