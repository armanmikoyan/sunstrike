import { describe, expect, it } from "vitest";
import { WALL_COLUMNS, WALL_FAST_SECONDS, WALL_SLOW_SECONDS } from "./constants";
import { wallColumnDuration } from "./utils";

describe("wallColumnDuration", () => {
  it("mirrors the speed from the edges and keeps the middle slow", () => {
    expect(WALL_COLUMNS.map((_, index) => wallColumnDuration(index))).toEqual([
      WALL_SLOW_SECONDS,
      WALL_FAST_SECONDS,
      WALL_SLOW_SECONDS,
      WALL_FAST_SECONDS,
      WALL_SLOW_SECONDS,
    ]);
  });
});
