import { cn } from "cn";
import { PageShell } from "@/ui/page-shell";
import { EXPLORE_BOARD_CLASS, EXPLORE_BOARD_SLOTS } from "./constants";
import { ExploreHeader } from "./explore-header";

/**
 * The header is static and renders live. The toolbar owns the counts and the
 * filters, so the whole section waits, followed by the board.
 */
export function ExploreSkeleton() {
  return (
    <PageShell>
      <ExploreHeader />

      <div aria-hidden="true">
        <div className="relative -mx-5 px-5 py-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span className="h-9 w-52 rounded-lg border border-transparent bg-surface lg:h-8" />
            <span className="h-9 w-full rounded-lg border border-transparent bg-surface-inset sm:w-47.5 sm:flex-none lg:h-8" />
          </div>
        </div>

        <div className="pt-6">
          <div className="mb-3 flex h-4 items-center">
            <span className="h-3 w-16 rounded bg-surface-inset" />
          </div>

          <div
            className={EXPLORE_BOARD_CLASS}
            style={{ aspectRatio: "12 / 12", gridTemplateRows: "repeat(12, minmax(0, 1fr))" }}
          >
            {EXPLORE_BOARD_SLOTS.map((slot) => (
              <div key={slot} className={cn("skeleton-pulse rounded-xl bg-surface-raised", slot)} />
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
