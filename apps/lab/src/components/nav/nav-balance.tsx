import { Link } from "@/components/link";
import { CoinsIcon as Coins, PlusIcon as Plus } from "@phosphor-icons/react/ssr";
import { formatUSD } from "@/components/pricing/utils";

export function NavBalance({ balance = 0 }: { balance?: number }) {
  return (
    <Link
      href="/settings/billing"
      className="group flex h-8 items-center gap-2 rounded-lg border border-transparent bg-surface-inset px-2 transition-colors hover:bg-surface-hover"
    >
      <Coins weight="bold" className="hidden size-3.5 text-muted-foreground sm:block" />
      <span className="w-[5.5rem] shrink-0 tabular-nums font-normal text-[0.8125rem]">{formatUSD(balance)}</span>
      <span className="hidden text-xs text-muted-foreground lg:inline">balance</span>
      <span className="mx-0.5 hidden h-3.5 w-px bg-surface-hover sm:block" />
      <Plus
        weight="bold"
        className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground lg:size-3"
      />
    </Link>
  );
}

export function NavBalanceSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex h-8 items-center gap-2 rounded-lg border border-transparent bg-surface-inset px-2"
    >
      <Coins weight="bold" className="hidden size-3.5 text-muted-foreground sm:block" />
      <span className="skeleton-pulse h-3 w-[5.5rem] shrink-0 rounded bg-surface-raised" />
      <span className="hidden text-xs text-muted-foreground lg:inline">balance</span>
      <span className="mx-0.5 hidden h-3.5 w-px bg-surface-hover sm:block" />
      <Plus weight="bold" className="size-3.5 shrink-0 text-muted-foreground lg:size-3" />
    </div>
  );
}
