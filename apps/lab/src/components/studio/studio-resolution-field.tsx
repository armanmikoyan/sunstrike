"use client";

import { StudioSelectField } from "./studio-select-field";
import type { StudioScopedProps } from "./types";

export function StudioResolutionField({ studio }: StudioScopedProps) {
  return (
    <StudioSelectField
      label={studio.resolutionLabel}
      value={studio.resolution}
      options={studio.resolutionOptions.map((value) => ({ value, label: value }))}
      onChange={studio.setResolution}
    />
  );
}
