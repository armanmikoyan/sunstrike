import { MediaGridSkeleton } from "@/components/media-grid-skeleton";
import { PageShell } from "@/ui/page-shell";

export function FavoritesSkeleton() {
  return (
    <PageShell aria-hidden="true" className="animate-pulse">
      <div className="flex flex-col justify-between gap-5 border-b border-border pb-6 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <span className="mb-2 block h-[18px] w-18 rounded bg-surface-raised" />
          <span className="block h-8 w-28 rounded bg-white/6 sm:h-[42px]" />
          <span className="mt-2.5 block h-[23px] w-72 max-w-full rounded bg-surface-raised" />
        </div>
        <span className="h-9 w-24 shrink-0 rounded-lg bg-white/6" />
      </div>

      <MediaGridSkeleton className="mt-6" />
    </PageShell>
  );
}
