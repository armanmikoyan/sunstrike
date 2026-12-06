"use client";

import { cn } from "cn";
import { STUDIO_COPY } from "./constants";
import type { StudioScopedProps } from "./types";

export function StudioConsentField({ studio }: StudioScopedProps) {
  const invalid = studio.validation.consent && !studio.consent;

  return (
    <label
      key={`consent-${studio.validation.version}`}
      className={cn(
        "mt-5 flex items-start gap-2.5 rounded-lg border border-white/8 bg-surface p-3 text-xs leading-relaxed text-muted-foreground",
        invalid && "field-shake",
      )}
    >
      <input
        type="checkbox"
        checked={studio.consent}
        onChange={(event) => studio.setConsent(event.target.checked)}
        aria-invalid={invalid || undefined}
        className="mt-0.5 size-3.5 shrink-0 accent-white"
      />
      <span className="flex-1">{STUDIO_COPY.controls.consent}</span>
      {invalid ? <span className="shrink-0 font-medium text-destructive">{STUDIO_COPY.controls.required}</span> : null}
    </label>
  );
}
