"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MediaPoster } from "@/components/media-poster";
import type { StudioReference } from "./utils";

export const REFERENCE_MENTION_CLASS =
  "pointer-events-auto -mx-px cursor-default rounded-sm bg-brand/10 px-px py-0.5 text-brand-secondary";

type HoveredReference = {
  reference: StudioReference;
  rect: DOMRect;
};

export function useReferenceHover() {
  const [hovered, setHovered] = useState<HoveredReference | null>(null);

  useEffect(() => {
    if (!hovered) return;

    function clear() {
      setHovered(null);
    }

    window.addEventListener("resize", clear);
    window.addEventListener("scroll", clear, true);

    return () => {
      window.removeEventListener("resize", clear);
      window.removeEventListener("scroll", clear, true);
    };
  }, [hovered]);

  return { hovered, setHovered };
}

export function StudioReferencePreview({ hovered }: { hovered: HoveredReference | null }) {
  if (!hovered) return null;

  return createPortal(
    <div
      data-testid="prompt-reference-preview"
      style={{
        position: "fixed",
        top: Math.max(
          12,
          Math.min(hovered.rect.top > 108 ? hovered.rect.top - 98 : hovered.rect.bottom + 8, window.innerHeight - 108),
        ),
        left: Math.max(12, Math.min(hovered.rect.left, window.innerWidth - 172)),
      }}
      className="z-50 w-40 overflow-hidden rounded-xl border border-white/10 bg-surface shadow-2xl"
    >
      <div className="relative aspect-video w-full bg-surface-raised">
        <MediaPoster item={hovered.reference.asset} alt={hovered.reference.asset.title} sizes="160px" />
        {hovered.reference.asset.kind === "video" ? (
          <video
            aria-hidden
            src={hovered.reference.asset.src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 size-full object-cover"
          />
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
