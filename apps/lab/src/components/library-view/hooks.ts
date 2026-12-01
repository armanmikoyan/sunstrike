"use client";

import { useMemo, useState } from "react";
import type { MediaFilter, MediaItem } from "@/components/media-card/types";
import { filterMedia } from "@/components/media-card/utils";
import { LIBRARY_SEARCH_FIELDS } from "./constants";

export function useLibraryView(items: readonly MediaItem[] = []) {
  const [tab, setTab] = useState<MediaFilter>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => filterMedia(items, tab, query, LIBRARY_SEARCH_FIELDS), [items, tab, query]);

  return { tab, setTab, query, setQuery, filtered };
}
