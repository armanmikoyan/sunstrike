"use client";

import { useState } from "react";
import { Link } from "@/components/link";
import { Coins } from "@phosphor-icons/react/ssr";
import { MediaKindBadge } from "@/ui/media-kind-badge";
import { MediaPoster } from "@/components/media-poster";
import { VideoPlayer } from "@/components/video-player";
import { formatUSD } from "@/components/pricing/utils";
import { cn } from "cn";
import type { HomeMediaTileProps } from "./types";

const TILE_IMAGE_SIZES = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw";

export function HomeMediaTile({
  item,
  className,
  showCost = false,
  compact = false,
  ratio,
  showBadges = false,
}: HomeMediaTileProps) {
  const tileAspect = ratio === null ? undefined : (ratio ?? item.aspect);
  const [loaded, setLoaded] = useState(item.kind === "audio");

  return (
    <Link
      href={`/create/${item.kind}`}
      style={tileAspect ? { aspectRatio: tileAspect } : undefined}
      className={cn("group relative block w-full overflow-hidden rounded-xl", className)}
    >
      <MediaPoster
        item={item}
        sizes={TILE_IMAGE_SIZES}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
      {item.kind === "video" ? (
        <VideoPlayer
          src={compact ? (item.wallSrc ?? item.src) : item.src}
          className="absolute inset-0 size-full object-cover"
        />
      ) : null}

      {showBadges && loaded ? (
        <MediaKindBadge
          kind={item.kind}
          className="absolute left-2.5 top-2.5 border-white/20 bg-black/55 backdrop-blur-md"
        />
      ) : null}

      {showCost && loaded ? (
        <span className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 rounded-md border border-white/25 bg-black/75 px-2.5 py-2 text-sm font-normal leading-none text-white shadow-[0_0.125rem_0.625rem_rgba(0,0,0,0.5)] backdrop-blur-md transition-opacity duration-200 group-hover:opacity-0">
          <Coins weight="bold" className="size-3.5 text-white/70" aria-hidden />
          <span className="tabular-nums font-normal">{formatUSD(item.cost)}</span>
          <span className="sr-only"> to generate {item.title}</span>
        </span>
      ) : null}
    </Link>
  );
}
