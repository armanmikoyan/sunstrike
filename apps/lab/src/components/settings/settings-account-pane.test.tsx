import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { testUser } from "@/test/fixtures";
import { SettingsAccountPane } from "./settings-account-pane";
import { SettingsAccountSkeleton, SettingsNotificationsSkeleton } from "./settings-skeleton";

describe("account pane", () => {
  it("shows the saved email and confirms a save", async () => {
    render(<SettingsAccountPane user={testUser} />);

    expect(screen.getByLabelText("Email")).toHaveValue(testUser.email);

    await userEvent.click(screen.getByRole("button", { name: "Save changes" }));

    expect(screen.getByRole("button", { name: "Saved" })).toBeInTheDocument();
  });

  it("renders placeholders when no user session is loaded", () => {
    render(<SettingsAccountPane user={null} />);

    expect(screen.getByLabelText("Email")).toHaveValue("");
    expect(screen.getAllByText("—")).toHaveLength(2);
  });

  it("renders matching loading skeletons for account and notifications", () => {
    expect(render(<SettingsAccountSkeleton />).container.firstElementChild).toHaveAttribute("aria-hidden", "true");
    expect(render(<SettingsNotificationsSkeleton />).container.firstElementChild).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });
});
