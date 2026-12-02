import { describe, expect, it } from "vitest";
import { testMediaItems as mediaItems } from "@/test/fixtures";
import { EXPLORE_GAP } from "./constants";
import { aspectRatio, countRows, justifiedHeight, layoutGrid, rowHeightFor, sliceRows } from "./utils";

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

describe("explore grid layout", () => {
  const width = 1024;
  const target = rowHeightFor(width);
  const layout = layoutGrid(mediaItems, width, target);

  const rows = new Map<number, typeof layout.tiles>();

  for (const tile of layout.tiles) {
    rows.set(tile.top, [...(rows.get(tile.top) ?? []), tile]);
  }

  it("scales the row height with the container", () => {
    expect(rowHeightFor(1440)).toBe(300);
    expect(rowHeightFor(700)).toBeLessThan(rowHeightFor(1024));
    expect(rowHeightFor(375)).toBeGreaterThanOrEqual(170);
  });

  it("justifies the rows that are full", () => {
    const height = justifiedHeight(width, 3, 1.5);

    expect(height).toBeCloseTo((width - EXPLORE_GAP * 2) / 1.5);
  });

  it("places every frame once, left to right and top to bottom", () => {
    expect(layout.tiles).toHaveLength(mediaItems.length);
    expect(layout.tiles.map((tile) => tile.item.id)).toEqual(mediaItems.map((item) => item.id));

    for (const tiles of rows.values()) {
      for (let index = 1; index < tiles.length; index++) {
        expect(tiles[index].left).toBeGreaterThan(tiles[index - 1].left);
        expect(tiles[index].top).toBe(tiles[index - 1].top);
      }
    }
  });

  it("keeps aspect ratios on full rows and never overlaps", () => {
    const list = [...rows.values()];

    list.forEach((tiles, index) => {
      for (let position = 1; position < tiles.length; position++) {
        expect(tiles[position].left).toBeCloseTo(tiles[position - 1].left + tiles[position - 1].width + EXPLORE_GAP);
      }

      if (index < list.length - 1) {
        for (const tile of tiles) {
          expect(tile.width / tile.height).toBeCloseTo(aspectRatio(tile.item.aspect));
        }
      }
    });
  });

  it("spans the full width, widening a short trailing row", () => {
    for (const tiles of rows.values()) {
      const last = tiles[tiles.length - 1];

      if (tiles.length === 1 && tiles[0].height >= target * 1.5) {
        // A lone frame keeps its shape rather than becoming a full-width banner.
        expect(last.left + last.width).toBeLessThanOrEqual(width);
      } else {
        expect(last.left + last.width).toBeCloseTo(width);
      }
    }
  });

  it("reports a height that covers every row", () => {
    const last = layout.tiles[layout.tiles.length - 1];

    expect(layout.height).toBeCloseTo(last.top + last.height);
  });

  it("returns an empty layout before the container is measured", () => {
    expect(layoutGrid(mediaItems, 0, 240)).toEqual({ tiles: [], height: 0 });
    expect(layoutGrid([], 1024, 240)).toEqual({ tiles: [], height: 0 });
  });

  it("counts the justified rows", () => {
    expect(countRows(layout)).toBe(rows.size);
    expect(countRows({ tiles: [], height: 0 })).toBe(0);
  });

  it("reveals rows as a stable prefix", () => {
    const first = sliceRows(layout, 1);
    const second = sliceRows(layout, 2);

    expect(first.tiles.length).toBeGreaterThan(0);
    expect(second.tiles.length).toBeGreaterThan(first.tiles.length);
    // Appending a row leaves every frame above it exactly where it was.
    expect(second.tiles.slice(0, first.tiles.length)).toEqual(first.tiles);
    expect(first.height).toBeLessThan(second.height);
  });

  it("slices to nothing, to a prefix, and to the whole wall", () => {
    expect(sliceRows(layout, 0)).toEqual({ tiles: [], height: 0 });
    expect(sliceRows(layout, rows.size)).toBe(layout);
    expect(sliceRows(layout, rows.size + 5)).toBe(layout);
  });
});
