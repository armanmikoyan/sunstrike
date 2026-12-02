"use client";

import { Clapperboard, Layers3, LayoutTemplate } from "lucide-react";
import { STARTER_PROMPTS, STUDIO_COPY } from "./constants";
import type { StudioScopedProps } from "./types";

export function StudioSummary({
  studio: { selectedModel, template, aspect, resolution, durationLabel, audio, prompt, isAudio, isVideo, mode },
}: StudioScopedProps) {
  const shownPrompt = prompt || STARTER_PROMPTS[mode];
  const output = isAudio
    ? [resolution, durationLabel].filter(Boolean).join(" · ")
    : [aspect, resolution, isVideo ? durationLabel : null, audio ? "Audio" : null].filter(Boolean).join(" · ");

  const facts = [
    { icon: Layers3, label: STUDIO_COPY.summary.model, value: selectedModel.displayName },
    {
      icon: LayoutTemplate,
      label: STUDIO_COPY.summary.template,
      value: template?.name ?? STUDIO_COPY.summary.noTemplate,
    },
    { icon: Clapperboard, label: STUDIO_COPY.summary.output, value: output },
  ];

  return (
    <>
      <div className="mt-7 grid gap-2 sm:grid-cols-3">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="flex items-center gap-2.5 rounded-lg border border-white/7 bg-surface px-3 py-2.5"
          >
            <fact.icon className="size-3 text-muted-foreground" strokeWidth={1.8} />
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{fact.label}</p>
              <p className="mt-0.5 truncate text-xs">{fact.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-2.5 rounded-lg border border-white/7 bg-surface p-3">
        <p className="text-xs text-muted-foreground">{STUDIO_COPY.summary.currentPrompt}</p>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{shownPrompt}</p>
      </div>
    </>
  );
}
