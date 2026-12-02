import { cn } from "cn";
import { MODEL_MARK_LOGO_CLASSES, MODEL_MARK_SIZES } from "./constants";
import { ModelLogo } from "./model-logo";
import type { ModelMarkProps } from "./types";

export function ModelMark({ vendor, size = "md", className }: ModelMarkProps) {
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center bg-white/5 shadow-[inset_0_2px_3px_0_rgba(255,255,255,0.03)]",
        MODEL_MARK_SIZES[size],
        className,
      )}
    >
      <ModelLogo vendor={vendor} className={MODEL_MARK_LOGO_CLASSES[size]} />
    </span>
  );
}
