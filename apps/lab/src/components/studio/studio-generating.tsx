"use client";

import { motion, useReducedMotion } from "motion/react";
import { SparkleIcon as Sparkle } from "@phosphor-icons/react/ssr";
import { STUDIO_COPY } from "./constants";
import type { StudioScopedProps } from "./types";

export function StudioGenerating({ studio }: StudioScopedProps) {
  const render = studio.activeRender;
  const mode = studio.mode;
  const status = render?.status ?? "submitting";
  const reduceMotion = useReducedMotion() ?? false;
  const animate = !reduceMotion;
  const title =
    status === "submitting" ? STUDIO_COPY.preview.generating.submitting : STUDIO_COPY.preview.generating[mode];

  return (
    <div
      aria-live="polite"
      className="relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-surface shadow-[0_1.875rem_6.25rem_-2.5rem_rgba(0,0,0,0.9)] xl:aspect-auto xl:h-full"
    >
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
