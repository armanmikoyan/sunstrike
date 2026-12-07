import { cn } from "cn";
import type { PricingIconProps } from "./types";

export function PricingIcon({ className, strokeWidth, weight = "regular" }: PricingIconProps) {
  const resolvedStrokeWidth = weight === "bold" ? Math.max(strokeWidth ?? 0, 2.4) : (strokeWidth ?? 1.8);

  return (
    <svg
      aria-hidden="true"
      className={cn("text-brand-secondary", className)}
      fill="none"
      height="1em"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={resolvedStrokeWidth}
      viewBox="0 0 24 24"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M6 3h12l4 6-10 13L2 9Z" />
      <path d="M11 3 8 9l4 13 4-13-3-6" />
      <path d="M2 9h20" />
    </svg>
  );
}
