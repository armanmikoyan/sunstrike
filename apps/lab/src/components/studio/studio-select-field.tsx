"use client";

import { Check, ChevronDown } from "lucide-react";
import { Button } from "@/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/ui/dropdown-menu";
import { StudioField } from "./studio-field";
import type { StudioSelectFieldProps } from "./types";

export function StudioSelectField({ label, value, options, onChange }: StudioSelectFieldProps) {
  const selected = options.find((option) => option.value === value) ?? options[0];

  return (
    <StudioField label={label}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="lg"
            className="mt-2 w-full justify-between border border-white/8 bg-surface font-normal hover:bg-surface-hover"
          >
            <span className="flex min-w-0 items-center gap-2">
              {selected?.icon}
              <span className="truncate">{selected?.label}</span>
            </span>
            <ChevronDown className="size-3.5 text-muted-foreground/80" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="p-1">
          <DropdownMenuRadioGroup value={value} onValueChange={onChange}>
            {options.map((option) => (
              <DropdownMenuRadioItem
                key={option.value}
                value={option.value}
                className="group/model gap-2 rounded-xl py-0.5 pl-2 pr-2"
              >
                {option.row ?? (
                  <>
                    {option.icon ? <span className="shrink-0">{option.icon}</span> : null}
                    <span className="flex min-w-0 flex-1 flex-col items-start gap-1">
                      <span className="w-full truncate font-medium text-foreground">{option.label}</span>
                      {option.hint ? (
                        <span className="rounded-sm bg-white/5 px-1 py-0.5 tabular-nums text-muted-foreground">
                          {option.hint}
                        </span>
                      ) : null}
                    </span>
                  </>
                )}
                <Check className="ml-auto size-4 shrink-0 text-brand opacity-0 transition-opacity group-data-[state=checked]/model:opacity-100" />
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </StudioField>
  );
}
