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
        "rounded border px-1.5 py-0.5 text-[0.6875rem]",
        missing
          ? "border-white/12 text-destructive"
          : required
            ? "border-white/12 text-foreground/70"
            : "border-white/7 text-muted-foreground",
        className,
      )}
    >
      {required ? STUDIO_COPY.controls.required : STUDIO_COPY.controls.optional}
    </span>
  );
}
