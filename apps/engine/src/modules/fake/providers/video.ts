import { execFile } from "node:child_process";
import { logger } from "@/infra/logger";
import { FALLBACK_MP4_BASE64, FAKE_MEDIA } from "./constants";
import type { RenderedVideo, Rgb } from "./types";

const MAX_BUFFER_BYTES = 32 * 1024 * 1024;
const RENDER_TIMEOUT_MS = 20_000;

function hex(color: Rgb): string {
  return `0x${color.map((value) => value.toString(16).padStart(2, "0")).join("")}`;
}

function encode(args: string[]): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    execFile(
      "ffmpeg",
      args,
      { encoding: "buffer", maxBuffer: MAX_BUFFER_BYTES, timeout: RENDER_TIMEOUT_MS },
      (error, stdout) => {
        if (error) reject(error);
        else resolve(stdout);
      },
    );
  });
}

function fallback(): RenderedVideo {
  return {
    body: Buffer.from(FALLBACK_MP4_BASE64, "base64"),
    width: 160,
    height: 90,
    durationMs: 1000,
  };
}

/**
 * One solid-colored clip encoded with `ffmpeg` (a still frame, so it looks like
 * the requested color for its whole length). `audio` adds a silent AAC track so
 * the output matches a job that asked for sound. Without `ffmpeg`, a tiny
 * bundled clip is returned so the pipeline still has a playable file.
 */
export async function renderColorVideo(input: {
  width: number;
  height: number;
  durationSeconds: number;
  color: Rgb;
  audio: boolean;
}): Promise<RenderedVideo> {
  const { width, height, durationSeconds, color, audio } = input;
  const args = [
    "-hide_banner",
    "-loglevel",
    "error",
    "-y",
    "-f",
    "lavfi",
    "-i",
    `color=c=${hex(color)}:s=${width}x${height}:r=${FAKE_MEDIA.frameRate}`,
  ];

  if (audio) args.push("-f", "lavfi", "-i", "anullsrc=channel_layout=stereo:sample_rate=44100");

  args.push("-t", String(durationSeconds), "-map", "0:v:0");

  if (audio) args.push("-map", "1:a:0", "-c:a", "aac", "-b:a", "96k");
  else args.push("-an");

  args.push(
    "-c:v",
    "libx264",
    "-preset",
    "ultrafast",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "frag_keyframe+empty_moov",
    "-f",
    "mp4",
    "pipe:1",
  );

  try {
    const body = await encode(args);

    return { body, width, height, durationMs: durationSeconds * 1000 };
  } catch (error) {
    logger.warn({ err: error }, "ffmpeg unavailable; using bundled placeholder clip");

    return fallback();
  }
}
