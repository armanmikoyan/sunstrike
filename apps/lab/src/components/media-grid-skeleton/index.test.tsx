import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MediaGridSkeleton } from ".";

describe("media grid skeleton", () => {
  it("renders the same uniform, hidden grid on every media list", () => {
    const { container } = render(<MediaGridSkeleton className="mt-3" />);
    const grid = container.firstElementChild!;
    const tiles = [...grid.children];

    expect(grid).toHaveAttribute("aria-hidden", "true");
    expect(grid).toHaveClass("grid", "grid-cols-3", "gap-3", "sm:grid-cols-4", "lg:grid-cols-6", "mt-3");
    expect(tiles).toHaveLength(12);
    expect(tiles.every((tile) => tile.classList.contains("aspect-video"))).toBe(true);
  });
});
