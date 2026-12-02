"use client";

import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  AudioLines,
  ChevronDown,
  Clapperboard,
  Clock3,
  Download,
  Film,
  Image as ImageIcon,
  ImagePlus,
  Layers3,
  LayoutTemplate,
  Maximize,
  MoreHorizontal,
  Play,
  Upload,
} from "lucide-react";
import { cn } from "cn";
import {
  ASPECT_RATIOS,
  SKELETON_BAR,
  SKELETON_SURFACE,
  SKELETON_SLOTS,
  STUDIO_COPY,
  STUDIO_FRAME_CLASSES,
  STUDIO_LABELS,
} from "./constants";
import { StudioSkeletonLine } from "./studio-skeleton-line";
import { slots } from "./utils";
import type { GenerationMode } from "./types";

const STUDIO_TABS: { mode: GenerationMode; label: string }[] = [
  { mode: "image", label: STUDIO_COPY.header.image },
  { mode: "video", label: STUDIO_COPY.header.video },
  { mode: "audio", label: STUDIO_COPY.header.audio },
];

function modeFromPath(pathname: string): GenerationMode {
  const segment = pathname.split("/")[2];

  return segment === "video" || segment === "audio" ? segment : "image";
}

/** A select row that keeps the real label, height and chevron; only the value loads. */
function SelectSkeleton({ label, width }: { label: string; width: string }) {
  return (
    <div className="mt-5">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <div className={cn(SKELETON_SURFACE, "mt-2 flex h-9 items-center justify-between px-3 animate-pulse")}>
        <span className={cn(SKELETON_BAR, width)} />
        <ChevronDown className="size-3.5 text-muted-foreground/80" />
      </div>
    </div>
  );
}

/**
 * Static chrome — header tabs, field labels, the queue button and section
 * headings — renders live, so the shell does not flash a different shape than
 * the studio that replaces it. Only values that come from the engine pulse.
 */
