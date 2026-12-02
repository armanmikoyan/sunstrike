"use client";

import { LayoutGrid } from "lucide-react";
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
import { filterMedia } from "@/components/media-card/utils";
import type { MediaFilter, MediaItem } from "@/components/media-card/types";

export function Assets({ assets = [], trending = [] }: { assets?: MediaItem[]; trending?: MediaItem[] }) {
  const [filter, setFilter] = useState<MediaFilter>("all");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const visible = filterMedia(assets, filter);
  const empty = assets.length === 0;
  const filterEmpty = !empty && visible.length === 0;

  return (
    <PageShell>
      <AssetsHeader fileInputRef={fileInputRef} />
      <AssetsDropZone />
      <AssetsToolbar filter={filter} count={visible.length} onFilterChange={setFilter} />

      {empty ? <GenerateEmptyState kind="assets" trending={trending} className="mt-3" /> : null}

      {filterEmpty ? (
        <EmptyState
          icon={LayoutGrid}
          title={ASSETS_COPY.filteredEmptyTitle}
          description={ASSETS_COPY.filteredEmptyDescription}
          action={
            <Button variant="subtle" size="cta-xs" onClick={() => setFilter("all")}>
              {ASSETS_COPY.showAll}
            </Button>
          }
          className="mt-3"
        />
      ) : null}

      {visible.length ? <AssetsGrid assets={visible} /> : null}
    </PageShell>
  );
}
