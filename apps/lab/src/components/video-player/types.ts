import type { ComponentProps } from "react";

export type VideoPlayerProps = {
  src: string;
  className?: string;
  preload?: ComponentProps<"video">["preload"];
};
