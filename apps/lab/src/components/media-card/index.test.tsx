import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { testMediaItems } from "@/test/fixtures";
import { MediaCard } from ".";

const item = testMediaItems.find((entry) => entry.kind === "image")!;

describe("media card", () => {
  it("keeps the card to one skeleton until the media is ready", () => {
    const { container } = render(<MediaCard item={item} />);

    expect(container.querySelector("[data-media-skeleton]")).not.toBeNull();
    expect(screen.queryByText(item.title)).not.toBeInTheDocument();

    fireEvent.load(screen.getByRole("img", { name: item.title }));

    expect(container.querySelector("[data-media-skeleton]")).toBeNull();
    expect(screen.getByText(item.title)).toBeInTheDocument();
  });

  it("reveals the card when the media fails", () => {
    const { container } = render(<MediaCard item={item} />);

    fireEvent.error(screen.getByRole("img", { name: item.title }));

    expect(container.querySelector("[data-media-skeleton]")).toBeNull();
    expect(screen.getByText(item.title)).toBeInTheDocument();
  });
});
