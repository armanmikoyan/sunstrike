"use client";

import { Link } from "@/components/link";
import { ArrowUpRight, Check, CircleNotch as LoaderCircle, Warning as TriangleAlert } from "@phosphor-icons/react/ssr";
import { MediaPoster } from "@/components/media-poster";
import { CountBadge } from "@/ui/count-badge";
import { MediaKindBadge } from "@/ui/media-kind-badge";
import { cn } from "cn";
import { STUDIO_COPY } from "./constants";
import type { StudioRender, StudioScopedProps } from "./types";

function renderTitle(render: StudioRender) {
  return render.prompt || STUDIO_COPY.preview.output.untitled;
}

function RenderThumb({ render }: { render: StudioRender }) {
  if (render.output) {
    return (
      <MediaPoster
        item={render.output}
        alt={renderTitle(render)}
        sizes="200px"
        className="opacity-90 transition-opacity duration-300 group-hover:opacity-100"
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

export function StudioTakes({ studio: { renders, activeRenderId, selectRender } }: StudioScopedProps) {
  const total = renders.length;

  if (total === 0) return null;

  return (
    <div className="mt-7">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">{STUDIO_COPY.takes.title}</span>
          <CountBadge>{total}</CountBadge>
        </div>
        <Link
          href="/assets"
          className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {STUDIO_COPY.takes.viewAll}
          <ArrowUpRight weight="bold" className="size-2.5" />
        </Link>
      </div>
      <div className="mt-2.5 grid grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] gap-2">
        {renders.map((render) => {
          const label = renderTitle(render);
          const activeRender = activeRenderId === render.id;

          return (
            <button
              key={render.id}
              type="button"
              onClick={() => selectRender(render.id)}
              aria-label={label}
              aria-pressed={activeRender}
              className={cn(
                "group relative aspect-3/4 overflow-hidden rounded-lg border text-left transition-colors",
                activeRender ? "border-white/30 ring-1 ring-white/15" : "border-white/7 hover:border-white/20",
              )}
            >
              <RenderThumb render={render} />
              <div className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-transparent" />
              <MediaKindBadge kind={render.settings.mode} iconOnly className="absolute left-1.5 top-1.5" />
              {activeRender ? (
                <span className="absolute right-1.5 top-1.5 grid size-4 place-items-center rounded-full bg-foreground text-background">
                  <Check weight="bold" className="size-2.5" />
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
