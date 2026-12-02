import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { testMediaItems } from "@/test/fixtures";
import { Favorites } from ".";
import { FavoritesSkeleton } from "./favorites-skeleton";

describe("favorites", () => {
  it("sends an empty page to explore with the heart explained", () => {
    render(<Favorites items={[]} />);

    expect(screen.getByText("No favorites yet")).toBeInTheDocument();
    expect(
      screen.getByText("Go to Explore, tap the heart on a frame, and it will wait here so you can recreate it later."),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Browse Explore" })).toHaveAttribute("href", "/explore");
  });

  it("renders saved frames when there are favorites", () => {
    render(<Favorites items={testMediaItems.slice(0, 3)} />);

    expect(screen.getAllByRole("article")).toHaveLength(3);
    expect(screen.queryByText("No favorites yet")).not.toBeInTheDocument();
  });

  it("renders the shared media skeleton while loading", () => {
    const { container } = render(<FavoritesSkeleton />);
    const grid = container.querySelector(".grid.animate-pulse");

    expect(screen.getByRole("heading", { level: 1, name: "Favorites" })).toBeInTheDocument();
    expect(grid).not.toBeNull();
    expect(grid).toHaveAttribute("aria-hidden", "true");
    expect(grid!.children).toHaveLength(12);
  });
});
