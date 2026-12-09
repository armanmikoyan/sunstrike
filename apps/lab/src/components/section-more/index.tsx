import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Link } from "@/components/link";
import { cn } from "cn";
import { Button } from "@/ui/button";
import type { SectionMoreProps } from "./types";

/**
 * A quiet action pinned to the bottom of a media grid. The last fifth of the
 * grid sits behind a solid page-coloured floor, so tile edges dissolve into the
 * section, with a soft gradient handing over above it.
 */
export function SectionMore({ href, label, className }: SectionMoreProps) {
  return (
    <div className={cn("pointer-events-none absolute inset-0", className)}>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[4%] bg-background" />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-[4%] h-36 bg-linear-to-t from-background via-background/45 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-[4%] h-56 bg-[radial-gradient(ellipse_55%_100%_at_50%_100%,var(--background)_0%,transparent_78%)]"
      />

      <div className="relative flex h-full items-end justify-center px-4 pb-8">
        <Button
          asChild
          variant="line"
          size="cta"
          className="pointer-events-auto min-w-44 gap-2 px-5 text-base border-brand/25 bg-brand/10 text-brand backdrop-blur-lg hover:border-brand/40 hover:bg-brand/20 hover:text-brand dark:border-brand/25 dark:bg-brand/10 dark:hover:border-brand/40 dark:hover:bg-brand/20"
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
