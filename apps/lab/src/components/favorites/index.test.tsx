import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { testMediaItems } from "@/test/fixtures";

const setFavoriteMock = vi.hoisted(() => vi.fn());

vi.mock("@/components/favorites/actions", () => ({ setFavorite: setFavoriteMock }));
vi.mock("@/components/auth/hooks", () => ({
  useSessionUser: () => ({ user: { id: "user-1", email: "test@example.com" }, loading: false }),
  useLoginHref: () => "/login",
}));

import { Favorites } from ".";
import { FavoritesSkeleton } from "./favorites-skeleton";

describe("favorites", () => {
  beforeEach(() => {
    setFavoriteMock.mockResolvedValue({ ok: true });
  });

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

  it("removes an unfavorited card without a refetch", async () => {
    render(<Favorites items={testMediaItems.slice(0, 2)} />);

    await userEvent.click(screen.getAllByRole("button", { name: "Remove from favorites" })[0]!);

    expect(screen.getAllByRole("article")).toHaveLength(1);
  });

  it("renders the shared media skeleton while loading", () => {
    const { container } = render(<FavoritesSkeleton />);
    const grid = container.querySelector("[data-media-grid-skeleton]");

    expect(screen.getByRole("heading", { level: 1, name: "Favorites" })).toBeInTheDocument();
    expect(grid).not.toBeNull();
    expect(grid).toHaveAttribute("aria-hidden", "true");
    expect(grid!.children).toHaveLength(12);
  });
});
