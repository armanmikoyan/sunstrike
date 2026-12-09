import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MediaPoster } from ".";

describe("media poster", () => {
  it("shows the poster image", () => {
    render(<MediaPoster item={{ kind: "image", title: "Neon Crossing", poster: "/media/01.jpg" }} sizes="200px" />);

    expect(screen.getByRole("img", { name: "Neon Crossing" })).toBeInTheDocument();
  });

  it("keeps a skeleton over a poster until the image is ready", () => {
    const onLoad = vi.fn();
    const { container } = render(
      <MediaPoster
        item={{ kind: "image", title: "Neon Crossing", poster: "/media/01.jpg" }}
        sizes="200px"
        onLoad={onLoad}
      />,
    );
    const image = screen.getByRole("img", { name: "Neon Crossing" });

    expect(container.querySelector("[data-media-skeleton]")).not.toBeNull();
    expect(onLoad).not.toHaveBeenCalled();

    fireEvent.load(image);

    expect(container.querySelector("[data-media-skeleton]")).toBeNull();
    expect(onLoad).toHaveBeenCalledTimes(1);
  });

  it("keeps a skeleton over a first frame until the video has data", () => {
    const { container } = render(
      <MediaPoster item={{ kind: "video", title: "Upload", src: "/media/01.mp4" }} sizes="200px" />,
    );
    const video = container.querySelector("video")!;

    expect(container.querySelector("[data-media-skeleton]")).not.toBeNull();

    fireEvent.loadedData(video);

    expect(container.querySelector("[data-media-skeleton]")).toBeNull();
  });

  it("shows a video's first frame when it has no poster", () => {
    const { container } = render(
      <MediaPoster item={{ kind: "video", title: "Upload", src: "/media/01.mp4" }} sizes="200px" />,
    );

    const video = container.querySelector("video");
    expect(video).toHaveAttribute("src", "/media/01.mp4#t=0.001");
    expect(video).toHaveAttribute("preload", "metadata");
  });

  it("retries an expired signed URL through the stable app URL", () => {
    render(
      <MediaPoster
        item={{
          kind: "image",
          title: "Neon Crossing",
          poster: "https://cdn.test/a.png?sig=old",
          fallbackSrc: "/api/media/a",
        }}
        sizes="200px"
      />,
    );
    const image = screen.getByRole("img", { name: "Neon Crossing" });

    expect(image).toHaveAttribute("src", "https://cdn.test/a.png?sig=old");

    fireEvent.error(image);

    expect(screen.getByRole("img", { name: "Neon Crossing" })).toHaveAttribute("src", "/api/media/a");
  });

  it("renders nothing without a poster or a clip", () => {
    const { container } = render(<MediaPoster item={{ kind: "audio", title: "Voice" }} sizes="200px" />);

    expect(container).toBeEmptyDOMElement();
  });
});
