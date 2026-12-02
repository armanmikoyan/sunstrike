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
    const account = render(<SettingsAccountSkeleton />);
    expect(account.getByRole("heading", { name: "Account" })).toBeInTheDocument();
    expect(account.getByText("Email")).toBeInTheDocument();
    expect(account.container.querySelector("[aria-hidden='true']")).not.toBeNull();

    const notifications = render(<SettingsNotificationsSkeleton />);
    expect(notifications.getByRole("heading", { name: "Notifications" })).toBeInTheDocument();
    expect(notifications.container.querySelector("[aria-hidden='true']")).not.toBeNull();
  });
});
