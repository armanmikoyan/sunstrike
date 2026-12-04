import { MediaPoster } from "@/components/media-poster";
import { VideoPlayer } from "@/components/video-player";
import { WALL_TILE_SIZES } from "./constants";
import type { VideoWallTileProps } from "./types";

export function VideoWallTile({ item, live, preload, priority = false }: VideoWallTileProps) {
  return (
    // Three tiles plus their two gaps must fill the hero, or the loop exposes an
    // empty band at the seam. The aspect ratio is the preferred shape; on short
    // and narrow screens this min height takes over and makes them taller.
    <div
      data-wall-tile
      className="relative aspect-[3/4] w-full min-h-[max(calc((100svh_-_4rem)/3),10.5rem)] overflow-hidden rounded-xl sm:rounded-2xl lg:aspect-[23/30]"
    >
      <MediaPoster item={item} sizes={WALL_TILE_SIZES} priority={priority} />
      {item.kind === "video" && live ? (
        <VideoPlayer
          src={item.wallSrc ?? item.src}
          preload={preload}
          className="absolute inset-0 size-full object-cover"
        />
      ) : null}
    </div>
  );
}
