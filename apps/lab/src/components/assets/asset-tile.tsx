"use client";

import { MediaKindBadge } from "@/ui/media-kind-badge";
import { MediaPoster } from "@/components/media-poster";
import { FavoriteButton } from "@/components/favorites/favorite-button";
import { ASSETS_COPY } from "./constants";
import { assetTime } from "./utils";
import type { AssetTileProps } from "./types";

export function AssetTile({ asset, favorite, loaded: ready, onLoaded }: AssetTileProps) {
  const extension = asset.kind === "video" ? "mp4" : asset.kind === "audio" ? "mp3" : "jpg";
  const loaded = asset.kind === "audio" || ready;

  return (
    <div className="group relative overflow-hidden rounded-lg border border-white/7">
      <div className="relative w-full" style={{ aspectRatio: asset.aspect }}>
        <MediaPoster
          item={asset}
          alt={asset.title}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="opacity-90 transition-opacity duration-300 group-hover:opacity-100"
          skeleton={false}
          onLoad={onLoaded}
          onError={onLoaded}
        />
        {loaded ? (
          <>
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/5" />
            <MediaKindBadge kind={asset.kind} className="absolute left-2 top-2" />
            <FavoriteButton
              key={`${asset.id}-${favorite}`}
              assetId={asset.id}
              favorite={favorite}
              className="absolute right-2 top-2 z-10"
            />
            <div className="absolute inset-x-2 bottom-2">
              <p className="truncate font-mono text-xs text-white/90">
                {ASSETS_COPY.storagePrefix}
                {asset.id}.{extension}
              </p>
              <p className="mt-0.5 text-xs text-white/60">{assetTime(asset)}</p>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
