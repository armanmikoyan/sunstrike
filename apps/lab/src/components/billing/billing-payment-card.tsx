import { ArrowRightIcon as ArrowRight, CreditCardIcon as CreditCard } from "@phosphor-icons/react/ssr";
import { IconBox } from "@/ui/icon-box";
import { BILLING_COPY } from "./constants";

export function BillingPaymentCard() {
  return (
    <div className="rounded-xl border border-white/8 bg-surface p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <IconBox>
            <CreditCard weight="bold" className="size-3.5" strokeWidth={1.8} />
          </IconBox>
          <div>
            <p className="text-xs font-medium">{BILLING_COPY.payment.title}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{BILLING_COPY.payment.description}</p>
          </div>
        </div>
        <span className="text-xs text-muted-foreground">{BILLING_COPY.payment.network}</span>
      </div>
      <div className="mt-4 rounded-lg border border-white/6 bg-surface-inset p-3">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded bg-white text-xs font-semibold text-[#1a1f71]">
            {BILLING_COPY.payment.badge}
          </span>
          <div>
            <p className="font-mono text-xs">{BILLING_COPY.payment.card}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{BILLING_COPY.payment.expiry}</p>
          </div>
        </div>
      </div>
      <button
        type="button"
        className="mt-3 flex w-full items-center justify-between text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        {BILLING_COPY.payment.manage}
        <ArrowRight weight="bold" className="size-2.5" />
      </button>
    </div>
  );
}
