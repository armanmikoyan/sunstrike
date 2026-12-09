import { Link } from "@/components/link";
import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Button } from "@/ui/button";
import type { MegaMenuIntroProps } from "./types";

export function MegaMenuIntro({ menu, onClose }: MegaMenuIntroProps) {
  return (
    <div className="flex flex-col border-b border-white/7 p-5">
      <div>
        <div className="mb-3 text-xs text-muted-foreground">{menu.eyebrow}</div>
        <h2 className="text-[1.375rem] font-medium leading-[1.15] tracking-[-0.03em]">{menu.title}</h2>
        <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted-foreground">{menu.description}</p>
      </div>
      <Button
        asChild
        variant="outline"
        className="mt-4 w-fit rounded-lg border-white/10 bg-surface-raised hover:border-white/20 hover:bg-surface-hover hover:text-foreground"
      >
        <Link href={menu.href} onClick={onClose}>
          {menu.cta}
          <ArrowUpRight weight="bold" className="size-3.5" />
        </Link>
      </Button>
    </div>
  );
}
