import { Link } from "@/components/link";
import { DownloadSimpleIcon as Download } from "@phosphor-icons/react/ssr";
import { PaneHeader } from "@/components/pane-header";
import { Button } from "@/ui/button";
import { BILLING_COPY } from "./constants";
import type { UsageTransaction } from "./types";
import { UsageTransactionRow } from "./usage-transaction-row";

export function UsagePane({ transactions = [] }: { transactions?: UsageTransaction[] }) {
  return (
    <div>
      <PaneHeader
        title={BILLING_COPY.usage.title}
        description={BILLING_COPY.usage.description}
        action={
          <Button variant="quiet" className="shrink-0 border-transparent">
            <Download weight="bold" className="size-3" />
            {BILLING_COPY.receipts.download}
          </Button>
        }
      />

      <div className="p-5">
        <div className="min-w-0 overflow-hidden rounded-xl bg-surface-inset">
          {transactions.length === 0 ? (
            <p className="px-4 py-6 text-center text-xs text-muted-foreground">{BILLING_COPY.usage.empty}</p>
          ) : (
            <div className="divide-y divide-border">
              {transactions.map((transaction) => (
                <UsageTransactionRow key={transaction.id} transaction={transaction} />
              ))}
            </div>
          )}
          <div className="border-t border-border p-3 text-center">
            <Link href="/help" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              {BILLING_COPY.receipts.history}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
