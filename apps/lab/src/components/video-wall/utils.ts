import { WALL_COLUMNS, WALL_FAST_SECONDS, WALL_SLOW_SECONDS } from "./constants";

/**
 * Columns scroll at two speeds mirrored from the edges: the outer columns and
 * the middle share the slow lane, the two between them are faster.
 */
export function wallColumnDuration(index: number): number {
  const edgeDistance = Math.min(index, WALL_COLUMNS.length - 1 - index);

  return edgeDistance === 1 ? WALL_FAST_SECONDS : WALL_SLOW_SECONDS;
}
