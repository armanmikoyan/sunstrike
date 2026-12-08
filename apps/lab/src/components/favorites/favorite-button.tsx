"use client";

import { Heart } from "@phosphor-icons/react/ssr";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useLoginHref, useSessionUser } from "@/components/auth/hooks";
import { cn } from "cn";
import { setFavorite } from "./actions";
import { FAVORITES_COPY } from "./constants";
import type { FavoriteButtonProps } from "./types";

export function FavoriteButton({ assetId, favorite, className, onChange }: FavoriteButtonProps) {
  const router = useRouter();
  const loginHref = useLoginHref();
  const { user, loading } = useSessionUser();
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

        if (loading) return;

        if (!user) {
          router.push(loginHref);
          return;
        }

        const next = !liked;
        setLiked(next);
        onChange?.(next);
        startTransition(async () => {
          const result = await setFavorite(assetId, next);
          if (result.ok) return;

          setLiked(!next);
          onChange?.(!next);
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
