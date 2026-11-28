import type { MediaSearchField } from "@/components/media-card/types";

export const EXPLORE_SEARCH_FIELDS: MediaSearchField[] = ["title", "prompt", "model"];

export const EXPLORE_WALL_CLASS = "flex items-start";

export const EXPLORE_FALLBACK_CLASS = "columns-2 gap-3 sm:columns-3 lg:columns-4 xl:columns-5 2xl:columns-6";

export const EXPLORE_TILE_CLASS = "h-full";

export const EXPLORE_GAP = 12;

export const EXPLORE_RESULTS_COPY = {
  frame: "frame",
  frames: "frames",
  emptyTitle: "No frames found",
  emptyDescription: "Try a different search or clear the filters.",
  clearFilters: "Clear filters",
  loadMore: "Load more work",
};

export const EXPLORE_TOOLBAR_COPY = {
  searchPlaceholder: "Search",
  searchLabel: "Search explore",
  filterLabel: "Filter by type",
};
