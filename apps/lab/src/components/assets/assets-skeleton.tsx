"use client";

import { useRef } from "react";
import { cn } from "cn";
import { PageShell } from "@/ui/page-shell";
import { AssetsDropZone } from "./assets-drop-zone";
import { AssetsHeader } from "./assets-header";
import { ASSETS_COPY, SOURCE_FILTERS } from "./constants";

const SKELETON_GROUPS = 2;

/**
 * Tile ratios for the masonry: real assets keep the ratio they were generated
 * or uploaded at, so the wall mixes tall, square and wide frames.
 */
const TILE_RATIOS = [
  "4 / 3",
  "3 / 4",
  "16 / 9",
  "1 / 1",
  "3 / 4",
  "4 / 3",
  "9 / 16",
  "16 / 9",
  "1 / 1",
  "3 / 4",
  "4 / 3",
  "16 / 9",
] as const;

/**
 * The header and drop zone are static, so they render live. The toolbar's
 * source labels are static too, only the counts wait. The wall mirrors the
 * real masonry columns and day headings so the swap does not change shape.
 */
export function AssetsSkeleton() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <PageShell>
      <AssetsHeader fileInputRef={fileInputRef} />
      <AssetsDropZone />

      <div aria-hidden="true" className="animate-pulse">
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="text-xs text-muted-foreground">{ASSETS_COPY.sourceLabel}</span>

          <div className="flex items-center gap-3">
            {SOURCE_FILTERS.map((option, index) => (
              <span
                key={option.value}
                className={cn(
                  "relative flex h-7 items-center gap-1 text-xs font-medium",
                  index === 0 ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {option.label}
                <span className="h-2.5 w-2 rounded-sm bg-white/8" />
                {index === 0 ? <span className="absolute inset-x-0 -bottom-1 h-px bg-foreground/40" /> : null}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-7">
          {Array.from({ length: SKELETON_GROUPS }, (_, group) => (
            <section key={group}>
              <div className="sticky top-12 z-20 -mx-1 flex h-8 items-center gap-2 bg-background/90 px-1 backdrop-blur">
                <span className="h-3 w-12 rounded bg-white/5" />
                <span className="h-2.5 w-3 rounded bg-white/5" />
              </div>

              <div className="relative mt-2 columns-2 gap-2.5 sm:columns-3 lg:columns-4 xl:columns-6">
                {TILE_RATIOS.map((ratio, index) => (
                  <div
                    key={index}
                    className="mb-2.5 break-inside-avoid rounded-lg border border-white/7 bg-surface-raised"
                    style={{ aspectRatio: ratio }}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
