import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { routerMock } from "~/vitest.setup";

const setFavoriteMock = vi.hoisted(() => vi.fn());
const authMock = vi.hoisted(() => ({ signedIn: true }));

vi.mock("./actions", () => ({ setFavorite: setFavoriteMock }));
vi.mock("@/components/auth/hooks", () => ({
  useSessionUser: () => ({
    user: authMock.signedIn ? { id: "user-1", email: "test@example.com" } : null,
    loading: false,
  }),
  useLoginHref: () => "/login",
}));

import { FavoriteButton } from "./favorite-button";

const ASSET = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";

describe("favorite button", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    authMock.signedIn = true;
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

  it("sends a signed-out visitor to login", async () => {
    authMock.signedIn = false;
    const user = userEvent.setup();
    render(<FavoriteButton assetId={ASSET} favorite={false} />);

    await user.click(screen.getByRole("button", { name: "Add to favorites" }));

    expect(routerMock.push).toHaveBeenCalledWith("/login");
    expect(setFavoriteMock).not.toHaveBeenCalled();
  });

  it("notifies the parent on the optimistic change and on rollback", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    setFavoriteMock.mockResolvedValue({ ok: false, message: "Asset not found." });
    render(<FavoriteButton assetId={ASSET} favorite={false} onChange={onChange} />);

    await user.click(screen.getByRole("button", { name: "Add to favorites" }));

    expect(onChange).toHaveBeenNthCalledWith(1, true);
    await waitFor(() => expect(onChange).toHaveBeenNthCalledWith(2, false));
  });

  it("rolls back when the toggle fails", async () => {
    const user = userEvent.setup();
    setFavoriteMock.mockResolvedValue({ ok: false, message: "Asset not found." });
    render(<FavoriteButton assetId={ASSET} favorite={false} />);

    await user.click(screen.getByRole("button", { name: "Add to favorites" }));

    expect(await screen.findByRole("button", { name: "Add to favorites" })).toHaveAttribute("aria-pressed", "false");
  });
});
