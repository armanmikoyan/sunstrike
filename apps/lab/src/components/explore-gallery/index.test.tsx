import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { testMediaItems } from "@/test/fixtures";
import { ExploreGallery } from ".";
import { EXPLORE_PAGE_SIZE } from "./constants";

const frames = () => screen.getAllByRole("article");
const counter = () => screen.getByText(/\d+ frames?/);

describe("explore gallery", () => {
  it("renders the first page with the whole catalogue counted", () => {
    render(<ExploreGallery items={testMediaItems} />);
    expect(frames().length).toBe(EXPLORE_PAGE_SIZE);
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
});
