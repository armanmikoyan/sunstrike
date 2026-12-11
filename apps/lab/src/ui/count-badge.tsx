import type { ComponentProps } from "react";
import { cn } from "cn";

export function CountBadge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn("rounded bg-surface-inset px-1.5 py-0.5 font-mono text-xs text-muted-foreground", className)}
      {...props}
    />
  );
}
