"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import type { MediaFilter, MediaItem } from "@/components/media-card/types";
import { filterMedia, mixMediaByKind } from "@/components/media-card/utils";
import { EXPLORE_PAGE_SIZE, EXPLORE_SEARCH_FIELDS } from "./constants";
import { layoutGrid, rowHeightFor } from "./utils";

export function useExploreGallery(items: readonly MediaItem[] = []) {
  const [kind, setKind] = useState<MediaFilter>("all");
  const [query, setQuery] = useState("");
  const [paging, setPaging] = useState({ filter: "", pages: 1 });

  const filtered = useMemo(
    () => mixMediaByKind(filterMedia(items, kind, query, EXPLORE_SEARCH_FIELDS)),
    [items, kind, query],
  );

  const filter = `${kind}\u0000${query}`;
  const pages = paging.filter === filter ? paging.pages : 1;
  const visible = useMemo(() => filtered.slice(0, pages * EXPLORE_PAGE_SIZE), [filtered, pages]);
  const hasMore = visible.length < filtered.length;

  const loadMore = () => {
    if (!hasMore) return;

    setPaging({ filter, pages: pages + 1 });
  };

  return {
    kind,
    setKind,
    query,
    setQuery,
    filtered,
    visible,
    hasMore,
    loadMore,
  };
}

export function useExploreGrid(items: readonly MediaItem[]) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const update = () => {
      setWidth(element.clientWidth || element.getBoundingClientRect().width || window.innerWidth);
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

  const layout = useMemo(() => layoutGrid(items, width, rowHeightFor(width)), [items, width]);

  return { ref, layout };
}
