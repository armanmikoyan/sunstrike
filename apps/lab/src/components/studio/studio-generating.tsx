"use client";

import { motion, useReducedMotion } from "motion/react";
import { Sparkle } from "@phosphor-icons/react/ssr";
import { cn } from "cn";
import { STUDIO_COPY } from "./constants";
import type { GenerationMode, StudioScopedProps } from "./types";

const AURORA: Record<GenerationMode, [string, string, string]> = {
  video: ["rgba(99,102,241,0.26)", "rgba(56,189,248,0.18)", "rgba(168,85,247,0.2)"],
  image: ["rgba(45,212,191,0.22)", "rgba(59,130,246,0.2)", "rgba(168,85,247,0.16)"],
  audio: ["rgba(244,114,182,0.22)", "rgba(168,85,247,0.2)", "rgba(251,146,60,0.16)"],
};

function Blob({
  color,
  className,
  animate,
  duration,
}: {
  color: string;
  className: string;
  animate: boolean;
  duration: number;
}) {
  return (
    <motion.span
      aria-hidden
      className={cn("absolute rounded-full blur-3xl", className)}
      style={{ background: `radial-gradient(circle, ${color}, transparent 68%)` }}
      animate={
        animate
          ? {
              x: ["0%", "16%", "-8%", "0%"],
              y: ["0%", "10%", "-7%", "0%"],
              scale: [1, 1.14, 0.94, 1],
            }
          : undefined
      }
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export function StudioGenerating({ studio }: StudioScopedProps) {
  const render = studio.activeRender;
  const mode = studio.mode;
  const status = render?.status ?? "submitting";
  const reduceMotion = useReducedMotion() ?? false;
  const animate = !reduceMotion;
  const title =
    status === "submitting" ? STUDIO_COPY.preview.generating.submitting : STUDIO_COPY.preview.generating[mode];
  const [first, second, third] = AURORA[mode];

  return (
    <div
      aria-live="polite"
      className="relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-[#09090b] shadow-[0_1.875rem_6.25rem_-2.5rem_rgba(0,0,0,0.9)]"
    >
      <div aria-hidden className="absolute inset-0">
        <Blob color={first} className="-left-[18%] -top-[32%] size-[78%]" animate={animate} duration={11} />
        <Blob color={second} className="-right-[22%] top-[8%] size-[72%]" animate={animate} duration={14} />
        <Blob color={third} className="-bottom-[34%] left-[12%] size-[82%]" animate={animate} duration={12.5} />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,transparent_18%,rgba(0,0,0,0.58)_100%)]"
      />

      <div className="relative flex size-full flex-col items-center justify-center px-6 text-center">
        <motion.span
          className="grid size-12 place-items-center rounded-full border border-white/12 bg-white/[0.055] shadow-[0_0_42px_-10px_rgba(255,255,255,0.35)] backdrop-blur-md"
          animate={animate ? { scale: [1, 1.06, 1], rotate: [0, 5, -5, 0] } : undefined}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sparkle weight="fill" className="size-5 text-white/90" />
        </motion.span>

        <motion.p
          className="mt-4 text-sm font-medium"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(255,255,255,0.38), rgba(255,255,255,0.96), rgba(255,255,255,0.38))",
            backgroundSize: "220% 100%",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
          animate={animate ? { backgroundPosition: ["200% 0%", "-200% 0%"] } : undefined}
          transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
        >
          {title}
        </motion.p>

        <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-muted-foreground">
          {STUDIO_COPY.preview.generating.body}
        </p>
      </div>
    </div>
  );
}
