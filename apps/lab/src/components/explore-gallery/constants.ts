import type { MediaSearchField } from "@/components/media-card/types";

export const EXPLORE_SEARCH_FIELDS: MediaSearchField[] = ["title", "prompt", "model"];

export const EXPLORE_WALL_CLASS = "relative w-full";

export const EXPLORE_TILE_CLASS = "h-full";

export const EXPLORE_GAP = 12;

/** Row height the justified wall aims for; narrower screens get shorter rows. */
export const EXPLORE_ROW_HEIGHT_MAX = 300;
export const EXPLORE_ROW_HEIGHT_MIN = 170;
export const EXPLORE_ROW_HEIGHT_RATIO = 4.8;

/**
 * Justified rows revealed per infinite-scroll page. Paging by whole rows keeps
 * the frames already on screen in place: a new row can only grow the wall
 * downwards, never re-flow the rows above it.
 */
export const EXPLORE_ROWS_PER_PAGE = 2;

export const EXPLORE_RESULTS_COPY = {
  frame: "frame",
  frames: "frames",
  emptyTitle: "No frames found",
  emptyDescription: "Try a different search or clear the filters.",
  clearFilters: "Clear filters",
};

export const EXPLORE_TOOLBAR_COPY = {
  searchPlaceholder: "Search",
  searchLabel: "Search explore",
  filterLabel: "Filter by type",
};