export function StudioSkeleton() {
  const mode = modeFromPath(usePathname());
  const isAudio = mode === "audio";
  const isVideo = mode === "video";

  return (
    <div
      aria-hidden="true"
      className="flex min-h-[calc(100vh-3rem)] flex-col lg:h-[calc(100vh-3rem)] lg:min-h-180 lg:overflow-hidden"
    >
      <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-border px-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="grid size-7 place-items-center rounded-lg text-muted-foreground">
            <ArrowLeft className="size-3.5" />
          </span>
          <span className="h-4 w-px bg-border" />
          <span className="shrink-0 whitespace-nowrap text-xs font-medium">{STUDIO_LABELS[mode]}</span>
          <div className="ml-1 hidden items-center gap-0.5 rounded-lg border border-white/6 bg-surface-raised p-0.5 sm:flex">
            {STUDIO_TABS.map((tab) => (
              <span
                key={tab.mode}
                className={cn(
                  "flex h-6 items-center rounded-md px-2.5 text-xs font-medium text-muted-foreground",
                  mode === tab.mode && "bg-white/8 text-foreground",
                )}
              >
                {tab.label}
              </span>
            ))}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="hidden h-7 items-center rounded-md border border-white/7 px-2 text-xs text-muted-foreground md:inline-flex">
            <span className={cn(SKELETON_BAR, "h-3 w-9 animate-pulse")} />
          </span>
          <span className="inline-flex h-7 items-center gap-1 rounded-lg border border-white/9 bg-surface-raised px-2.5 text-[0.8125rem] font-medium text-muted-foreground">
            {STUDIO_COPY.header.library}
            <ArrowUpRight className="size-3" />
          </span>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <div className="flex w-full shrink-0 flex-col border-b border-border bg-background lg:w-97 lg:border-b-0 lg:border-r">
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            <div>
              <span className="text-xs font-medium text-muted-foreground">{STUDIO_COPY.controls.prompt}</span>
              <div className="relative mt-2">
                <div className={cn(SKELETON_SURFACE, "h-28 animate-pulse")} />
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">{STUDIO_COPY.controls.references}</p>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Layers3 className="size-2.5" />
                  {STUDIO_COPY.controls.library}
                </span>
              </div>
              <div className="mt-2 grid grid-cols-[1fr_3.625rem] gap-2">
                <div className="flex h-17.5 flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/11 bg-surface text-muted-foreground">
                  <Upload className="size-3.5" />
                  <span className="text-xs">
                    {isAudio ? STUDIO_COPY.controls.dropAudioReference : STUDIO_COPY.controls.dropReference}
                  </span>
                </div>
                <span className="flex h-17.5 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/8 bg-surface text-muted-foreground">
                  <ImagePlus className="size-3.5" />
                  <span className="text-xs">{STUDIO_COPY.controls.library}</span>
                </span>
              </div>
            </div>

            <SelectSkeleton label={STUDIO_COPY.controls.template} width="w-20" />
            <SelectSkeleton label={STUDIO_COPY.controls.model} width="w-28" />
            <div className="mt-1.5 flex items-center justify-between gap-3">
              <StudioSkeletonLine width="w-56" />
              <StudioSkeletonLine width="w-10" />
            </div>

            {isAudio ? null : (
              <div className="mt-5">
                <p className="text-xs font-medium text-muted-foreground">{STUDIO_COPY.controls.aspectRatio}</p>
                <div className="mt-2 grid grid-cols-6 gap-1 rounded-lg border border-white/7 bg-surface p-0.5">
                  {ASPECT_RATIOS.map((ratio, index) => (
                    <span
                      key={ratio.value}
                      className={cn(
                        "flex h-7 items-center justify-center rounded-md text-muted-foreground",
                        index === 0 && "bg-white/8 text-foreground shadow-sm",
                      )}
                    >
                      <span className={cn("rounded-xs border border-current opacity-80", ratio.shape)} />
                    </span>
                  ))}
                </div>
                <div className="mt-1.5 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Landscape</span>
                  <span className="font-mono">16:9</span>
                </div>
              </div>
            )}

            <SelectSkeleton
              label={isAudio ? STUDIO_COPY.controls.format : STUDIO_COPY.controls.resolution}
              width="w-10"
            />
            {mode === "image" ? null : <SelectSkeleton label={STUDIO_COPY.controls.duration} width="w-12" />}
            {isVideo ? (
              <div className="mt-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-foreground/80">{STUDIO_COPY.controls.audio}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{STUDIO_COPY.controls.audioHint}</p>
                </div>
                <span className="h-4.5 w-8 rounded-full bg-white/6" />
              </div>
            ) : null}
          </div>

          <div className="border-t border-border bg-surface p-4">
            <div className="mb-2.5 flex h-5 items-center justify-between text-xs">
              <span className="text-muted-foreground">{STUDIO_COPY.controls.estimatedCost}</span>
              <span className="font-mono text-foreground/80">
                <span className={cn(SKELETON_BAR, "h-3 w-8 animate-pulse")} />
              </span>
            </div>
            <div className="flex h-10 items-center justify-center gap-1.5 rounded-lg bg-brand px-4 text-sm font-medium text-brand-foreground">
              {isVideo ? (
                <Film className="size-3.5" />
              ) : isAudio ? (
                <AudioLines className="size-3.5" />
              ) : (
                <ImageIcon className="size-3.5" />
              )}
              {STUDIO_COPY.controls.generate[mode]}
            </div>
            <p className="mt-2 flex items-center justify-center gap-1 text-center text-xs text-muted-foreground">
              <span className={cn(SKELETON_BAR, "h-3 w-8 animate-pulse")} />
              {STUDIO_COPY.controls.available}
            </p>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex h-10 shrink-0 items-center justify-between gap-3 border-b border-border px-3 sm:px-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium">{STUDIO_COPY.preview.title}</span>
              {isAudio ? null : (
                <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">16:9</span>
              )}
              <span className="hidden items-center gap-1 text-xs text-muted-foreground sm:flex">
                <Clock3 className="size-2.5" />
                <span className={cn(SKELETON_BAR, "h-2.5 w-14 animate-pulse")} />
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="hidden h-[1.375rem] items-center rounded border border-white/8 px-1.5 font-mono text-xs text-muted-foreground sm:inline-flex">
                <span className={cn(SKELETON_BAR, "h-3 w-6 animate-pulse")} />
              </span>
              <span className="grid size-7 place-items-center text-muted-foreground">
                <Download className="size-3" />
              </span>
              <span className="grid size-7 place-items-center text-muted-foreground">
                <MoreHorizontal className="size-3.5" />
              </span>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
            <div>
              <div
                className={cn(
                  "relative mx-auto w-full animate-pulse overflow-hidden rounded-xl border border-white/10 bg-secondary",
                  STUDIO_FRAME_CLASSES["16:9"],
                )}
              >
                <span className="absolute left-3 top-3 flex h-6.5 items-center gap-1.5 rounded-md border border-white/15 bg-black/45 px-2">
                  <span className="size-3 rounded-sm bg-white/15" />
                  <span className="h-2.5 w-16 rounded bg-white/10" />
                </span>
                <span className="absolute right-3 top-3 h-6.5 w-10 rounded-md border border-white/15 bg-black/40" />
                <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/35 text-white/60">
                  {isVideo || isAudio ? (
                    <Play className="ml-0.5 size-4 fill-current" />
                  ) : (
                    <Maximize className="size-4" />
                  )}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between gap-3">
                <div className="min-w-0 space-y-0.5">
                  <StudioSkeletonLine width="w-24" />
                  <StudioSkeletonLine width="w-52" />
                </div>
                <span className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-md border border-white/8 px-2 text-xs text-muted-foreground">
                  <Download className="size-3" />
                  {STUDIO_COPY.preview.download}
                </span>
              </div>

              <div className="mt-7">
                <div className="flex h-[1.375rem] items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-muted-foreground">{STUDIO_COPY.takes.title}</span>
                    <span className="inline-flex h-[1.375rem] items-center rounded bg-white/5 px-1.5 font-mono text-xs text-muted-foreground">
                      <span className={cn(SKELETON_BAR, "h-3 w-3 animate-pulse")} />
                    </span>
                  </div>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    {STUDIO_COPY.takes.viewAll}
                    <ArrowUpRight className="size-2.5" />
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] gap-2">
                  {slots(SKELETON_SLOTS.takes).map((slot) => (
                    <div
                      key={slot}
                      className="aspect-3/4 animate-pulse rounded-lg border border-white/7 bg-secondary"
                    />
                  ))}
                </div>
              </div>

              <div className="mt-7 grid gap-2 sm:grid-cols-3">
                {[
                  { icon: Layers3, label: STUDIO_COPY.summary.model },
                  { icon: LayoutTemplate, label: STUDIO_COPY.summary.template },
                  { icon: Clapperboard, label: STUDIO_COPY.summary.output },
                ].map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center gap-2.5 rounded-lg border border-white/7 bg-surface px-3 py-2.5"
                  >
                    <fact.icon className="size-3 text-muted-foreground" strokeWidth={1.8} />
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">{fact.label}</p>
                      <StudioSkeletonLine width="w-24" className="mt-0.5" />
                    </div>
                  </div>
                ))}
              </div>

              <div className={cn(SKELETON_SURFACE, "mt-2.5 p-3")}>
                <p className="text-xs text-muted-foreground">{STUDIO_COPY.summary.currentPrompt}</p>
                <StudioSkeletonLine width="w-full" className="mt-1.5" />
                <StudioSkeletonLine width="w-3/4" className="mt-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
