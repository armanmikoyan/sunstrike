"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import type { MediaFilter, MediaItem } from "@/components/media-card/types";
import { filterMedia, mixMediaByKind } from "@/components/media-card/utils";
import { mediaItems } from "@/mocks/media";
import { EXPLORE_SEARCH_FIELDS } from "./constants";
import { columnCountFor, layoutWall } from "./utils";

export function useExploreGallery() {
  const [kind, setKind] = useState<MediaFilter>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () => mixMediaByKind(filterMedia(mediaItems, kind, query, EXPLORE_SEARCH_FIELDS)),
    [kind, query],
  );

  return {
    kind,
    setKind,
    query,
    setQuery,
    filtered,
  };
}

export function useExploreWall(items: readonly MediaItem[]) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, viewport: 0 });

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const update = () => {
      const width = element.clientWidth || element.getBoundingClientRect().width || window.innerWidth;

      setSize({ width, viewport: window.innerWidth });
    };

    update();

    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    observer?.observe(element);
    window.addEventListener("resize", update);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  const layout = useMemo(
    () => layoutWall(items, size.width, columnCountFor(size.viewport)),
    [items, size.width, size.viewport],
  );

  return { ref, layout };
}
