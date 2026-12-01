import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { testMediaItems, testNotifications } from "@/test/fixtures";
import { TopNav } from ".";
import { MEGA_MENUS } from "./constants";
import type { SerializedMegaMenu } from "./types";
import { TooltipProvider } from "@/ui/tooltip";
import { markNotificationReadMock, routerMock } from "~/vitest.setup";

function renderTopNav(onOpenMenu = vi.fn()) {
  const utils = render(
    <TooltipProvider>
      <TopNav onOpenMenu={onOpenMenu} balance={10.54} notifications={testNotifications} />
    </TooltipProvider>,
  );
  return { ...utils, onOpenMenu };
}

const search = () => screen.getByRole("searchbox", { name: "Search the studio" });
const clearButton = () => screen.queryByRole("button", { name: "Clear search" });

describe("top nav", () => {
  it("is the brand entry point", () => {
    renderTopNav();
    expect(screen.getByRole("link", { name: "Wildscape.ai home" })).toHaveAttribute("href", "/");
  });

  it("exposes the creative tool menus on desktop", () => {
    renderTopNav();
    for (const label of ["Image", "Video", "Audio"]) {
      expect(screen.getByRole("link", { name: label })).toBeInTheDocument();
    }
  });

  it("opens the info panel for a tool on hover", () => {
    renderTopNav();
    const image = screen.getByRole("link", { name: "Image" });
    fireEvent.mouseEnter(image.parentElement as HTMLElement);

    expect(screen.getByRole("link", { name: /Text to image/ })).toBeInTheDocument();
  });

  it("renders the preview stills from the hydrated menus", () => {
    const menus: SerializedMegaMenu[] = MEGA_MENUS.map((menu) => ({
      ...menu,
      features: menu.features.map(({ name, description, href }) => ({ name, description, href, icon: "image" })),
      previews: [testMediaItems[0]],
    }));

    render(
      <TooltipProvider>
        <TopNav onOpenMenu={vi.fn()} menus={menus} />
      </TooltipProvider>,
    );
    fireEvent.mouseEnter(screen.getByRole("link", { name: "Image" }).parentElement as HTMLElement);

    expect(screen.getAllByRole("link", { name: /Motion Clip 01/ })).toHaveLength(1);
  });

  it("cross-fades to the next menu in place, one menu at a time", () => {
    renderTopNav();
    fireEvent.mouseEnter(screen.getByRole("link", { name: "Image" }).parentElement as HTMLElement);
    expect(screen.getByRole("link", { name: /Text to image/ })).toBeInTheDocument();

    fireEvent.mouseEnter(screen.getByRole("link", { name: "Video" }).parentElement as HTMLElement);

    expect(screen.getByRole("link", { name: /Text to video/ })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Text to image/ })).not.toBeInTheDocument();
  });

  it("hands the mobile menu button back to the shell", async () => {
    const { onOpenMenu } = renderTopNav();
    await userEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    expect(onOpenMenu).toHaveBeenCalledTimes(1);
  });

  it("keeps the balance in the bar and opens billing", () => {
    renderTopNav();
    const pill = screen.getByRole("link", { name: /balance/i });
    expect(pill).toHaveAttribute("href", "/settings/billing");
    expect(pill).toHaveTextContent("$10.54");
  });
});

describe("nav search", () => {
  it("shows the hotkey hint while empty", () => {
    renderTopNav();
    expect(screen.getByText("Ctrl K")).toBeInTheDocument();
    expect(clearButton()).not.toBeInTheDocument();
  });

  it("swaps the hotkey hint for a clear button once there is text", async () => {
    renderTopNav();
    await userEvent.type(search(), "neon");

    expect(screen.queryByText("Ctrl K")).not.toBeInTheDocument();
    expect(clearButton()).toBeInTheDocument();
  });

  it("clears the field and keeps focus", async () => {
    renderTopNav();
    await userEvent.type(search(), "neon alley");
    await userEvent.click(clearButton()!);

    expect(search()).toHaveValue("");
    expect(search()).toHaveFocus();
    expect(screen.getByText("Ctrl K")).toBeInTheDocument();
  });

  it("clears on escape", async () => {
    renderTopNav();
    await userEvent.type(search(), "neon");
    await userEvent.keyboard("{Escape}");

    expect(search()).toHaveValue("");
    expect(search()).not.toHaveFocus();
  });

  it("submits the query to the explore page", async () => {
    renderTopNav();
    await userEvent.type(search(), "  neon alley  ");
    await userEvent.keyboard("{Enter}");

    expect(routerMock.push).toHaveBeenCalledWith("/explore?q=neon%20alley");
  });

  it("goes to explore when submitted empty", async () => {
    renderTopNav();
    await userEvent.click(search());
    await userEvent.keyboard("{Enter}");

    expect(routerMock.push).toHaveBeenCalledWith("/explore");
  });

  it("focuses the field from the keyboard shortcut", () => {
    renderTopNav();
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(search()).toHaveFocus();
  });

  it("reacts to cmd+k as well", () => {
    renderTopNav();
    fireEvent.keyDown(window, { key: "K", metaKey: true });
    expect(search()).toHaveFocus();
  });
});

describe("notifications", () => {
  it("opens a panel listing generation notifications and marks one read on select", async () => {
    renderTopNav();
    await userEvent.click(screen.getByRole("button", { name: "Notifications" }));

    const panel = await screen.findByRole("menu");
    expect(within(panel).getAllByText("Generation ready").length).toBeGreaterThan(0);
    const items = within(panel).getAllByRole("menuitem", {
      name: /Generation (ready|failed)/i,
    });
    for (const item of items) {
      expect(item).toHaveAttribute("href", "/library");
    }

    await userEvent.click(items[0]);
    expect(markNotificationReadMock).toHaveBeenCalledWith("ntf_1");
  });

  it("shows an empty message when there are no notifications", async () => {
    render(
      <TooltipProvider>
        <TopNav onOpenMenu={vi.fn()} balance={0} notifications={[]} />
      </TooltipProvider>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Notifications" }));

    expect(await screen.findByText("You're all caught up.")).toBeInTheDocument();
  });
});
