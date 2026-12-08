import { PaneHeader } from "@/components/pane-header";
import { SETTINGS_COPY } from "./constants";
import { SettingsField } from "./settings-field";
import { SettingsSaveButton } from "./settings-save-button";

const NOTIFICATION_SLOTS = [0, 1, 2, 3] as const;

/** The pane header and field labels are static; only the saved values load. */
export function SettingsAccountSkeleton() {
  return (
    <div>
      <PaneHeader title={SETTINGS_COPY.account.title} description={SETTINGS_COPY.account.description} />

      <div className="space-y-4 p-5">
        <SettingsField
          label={SETTINGS_COPY.account.email}
          hint={SETTINGS_COPY.account.emailHint}
          htmlFor="account-email"
        >
          <span
            aria-hidden="true"
            className="mt-1.5 block h-9 w-full skeleton-pulse rounded-lg border border-white/8 bg-surface"
          />
        </SettingsField>

        <div className="grid gap-4 sm:grid-cols-2">
          <SettingsField label={SETTINGS_COPY.account.userId}>
            <span
              aria-hidden="true"
              className="mt-1.5 block h-9 w-full skeleton-pulse rounded-lg border border-white/8 bg-surface"
            />
          </SettingsField>
          <SettingsField label={SETTINGS_COPY.account.createdAt}>
            <span
              aria-hidden="true"
              className="mt-1.5 block h-9 w-full skeleton-pulse rounded-lg border border-white/8 bg-surface"
            />
          </SettingsField>
        </div>

        <div className="flex justify-end border-t border-white/6 pt-4">
          <SettingsSaveButton />
        </div>
      </div>
    </div>
  );
}

/** The pane header is static; only the notification rows load. */
export function SettingsNotificationsSkeleton() {
  return (
    <div>
      <PaneHeader title={SETTINGS_COPY.notifications.title} description={SETTINGS_COPY.notifications.description} />

      <div className="p-5">
        <div aria-hidden="true" className="skeleton-pulse divide-y divide-white/6 rounded-xl border border-white/7">
          {NOTIFICATION_SLOTS.map((slot) => (
            <div key={slot} className="flex items-start gap-3 px-4 py-3">
              <span className="mt-0.5 size-7 shrink-0 rounded-full bg-white/5" />
              <div className="min-w-0 flex-1 space-y-1.5">
                <span className="block h-3.5 w-32 rounded bg-white/6" />
                <span className="block h-3 w-44 rounded bg-surface-raised" />
                <span className="block h-3 w-24 rounded bg-surface-raised" />
              </div>
              <span className="h-3 w-12 shrink-0 rounded bg-surface-raised" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
