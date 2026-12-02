import { expect } from "@playwright/test";
import { openApp, test } from "./helpers";

test.describe("explore", () => {
  test("filters the feed", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await openApp(page, "/explore");

    const counter = page.getByText(/\d+ frames/).first();
    const before = await counter.textContent();

    // The counter only moves once the feed is hydrated; retry the typing so a
    // keystroke that lands during hydration is not lost.
    const search = page.locator("main").getByPlaceholder("Search");
    await expect(async () => {
      await search.fill("Mara Lune");
      await expect(counter).not.toHaveText(before ?? "");
    }).toPass({ timeout: 10000 });

    await page.locator("main").getByPlaceholder("Search").fill("nothing-matches-this");
    await expect(page.getByText("No frames found")).toBeVisible();
  });

  test("sorts by most liked", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await openApp(page, "/explore");

    const first = page.getByRole("article").first();
    const before = await first.textContent();

    await page.getByRole("button", { name: /Trending/ }).click();
    await page.getByRole("menuitem", { name: "Most liked" }).click();

    await expect(page.getByRole("article").first()).not.toHaveText(before ?? "");
  });
});
