const STAT_SLOTS = [0, 1, 2] as const;
const CARD_SLOTS = [0, 1, 2, 3, 4, 5, 6, 7] as const;

export function LibrarySkeleton() {
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-400 animate-pulse px-4 py-6 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <span className="block h-3 w-18 rounded bg-white/4" />
          <span className="block h-6 w-28 rounded bg-white/6" />
          <span className="block h-3.5 w-64 rounded bg-white/4" />
        </div>
        <span className="h-9 w-36 rounded-lg bg-white/6" />
      </div>

      <div className="mt-5 grid grid-cols-3 gap-x-6 sm:max-w-md">
        {STAT_SLOTS.map((slot) => (
          <div key={slot} className="space-y-1.5">
            <span className="block h-3 w-14 rounded bg-white/4" />
            <span className="block h-4.5 w-10 rounded bg-white/6" />
          </div>
        ))}
      </div>

      <div className="mt-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex h-8 w-52 items-center gap-1 rounded-lg border border-white/7 bg-white/1.5 p-0.5">
            <span className="h-full flex-1 rounded-md bg-white/6" />
            <span className="h-full flex-1 rounded-md" />
            <span className="h-full flex-1 rounded-md" />
          </div>
          <span className="h-8 w-full rounded-lg border border-white/7 bg-white/1.5 sm:w-55" />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 md:grid-cols-3 xl:grid-cols-4">
          {CARD_SLOTS.map((slot) => (
            <div key={slot} className="aspect-3/4 rounded-xl border border-white/7 bg-secondary" />
          ))}
        </div>
      </div>
    </div>
  );
}
