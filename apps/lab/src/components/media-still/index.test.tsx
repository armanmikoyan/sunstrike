import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MediaStill } from ".";

describe("media still", () => {
  it("shows the poster image", () => {
    render(<MediaStill item={{ kind: "image", title: "Neon Crossing", poster: "/media/01.jpg" }} sizes="200px" />);

    expect(screen.getByRole("img", { name: "Neon Crossing" })).toBeInTheDocument();
  });

  it("shows a video's first frame when it has no poster", () => {
    const { container } = render(
      <MediaStill item={{ kind: "video", title: "Upload", src: "/media/01.mp4" }} sizes="200px" />,
    );

    const video = container.querySelector("video");
    expect(video).toHaveAttribute("src", "/media/01.mp4#t=0.001");
    expect(video).toHaveAttribute("preload", "metadata");
  });

  it("renders nothing without a poster or a clip", () => {
    const { container } = render(<MediaStill item={{ kind: "audio", title: "Voice" }} sizes="200px" />);

    expect(container).toBeEmptyDOMElement();
  });
});
