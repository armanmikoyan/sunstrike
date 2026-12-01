import { Link } from "@/components/link";
import { Coins } from "lucide-react";
import { MediaKindBadge } from "@/ui/media-kind-badge";
import { MediaStill } from "@/components/media-still";
import { VideoPlayer } from "@/components/video-player";
import { formatUSD } from "@/components/pricing/utils";
import { aspectLabel } from "@/components/site/utils";
import { cn } from "cn";
import type { HomeMediaTileProps } from "./types";

const TILE_IMAGE_SIZES = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw";

export function HomeMediaTile({
  item,
  label,
  className,
  showCost = false,
  compact = false,
  ratio,
  showBadges = false,
}: HomeMediaTileProps) {
  const tileAspect = ratio === null ? undefined : (ratio ?? item.aspect);
  const ratioLabel = label ?? aspectLabel(tileAspect ?? item.aspect);

  return (
    <Link
      href={`/create/${item.kind}`}
      style={tileAspect ? { aspectRatio: tileAspect } : undefined}
      className={cn("group relative block w-full overflow-hidden rounded-xl", className)}
    >
      <MediaStill item={item} sizes={TILE_IMAGE_SIZES} />
      {item.kind === "video" ? (
        <VideoPlayer
          src={compact ? (item.wallSrc ?? item.src) : item.src}
          className="absolute inset-0 size-full object-cover"
        />
      ) : null}

      {showBadges ? (
        <>
          <MediaKindBadge
            kind={item.kind}
            className="absolute left-2.5 top-2.5 border-transparent bg-transparent text-white/75 drop-shadow-sm backdrop-blur-none transition-opacity duration-200 group-hover:opacity-0"
          />

          <span className="absolute right-2.5 top-2.5 rounded-md border border-transparent bg-transparent px-0 py-1 font-mono text-xs lg:text-[0.6875rem] text-white/75 drop-shadow-sm transition-opacity duration-200 group-hover:opacity-0">
            {ratioLabel}
          </span>
        </>
      ) : null}

      {showCost ? (
        <span className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 rounded-md border border-white/25 bg-black/75 px-2.5 py-2 text-sm lg:text-xs font-normal leading-none text-white shadow-[0_0.125rem_0.625rem_rgba(0,0,0,0.5)] backdrop-blur-md transition-opacity duration-200 group-hover:opacity-0">
          <Coins className="size-3.5 text-white/70" aria-hidden />
          <span className="tabular-nums font-normal">{formatUSD(item.cost)}</span>
          <span className="sr-only"> to generate {item.title}</span>
        </span>
      ) : null}
    </Link>
  );
}
