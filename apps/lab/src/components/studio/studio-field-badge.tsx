import { cn } from "cn";
import { STUDIO_COPY } from "./constants";

export function StudioFieldBadge({
  required,
  missing = false,
  className,
}: {
  required: boolean;
  missing?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "rounded-md px-1.5 py-0.5 text-[0.625rem] font-medium uppercase tracking-[0.12em]",
        missing ? "bg-destructive/15 text-destructive" : "bg-surface-inset text-muted-foreground",
        className,
      )}
    >
      {required ? STUDIO_COPY.controls.required : STUDIO_COPY.controls.optional}
    </span>
  );
}
