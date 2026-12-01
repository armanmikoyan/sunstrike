import { MediaStill } from "@/components/media-still";
import { VideoPlayer } from "@/components/video-player";
import { WALL_TILE_SIZES } from "./constants";
import type { VideoWallTileProps } from "./types";

export function VideoWallTile({ item, live, preload, priority = false }: VideoWallTileProps) {
  return (
    <div data-wall-tile className="group relative aspect-[2/3] w-full overflow-hidden rounded-xl sm:rounded-2xl">
      <MediaStill item={item} sizes={WALL_TILE_SIZES} priority={priority} />
      {item.kind === "video" && live ? (
        <VideoPlayer
          src={item.wallSrc ?? item.src}
          preload={preload}
          className="absolute inset-0 size-full object-cover"
        />
      ) : null}
      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:p-4">
        <p className="truncate text-xs font-medium text-white lg:text-[0.6875rem]">{item.title}</p>
        <p className="mt-0.5 truncate text-xs lg:text-[0.6875rem] text-white/60">{item.model}</p>
      </div>
    </div>
  );
}
