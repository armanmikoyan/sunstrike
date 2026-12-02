const CARD_SLOTS = [0, 1, 2, 3] as const;
const ROW_SLOTS = [0, 1, 2, 3, 4] as const;

export function BillingSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="flex items-center justify-between gap-4 border-b border-white/6 px-5 py-4">
        <div className="space-y-1.5">
          <span className="block h-4 w-20 rounded bg-white/6" />
          <span className="block h-3 w-56 rounded bg-surface-raised" />
        </div>
        <span className="h-8 w-24 rounded-lg bg-white/6" />
      </div>

      <div className="p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
          {CARD_SLOTS.map((slot) => (
            <div
              key={slot}
              className="flex h-36 flex-col justify-between rounded-xl border border-white/8 bg-surface p-4"
            >
              <span className="block h-3 w-24 rounded bg-surface-raised" />
              <span className="block h-7 w-24 rounded bg-white/6" />
              <span className="block h-3 w-32 rounded bg-surface-raised" />
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/6 pt-4">
          <span className="block h-3 w-64 rounded bg-surface-raised" />
          <span className="block h-3 w-20 rounded bg-surface-raised" />
        </div>
      </div>
    </div>
  );
}

export function UsageSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="flex items-center justify-between gap-4 border-b border-white/6 px-5 py-4">
        <div className="space-y-1.5">
          <span className="block h-4 w-24 rounded bg-white/6" />
          <span className="block h-3 w-52 rounded bg-surface-raised" />
        </div>
        <span className="h-8 w-28 rounded-lg border border-white/8 bg-surface-raised" />
      </div>

      <div className="p-5">
        <div className="divide-y divide-white/5.5 rounded-xl border border-white/8 bg-surface">
          {ROW_SLOTS.map((slot) => (
            <div key={slot} className="flex items-center justify-between gap-4 px-4 py-3.5">
              <div className="space-y-1.5">
                <span className="block h-3.5 w-36 rounded bg-white/6" />
                <span className="block h-3 w-48 rounded bg-surface-raised" />
              </div>
              <div className="flex items-center gap-3">
                <span className="block h-3.5 w-14 rounded bg-white/6" />
                <span className="block h-5 w-16 rounded-md bg-surface-raised" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
