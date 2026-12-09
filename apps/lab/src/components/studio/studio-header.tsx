import { Link } from "@/components/link";
import { ArrowLeftIcon as ArrowLeft } from "@phosphor-icons/react/ssr";
import { Button } from "@/ui/button";
import { cn } from "cn";
import { STUDIO_COPY, STUDIO_LABELS } from "./constants";
import type { StudioHeaderProps } from "./types";

export function StudioHeader({ mode, task = null, taskTabs = [], onTaskChange }: StudioHeaderProps) {
  return (
    <div className="flex h-12 shrink-0 items-center gap-3 border-b border-border px-3 sm:px-4">
      <div className="flex min-w-0 items-center gap-2.5">
        <Button
          asChild
          variant="ghost"
          size="icon-sm"
          className="text-muted-foreground hover:bg-surface-hover hover:text-foreground"
        >
          <Link href="/" aria-label={STUDIO_COPY.header.backHome}>
            <ArrowLeft weight="bold" className="size-3.5" />
          </Link>
        </Button>
        <span className="hidden h-4 w-px bg-border sm:inline" />
        <span className="hidden shrink-0 whitespace-nowrap text-xs font-medium sm:inline">{STUDIO_LABELS[mode]}</span>
        {taskTabs.length > 0 ? (
          <div className="ml-0.5 flex min-w-0 items-center gap-0.5 overflow-x-auto rounded-lg border border-white/6 bg-surface-raised p-0.5 sm:ml-1">
            {taskTabs.map((tab) => (
              <button
                key={tab.task}
                type="button"
                disabled={!tab.enabled}
                aria-pressed={task === tab.task}
                onClick={() => onTaskChange?.(tab.task)}
                className={cn(
                  "flex h-6 shrink-0 items-center rounded-md px-1.5 text-[0.6875rem] font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:bg-white/6 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-muted-foreground sm:px-2.5 sm:text-xs",
                  task === tab.task && "bg-white/8 text-foreground",
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
