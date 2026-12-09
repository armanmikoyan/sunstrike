"use client";

import { CpuIcon as Cpu } from "@phosphor-icons/react/ssr";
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
        icon={<Cpu weight="bold" className="size-3.5" />}
        value={model.id}
        options={studio.activeModels.map((item) => ({
          value: item.id,
          label: item.displayName,
          icon: <ModelLogo vendor={item.vendor} />,
          row: <ModelOption vendor={item.vendor} name={item.displayName} price={formatRate(item)} markSize="lg" />,
        }))}
        onChange={studio.setModel}
      />
    </>
  );
}
