import { Link } from "@/components/link";
import { CoinsIcon as Coins } from "@phosphor-icons/react/ssr";
import { Button } from "@/ui/button";
import { BILLING_COPY } from "./constants";

export function BillingLowBalanceCard() {
  return (
    <div className="flex flex-col rounded-xl border border-white/8 glass-card p-4">
      <Coins weight="bold" className="size-3.5 text-muted-foreground" />
      <p className="mt-3 text-xs font-medium">{BILLING_COPY.low.title}</p>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{BILLING_COPY.low.description}</p>
      <Button
        asChild
        variant="outline"
        className="mt-3 h-8 w-full rounded-lg border-white/10 bg-transparent hover:bg-surface-hover"
      >
        <Link href="/pricing">{BILLING_COPY.low.action}</Link>
      </Button>
    </div>
  );
}
