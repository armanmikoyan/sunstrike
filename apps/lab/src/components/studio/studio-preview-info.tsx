"use client";

import {
  ArrowCounterClockwise as RotateCcw,
  Clock,
  Coins,
  Cpu,
  Crop,
  DownloadSimple as Download,
  FilmSlate,
  Image as ImageIcon,
  SpeakerHigh,
  Trash,
  Waveform,
} from "@phosphor-icons/react/ssr";
import { MediaPoster } from "@/components/media-poster";
import { PricingIcon } from "@/components/sidebar/pricing-icon";
import { formatUSD } from "@/components/pricing/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/ui/tooltip";
import { ASPECT_RATIOS, STUDIO_COPY, STUDIO_TASKS } from "./constants";
import { REFERENCE_MENTION_CLASS, StudioReferencePreview, useReferenceHover } from "./studio-reference-preview";
import { formatDuration, referenceEntries, splitPromptReferences } from "./utils";
import type { StudioScopedProps } from "./types";

const ACTION_CLASS =
  "grid size-7 place-items-center rounded-md border border-white/8 text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground";

function OptionRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 text-xs">
      <span className="flex items-center gap-1.5 text-muted-foreground">
        {icon}
        {label}
      </span>
      <span className="truncate text-foreground/80">{value}</span>
    </div>
  );
}

export function StudioPreviewInfo({ studio }: StudioScopedProps) {
  const { hovered, setHovered } = useReferenceHover();
  const render = studio.activeRender;

  if (!render) return null;

  const item = render.output;
  const settings = render.settings;
  const task = settings.task;
  const taskLabel = task ? STUDIO_TASKS[settings.mode].find((tab) => tab.task === task)?.label : null;
  const feature = taskLabel ?? STUDIO_TASKS[settings.mode][0]?.label ?? STUDIO_COPY.preview.output.audioFeature;
  const FeatureIcon = settings.mode === "video" ? FilmSlate : settings.mode === "image" ? ImageIcon : Waveform;
  const price = formatUSD(render.price);
  const aspectLabel = ASPECT_RATIOS.find((ratio) => ratio.value === settings.aspectRatio)?.label;
  const downloadSrc = item?.src ?? null;
  const references = referenceEntries(render.inputs, studio.assets, studio.presets);
  const referenceByLabel = new Map(references.map((reference) => [reference.label, reference]));

  return (
    <div className="rounded-xl border border-white/9 bg-surface p-4 xl:flex xl:h-full xl:min-h-0 xl:flex-col xl:overflow-hidden">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 space-y-1.5">
          {task ? (
            <button
              type="button"
              onClick={() => {
                studio.setTask(task);
                studio.setPreviewTab("guide");
              }}
              className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.6875rem] font-medium text-foreground/80 transition-colors hover:bg-white/[0.08] hover:text-foreground"
            >
              <FeatureIcon weight="bold" className="size-3" />
              {feature}
            </button>
          ) : (
            <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.6875rem] font-medium text-foreground/80">
              <FeatureIcon weight="bold" className="size-3" />
              {feature}
            </span>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={() => studio.removeRender(render.id)}
                aria-label={STUDIO_COPY.preview.output.remove}
                className={ACTION_CLASS}
              >
                <Trash weight="bold" className="size-3.5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={6}>
              {STUDIO_COPY.preview.output.remove}
            </TooltipContent>
          </Tooltip>
          {render.status !== "submitting" && render.status !== "queued" && render.status !== "running" ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={() => studio.reuseRender(render)}
                  aria-label={STUDIO_COPY.preview.output.reuse}
                  className={ACTION_CLASS}
                >
                  <RotateCcw weight="bold" className="size-3.5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top" sideOffset={6}>
                {STUDIO_COPY.preview.output.reuse}
              </TooltipContent>
            </Tooltip>
          ) : null}
          {downloadSrc ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <a href={downloadSrc} download aria-label={STUDIO_COPY.preview.download} className={ACTION_CLASS}>
                  <Download weight="bold" className="size-3.5" />
                </a>
              </TooltipTrigger>
              <TooltipContent side="top" sideOffset={6}>
                {STUDIO_COPY.preview.download}
              </TooltipContent>
            </Tooltip>
          ) : null}
        </div>
      </div>

      {references.length > 0 ? (
        <div className="mt-4 border-t border-white/7 pt-3">
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {references.map((reference) => (
              <div
                key={`${reference.input.assetId}-${reference.index}`}
                className="relative aspect-square w-12 shrink-0 overflow-hidden rounded-md border border-white/8 bg-secondary"
              >
                <MediaPoster item={reference.asset} alt={reference.asset.title} sizes="48px" />
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-4 space-y-1.5 border-t border-white/7 pt-3">
        <OptionRow
          icon={<Cpu weight="bold" className="size-3" />}
          label={STUDIO_COPY.preview.output.model}
          value={render.modelName}
        />
        <OptionRow
          icon={<PricingIcon weight="bold" className="size-3 text-current" />}
          label={STUDIO_COPY.controls.resolution}
          value={settings.resolution}
        />
        {settings.durationSeconds !== null ? (
          <OptionRow
            icon={<Clock weight="bold" className="size-3" />}
            label={STUDIO_COPY.controls.duration}
            value={formatDuration(settings.durationSeconds)}
          />
        ) : null}
        <OptionRow
          icon={<Crop weight="bold" className="size-3" />}
          label={STUDIO_COPY.controls.aspectRatio}
          value={aspectLabel ? `${settings.aspectRatio} · ${aspectLabel}` : settings.aspectRatio}
        />
        {settings.audio ? (
          <OptionRow
            icon={<SpeakerHigh weight="bold" className="size-3" />}
            label={STUDIO_COPY.controls.audio}
            value={STUDIO_COPY.preview.output.nativeAudio}
          />
        ) : null}
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Coins weight="bold" className="size-3" />
            {STUDIO_COPY.preview.output.cost}
          </span>
          <span className="font-mono text-foreground/80">{price}</span>
        </div>
      </div>

      {render.status === "failed" ? (
        <p className="mt-3 border-t border-white/7 pt-3 text-xs leading-relaxed text-muted-foreground">
          {STUDIO_COPY.preview.output.failedBody}
          {render.failureCode ? <span className="ml-1 font-mono text-[0.6875rem]">{render.failureCode}</span> : null}
        </p>
      ) : null}

      <div className="mt-4 border-t border-white/7 pt-3 xl:flex xl:min-h-0 xl:flex-1 xl:flex-col">
        <p className="text-[0.6875rem] font-medium text-muted-foreground">{STUDIO_COPY.preview.output.prompt}</p>
        <div className="mt-1 max-h-40 min-w-0 overflow-y-auto pr-1 xl:max-h-none xl:min-h-0 xl:flex-1">
          <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-xs leading-relaxed text-foreground/75">
            {render.prompt
              ? splitPromptReferences(render.prompt, referenceByLabel).map(({ part, reference }, index) =>
                  reference ? (
                    <span
                      key={index}
                      className={REFERENCE_MENTION_CLASS}
                      onMouseEnter={(event) =>
                        setHovered({ reference, rect: event.currentTarget.getBoundingClientRect() })
                      }
                      onMouseLeave={() => setHovered(null)}
                    >
                      {part}
                    </span>
                  ) : (
                    <span key={index}>{part}</span>
                  ),
                )
              : STUDIO_COPY.preview.output.noPrompt}
          </p>
        </div>
      </div>
      <StudioReferencePreview hovered={hovered} />
    </div>
  );
}
