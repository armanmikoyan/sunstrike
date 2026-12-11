import { cn } from "cn";
import type { PageHeaderProps } from "./types";

export function PageHeader({ eyebrow, title, description, action, className }: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-5 border-b border-border pb-6 sm:flex-row sm:items-end",
        className,
      )}
    >
      <div>
        {eyebrow ? <div className="mb-2 text-xs text-muted-foreground">{eyebrow}</div> : null}
        <h1 className="text-[2rem] font-medium leading-[1.05] tracking-[-0.04em] text-brand sm:text-[2.5rem]">
          {title}
        </h1>
        {description ? (
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
