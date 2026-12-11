import { cn } from "cn";

const BAR_COUNT = 64;

function barHeight(index: number) {
  const wave = Math.abs(Math.sin(index * 0.9) * 0.55 + Math.sin(index * 0.37) * 0.3 + Math.sin(index * 0.13) * 0.15);

  return Math.round(16 + wave * 84);
}

export function StudioAudioWave({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none flex h-24 items-center justify-center gap-[3px]", className)}>
      {Array.from({ length: BAR_COUNT }, (_, index) => (
        <span
          key={index}
          className="w-[3px] shrink-0 rounded-full bg-foreground/55"
          style={{ height: `${barHeight(index)}%` }}
        />
      ))}
    </div>
  );
}
