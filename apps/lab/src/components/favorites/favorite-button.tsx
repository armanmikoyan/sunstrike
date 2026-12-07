"use client";

import { Heart } from "@phosphor-icons/react/ssr";
import { useState, useTransition } from "react";
import { cn } from "cn";
import { setFavorite } from "./actions";
import { FAVORITES_COPY } from "./constants";
import type { FavoriteButtonProps } from "./types";

export function FavoriteButton({ assetId, favorite, className }: FavoriteButtonProps) {
  const [liked, setLiked] = useState(favorite);
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      aria-label={liked ? FAVORITES_COPY.unlike : FAVORITES_COPY.like}
      aria-pressed={liked}
      disabled={pending}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();

        const next = !liked;
        setLiked(next);
        startTransition(async () => {
          const result = await setFavorite(assetId, next);
          if (!result.ok) setLiked(!next);
        });
      }}
      className={cn(
        "grid size-8 place-items-center rounded-full border border-white/15 text-white/80 backdrop-blur transition-colors hover:bg-black/65 hover:text-white disabled:opacity-60",
        liked ? "bg-foreground text-background hover:bg-foreground/90 hover:text-background" : "bg-black/40",
        className,
      )}
    >
      <Heart weight={liked ? "fill" : "bold"} className="size-3.5" />
    </button>
  );
}
