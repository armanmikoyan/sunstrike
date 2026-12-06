import { describe, expect, it } from "vitest";
import { imageSize, videoDurationMs, videoSize } from "./render";

describe("fake render sizing", () => {
  it.each([
    ["1K", "16:9", 1024, 576],
    ["1K", "9:16", 576, 1024],
    ["1K", "4:5", 820, 1024],
    ["1K", "3:2", 1024, 682],
    ["4K", "16:9", 4096, 2304],
    ["1024", "1:1", 1024, 1024],
  ])("sizes an image from %s at %s", (resolution, aspect, width, height) => {
    expect(imageSize(resolution, aspect)).toEqual({ width, height });
  });

  it.each([
    ["720p", "16:9", 1280, 720],
    ["1080p", "16:9", 1920, 1080],
    ["480p", "9:16", 270, 480],
    ["480p", "1:1", 480, 480],
    ["480p", "4:5", 384, 480],
  ])("sizes a video from %s at %s", (resolution, aspect, width, height) => {
    expect(videoSize(resolution, aspect)).toEqual({ width, height });
  });

  it("keeps durations between one and thirty seconds", () => {
    expect(videoDurationMs(null)).toBe(4000);
    expect(videoDurationMs(2)).toBe(2000);
    expect(videoDurationMs(0)).toBe(1000);
    expect(videoDurationMs(99)).toBe(30000);
  });
});
