"use client";
import { AssetsSourceFilter } from "./assets-source-filter";
import type { AssetsToolbarProps } from "./types";

export function AssetsToolbar({ source, counts, onSourceChange }: AssetsToolbarProps) {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-3">
      <AssetsSourceFilter source={source} counts={counts} onSourceChange={onSourceChange} />
    </div>
  );
}
