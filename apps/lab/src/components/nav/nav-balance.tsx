import { Link } from "@/components/link";
import { Coins, Plus } from "@phosphor-icons/react/ssr";
import { formatUSD } from "@/components/pricing/utils";

export function NavBalance({ balance = 0 }: { balance?: number }) {
  return (
    <Link
      href="/settings/billing"
      className="group flex h-8 items-center gap-2 rounded-lg border border-white/8 bg-surface-raised px-2 transition-colors hover:border-white/20 hover:bg-surface-hover"
    >
      <Coins weight="bold" className="hidden size-3.5 text-muted-foreground sm:block" />
      <span className="tabular-nums font-normal text-[0.8125rem]">{formatUSD(balance)}</span>
      <span className="hidden text-xs text-muted-foreground lg:inline">balance</span>
      <span className="mx-0.5 hidden h-3.5 w-px bg-white/10 sm:block" />
      <Plus
        weight="bold"
        className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground lg:size-3"
      />
    </Link>
  );
}
