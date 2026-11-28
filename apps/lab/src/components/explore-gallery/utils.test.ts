import { describe, expect, it } from "vitest";
import { mediaItems } from "@/mocks/media";
import { EXPLORE_GAP } from "./constants";
import { aspectRatio, columnCountFor, layoutWall } from "./utils";

describe("aspect ratio", () => {
  it("parses the gallery aspect strings", () => {
    expect(aspectRatio("9 / 16")).toBeCloseTo(9 / 16);
    expect(aspectRatio("3 / 4")).toBeCloseTo(3 / 4);
    expect(aspectRatio("1 / 1")).toBe(1);
  });

  it("falls back to a square when the value is unusable", () => {
    expect(aspectRatio("")).toBe(1);
    expect(aspectRatio("auto")).toBe(1);
    expect(aspectRatio("0 / 16")).toBe(1);
    expect(aspectRatio("9 / 0")).toBe(1);
  });
});

describe("explore wall layout", () => {
  it("uses the responsive column counts", () => {
    expect(columnCountFor(375)).toBe(2);
    expect(columnCountFor(640)).toBe(3);
    expect(columnCountFor(1024)).toBe(4);
    expect(columnCountFor(1280)).toBe(5);
    expect(columnCountFor(1536)).toBe(6);
  });

  it("places every frame once and spans the full width", () => {
    const layout = layoutWall(mediaItems, 1024, 4);
    const placed = layout.columns.flatMap((column) => column.tiles.map((tile) => tile.item.id));
    const width = layout.columns.length * layout.columnWidth + EXPLORE_GAP * (layout.columns.length - 1);

    expect(layout.columns).toHaveLength(4);
    expect(layout.columnWidth).toBeCloseTo((1024 - EXPLORE_GAP * 3) / 4);
    expect(width).toBeCloseTo(1024);
    expect(placed).toHaveLength(mediaItems.length);
    expect(new Set(placed)).toEqual(new Set(mediaItems.map((item) => item.id)));
  });

  it("fills every column to the same height", () => {
    const layout = layoutWall(mediaItems, 1024, 4);

    for (const column of layout.columns) {
      const content = column.tiles.reduce((total, tile) => total + tile.height, 0);
      const height = content + EXPLORE_GAP * (column.tiles.length - 1);

      expect(height).toBeCloseTo(layout.height);
    }
  });

  it("keeps wide frames inside one column width", () => {
    const layout = layoutWall(mediaItems, 1024, 4);
    const ultrawide = layout.columns.flatMap((column) => column.tiles).find((tile) => tile.item.aspect === "21 / 9");

    expect(ultrawide?.height).toBeLessThan(layout.columnWidth);
  });

  it("covers every supported aspect ratio", () => {
    const ratios = new Set(mediaItems.map((item) => item.aspect));

    expect(ratios).toEqual(new Set(["16 / 9", "9 / 16", "21 / 9", "4 / 3", "3 / 4", "1 / 1"]));
  });
});
