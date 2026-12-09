"use client";

import { useRouter } from "next/navigation";
import { ArrowRightIcon as ArrowRight } from "@phosphor-icons/react/ssr";
import { usePrefetch } from "@/hooks/use-prefetch";
import { RollingNumber } from "@/motion/rolling-number";
import { Button } from "@/ui/button";
import { SegmentedTabs } from "@/ui/segmented-tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/ui/select";
import { PRICING_COPY, TOP_UP_MODES } from "./constants";
import { useTopUpEstimate } from "./hooks";
import type { PricingTopUpEstimateProps } from "./types";
import { formatUSDRate } from "./utils";
import { ModelLogo } from "@/components/model/model-logo";
import { ModelOption } from "@/components/model";
import { formatDuration, formatRate } from "@/components/studio/utils";

export function PricingTopUpEstimate({ videoModels, imageModels, amount }: PricingTopUpEstimateProps) {
  const router = useRouter();
  const prefetch = usePrefetch();
  const { mode, setMode, models, selectedModel, rate, capacity, unit, setSelectedSlug } = useTopUpEstimate({
    videoModels,
    imageModels,
    amount,
  });

  return (
    <div className="flex flex-col gap-4 border-t border-white/7 pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
      <div>
        <p className="text-sm font-medium">{PRICING_COPY.topUps.custom.calculatorTitle}</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          {PRICING_COPY.topUps.custom.calculatorDescription}
        </p>
      </div>

      <div className="rounded-lg border border-white/8 bg-surface-raised p-3">
        <SegmentedTabs
          value={mode}
          onValueChange={setMode}
          options={TOP_UP_MODES}
          ariaLabel={PRICING_COPY.topUps.custom.modeLabel}
          fullWidth
          className="w-full gap-0"
        />

        <label htmlFor="custom-top-up-model" className="mt-3 block text-xs text-muted-foreground">
          {PRICING_COPY.topUps.custom.modelLabel}
        </label>
        <Select value={selectedModel?.slug ?? ""} onValueChange={setSelectedSlug}>
          <SelectTrigger
            id="custom-top-up-model"
            className="mt-1.5 w-full border-white/10 bg-surface-raised text-foreground hover:border-white/20 focus-visible:border-white/20 focus-visible:ring-0 dark:bg-surface-raised dark:hover:bg-surface-hover"
          >
            <SelectValue>
              {selectedModel ? (
                <span className="flex min-w-0 items-center gap-2">
                  <ModelLogo vendor={selectedModel.vendor} />
                  <span className="truncate">{selectedModel.displayName}</span>
                </span>
              ) : null}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {models.map((model) => (
              <SelectItem key={model.slug} value={model.slug} className="gap-2 rounded-xl py-0.5 pl-2 pr-2">
                <ModelOption vendor={model.vendor} name={model.displayName} price={formatRate(model)} />
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="mt-3 border-t border-white/7 pt-3">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-xs text-muted-foreground">{PRICING_COPY.topUps.custom.estimateLabel}</p>
            <p className="text-[0.9375rem] font-medium leading-none tracking-[-0.02em] tabular-nums">
              <RollingNumber value={capacity} />
              <span className="ml-1 text-xs font-normal tracking-normal text-muted-foreground">{unit}</span>
            </p>
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">
            <span className="tabular-nums">{formatUSDRate(rate)}</span>{" "}
            {mode === "video"
              ? `${PRICING_COPY.rates.perSecond} · ${formatDuration(selectedModel?.example.units ?? 0)} ${PRICING_COPY.rates.each}`
              : PRICING_COPY.rates.perImage}
          </p>
        </div>
      </div>

      <Button
        type="button"
        size="cta"
        onClick={() => router.push("/settings/billing")}
        onPointerEnter={() => prefetch("/settings/billing")}
        onFocus={() => prefetch("/settings/billing")}
        className="w-full"
      >
        {PRICING_COPY.topUps.custom.topUp}{" "}
        <RollingNumber value={amount} useGrouping prefix={PRICING_COPY.topUps.currency} />
        <ArrowRight weight="bold" className="size-3.5" />
      </Button>
    </div>
  );
}
