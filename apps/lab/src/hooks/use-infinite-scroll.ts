"use client";

import { useEffect, useRef } from "react";

type InfiniteScrollOptions = {
  /** Stop observing while there is nothing left to load. */
  enabled?: boolean;
  /** Start loading this far before the sentinel scrolls into view. */
  rootMargin?: string;
  /**
   * Change this whenever the list grows. An observer reports intersection
   * *changes* only, so a sentinel that stays in view after a page is appended
   * would never fire again; re-arming it makes it report its current state.
   */
  rearmOn?: unknown;
};

const DEFAULT_ROOT_MARGIN = "300px";

export function useInfiniteScroll(onLoadMore: () => void, options: InfiniteScrollOptions = {}) {
  const { enabled = true, rootMargin = DEFAULT_ROOT_MARGIN, rearmOn } = options;
  const sentinelRef = useRef<HTMLDivElement>(null);
  const handlerRef = useRef(onLoadMore);

  useEffect(() => {
    handlerRef.current = onLoadMore;
  }, [onLoadMore]);

  useEffect(() => {
    const sentinel = sentinelRef.current;

    if (!enabled || !sentinel || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) handlerRef.current();
      },
      { rootMargin },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [enabled, rootMargin, rearmOn]);

  return sentinelRef;
}
