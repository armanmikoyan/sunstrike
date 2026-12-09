import { CoinsIcon as Coins } from "@phosphor-icons/react/ssr";
import { formatUSD } from "@/components/pricing/utils";
import { BILLING_COPY } from "./constants";

export function BillingBalanceCard({ balance = 0, loading = false }: { balance?: number; loading?: boolean }) {
  if (loading) {
    return (
      <div aria-hidden="true" className="skeleton-pulse rounded-xl border border-white/10 bg-surface p-4">
        <div className="flex items-center justify-between">
          <span className="block h-3 w-24 rounded bg-surface-raised" />
          <span className="block h-3 w-10 rounded bg-surface-raised" />
        </div>
        <span className="mt-4 block h-8 w-28 rounded bg-white/6" />
        <div className="mt-3 flex items-center justify-between">
          <span className="block h-3 w-8 rounded bg-surface-raised" />
          <span className="block h-3 w-16 rounded bg-surface-raised" />
        </div>
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-black/30">
          <div className="h-full w-[37%] rounded-full bg-foreground/20" />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/10 bg-surface p-4">
      <div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Coins weight="bold" className="size-3 text-muted-foreground" />
            {BILLING_COPY.balance.label}
          </span>
          <span className="font-mono text-xs text-muted-foreground">{BILLING_COPY.balance.tag}</span>
        </div>
        <span className="tabular-nums font-normal mt-4 block text-[2rem] leading-none tracking-[-0.03em]">
          {formatUSD(balance)}
        </span>
        <div className="mt-3 flex items-center justify-between text-xs">
          <span className="text-muted-foreground">{BILLING_COPY.balance.currency}</span>
          <span className="text-muted-foreground">{BILLING_COPY.balance.note}</span>
        </div>
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-black/30">
          <div className="h-full w-[37%] rounded-full bg-foreground/80" />
        </div>
      </div>
    </div>
  );
}
