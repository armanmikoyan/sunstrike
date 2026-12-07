"use client";

import {
  ArrowsOut as Maximize,
  Pause,
  Play,
  SpeakerHigh as Volume2,
  SpeakerSlash as VolumeX,
} from "@phosphor-icons/react/ssr";
import { STUDIO_COPY } from "./constants";

function formatClock(seconds: number) {
  const total = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(total / 60);
  const rest = total % 60;

  return `${minutes}:${String(rest).padStart(2, "0")}`;
}

type StudioPreviewPlaybackProps = {
  playing: boolean;
  muted: boolean;
  currentTime: number;
  duration: number;
  durationLabel: string;
  showVolume: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onSeek: (seconds: number) => void;
  onFullscreen: () => void;
};

export function StudioPreviewPlayback({
  playing,
  muted,
  currentTime,
  duration,
  durationLabel,
  showVolume,
  onTogglePlay,
  onToggleMute,
  onSeek,
  onFullscreen,
}: StudioPreviewPlaybackProps) {
  const max = duration > 0 ? duration : 0;

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-linear-to-t from-black/85 via-black/25 to-transparent px-2 pb-2 pt-12">
      <div className="pointer-events-auto flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/55 px-2 py-1.5 text-white backdrop-blur-md">
        <button
          type="button"
          onClick={onTogglePlay}
          title={playing ? STUDIO_COPY.preview.pause : STUDIO_COPY.preview.play}
          aria-label={playing ? STUDIO_COPY.preview.pause : STUDIO_COPY.preview.play}
          className="grid size-7 place-items-center rounded-md text-white/75 transition-colors hover:bg-white/10 hover:text-white"
        >
          {playing ? (
            <Pause weight="bold" className="size-3 fill-current" />
          ) : (
            <Play weight="bold" className="size-3 fill-current" />
          )}
        </button>
        {showVolume ? (
          <button
            type="button"
            onClick={onToggleMute}
            title={muted ? STUDIO_COPY.preview.unmute : STUDIO_COPY.preview.mute}
            aria-label={muted ? STUDIO_COPY.preview.unmute : STUDIO_COPY.preview.mute}
            aria-pressed={muted}
            className="grid size-7 place-items-center rounded-md text-white/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            {muted ? <VolumeX weight="bold" className="size-3" /> : <Volume2 weight="bold" className="size-3" />}
          </button>
        ) : null}
        <span className="w-8 shrink-0 text-right font-mono text-[0.625rem] text-white/65">
          {formatClock(currentTime)}
        </span>
        <input
          type="range"
          min={0}
          max={max || 0}
          step="0.01"
          value={Math.min(currentTime, max)}
          disabled={max <= 0}
          onChange={(event) => onSeek(Number(event.target.value))}
          aria-label={STUDIO_COPY.preview.seek}
          className="h-1 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-white/20 accent-white disabled:cursor-default"
        />
        <span className="shrink-0 font-mono text-[0.625rem] text-white/65">
          {max > 0 ? formatClock(max) : durationLabel}
        </span>
        <button
          type="button"
          onClick={onFullscreen}
          title={STUDIO_COPY.preview.fullscreen}
          aria-label={STUDIO_COPY.preview.fullscreen}
          className="grid size-7 place-items-center rounded-md text-white/75 transition-colors hover:bg-white/10 hover:text-white"
        >
          <Maximize weight="bold" className="size-3" />
        </button>
      </div>
    </div>
  );
}
