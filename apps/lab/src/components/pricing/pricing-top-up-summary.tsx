import { PRICING_COPY } from "./constants";

export function PricingTopUpSummary() {
  return (
    <div>
      <p className="text-xs font-medium">{PRICING_COPY.topUps.custom.name}</p>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{PRICING_COPY.topUps.custom.description}</p>
      <p className="mt-3 text-xs text-muted-foreground">{PRICING_COPY.topUps.custom.minMax}</p>
    </div>
  );
}
