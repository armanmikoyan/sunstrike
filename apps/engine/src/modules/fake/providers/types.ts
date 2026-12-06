export type Rgb = readonly [red: number, green: number, blue: number];

/** A rendered clip plus the size it actually came out at. */
export interface RenderedVideo {
  body: Buffer;
  width: number;
  height: number;
  durationMs: number;
}
