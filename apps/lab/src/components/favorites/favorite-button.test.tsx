import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const setFavoriteMock = vi.hoisted(() => vi.fn());

vi.mock("./actions", () => ({ setFavorite: setFavoriteMock }));

import { FavoriteButton } from "./favorite-button";

const ASSET = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";

describe("favorite button", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    setFavoriteMock.mockResolvedValue({ ok: true });
  });

  it("likes an asset optimistically", async () => {
    const user = userEvent.setup();
    render(<FavoriteButton assetId={ASSET} favorite={false} />);

    const button = screen.getByRole("button", { name: "Add to favorites" });
    await user.click(button);

    expect(setFavoriteMock).toHaveBeenCalledWith(ASSET, true);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Remove from favorites" })).toBeInTheDocument();
  });

  it("rolls back when the toggle fails", async () => {
    const user = userEvent.setup();
    setFavoriteMock.mockResolvedValue({ ok: false, message: "Asset not found." });
    render(<FavoriteButton assetId={ASSET} favorite={false} />);

    await user.click(screen.getByRole("button", { name: "Add to favorites" }));

    expect(await screen.findByRole("button", { name: "Add to favorites" })).toHaveAttribute("aria-pressed", "false");
  });
});
