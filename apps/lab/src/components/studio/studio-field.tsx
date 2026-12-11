import type { StudioFieldProps } from "./types";

export function StudioField({ label, icon, children }: StudioFieldProps) {
  return (
    <div className="mt-5">
      <p className="flex items-center gap-1.5 text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
        {icon}
        {label}
      </p>
      {children}
    </div>
  );
}
