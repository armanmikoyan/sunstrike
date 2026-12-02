import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { testMediaItems } from "@/test/fixtures";
import { Assets } from ".";
import { AssetsSkeleton } from "./assets-skeleton";

const assetItems = testMediaItems.slice(0, 6);
const visibleTiles = () => screen.getAllByRole("img");

describe("assets", () => {
  it("lists every asset", () => {
    render(<Assets assets={assetItems} />);

    expect(visibleTiles()).toHaveLength(assetItems.length);
  });

  it("narrows the grid to generated or uploaded assets", async () => {
    const origins = assetItems.map((asset, index) => ({
      ...asset,
      origin: index % 2 === 0 ? ("generated" as const) : ("uploaded" as const),
    }));

    render(<Assets assets={origins} />);
    await userEvent.click(screen.getByRole("button", { name: /^Generated/ }));

    expect(visibleTiles()).toHaveLength(origins.filter((asset) => asset.origin === "generated").length);
  });

  it("opens the file picker from the upload control", async () => {
    const { container } = render(<Assets assets={assetItems} />);
    const input = container.querySelector('input[type="file"]');
    const click = vi.spyOn(input as HTMLInputElement, "click");

    await userEvent.click(screen.getByRole("button", { name: "Upload" }));

    expect(click).toHaveBeenCalledTimes(1);
  });

  it("renders a matching loading skeleton", () => {
    const { container } = render(<AssetsSkeleton />);
    const wall = container.querySelector("div.animate-pulse");

    expect(screen.getByRole("heading", { level: 1, name: "Assets" })).toBeInTheDocument();
    expect(screen.queryByText("Library")).not.toBeInTheDocument();
    expect(wall).toHaveAttribute("aria-hidden", "true");
  });

  it("points an empty assets page at upload and generation", () => {
    const trending = testMediaItems.filter((item) => item.kind === "video").slice(0, 3);
    render(<Assets assets={[]} trending={trending} />);

    expect(screen.getByText("No assets yet")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Generate a video/ })).toHaveAttribute("href", "/create/video");
    expect(screen.getByRole("link", { name: /Generate an image/ })).toHaveAttribute("href", "/create/image");
    expect(screen.getByText("Trending now")).toBeInTheDocument();
    expect(screen.getAllByRole("link").filter((link) => link.getAttribute("href")?.includes("prompt="))).toHaveLength(
      3,
    );
    expect(screen.getByRole("button", { name: "Upload" })).toBeInTheDocument();
  });

  it("offers a way back when a filter hides every asset", async () => {
    render(<Assets assets={assetItems.map((asset) => ({ ...asset, origin: "generated" as const }))} />);

    await userEvent.click(screen.getByRole("button", { name: /^Uploaded/ }));

    expect(screen.getByText("No assets in this filter")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Show all assets" }));

    expect(screen.getAllByRole("img").length).toBeGreaterThan(0);
  });
});
