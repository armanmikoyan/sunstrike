import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MediaControls } from "./media-controls";

describe("media controls", () => {
  it("drives playback, volume, seek and fullscreen", async () => {
    const onTogglePlay = vi.fn();
    const onToggleMute = vi.fn();
    const onSeek = vi.fn();
    const onVolumeChange = vi.fn();
    const onFullscreen = vi.fn();

    render(
      <MediaControls
        playing={false}
        muted={false}
        volume={0.8}
        currentTime={5}
        duration={120}
        durationLabel="0:15"
        onTogglePlay={onTogglePlay}
        onToggleMute={onToggleMute}
        onVolumeChange={onVolumeChange}
        onSeek={onSeek}
        onFullscreen={onFullscreen}
      />,
    );

    expect(screen.getByText("0:05")).toBeInTheDocument();
    expect(screen.getByText("2:00")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Play" }));
    await userEvent.click(screen.getByRole("button", { name: "Mute" }));
    await userEvent.click(screen.getByRole("button", { name: "Fullscreen" }));
    fireEvent.change(screen.getByRole("slider", { name: "Seek" }), { target: { value: "30" } });
    fireEvent.change(screen.getByRole("slider", { name: "Volume" }), { target: { value: "0.4" } });

    expect(onTogglePlay).toHaveBeenCalledOnce();
    expect(onToggleMute).toHaveBeenCalledOnce();
    expect(onFullscreen).toHaveBeenCalledOnce();
    expect(onSeek).toHaveBeenCalledWith(30);
    expect(onVolumeChange).toHaveBeenCalledWith(0.4);
  });

  it("shows the paused, muted state without fullscreen", () => {
    render(
      <MediaControls
        playing
        muted
        volume={0}
        currentTime={0}
        duration={0}
        durationLabel="0:15"
        onTogglePlay={() => {}}
        onToggleMute={() => {}}
        onVolumeChange={() => {}}
        onSeek={() => {}}
      />,
    );

    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Unmute" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Fullscreen" })).not.toBeInTheDocument();
    expect(screen.getByRole("slider", { name: "Seek" })).toBeDisabled();
    expect(screen.getByText("0:15")).toBeInTheDocument();
  });
});
