const NOTIFICATION_SLOTS = [0, 1, 2, 3] as const;

export function SettingsAccountSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="border-b border-white/6 px-5 py-4">
        <span className="block h-4 w-20 rounded bg-white/6" />
        <span className="mt-1.5 block h-3 w-56 rounded bg-surface-raised" />
      </div>

      <div className="space-y-4 p-5">
        <div>
          <span className="block h-3 w-12 rounded bg-white/5" />
          <span className="mt-1.5 block h-9 w-full rounded-lg border border-white/8 bg-surface" />
          <span className="mt-1.5 block h-3 w-48 rounded bg-surface-raised" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <span className="block h-3 w-14 rounded bg-white/5" />
            <span className="mt-1.5 block h-9 w-full rounded-lg border border-white/8 bg-surface" />
          </div>
          <div>
            <span className="block h-3 w-20 rounded bg-white/5" />
            <span className="mt-1.5 block h-9 w-full rounded-lg border border-white/8 bg-surface" />
          </div>
        </div>

        <div className="flex justify-end border-t border-white/6 pt-4">
          <span className="h-9 w-28 rounded-lg bg-white/6" />
        </div>
      </div>
    </div>
  );
}

export function SettingsNotificationsSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="border-b border-white/6 px-5 py-4">
        <span className="block h-4 w-28 rounded bg-white/6" />
        <span className="mt-1.5 block h-3 w-60 rounded bg-surface-raised" />
      </div>

      <div className="p-5">
        <div className="divide-y divide-white/6 rounded-xl border border-white/7">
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
