import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { testMediaItems } from "@/test/fixtures";

const loadMediaPageMock = vi.hoisted(() => vi.fn());

vi.mock("@/lib/media/actions", () => ({ loadMediaPage: loadMediaPageMock }));

import { Assets } from ".";
import { AssetsSkeleton } from "./assets-skeleton";

const assetItems = testMediaItems.slice(0, 6);
const visibleTiles = () => screen.getAllByRole("img");

const OriginalObserver = globalThis.IntersectionObserver;

class InViewObserver {
  constructor(callback: IntersectionObserverCallback) {
    callback([{ isIntersecting: true } as IntersectionObserverEntry], this as unknown as IntersectionObserver);
  }

  observe() {}
  disconnect() {}
  unobserve() {}
  takeRecords() {
    return [];
  }
}

describe("assets", () => {
  beforeEach(() => {
    loadMediaPageMock.mockReset();
  });

  afterEach(() => {
    globalThis.IntersectionObserver = OriginalObserver;
  });

  it("lists every asset", () => {
    render(<Assets assets={assetItems} />);

    expect(visibleTiles()).toHaveLength(assetItems.length);
  });

  it("appends older assets when the grid reaches the end", async () => {
    const older = testMediaItems[10]!;
    loadMediaPageMock.mockResolvedValue({ ok: true, items: [older], nextCursor: null });
    globalThis.IntersectionObserver = InViewObserver as never;

    render(<Assets assets={assetItems} initialCursor="cursor-1" />);

    await waitFor(() => expect(screen.getByRole("img", { name: older.title })).toBeInTheDocument());
    expect(loadMediaPageMock).toHaveBeenCalledWith({ cursor: "cursor-1" });
    expect(visibleTiles()).toHaveLength(assetItems.length + 1);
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

  it("keeps the kind badge hidden until the media is ready", () => {
    const asset = assetItems.find((item) => item.kind === "image")!;
    const { container } = render(<Assets assets={[asset]} />);

    expect(container.querySelector("[data-media-skeleton]")).toBeNull();
    expect(screen.queryByRole("img", { name: "Image" })).not.toBeInTheDocument();

    fireEvent.load(screen.getByRole("img", { name: asset.title }));

    expect(screen.getByRole("img", { name: "Image" })).toBeInTheDocument();
  });

  it("keeps an asset loaded after leaving and returning to its filter", async () => {
    const origins = assetItems.map((asset, index) => ({
      ...asset,
      origin: index % 2 === 0 ? ("generated" as const) : ("uploaded" as const),
    }));
    const asset = origins.find((item) => item.origin === "generated")!;
    const label = asset.kind === "video" ? "Video" : "Image";

    render(<Assets assets={origins} />);
    fireEvent.load(screen.getByRole("img", { name: asset.title }));

    const card = screen.getByRole("img", { name: asset.title }).closest(".group")!;
    expect(within(card as HTMLElement).getByRole("img", { name: label })).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: /^Uploaded/ }));
    expect(screen.queryByRole("img", { name: asset.title })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: /^Generated/ }));
    const restored = screen.getByRole("img", { name: asset.title }).closest(".group")!;
    expect(within(restored as HTMLElement).getByRole("img", { name: label })).toBeInTheDocument();
  });

  it("keeps an asset loaded after the page unmounts and remounts", () => {
    const asset = assetItems.find((item) => item.kind === "image")!;
    const first = render(<Assets assets={[asset]} />);

    fireEvent.load(screen.getByRole("img", { name: asset.title }));
    expect(screen.getByRole("img", { name: "Image" })).toBeInTheDocument();

    first.unmount();
    render(<Assets assets={[asset]} />);

    expect(screen.getByRole("img", { name: "Image" })).toBeInTheDocument();
  });

  it("reveals the kind badge when the media cannot load", () => {
    const asset = assetItems.find((item) => item.kind === "image")!;

    render(<Assets assets={[asset]} />);
    fireEvent.error(screen.getByRole("img", { name: asset.title }));

    expect(screen.getByRole("img", { name: "Image" })).toBeInTheDocument();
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
    const wall = container.querySelector("[data-assets-skeleton]");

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
    for (const image of screen.getAllByRole("img")) fireEvent.load(image);

    expect(screen.getByText("Trending now")).toBeInTheDocument();
    expect(screen.getAllByRole("img", { name: "Video" })).toHaveLength(3);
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
