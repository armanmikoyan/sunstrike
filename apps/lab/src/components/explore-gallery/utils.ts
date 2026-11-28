import type { MediaItem } from "@/components/media-card/types";
import { EXPLORE_GAP } from "./constants";
import type { ExploreWallColumn, ExploreWallLayout, ExploreWallTile } from "./types";

export function aspectRatio(aspect: string): number {
  const [width, height] = aspect.split("/").map((part) => Number.parseFloat(part.trim()));

  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return 1;
  }

  return width / height;
}

export function columnCountFor(viewportWidth: number): number {
  if (viewportWidth >= 1536) return 6;
  if (viewportWidth >= 1280) return 5;
  if (viewportWidth >= 1024) return 4;
  if (viewportWidth >= 640) return 3;
  return 2;
}

export function layoutWall(
  items: readonly MediaItem[],
  containerWidth: number,
  columnCount: number,
): ExploreWallLayout {
  if (containerWidth <= 0 || columnCount <= 0) {
    return { columns: [], columnWidth: 0, height: 0 };
  }

  const columnWidth = (containerWidth - EXPLORE_GAP * (columnCount - 1)) / columnCount;
  const columns: ExploreWallTile[][] = Array.from({ length: columnCount }, () => []);
  const heights = Array.from({ length: columnCount }, () => 0);

  for (const item of items) {
    const height = columnWidth / aspectRatio(item.aspect);
    let target = 0;

    for (let index = 1; index < columnCount; index++) {
      if (heights[index] < heights[target]) target = index;
    }

    columns[target].push({ item, height });
    heights[target] += height + EXPLORE_GAP;
  }

  const contentHeights = columns.map((tiles) => {
    const total = tiles.reduce((sum, tile) => sum + tile.height, 0);

    return total + EXPLORE_GAP * Math.max(0, tiles.length - 1);
  });
  const height = Math.max(0, ...contentHeights);
  const filled: ExploreWallColumn[] = columns
    .map((tiles, index) => {
      if (tiles.length === 0) return { tiles };

      const extra = height - contentHeights[index];
      if (extra <= 0) return { tiles };

      const bump = extra / tiles.length;

      return { tiles: tiles.map((tile) => ({ ...tile, height: tile.height + bump })) };
    })
    .filter((column) => column.tiles.length > 0);

  return { columns: filled, columnWidth, height };
}
