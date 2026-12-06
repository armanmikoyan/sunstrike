"use client";

import { CountBadge } from "@/ui/count-badge";
import { cn } from "cn";
import { STUDIO_COPY } from "./constants";
import { StudioGenerating } from "./studio-generating";
import { StudioOutputStatus } from "./studio-output-status";
import { StudioPreviewEmpty } from "./studio-preview-empty";
import { StudioPreviewInfo } from "./studio-preview-info";
import { StudioPreviewStage } from "./studio-preview-stage";
import { StudioTakes } from "./studio-takes";
import type { StudioPreviewProps, StudioPreviewTab } from "./types";

const TAB_LABELS: Record<StudioPreviewTab, string> = {
  guide: STUDIO_COPY.preview.tabs.guide,
  history: STUDIO_COPY.preview.tabs.history,
  output: STUDIO_COPY.preview.tabs.output,
};

export function StudioPreview({ studio, children }: StudioPreviewProps) {
  const { active, takes, previewTab, setPreviewTab, submission } = studio;
  const generating = submission.status === "submitting" || submission.status === "accepted";
  const failed = submission.status === "error" || submission.status === "funds" || submission.status === "signin";
  const showOutput = Boolean(active) || generating || failed;
  const tabs = (Object.keys(TAB_LABELS) as StudioPreviewTab[]).filter((id) => id !== "output" || showOutput);
  const visibleTab = previewTab === "output" && !showOutput ? "guide" : previewTab;

  return (
    <section className="relative flex min-h-0 flex-1 flex-col">
      <div className="flex h-10 shrink-0 items-center border-b border-border px-3 sm:px-4">
        <div role="tablist" aria-label={STUDIO_COPY.preview.title} className="flex h-full items-center gap-5">
          {tabs.map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={visibleTab === id}
              onClick={() => setPreviewTab(id)}
              className={cn(
                "relative flex h-full items-center gap-1.5 text-xs font-medium transition-colors",
                visibleTab === id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {TAB_LABELS[id]}
              {id === "history" ? <CountBadge>{takes.length}</CountBadge> : null}
              {visibleTab === id ? (
                <span aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-foreground" />
              ) : null}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
        <div>
          {visibleTab === "guide" ? (
            <StudioPreviewEmpty mode={studio.mode} task={studio.task} taskLabel={studio.taskLabel} />
          ) : visibleTab === "history" ? (
            takes.length > 0 ? (
              <StudioTakes studio={studio} />
            ) : (
              <div className="rounded-xl border border-white/9 bg-surface px-5 py-12 text-center">
                <p className="text-xs font-medium">{STUDIO_COPY.takes.emptyTitle}</p>
                <p className="mx-auto mt-1 max-w-xs text-xs leading-relaxed text-muted-foreground">
                  {STUDIO_COPY.takes.emptyBody}
                </p>
              </div>
            )
          ) : active ? (
            <>
              <StudioPreviewStage studio={studio} />
              <StudioPreviewInfo studio={studio} />
              {failed ? <StudioOutputStatus studio={studio} /> : null}
            </>
          ) : generating ? (
            <StudioGenerating studio={studio} />
          ) : (
            <StudioOutputStatus studio={studio} />
          )}

          {children}
        </div>
      </div>
    </section>
  );
}
