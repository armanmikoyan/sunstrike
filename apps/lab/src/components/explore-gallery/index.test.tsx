import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { testMediaItems } from "@/test/fixtures";
import { ExploreGallery } from ".";

let onIntersect: IntersectionObserverCallback | null = null;
const OriginalObserver = globalThis.IntersectionObserver;

class FakeObserver {
  constructor(callback: IntersectionObserverCallback) {
    onIntersect = callback;
  }
  observe() {}
  disconnect() {}
}

afterEach(() => {
  onIntersect = null;
  globalThis.IntersectionObserver = OriginalObserver;
});

const frames = () => screen.getAllByRole("article");
const counter = () => screen.getByText(/\d+ frames?/);
const tileGeometry = () =>
  frames().map((article) => {
    const tile = article.parentElement!;

    return [tile.style.left, tile.style.top, tile.style.width, tile.style.height];
  });

describe("explore gallery", () => {
  it("renders the first rows with the whole catalogue counted", () => {
    render(<ExploreGallery items={testMediaItems} />);
    expect(frames().length).toBeGreaterThan(0);
    expect(frames().length).toBeLessThan(testMediaItems.length);
    expect(counter()).toHaveTextContent(`${testMediaItems.length} frames`);
  });

  it("filters by kind", async () => {
    render(<ExploreGallery items={testMediaItems} />);
    await userEvent.click(screen.getByRole("tab", { name: "Video" }));

    expect(counter()).toHaveTextContent(/· video/);
    expect(frames().length).toBeGreaterThan(0);
  });

  it("searches titles, prompts and models", async () => {
    render(<ExploreGallery items={testMediaItems} />);
    await userEvent.type(screen.getByPlaceholderText("Search"), "Chronolab Motion");

    expect(frames().length).toBeGreaterThan(0);
    expect(frames().length).toBeLessThan(testMediaItems.length);
  });

  it("shows an empty state when the filters exclude everything", async () => {
    render(<ExploreGallery items={testMediaItems} />);
    await userEvent.type(screen.getByPlaceholderText("Search"), "nothing-matches-this");

    expect(screen.queryAllByRole("article")).toHaveLength(0);
    expect(screen.getByText("No frames found")).toBeInTheDocument();
  });

  it("places every frame inside a full-width wall", () => {
    render(<ExploreGallery items={testMediaItems} />);
    const card = screen.getAllByRole("article")[0];
    const tile = card.parentElement!;
    const wall = tile.parentElement!;

    expect(wall).toHaveClass("relative", "w-full");
    expect(tile).toHaveClass("absolute");
    expect(tile.style.width).not.toBe("");
    expect(tile.style.height).not.toBe("");
    expect(tile.style.left).not.toBe("");
    expect(tile.style.top).not.toBe("");
    expect(card.firstElementChild as HTMLElement).toHaveClass("h-full");
  });

  it("adds rows without moving the frames already shown", () => {
    globalThis.IntersectionObserver = FakeObserver as never;
    const many = Array.from({ length: 4 }, (_, copy) =>
      testMediaItems.map((item) => ({ ...item, id: `${copy}-${item.id}` })),
    ).flat();

    render(<ExploreGallery items={many} />);
    const before = tileGeometry();

    expect(before.length).toBeGreaterThan(0);

    act(() => {
      onIntersect?.([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
    });

    const after = tileGeometry();

    expect(after.length).toBeGreaterThan(before.length);
    // A new page appends rows: every frame above keeps its exact placement.
    expect(after.slice(0, before.length)).toEqual(before);
  });
});
