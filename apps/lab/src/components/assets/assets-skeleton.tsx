const ASSET_SLOTS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const;

export function AssetsSkeleton() {
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-400 animate-pulse px-4 py-6 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <span className="block h-3 w-16 rounded bg-white/4" />
          <span className="block h-6 w-24 rounded bg-white/6" />
          <span className="block h-3.5 w-72 rounded bg-white/4" />
        </div>
        <span className="h-9 w-26 rounded-lg bg-white/6" />
      </div>

      <div className="mt-5 flex items-center gap-3 rounded-xl border border-dashed border-white/11 bg-white/1.5 px-4 py-3.5">
        <span className="size-8 shrink-0 rounded-lg border border-white/8 bg-white/3" />
        <div className="space-y-1.5">
          <span className="block h-3 w-40 rounded bg-white/5" />
          <span className="block h-3 w-56 rounded bg-white/3" />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <div className="flex h-8 w-52 items-center gap-1 rounded-lg border border-white/7 bg-white/1.5 p-0.5">
          <span className="h-full flex-1 rounded-md bg-white/6" />
          <span className="h-full flex-1 rounded-md" />
          <span className="h-full flex-1 rounded-md" />
        </div>
        <span className="h-3 w-14 rounded bg-white/4" />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {ASSET_SLOTS.map((slot) => (
          <div key={slot} className="aspect-square rounded-xl border border-white/7 bg-secondary" />
        ))}
      </div>
    </div>
  );
}
