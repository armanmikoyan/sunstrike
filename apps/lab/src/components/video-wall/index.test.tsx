import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { VideoWall } from ".";
import { WALL_FAST_SECONDS, WALL_IDLE_FALLBACK_MS, WALL_SLOW_SECONDS } from "./constants";

describe("video wall", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("repeats every column for a seamless loop", () => {
    const { container } = render(<VideoWall />);

    expect(container.querySelectorAll("[data-wall-tile]")).toHaveLength(30);
  });

  it("mirrors the slow and fast speeds from the edges", () => {
    const { container } = render(<VideoWall />);
    const durations = [...container.querySelectorAll<HTMLElement>(".wall-column")].map(
      (column) => column.style.animationDuration,
    );

    expect(durations).toEqual([
      `${WALL_SLOW_SECONDS}s`,
      `${WALL_FAST_SECONDS}s`,
      `${WALL_SLOW_SECONDS}s`,
      `${WALL_FAST_SECONDS}s`,
      `${WALL_SLOW_SECONDS}s`,
    ]);
  });

  it("leaves each column at its own content height so one repeat fills the loop", () => {
    const { container } = render(<VideoWall />);

    // A column stretched to the hero would make the animation's `-50%` shorter
    // than the repeated group and jump at the seam.
    for (const column of container.querySelectorAll(".wall-column")) {
      expect(column).toHaveClass("self-start");
    }
  });

  it("paints posters before mounting any clip", () => {
    const { container } = render(<VideoWall />);

    expect(container.querySelectorAll("video")).toHaveLength(0);

    act(() => {
      vi.advanceTimersByTime(WALL_IDLE_FALLBACK_MS);
    });

    expect(container.querySelectorAll("video, img")).toHaveLength(30);
  });

  it("preloads only the single leading clip", () => {
    const { container } = render(<VideoWall />);

    act(() => {
      vi.advanceTimersByTime(WALL_IDLE_FALLBACK_MS);
    });

    const videos = container.querySelectorAll("video");
    expect(videos[0]).toHaveAttribute("preload", "auto");
    expect(videos[1]).toHaveAttribute("preload", "none");
  });

  it("streams the full-resolution wall encode", () => {
    const { container } = render(<VideoWall />);

    act(() => {
      vi.advanceTimersByTime(WALL_IDLE_FALLBACK_MS);
    });

    const videos = [...container.querySelectorAll("video")];
    expect(videos).not.toHaveLength(0);
    for (const video of videos) {
      expect(video.getAttribute("src")).toMatch(/^\/videos\/[^/]+\/preview-wall\.mp4$/);
    }
  });
});
