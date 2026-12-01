import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { testMediaItems } from "@/test/fixtures";
import { Assets } from ".";
import { AssetsSkeleton } from "./assets-skeleton";

const assetItems = testMediaItems.slice(0, 6);
const visibleTiles = () => screen.getAllByRole("img");

describe("assets", () => {
  it("lists every asset and narrows the grid to one kind", async () => {
    render(<Assets assets={assetItems} />);

    expect(visibleTiles()).toHaveLength(assetItems.length);

    await userEvent.click(screen.getByRole("tab", { name: "Video" }));

    expect(visibleTiles()).toHaveLength(assetItems.filter((asset) => asset.kind === "video").length);
  });

  it("opens the file picker from the upload control", async () => {
    const { container } = render(<Assets assets={assetItems} />);
    const input = container.querySelector('input[type="file"]');
    const click = vi.spyOn(input as HTMLInputElement, "click");

    await userEvent.click(screen.getByRole("button", { name: "Upload" }));

    expect(click).toHaveBeenCalledTimes(1);
  });

  it("renders a matching loading skeleton", () => {
    expect(render(<AssetsSkeleton />).container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });
});
