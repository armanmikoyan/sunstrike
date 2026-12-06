"use client";

import { Download } from "lucide-react";
import { STUDIO_COPY } from "./constants";
import { StudioCost } from "./studio-cost";
import type { StudioScopedProps } from "./types";

export function StudioPreviewInfo({
  studio: { active, aspect, cost, durationLabel, isAudio, isVideo, resolution, selectedModel, taskFields, taskLabel },
}: StudioScopedProps) {
  const meta = isAudio
    ? [resolution, durationLabel]
    : [taskFields.aspect ? aspect : null, taskFields.duration && isVideo ? durationLabel : null, resolution];

  return (
    <div className="mt-3 flex items-center justify-between gap-3">
      <div className="min-w-0">
        <p className="truncate text-xs font-medium">{active?.title ?? taskLabel ?? selectedModel.displayName}</p>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">
          {meta.filter(Boolean).join(" · ")} · <StudioCost cost={cost} />
        </p>
      </div>
      {active ? (
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            className="flex h-7 items-center gap-1.5 rounded-md border border-white/8 px-2 text-xs text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            <Download className="size-3" />
            {STUDIO_COPY.preview.download}
          </button>
        </div>
      ) : null}
    </div>
  );
}
