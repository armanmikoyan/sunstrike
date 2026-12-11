import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Link } from "@/components/link";
import { cn } from "cn";
import { Button } from "@/ui/button";
import type { SectionMoreProps } from "./types";

/**
 * A quiet action pinned to the bottom of a media grid.
 */
export function SectionMore({ href, label, className }: SectionMoreProps) {
  return (
    <div className={cn("pointer-events-none absolute inset-0", className)}>
      <div className="relative flex h-full items-end justify-center px-4 pb-0">
        <Button
          asChild
          variant="line"
          size="cta"
          className="pointer-events-auto translate-y-5 min-w-44 gap-2 border-0 px-5 text-base bg-brand/10 text-brand backdrop-blur-lg hover:bg-brand/20 hover:text-brand"
        >
          <Link href={href}>
            {label}
            <ArrowUpRight
              weight="bold"
              aria-hidden
              className="size-4 text-brand/70 transition-colors group-hover/button:text-brand"
            />
          </Link>
        </Button>
      </div>
    </div>
  );
}
