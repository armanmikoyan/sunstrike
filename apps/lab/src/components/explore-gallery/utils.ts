import type { MediaItem } from "@/components/media-card/types";
import { EXPLORE_GAP, EXPLORE_ROW_HEIGHT_MAX, EXPLORE_ROW_HEIGHT_MIN, EXPLORE_ROW_HEIGHT_RATIO } from "./constants";
import type { ExploreGridLayout, ExploreGridTile } from "./types";

export function aspectRatio(aspect: string): number {
  const [width, height] = aspect.split("/").map((part) => Number.parseFloat(part.trim()));

  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return 1;
  }

  return width / height;
}

/** One row height for the whole wall, scaled down on narrow screens. */
export function rowHeightFor(containerWidth: number): number {
  const preferred = containerWidth / EXPLORE_ROW_HEIGHT_RATIO;

  return Math.round(Math.min(EXPLORE_ROW_HEIGHT_MAX, Math.max(EXPLORE_ROW_HEIGHT_MIN, preferred)));
}

/** The height a row needs to span `containerWidth` exactly, keeping every aspect ratio. */
export function justifiedHeight(containerWidth: number, tileCount: number, aspectSum: number): number {
  if (aspectSum <= 0) return 0;

  return (containerWidth - EXPLORE_GAP * Math.max(0, tileCount - 1)) / aspectSum;
}

/**
 * Justified rows: frames are added to a row until it is narrow enough to span
 * the container at the target height. Every full row fills the width exactly,
 * so the wall reads left to right, then top to bottom, with no gaps.
 */
export function layoutGrid(
  items: readonly MediaItem[],
  containerWidth: number,
  targetHeight: number,
): ExploreGridLayout {
  if (containerWidth <= 0 || targetHeight <= 0 || items.length === 0) {
    return { tiles: [], height: 0 };
  }

  const rows: { item: MediaItem; aspect: number }[][] = [];
  let row: { item: MediaItem; aspect: number }[] = [];
  let aspectSum = 0;

  for (const item of items) {
    const aspect = aspectRatio(item.aspect);
    row.push({ item, aspect });
    aspectSum += aspect;

    if (justifiedHeight(containerWidth, row.length, aspectSum) <= targetHeight) {
      rows.push(row);
      row = [];
      aspectSum = 0;
    }
  }

  if (row.length > 0) rows.push(row);

  const tiles: ExploreGridTile[] = [];
  let top = 0;

  for (const entries of rows) {
    const rowAspectSum = entries.reduce((total, entry) => total + entry.aspect, 0);
    const natural = justifiedHeight(containerWidth, entries.length, rowAspectSum);
    // The trailing row is usually short; cap it, then widen its frames to still reach the edge.
    const capped = Math.min(natural, targetHeight * 1.5);
    const stretched = entries.length > 1 && capped < natural;
    const scale = stretched ? (containerWidth - EXPLORE_GAP * (entries.length - 1)) / (rowAspectSum * capped) : 1;
    let left = 0;

    for (const entry of entries) {
      const width = entry.aspect * capped * scale;
      tiles.push({ item: entry.item, left, top, width, height: capped });
      left += width + EXPLORE_GAP;
    }

    top += capped + EXPLORE_GAP;
  }

  return { tiles, height: Math.max(0, top - EXPLORE_GAP) };
}

/** How many justified rows a layout contains. */
export function countRows(layout: ExploreGridLayout): number {
  return new Set(layout.tiles.map((tile) => tile.top)).size;
}

/**
 * Keep only the first `rowCount` rows. Rows are laid out independently, so a
 * revealed prefix keeps its geometry when later rows are appended: the wall
 * grows downwards and nothing above it moves.
 */
export function sliceRows(layout: ExploreGridLayout, rowCount: number): ExploreGridLayout {
  if (rowCount <= 0) return { tiles: [], height: 0 };

  const tops = [...new Set(layout.tiles.map((tile) => tile.top))];

  if (rowCount >= tops.length) return layout;

  const revealed = new Set(tops.slice(0, rowCount));
  const tiles = layout.tiles.filter((tile) => revealed.has(tile.top));
  const last = tiles[tiles.length - 1];

  return { tiles, height: last ? last.top + last.height : 0 };
}
