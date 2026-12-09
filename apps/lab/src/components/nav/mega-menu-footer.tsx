import { Link } from "@/components/link";
import { ArrowRightIcon as ArrowRight } from "@phosphor-icons/react/ssr";
import { MEGA_MENU_COPY } from "./constants";
import type { MegaMenuFooterProps } from "./types";

export function MegaMenuFooter({ onClose }: MegaMenuFooterProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-white/7 bg-surface px-4 py-3">
      <p className="text-xs text-muted-foreground">{MEGA_MENU_COPY.priceNote}</p>
      <div className="flex items-center gap-4">
        <Link
          href="/explore"
          onClick={onClose}
          className="text-[0.8125rem] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          {MEGA_MENU_COPY.recentGenerations}
        </Link>
        <Link
          href="/pricing"
          onClick={onClose}
          className="flex items-center gap-1 text-[0.8125rem] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          {MEGA_MENU_COPY.payg}
          <ArrowRight weight="bold" className="size-3" />
        </Link>
      </div>
    </div>
  );
}
