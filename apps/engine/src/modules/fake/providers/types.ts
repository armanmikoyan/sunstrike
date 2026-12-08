export type Rgb = readonly [red: number, green: number, blue: number];

export type Gradient = readonly [from: Rgb, to: Rgb];

/** A rendered clip plus the size it actually came out at. */
export interface RenderedVideo {
  body: Buffer;
  width: number;
  height: number;
  durationMs: number;
}
