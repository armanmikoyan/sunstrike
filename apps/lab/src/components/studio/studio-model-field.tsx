"use client";

import { ModelLogo } from "@/components/model/model-logo";
import { ModelOption } from "@/components/model";
import { STUDIO_COPY } from "./constants";
import { StudioSelectField } from "./studio-select-field";
import type { StudioScopedProps } from "./types";
import { formatRate } from "./utils";

export function StudioModelField({ studio }: StudioScopedProps) {
  const model = studio.selectedModel;

  return (
    <>
      <StudioSelectField
        label={STUDIO_COPY.controls.model}
        value={model.id}
        options={studio.activeModels.map((item) => ({
          value: item.id,
          label: item.displayName,
          icon: <ModelLogo vendor={item.vendor} />,
          row: <ModelOption vendor={item.vendor} name={item.displayName} price={formatRate(item)} />,
        }))}
        onChange={studio.setModel}
      />
      <div className="mt-1.5 flex items-center justify-between gap-3 text-xs">
        <span className="min-w-0 truncate text-muted-foreground" title={model.summary}>
          {model.summary}
        </span>
        <span className="shrink-0 text-muted-foreground">
          {studio.isAudio
            ? STUDIO_COPY.controls.audioOutput
            : model.capabilities.audio
              ? STUDIO_COPY.controls.audio
              : STUDIO_COPY.controls.silent}
        </span>
      </div>
    </>
  );
}
