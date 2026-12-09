"use client";

import {
  ClockCounterClockwiseIcon as ClockCounterClockwise,
  QuestionMarkIcon as QuestionMark,
  WarningIcon as TriangleAlert,
} from "@phosphor-icons/react/ssr";
import { SegmentedTabs } from "@/ui/segmented-tabs";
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
  generations: STUDIO_COPY.preview.tabs.generations,
};

export function StudioPreview({ studio, children }: StudioPreviewProps) {
  const { activeRender, renders, previewTab, setPreviewTab, submission } = studio;
  const visibleTab = previewTab === "generations" ? "generations" : "guide";
  const failed = submission.status === "error" || submission.status === "funds" || submission.status === "signin";
  const loading =
    activeRender?.status === "submitting" || activeRender?.status === "queued" || activeRender?.status === "running";
  const renderFailed = activeRender?.status === "failed";
  const outputItem = activeRender?.output;
  const hasGenerations = renders.length > 0;

  return (
    <section className="relative flex min-h-0 min-w-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-4 pb-4 sm:px-6 sm:pb-6">
        <div className="pt-2 sm:pt-3">
          <SegmentedTabs
            value={visibleTab}
            onValueChange={setPreviewTab}
            ariaLabel={STUDIO_COPY.preview.title}
            options={(["guide", "generations"] as StudioPreviewTab[]).map((id) => ({
              value: id,
              label: TAB_LABELS[id],
              icon: id === "guide" ? QuestionMark : ClockCounterClockwise,
            }))}
          />
        </div>

        <div className="pt-2 sm:pt-3">
          {visibleTab === "guide" ? (
            <>
              <StudioPreviewEmpty mode={studio.mode} task={studio.task} taskLabel={studio.taskLabel} />
              {failed ? <StudioOutputStatus studio={studio} /> : null}
            </>
          ) : (
            <>
              <div className={cn("flex min-w-0 flex-col gap-4", activeRender && "xl:relative xl:block xl:pr-[19rem]")}>
                <div className={cn("min-w-0", activeRender && "xl:h-[34rem]")}>
                  {loading ? (
                    <StudioGenerating studio={studio} />
                  ) : outputItem ? (
                    <StudioPreviewStage studio={studio} />
                  ) : renderFailed ? (
                    <div className="relative mx-auto flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-surface px-6 text-center xl:aspect-auto xl:h-full">
                      <div>
                        <span className="mx-auto grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-muted-foreground">
                          <TriangleAlert weight="bold" className="size-4" />
                        </span>
                        <p className="mt-3 text-sm font-medium">{STUDIO_COPY.preview.output.failedTitle}</p>
                        <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">
                          {STUDIO_COPY.preview.output.failedBody}
                        </p>
                      </div>
                    </div>
                  ) : !hasGenerations ? (
                    <div className="rounded-xl border border-white/9 bg-surface px-5 py-12 text-center">
                      <p className="text-xs font-medium">{STUDIO_COPY.preview.output.emptyTitle}</p>
                      <p className="mx-auto mt-1 max-w-xs text-xs leading-relaxed text-muted-foreground">
                        {STUDIO_COPY.preview.output.emptyBody}
                      </p>
                    </div>
                  ) : null}
                </div>

                {activeRender ? (
                  <div className="w-full min-w-0 shrink-0 xl:absolute xl:inset-y-0 xl:right-0 xl:w-72">
                    <div className="h-full">
                      <StudioPreviewInfo studio={studio} />
                    </div>
                  </div>
                ) : null}
              </div>

              {failed ? <StudioOutputStatus studio={studio} /> : null}
              <StudioTakes studio={studio} />
            </>
          )}

          {children}
        </div>
      </div>
    </section>
  );
}
