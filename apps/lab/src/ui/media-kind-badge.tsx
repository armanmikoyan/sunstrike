import { Waveform as AudioLines, FilmStrip as Film, Image as ImageIcon } from "@phosphor-icons/react/ssr";
import { cn } from "cn";
import type { MediaKind } from "@/components/media-card/types";

type MediaKindBadgeProps = {
  kind: MediaKind;
  label?: string;
  time?: string;
  iconOnly?: boolean;
  className?: string;
};

const KIND_LABEL: Record<MediaKind, string> = {
  video: "Video",
  image: "Image",
  audio: "Audio",
};

export function MediaKindBadge({ kind, label, time, iconOnly = false, className }: MediaKindBadgeProps) {
  const iconClass = iconOnly ? "size-2.5" : "size-3.5 shrink-0";
  const icon =
    kind === "video" ? (
      <Film weight="bold" className={iconClass} />
    ) : kind === "audio" ? (
      <AudioLines weight="bold" className={iconClass} />
    ) : (
      <ImageIcon weight="bold" className={iconClass} />
    );

  if (iconOnly) {
    return (
      <span className={cn("grid size-4 place-items-center rounded bg-black/35 text-white/80 backdrop-blur", className)}>
        {icon}
      </span>
    );
  }

  return (
    <span
      className={cn(
        "flex items-center gap-1.5 rounded-md border border-white/15 bg-black/45 px-2 py-1 text-xs leading-4 text-white/85 backdrop-blur-md",
        className,
      )}
    >
      {icon}
      {label ?? KIND_LABEL[kind]}
      {time ? <span className="font-mono text-white/65">{time}</span> : null}
    </span>
  );
}
