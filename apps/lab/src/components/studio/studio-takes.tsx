"use client";

import { Link } from "@/components/link";
import {
  ArrowUpRightIcon as ArrowUpRight,
  CheckIcon as Check,
  CircleNotchIcon as LoaderCircle,
  WarningIcon as TriangleAlert,
} from "@phosphor-icons/react/ssr";
import { MediaPoster } from "@/components/media-poster";
import { useMarkMediaLoaded, useMediaLoaded } from "@/components/media-cache";
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll";
import { cn } from "cn";
import { GENERATIONS_PAGE_SIZE, STUDIO_COPY } from "./constants";
import type { StudioRender, StudioScopedProps } from "./types";

function renderTitle(render: StudioRender) {
  return render.prompt || STUDIO_COPY.preview.output.untitled;
}

function RenderThumb({ render, onLoad }: { render: StudioRender; onLoad: () => void }) {
  if (render.output) {
    return (
      <MediaPoster
        item={render.output}
        alt={renderTitle(render)}
        sizes="200px"
        className="opacity-90 transition-opacity duration-300 group-hover:opacity-100"
        onLoad={onLoad}
        onError={onLoad}
      />
    );
  }

  if (render.status === "failed") {
    return (
      <span className="grid size-full place-items-center bg-destructive/8 text-destructive">
        <TriangleAlert weight="bold" className="size-5" />
      </span>
    );
  }

  return (
    <span className="grid size-full place-items-center bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.08),transparent_60%)] text-muted-foreground">
      <LoaderCircle weight="bold" className="size-5 animate-spin motion-reduce:animate-none" />
    </span>
  );
}

function StudioTake({ render, active, onSelect }: { render: StudioRender; active: boolean; onSelect: () => void }) {
  const outputId = render.output?.id;
  const remembered = useMediaLoaded(outputId);
  const markLoaded = useMarkMediaLoaded();
  const loaded = !render.output || remembered;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={renderTitle(render)}
      aria-pressed={active}
      className={cn(
        "group relative aspect-3/4 overflow-hidden rounded-lg border text-left transition-colors",
        active ? "border-white/30 ring-1 ring-white/15" : "border-white/7 hover:border-white/20",
      )}
    >
      <RenderThumb render={render} onLoad={() => markLoaded(outputId)} />
      {loaded ? (
        <>
          <div className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-transparent" />
          {active ? (
            <span className="absolute right-1.5 top-1.5 grid size-4 place-items-center rounded-full bg-foreground text-background">
              <Check weight="bold" className="size-2.5" />
            </span>
          ) : null}
        </>
      ) : null}
    </button>
  );
}

export function StudioTakes({
  studio: { renders, activeRenderId, selectRender, hasMoreGenerations, loadingHistory, loadMoreGenerations },
}: StudioScopedProps) {
  const sentinelRef = useInfiniteScroll(loadMoreGenerations, {
    enabled: hasMoreGenerations && !loadingHistory,
    rearmOn: renders.length,
  });

  if (renders.length === 0 && !hasMoreGenerations && !loadingHistory) return null;

  return (
    <div className="mt-7">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground">{STUDIO_COPY.takes.title}</span>
        <Link
          href="/assets"
          className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {STUDIO_COPY.takes.viewAll}
          <ArrowUpRight weight="bold" className="size-2.5" />
        </Link>
      </div>
      <div className="mt-2.5 grid grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] gap-2">
        {renders.map((render) => (
          <StudioTake
            key={render.id}
            render={render}
            active={activeRenderId === render.id}
            onSelect={() => selectRender(render.id)}
          />
        ))}
        {loadingHistory
          ? Array.from({ length: GENERATIONS_PAGE_SIZE }, (_, index) => (
              <div
                key={`loading-${index}`}
                aria-hidden="true"
                data-generation-skeleton
                className="skeleton-pulse aspect-3/4 rounded-lg border border-white/7 bg-surface-raised"
              />
            ))
          : null}
      </div>
      {loadingHistory ? <span className="sr-only">{STUDIO_COPY.takes.loading}</span> : null}
      {hasMoreGenerations || loadingHistory ? (
        <div ref={sentinelRef} className="mt-3 flex h-8 items-center justify-center" />
      ) : null}
    </div>
  );
}
