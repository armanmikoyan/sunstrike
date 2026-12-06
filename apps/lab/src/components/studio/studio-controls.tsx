"use client";

import { StudioAspectField } from "./studio-aspect-field";
import { StudioAudioField } from "./studio-audio-field";
import { StudioConsentField } from "./studio-consent-field";
import { StudioCostFooter } from "./studio-cost-footer";
import { StudioDurationField } from "./studio-duration-field";
import { StudioInputsField } from "./studio-inputs-field";
import { StudioModelField } from "./studio-model-field";
import { StudioPromptField } from "./studio-prompt-field";
import { StudioResolutionField } from "./studio-resolution-field";
import type { StudioScopedProps } from "./types";

export function StudioControls({ studio }: StudioScopedProps) {
  const { taskFields } = studio;
  const promptAtBottom = taskFields.prompt;
  const prompt = taskFields.prompt ? <StudioPromptField studio={studio} /> : null;

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-border bg-background lg:w-90 lg:border-b-0 lg:border-r">
      <div className="min-h-0 flex-1 overflow-y-auto p-4">
        {promptAtBottom ? null : prompt}
        <StudioInputsField studio={studio} />
        <StudioModelField studio={studio} />
        {taskFields.aspect ? <StudioAspectField studio={studio} /> : null}
        {taskFields.resolution ? <StudioResolutionField studio={studio} /> : null}
        {taskFields.duration ? <StudioDurationField studio={studio} /> : null}
        {taskFields.audio ? <StudioAudioField studio={studio} /> : null}
        {taskFields.consent ? <StudioConsentField studio={studio} /> : null}
        {promptAtBottom ? <div className="mt-5">{prompt}</div> : null}
      </div>
      <StudioCostFooter studio={studio} />
    </aside>
  );
}
