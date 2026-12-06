import { createHash, randomInt } from "node:crypto";
import type { ProviderJob } from "@/modules/generations";
import type { AspectRatio, OutputFile } from "@/modules/media";
import { FAKE_MEDIA } from "./constants";
import { renderSolidPng } from "./png";
import type { Rgb } from "./types";
import { renderColorVideo } from "./video";

/** What the media table's `aspect_ratio` check accepts; anything else stays null and width/height speak. */
const STORED_ASPECT_RATIOS = new Set<string>(["21:9", "16:9", "4:3", "4:5", "2:3", "1:1", "3:4", "9:16"]);

function even(value: number): number {
  return Math.max(2, Math.round(value / 2) * 2);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function parseAspect(ratio: string): { width: number; height: number } {
  const [width, height] = ratio.split(":").map((part) => Number.parseFloat(part));

  return width && height && Number.isFinite(width) && Number.isFinite(height)
    ? { width, height }
    : { width: 1, height: 1 };
}

function imageEdge(resolution: string): number {
  const thousands = /^([\d.]+)k$/i.exec(resolution.trim());

  if (thousands) return Math.round(Number.parseFloat(thousands[1]!) * 1024);

  const pixels = Number.parseInt(resolution, 10);

  return Number.isFinite(pixels) && pixels > 0 ? pixels : FAKE_MEDIA.imageDefaultEdge;
}

function videoEdge(resolution: string): number {
  const scanlines = /^(\d+)p$/i.exec(resolution.trim());
  const parsed = scanlines ? Number.parseInt(scanlines[1]!, 10) : Number.parseInt(resolution, 10);
  const height = Number.isFinite(parsed) && parsed > 0 ? parsed : FAKE_MEDIA.videoDefaultHeight;

  return clamp(height, 144, FAKE_MEDIA.videoMaxHeight);
}

/** A solid image sized so its longer edge is the requested resolution, capped for speed. */
export function imageSize(resolution: string, aspectRatio: string): { width: number; height: number } {
  const edge = Math.min(imageEdge(resolution), FAKE_MEDIA.imageMaxEdge);
  const aspect = parseAspect(aspectRatio);
  const width = aspect.width >= aspect.height ? edge : (edge * aspect.width) / aspect.height;
  const height = aspect.width >= aspect.height ? (edge * aspect.height) / aspect.width : edge;
  const scale = Math.min(1, FAKE_MEDIA.imageMaxEdge / Math.max(width, height));

  return {
    width: even(clamp(width * scale, FAKE_MEDIA.minDimension, FAKE_MEDIA.imageMaxEdge)),
    height: even(clamp(height * scale, FAKE_MEDIA.minDimension, FAKE_MEDIA.imageMaxEdge)),
  };
}

/** A clip sized by its scanline height, capped on both edges for a quick encode. */
export function videoSize(resolution: string, aspectRatio: string): { width: number; height: number } {
  const aspect = parseAspect(aspectRatio);
  const height = videoEdge(resolution);
  const width = (height * aspect.width) / aspect.height;
  const scale = Math.min(1, FAKE_MEDIA.videoMaxWidth / width, FAKE_MEDIA.videoMaxHeight / height);

  return {
    width: even(clamp(width * scale, FAKE_MEDIA.minDimension, FAKE_MEDIA.videoMaxWidth)),
    height: even(clamp(height * scale, FAKE_MEDIA.minDimension, FAKE_MEDIA.videoMaxHeight)),
  };
}

export function videoDurationMs(durationSeconds: number | null): number {
  const seconds = clamp(
    Math.round(durationSeconds ?? FAKE_MEDIA.videoDefaultDurationSeconds),
    1,
    FAKE_MEDIA.videoMaxDurationSeconds,
  );

  return seconds * 1000;
}

export function randomColor(): Rgb {
  const channel = () => randomInt(FAKE_MEDIA.colorMin, FAKE_MEDIA.colorMax + 1);

  return [channel(), channel(), channel()];
}

/** The same attached files always tint the same way, so a reference visibly drives the output. */
export function seededColor(seed: string): Rgb {
  const digest = createHash("sha256").update(seed).digest();
  const span = FAKE_MEDIA.colorMax - FAKE_MEDIA.colorMin + 1;
  const channel = (index: number) => FAKE_MEDIA.colorMin + (digest[index]! % span);

  return [channel(0), channel(1), channel(2)];
}

function storedAspect(aspectRatio: string): AspectRatio | null {
  return STORED_ASPECT_RATIOS.has(aspectRatio) ? (aspectRatio as AspectRatio) : null;
}

/** Render what the job asked for: a random-colored image, or a random-colored still clip. */
export async function renderFakeOutput(job: ProviderJob): Promise<OutputFile> {
  const { mode, resolution, aspectRatio, durationSeconds } = job.settings;
  const seed = job.inputs.map((input) => input.assetId).join(":");
  const color = seed ? seededColor(seed) : randomColor();
  const aspect = storedAspect(aspectRatio);

  if (mode === "video") {
    const { width, height } = videoSize(resolution, aspectRatio);
    const durationMs = videoDurationMs(durationSeconds);
    const video = await renderColorVideo({
      width,
      height,
      durationSeconds: durationMs / 1000,
      color,
      audio: job.settings.audio,
    });

    return {
      contentType: "video/mp4",
      body: video.body,
      width: video.width,
      height: video.height,
      durationMs: video.durationMs,
      aspectRatio: aspect,
    };
  }

  const { width, height } = imageSize(resolution, aspectRatio);

  return {
    contentType: "image/png",
    body: renderSolidPng(width, height, color),
    width,
    height,
    durationMs: null,
    aspectRatio: aspect,
  };
}
