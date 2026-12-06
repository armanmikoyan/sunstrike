"use client";

import { LoaderCircle } from "lucide-react";
import { cn } from "cn";
import { STUDIO_COPY, STUDIO_FRAME_CLASSES } from "./constants";
import type { StudioScopedProps } from "./types";

export function StudioGenerating({ studio }: StudioScopedProps) {
  const { aspect, durationLabel, mode, prompt, resolution, selectedModel, submission, taskLabel } = studio;
  const frameClass = STUDIO_FRAME_CLASSES[aspect] ?? STUDIO_FRAME_CLASSES["16:9"];
  const status = submission.status === "accepted" ? submission.generation.status : "queued";

  return (
    <div
      aria-live="polite"
      className={cn(
        "relative mx-auto w-full overflow-hidden rounded-xl border border-white/10 bg-secondary shadow-[0_1.875rem_6.25rem_-2.5rem_rgba(0,0,0,0.9)]",
        frameClass,
      )}
    >
      <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_20%,rgba(255,255,255,0.035)_48%,transparent_76%)] bg-[length:220%_100%] animate-pulse motion-reduce:animate-none" />
      <div className="absolute inset-4 rounded-lg border border-white/5 bg-white/[0.018] sm:inset-6" />

      <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
        <span className="rounded-md border border-white/15 bg-black/40 px-1.5 py-1 text-xs text-white/65 backdrop-blur-md">
          {selectedModel.displayName}
        </span>
        <span className="rounded-md border border-white/15 bg-black/40 px-1.5 py-1 font-mono text-xs text-white/65 backdrop-blur-md">
          {aspect} · {resolution}
        </span>
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
        <span className="grid size-10 place-items-center rounded-full border border-white/12 bg-black/30 text-foreground/80 backdrop-blur-md">
          <LoaderCircle className="size-4.5 animate-spin motion-reduce:animate-none" />
        </span>
        <p className="mt-3 text-sm font-medium">{STUDIO_COPY.preview.generating[mode]}</p>
        <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">
          {STUDIO_COPY.preview.generating.body}
        </p>
        <p className="mt-3 line-clamp-2 hidden max-w-md text-[0.6875rem] leading-relaxed text-muted-foreground/65 sm:block">
          {prompt || taskLabel} · {durationLabel}
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-white/5">
        <div className="h-full w-1/3 animate-pulse rounded-full bg-brand motion-reduce:animate-none" />
      </div>

      {status === "queued" ? (
        <span className="absolute inset-x-3 bottom-3 text-center font-mono text-[0.625rem] text-muted-foreground/60">
          {STUDIO_COPY.preview.generating.queued}
        </span>
      ) : null}
    </div>
  );
}
