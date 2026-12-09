import { MediaKindBadge } from "@/ui/media-kind-badge";
import { MediaPoster } from "@/components/media-poster";
import { VideoPlayer } from "@/components/video-player";
import type { MediaCardMediaProps } from "./types";

const CARD_IMAGE_SIZES = "(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw";

export function MediaCardMedia({ item, priority, skeleton, loaded, onLoad }: MediaCardMediaProps) {
  return (
    <>
      <MediaPoster
        item={item}
        sizes={CARD_IMAGE_SIZES}
        priority={priority}
        skeleton={skeleton}
        onLoad={onLoad}
        onError={onLoad}
      />
      {item.kind === "video" ? (
        <VideoPlayer
          src={item.src}
          preload={priority ? "auto" : "none"}
          className="absolute inset-0 size-full object-cover"
        />
      ) : null}

      {loaded ? (
        <>
          <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/0 to-black/15 opacity-80" />

          <div className="absolute left-2.5 top-2.5">
            <MediaKindBadge kind={item.kind} />
          </div>
        </>
      ) : null}
    </>
  );
}
