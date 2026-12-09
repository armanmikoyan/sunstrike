"use client";

import { useStudio } from "./hooks";
import { StudioControls } from "./studio-controls";
import { StudioHeader } from "./studio-header";
import { StudioPreview } from "./studio-preview";
import type { StudioWorkspaceProps } from "./types";

export function StudioWorkspace({
  initialMode,
  models,
  selectedModel,
  takes,
  presets,
  assets,
  favorites,
  initialAssetsCursor,
  initialFavoritesCursor,
  balance,
  initialGenerations,
  initialGenerationsCursor,
}: StudioWorkspaceProps) {
  const studio = useStudio(
    initialMode,
    models,
    selectedModel,
    takes,
    presets,
    assets,
    favorites,
    balance,
    initialGenerations,
    initialGenerationsCursor,
    initialAssetsCursor,
    initialFavoritesCursor,
  );

  return (
    <div className="flex min-h-[calc(100vh-3rem)] flex-col lg:h-[calc(100vh-3rem)] lg:min-h-180 lg:overflow-hidden">
      <StudioHeader mode={initialMode} task={studio.task} taskTabs={studio.taskTabs} onTaskChange={studio.setTask} />
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <StudioControls studio={studio} />
        <StudioPreview studio={studio} />
      </div>
    </div>
  );
}
