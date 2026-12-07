"use client";

import { SquaresFour as LayoutGrid } from "@phosphor-icons/react/ssr";
import { useRef, useState } from "react";
import { GenerateEmptyState } from "@/components/generate-empty-state";
import { Button } from "@/ui/button";
import { EmptyState } from "@/ui/empty-state";
import { PageShell } from "@/ui/page-shell";
import { AssetsDropZone } from "./assets-drop-zone";
import { AssetsGrid } from "./assets-grid";
import { AssetsHeader } from "./assets-header";
import { AssetsToolbar } from "./assets-toolbar";
import { ASSETS_COPY } from "./constants";
import { countSources, filterAssets, groupAssetsByDay } from "./utils";
import type { MediaItem, MediaSourceFilter } from "@/components/media-card/types";

export function Assets({
  assets = [],
  trending = [],
  favoriteIds = [],
}: {
  assets?: MediaItem[];
  trending?: MediaItem[];
  favoriteIds?: string[];
}) {
  const [source, setSource] = useState<MediaSourceFilter>("all");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const favoriteSet = new Set(favoriteIds);

  const visible = filterAssets(assets, source, favoriteSet);
  const groups = groupAssetsByDay(visible);
  const counts = countSources(assets, favoriteSet);
  const empty = assets.length === 0;
  const filterEmpty = !empty && visible.length === 0;

  return (
    <PageShell>
      <AssetsHeader fileInputRef={fileInputRef} />
      <AssetsDropZone />
      <AssetsToolbar source={source} counts={counts} onSourceChange={setSource} />

      {empty ? <GenerateEmptyState kind="assets" trending={trending} className="mt-3" /> : null}

      {filterEmpty ? (
        <EmptyState
          icon={LayoutGrid}
          title={ASSETS_COPY.filteredEmptyTitle}
          description={ASSETS_COPY.filteredEmptyDescription}
          action={
            <Button variant="subtle" size="cta-xs" onClick={() => setSource("all")}>
              {ASSETS_COPY.showAll}
            </Button>
          }
          className="mt-3"
        />
      ) : null}

      {visible.length ? <AssetsGrid groups={groups} favoriteIds={favoriteSet} /> : null}
    </PageShell>
  );
}
