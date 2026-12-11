"use client";

import { Link } from "@/components/link";
import { CheckIcon as Check, CaretDownIcon as ChevronDown } from "@phosphor-icons/react/ssr";
import { Button } from "@/ui/button";
import { cn } from "cn";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/ui/dropdown-menu";
import { ModelLogo } from "@/components/model/model-logo";
import { ModelOption } from "@/components/model";
import { formatRate } from "@/components/studio/utils";
import { COMPOSER_COPY } from "./constants";
import type { ComposerProps } from "./types";

export function ComposerModelMenu({
  composer: { mode, modelLabel, selectedModel, setModel, activeModels },
}: ComposerProps) {
  const modelCopy = COMPOSER_COPY.modelLabels[mode];

  return (
    <div className="min-w-0 shrink-0">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="lg"
            className="max-w-43 gap-1.5 font-medium text-foreground/80 hover:bg-surface-hover hover:text-foreground"
          >
            <ModelLogo vendor={selectedModel?.vendor ?? null} />
            <span className="min-w-0 truncate" title={modelLabel}>
              {modelLabel}
            </span>
            <ChevronDown weight="bold" className="size-3 shrink-0 text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-71.5 p-1">
          <DropdownMenuLabel className="flex items-center justify-between">{modelCopy}</DropdownMenuLabel>
          {activeModels.map((item) => {
            const selected = selectedModel?.id === item.id;

            return (
              <DropdownMenuItem
                key={item.id}
                onSelect={() => setModel(item.id)}
                className={cn("gap-2 rounded-xl px-2.5 py-2", selected && "bg-surface-hover text-foreground")}
              >
                <ModelOption vendor={item.vendor} name={item.displayName} price={formatRate(item)} markSize="lg" />
                <Check
                  weight="bold"
                  className={cn(
                    "ml-auto size-4 shrink-0 text-brand transition-opacity",
                    selected ? "opacity-100" : "opacity-0",
                  )}
                />
              </DropdownMenuItem>
            );
          })}
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild className="text-muted-foreground">
            <Link href="/pricing">{COMPOSER_COPY.compareModels}</Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
