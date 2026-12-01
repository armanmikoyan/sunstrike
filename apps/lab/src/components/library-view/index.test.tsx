import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { testMediaItems } from "@/test/fixtures";
import { LibrarySkeleton } from "@/components/library/library-skeleton";
import { LibraryView } from ".";

const libraryCount = testMediaItems.length;
const cards = () => screen.getAllByRole("article");

describe("library view", () => {
  it("shows the recent work by default", () => {
    render(<LibraryView items={testMediaItems} />);
    expect(cards()).toHaveLength(libraryCount);
    expect(screen.getByText(testMediaItems[0].title)).toBeInTheDocument();
  });

  it("filters to videos", async () => {
    render(<LibraryView items={testMediaItems} />);
    await userEvent.click(screen.getByRole("tab", { name: "Video" }));
    const visible = cards();
    expect(visible.length).toBeLessThan(libraryCount);
    expect(screen.queryByText(/^Image$/, { selector: "span" })).not.toBeInTheDocument();
  });

  it("filters to images", async () => {
    render(<LibraryView items={testMediaItems} />);
    await userEvent.click(screen.getByRole("tab", { name: "Image" }));
    expect(cards().length).toBeGreaterThan(0);
    expect(screen.getByRole("tab", { name: "Image" })).toHaveAttribute("aria-selected", "true");
  });

  it("narrows by search text", async () => {
    render(<LibraryView items={testMediaItems} />);
    const search = screen.getByPlaceholderText("Search your library");
    await userEvent.type(search, testMediaItems[0].title);

    expect(cards().length).toBeLessThan(libraryCount);
    expect(cards().length).toBeGreaterThan(0);
  });

  it("shows an empty state when nothing matches", async () => {
    render(<LibraryView items={testMediaItems} />);
    await userEvent.type(screen.getByPlaceholderText("Search your library"), "zzzzzz-no-match");

    expect(screen.queryAllByRole("article")).toHaveLength(0);
    expect(screen.getByText("Nothing here yet")).toBeInTheDocument();
    expect(screen.getByText("Generate a frame or clear your search.")).toBeInTheDocument();
  });

  it("renders a matching loading skeleton for the library page", () => {
    expect(render(<LibrarySkeleton />).container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });
});
