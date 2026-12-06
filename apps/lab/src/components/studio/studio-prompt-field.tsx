"use client";

import { Textarea } from "@/ui/textarea";
import { cn } from "cn";
import { STUDIO_COPY } from "./constants";
import type { StudioScopedProps } from "./types";

export function StudioPromptField({ studio }: StudioScopedProps) {
  const invalid = studio.validation.prompt && !studio.prompt.trim() && studio.inputs.length === 0;

  return (
    <div key={`prompt-${studio.validation.version}`} className={cn(invalid && "field-shake")}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor="studio-prompt" className="text-xs font-medium text-muted-foreground">
          {STUDIO_COPY.controls.prompt}
        </label>
        {invalid ? <span className="text-xs font-medium text-destructive">{STUDIO_COPY.controls.required}</span> : null}
      </div>
      <div className="relative mt-2">
        <Textarea
          id="studio-prompt"
          value={studio.prompt}
          onChange={(event) => studio.setPrompt(event.target.value)}
          placeholder={STUDIO_COPY.controls.placeholders[studio.mode]}
          aria-invalid={invalid || undefined}
          className="min-h-28 resize-none border-white/8 bg-surface px-3 py-2.5 leading-relaxed placeholder:text-muted-foreground/80 focus-visible:border-white/25 focus-visible:ring-white/10 aria-invalid:border-white/8 aria-invalid:ring-0 dark:aria-invalid:border-white/8"
        />
      </div>
    </div>
  );
}
