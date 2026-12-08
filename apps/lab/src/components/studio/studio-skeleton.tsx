"use client";

import { usePathname } from "next/navigation";
import { ArrowLeft, CaretDown as ChevronDown, Clock, Cpu, Crop, Images, Plus } from "@phosphor-icons/react/ssr";
import { PricingIcon } from "@/components/sidebar/pricing-icon";
import { StudioFieldBadge } from "./studio-field-badge";
import { cn } from "cn";
import {
  DEFAULT_TASK,
  SKELETON_BAR,
  SKELETON_SURFACE,
  STUDIO_COPY,
  STUDIO_LABELS,
  STUDIO_TASKS,
  TAB_SLOTS,
  TASK_FIELDS,
} from "./constants";
import { StudioPreviewEmpty } from "./studio-preview-empty";
import { slotHint, slotLabel } from "./utils";
import type { GenerationMode } from "./types";

function modeFromPath(pathname: string): GenerationMode {
  const segment = pathname.split("/")[2];

  return segment === "video" || segment === "audio" ? segment : "image";
}

/** A select row that keeps the real label, height and chevron; only the value loads. */
function SelectSkeleton({ label, width, icon }: { label: string; width: string; icon?: React.ReactNode }) {
  return (
    <div className="mt-5">
      <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        {icon}
        {label}
      </p>
      <div className={cn(SKELETON_SURFACE, "mt-2 flex h-9 items-center justify-between px-3 skeleton-pulse")}>
        <span className={cn(SKELETON_BAR, width)} />
        <ChevronDown weight="bold" className="size-3.5 text-muted-foreground/80" />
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
  const taskTabs = STUDIO_TASKS[mode];
  const activeTask = DEFAULT_TASK[mode];
  const taskLabel = taskTabs.find((tab) => tab.task === activeTask)?.label;
  const fields = activeTask
    ? TASK_FIELDS[activeTask]
    : {
        prompt: true,
        inputs: false,
        aspect: false,
        duration: true,
        resolution: true,
        audio: false,
        consent: false,
      };
  const slots = activeTask ? (TAB_SLOTS[activeTask] ?? []) : [];
  const hasReferences = fields.inputs && slots.length > 0;

  return (
    <div
      aria-hidden="true"
      className="flex min-h-[calc(100vh-3rem)] flex-col lg:h-[calc(100vh-3rem)] lg:min-h-180 lg:overflow-hidden"
    >
      <div className="flex h-12 shrink-0 items-center gap-3 border-b border-border px-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="grid size-7 place-items-center rounded-lg text-muted-foreground">
            <ArrowLeft weight="bold" className="size-3.5" />
          </span>
          <span className="hidden h-4 w-px bg-border sm:inline" />
          <span className="hidden shrink-0 whitespace-nowrap text-xs font-medium sm:inline">{STUDIO_LABELS[mode]}</span>
          {taskTabs.length > 0 ? (
            <div className="ml-0.5 flex min-w-0 items-center gap-0.5 overflow-x-auto rounded-lg border border-white/6 bg-surface-raised p-0.5 sm:ml-1">
              {taskTabs.map((tab) => (
                <span
                  key={tab.task}
                  className={cn(
                    "flex h-6 shrink-0 items-center rounded-md px-1.5 text-[0.6875rem] font-medium whitespace-nowrap text-muted-foreground sm:px-2.5 sm:text-xs",
                    activeTask === tab.task && "bg-white/8 text-foreground",
                  )}
                >
                  {tab.label}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <div className="flex w-full shrink-0 flex-col border-b border-border bg-background lg:w-90 lg:border-b-0 lg:border-r">
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            {fields.inputs && slots.length > 0 ? (
              <div className="mt-5">
                <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Images weight="bold" className="size-3.5" />
                  {STUDIO_COPY.controls.library}
                </p>
                {slots.map((slot) => (
                  <div key={slot.role} className="mt-4 first:mt-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-foreground/80">
                          {activeTask ? slotLabel(activeTask, slot.role) : null}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {activeTask ? slotHint(activeTask, slot.role) : null}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="font-mono text-[0.6875rem] text-muted-foreground">0/{slot.max}</span>
                        <StudioFieldBadge required={slot.min > 0} />
                      </div>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="flex size-17.5 flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/12 bg-surface text-muted-foreground">
                        <Plus weight="bold" className="size-3.5" />
                        <span className="text-xs">{STUDIO_COPY.controls.add}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            <SelectSkeleton
              label={STUDIO_COPY.controls.model}
              width="w-28"
              icon={<Cpu weight="bold" className="size-3.5" />}
            />

            {fields.aspect || fields.resolution ? (
              <div className={cn("mt-5 grid gap-3 [&>div]:mt-0", fields.aspect && fields.resolution && "grid-cols-2")}>
                {fields.aspect ? (
                  <SelectSkeleton
                    label={STUDIO_COPY.controls.aspectRatio}
                    width="w-14"
                    icon={<Crop weight="bold" className="size-3.5" />}
                  />
                ) : null}
                {fields.resolution ? (
                  <SelectSkeleton
                    label={isAudio ? STUDIO_COPY.controls.format : STUDIO_COPY.controls.resolution}
                    width="w-10"
                    icon={<PricingIcon weight="bold" className="size-3.5 text-current" />}
                  />
                ) : null}
              </div>
            ) : null}
            {fields.duration ? (
              <SelectSkeleton
                label={STUDIO_COPY.controls.duration}
                width="w-12"
                icon={<Clock weight="bold" className="size-3.5" />}
              />
            ) : null}
            {fields.prompt ? (
              <div className="mt-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-muted-foreground">{STUDIO_COPY.controls.prompt}</span>
                  <StudioFieldBadge required />
                </div>
                <div className="mt-2 overflow-hidden rounded-lg border border-white/8 bg-surface">
                  <div className="relative">
                    <div
                      className={cn(
                        "min-h-36 whitespace-pre-line px-3 pt-2.5 text-xs leading-relaxed text-muted-foreground/80",
                        hasReferences ? "pb-10" : "pb-2.5",
                      )}
                    >
                      {hasReferences
                        ? `${STUDIO_COPY.controls.placeholders[mode]}\n${STUDIO_COPY.controls.referenceOrder}`
                        : STUDIO_COPY.controls.placeholders[mode]}
                    </div>
                    {hasReferences ? (
                      <span className="absolute bottom-2 left-3 inline-flex h-7 items-center rounded-full border border-white/10 px-2.5 font-mono text-[0.6875rem] text-muted-foreground">
                        {STUDIO_COPY.controls.referenceAssets}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          <div className="border-t border-border bg-surface p-4">
            <div className="flex h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-brand px-4 text-sm font-medium text-brand-foreground">
              {STUDIO_COPY.controls.generate[mode]}
              <span aria-hidden className="opacity-60">
                ·
              </span>
              <span className={cn(SKELETON_BAR, "h-3 w-8 skeleton-pulse bg-brand-foreground/25")} />
            </div>
          </div>
        </div>

        <section className="flex min-h-0 flex-1 flex-col">
          <div className="flex h-10 shrink-0 items-center border-b border-border px-3 sm:px-4">
            <div className="inline-flex h-9 items-center gap-0 rounded-lg border border-white/7 bg-surface p-0.5 lg:h-8">
              <span className="flex h-full items-center rounded-md bg-white/8 px-2.5 text-[0.8125rem] font-medium text-foreground">
                {STUDIO_COPY.preview.tabs.guide}
              </span>
              <span className="flex h-full items-center gap-1.5 rounded-md px-2.5 text-[0.8125rem] font-medium text-muted-foreground">
                {STUDIO_COPY.preview.tabs.generations}
              </span>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
            <div>
              <StudioPreviewEmpty mode={mode} task={activeTask} taskLabel={taskLabel} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
