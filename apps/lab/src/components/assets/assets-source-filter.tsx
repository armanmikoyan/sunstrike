"use client";

import { cn } from "cn";
import { useHaptics } from "@/hooks/use-haptics";
import type { MediaSourceFilter } from "@/components/media-card/types";
import { ASSETS_COPY, SOURCE_FILTERS } from "./constants";

/** A quiet text rail for the second facet: the kind stays the primary tabs. */
export function AssetsSourceFilter({
  source,
  counts,
  onSourceChange,
}: {
  source: MediaSourceFilter;
  counts: Record<MediaSourceFilter, number>;
  onSourceChange: (source: MediaSourceFilter) => void;
}) {
  const { pulse } = useHaptics();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-xs text-muted-foreground">{ASSETS_COPY.sourceLabel}</span>

      <div role="group" aria-label={ASSETS_COPY.sourceFilterLabel} className="flex items-center gap-3">
        {SOURCE_FILTERS.map((option) => {
          const active = option.value === source;

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => {
                if (active) return;
                pulse(8);
                onSourceChange(option.value);
              }}
              className={cn(
                "relative flex h-7 items-center gap-1 text-xs font-medium transition-colors",
                active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {option.label}
              <span
                className={cn(
                  "tabular-nums text-[0.6875rem]",
                  active ? "text-foreground/55" : "text-muted-foreground/60",
                )}
              >
                {counts[option.value]}
              </span>
              {active ? <span className="absolute inset-x-0 -bottom-1 h-px bg-foreground" /> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
