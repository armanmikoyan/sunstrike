"use client";

import { useReducedMotion } from "motion/react";
import {
  WaveformIcon as AudioLines,
  FilmSlateIcon as Clapperboard,
  ImageIcon,
  ScissorsIcon as Scissors,
  SparkleIcon as Sparkles,
  UserCircleIcon as UserRound,
  MagicWandIcon as Wand2,
} from "@phosphor-icons/react/ssr";
import { cn } from "cn";
import { AUDIO_GUIDE, GUIDE_CLIPS, TASK_GUIDES } from "./constants";
import type { GenerationTask, GenerationMode } from "./types";

const TASK_ICONS: Record<GenerationTask, typeof Sparkles> = {
  text_to_video: Clapperboard,
  reference_image: Sparkles,
  image_to_video: ImageIcon,
  first_last_frame: ImageIcon,
  video_to_video: Scissors,
  motion_control: UserRound,
  audio_to_video: AudioLines,
  text_to_image: ImageIcon,
  image_to_image: Wand2,
};

export function StudioPreviewEmpty({
  mode,
  task,
  taskLabel,
}: {
  mode: GenerationMode;
  task: GenerationTask | null;
  taskLabel?: string;
}) {
  const guide = task ? TASK_GUIDES[task] : AUDIO_GUIDE;
  const title = taskLabel ?? (mode === "audio" ? "Create Audio" : "Start creating");
  const Icon = task ? TASK_ICONS[task] : AudioLines;
  const reduceMotion = useReducedMotion();
  const showIcon = mode === "audio";

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/9 bg-surface px-5 py-8 text-center sm:px-9 sm:py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(255,255,255,0.05),transparent_60%)]" />
      {showIcon ? (
        <div className="relative mx-auto grid size-12 place-items-center rounded-xl border border-white/12 bg-white/4 text-foreground/85">
          <Icon weight="bold" className="size-5" strokeWidth={1.6} />
        </div>
      ) : null}
      <p className={cn("relative text-base font-medium tracking-[-0.02em]", showIcon && "mt-3")}>{title}</p>
      <p className="relative mx-auto mt-1 max-w-md text-[0.8125rem] leading-relaxed text-muted-foreground">
        {guide.body}
      </p>
      <div className="relative mx-auto mt-6 grid w-full max-w-4xl grid-cols-3 gap-2 sm:gap-3.5">
        {guide.steps.map((step, index) => {
          const clip = GUIDE_CLIPS[step.clip];

          return (
            <div
              key={step.title}
              className="overflow-hidden rounded-lg border border-white/9 bg-white/[0.025] text-left"
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b border-white/7 bg-black/40">
                <video
                  src={clip.src}
                  poster={clip.poster}
                  autoPlay={!reduceMotion}
                  loop={!reduceMotion}
                  muted
                  playsInline
                  preload="metadata"
                  aria-hidden
                  tabIndex={-1}
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <div className="p-2.5">
                <span className="grid size-4.5 place-items-center rounded-md border border-white/10 bg-white/5 font-mono text-[0.625rem] text-muted-foreground">
                  {index + 1}
                </span>
                <p className="mt-2 text-xs font-medium leading-tight text-foreground/85">{step.title}</p>
                <p className="mt-1 text-[0.6875rem] leading-snug text-muted-foreground">{step.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
