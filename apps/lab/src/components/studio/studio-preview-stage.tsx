"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { MediaPoster } from "@/components/media-poster";
import { cn } from "cn";
import { STUDIO_PREVIEW_SIZES } from "./constants";
import { StudioAudioWave } from "./studio-audio-wave";
import { StudioPreviewEmpty } from "./studio-preview-empty";
import { StudioPreviewPlayback } from "./studio-preview-playback";
import type { StudioScopedProps, StudioState, StudioTake } from "./types";

type StudioPreviewMediaProps = {
  studio: StudioState;
  item: StudioTake | null;
};

function StudioPreviewMedia({ studio, item }: StudioPreviewMediaProps) {
  const isAudio = studio.isAudio || item?.kind === "audio";
  const isVideo = item?.kind === "video" && !isAudio;
  const mediaSrc = item && "src" in item ? item.src : null;
  const showVolume = isAudio || (isVideo && studio.audio);
  const reduceMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLMediaElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const media = mediaRef.current;
    if (!media || !isVideo || reduceMotion) return;

    const result = media.play() as Promise<void> | undefined;
    if (result) void result.catch(() => {});
  }, [isVideo, reduceMotion]);

  function togglePlay() {
    const media = mediaRef.current;
    if (!media) return;

    if (media.paused) {
      const result = media.play() as Promise<void> | undefined;
      if (result) void result.catch(() => {});
      return;
    }

    media.pause();
  }

  function toggleMute() {
    const media = mediaRef.current;
    const next = !muted;

    setMuted(next);
    if (media) media.muted = next;
  }

  function seek(seconds: number) {
    const media = mediaRef.current;
    if (!media) return;

    media.currentTime = seconds;
    setCurrentTime(seconds);
  }

  function fullscreen() {
    const frame = frameRef.current;
    if (!frame) return;

    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
      return;
    }

    const result = frame.requestFullscreen?.();
    if (result) void result.catch(() => {});
  }

  const mediaAvailable = Boolean(mediaSrc) && !failed && (isVideo || isAudio);

  return (
    <div
      ref={frameRef}
      className={cn(
        "relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-secondary shadow-[0_1.875rem_6.25rem_-2.5rem_rgba(0,0,0,0.9)]",
      )}
    >
      {item ? (
        <>
          <MediaPoster
            key={`poster-${item.id}`}
            item={item}
            sizes={STUDIO_PREVIEW_SIZES}
            priority
            className="object-contain"
          />
          {isVideo && mediaSrc && !failed ? (
            <video
              ref={(node) => {
                mediaRef.current = node;
              }}
              src={mediaSrc}
              muted={muted}
              loop
              playsInline
              disablePictureInPicture
              preload="auto"
              onClick={togglePlay}
              onLoadedData={() => setReady(true)}
              onLoadedMetadata={(event) => {
                const value = event.currentTarget.duration;
                setDuration(Number.isFinite(value) ? value : 0);
              }}
              onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => setFailed(true)}
              className={cn(
                "absolute inset-0 size-full cursor-pointer object-contain transition-opacity duration-300 motion-reduce:transition-none",
                ready ? "opacity-100" : "opacity-0",
              )}
            >
              <track kind="captions" />
            </video>
          ) : null}
          {isAudio && mediaSrc && !failed ? (
            <audio
              ref={(node) => {
                mediaRef.current = node;
              }}
              src={mediaSrc}
              muted={muted}
              preload="metadata"
              onLoadedMetadata={(event) => {
                const value = event.currentTarget.duration;
                setDuration(Number.isFinite(value) ? value : 0);
              }}
              onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => setFailed(true)}
              className="hidden"
            >
              <track kind="captions" />
            </audio>
          ) : null}
          {isAudio ? (
            <div className="absolute inset-0 flex items-center justify-center px-8 sm:px-12">
              <StudioAudioWave className="w-full max-w-140 opacity-80" />
            </div>
          ) : null}
          {mediaAvailable ? (
            <StudioPreviewPlayback
              playing={playing}
              muted={muted}
              currentTime={currentTime}
              duration={duration}
              durationLabel={studio.durationLabel}
              showVolume={showVolume}
              onTogglePlay={togglePlay}
              onToggleMute={toggleMute}
              onSeek={seek}
              onFullscreen={fullscreen}
            />
          ) : null}
        </>
      ) : (
        <StudioPreviewEmpty mode={studio.mode} task={studio.task} taskLabel={studio.taskLabel} />
      )}
    </div>
  );
}

export function StudioPreviewStage({ studio }: StudioScopedProps) {
  const item = studio.activeRender?.output ?? studio.active;

  return <StudioPreviewMedia key={item?.id ?? "empty"} studio={studio} item={item} />;
}
