"use client";

import { useSelectedModel } from "./hooks";
import { StudioPromptPrefill } from "./studio-prompt-prefill";
import { StudioUnavailable } from "./studio-unavailable";
import { StudioWorkspace } from "./studio-workspace";
import type { StudioProps } from "./types";

export function Studio({
  initialMode,
  models = [],
  takes,
  presets,
  assets,
  favorites,
  balance,
  initialGenerations,
  initialGenerationsCursor,
}: StudioProps) {
  const { activeModels, selectedModel } = useSelectedModel(initialMode, models);

  if (!selectedModel) {
    return (
      <>
        <StudioPromptPrefill />
        <StudioUnavailable initialMode={initialMode} balance={balance} />
      </>
    );
  }

  return (
    <>
      <StudioPromptPrefill />
      <StudioWorkspace
        key={initialMode}
        initialMode={initialMode}
        models={activeModels}
        selectedModel={selectedModel}
        takes={takes}
        presets={presets}
        assets={assets}
        favorites={favorites}
        balance={balance}
        initialGenerations={initialGenerations}
        initialGenerationsCursor={initialGenerationsCursor}
      />
    </>
  );
}
