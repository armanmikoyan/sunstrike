"use client";

import { Button } from "@/ui/button";
import { STUDIO_COPY } from "./constants";
import { StudioCost } from "./studio-cost";
import type { StudioScopedProps } from "./types";

export function StudioCostFooter({ studio }: StudioScopedProps) {
  return (
    <div className="border-t border-border bg-surface p-4">
      <Button
        type="button"
        size="cta"
        onClick={() => void studio.submit()}
        disabled={studio.submission.status === "submitting"}
        className="w-full whitespace-nowrap"
      >
        {studio.submission.status === "submitting"
          ? STUDIO_COPY.controls.queuing
          : STUDIO_COPY.controls.generate[studio.mode]}
        <span aria-hidden className="opacity-60">
          ·
        </span>
        <StudioCost cost={studio.cost} />
      </Button>
    </div>
  );
}
