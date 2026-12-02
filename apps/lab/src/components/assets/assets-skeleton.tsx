import { MediaGridSkeleton } from "@/components/media-grid-skeleton";
import { PageShell } from "@/ui/page-shell";

export function AssetsSkeleton() {
  return (
    <PageShell aria-hidden="true" className="animate-pulse">
      <div className="flex flex-col justify-between gap-5 border-b border-border pb-6 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <span className="mb-2 block h-[18px] w-16 rounded bg-surface-raised" />
          <span className="block h-8 w-24 rounded bg-white/6 sm:h-[42px]" />
          <span className="mt-2.5 block h-[23px] w-80 max-w-full rounded bg-surface-raised" />
        </div>
        <span className="h-9 w-24 shrink-0 rounded-lg bg-white/6" />
      </div>

      <div className="mt-5 flex items-center gap-3 rounded-xl border border-dashed border-white/11 bg-surface px-4 py-3.5">
        <span className="size-8 shrink-0 rounded-lg border border-white/8 bg-surface-raised" />
        <div>
          <span className="block h-[18px] w-40 rounded bg-white/5" />
          <span className="mt-0.5 block h-[18px] w-56 rounded bg-surface-raised" />
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-4 w-24 rounded bg-white/5" />
          <span className="h-5 w-6 rounded bg-surface-raised" />
        </div>
        <div className="flex h-9 w-52 items-center gap-1 rounded-lg border border-white/7 bg-surface p-0.5 lg:h-8">
          <span className="h-full flex-1 rounded-md bg-white/6" />
          <span className="h-full flex-1 rounded-md" />
          <span className="h-full flex-1 rounded-md" />
          <span className="h-full flex-1 rounded-md" />
        </div>
      </div>

      <MediaGridSkeleton className="mt-3" />
    </PageShell>
  );
}
