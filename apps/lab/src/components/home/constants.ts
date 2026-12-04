export const PRICING_POINTS = ["No subscription", "Balance never expires", "Cost shown up front"];

/**
 * Five-cell image mosaic: one square anchor in the centre, with two portrait
 * rails either side. Every tile is 3 × 5 (or 6 × 10 for the anchor) on the
 * 16:9 canvas, so all five share the same crop and none is a video frame.
 */
export const IMAGE_GRID_CELLS = [
  "lg:col-start-1 lg:row-start-1 lg:col-span-3 lg:row-span-5",
  "lg:col-start-1 lg:row-start-6 lg:col-span-3 lg:row-span-5",
  "lg:col-start-10 lg:row-start-1 lg:col-span-3 lg:row-span-5",
  "lg:col-start-10 lg:row-start-6 lg:col-span-3 lg:row-span-5",
  "lg:col-start-4 lg:row-start-1 lg:col-span-6 lg:row-span-10",
];

/**
 * Nine-cell video mosaic, mirror-symmetric about the centre column. The
 * library is almost entirely 9:16, so every slot is portrait except one wide
 * centre (2.14:1) that gives the landscape clips a home: a five-up band with a
 * 2-2-4-2-2 rhythm, then a four-up portrait base.
 */
export const VIDEO_GRID_CELLS = [
  "lg:col-start-1 lg:row-start-1 lg:col-span-2 lg:row-span-5",
  "lg:col-start-3 lg:row-start-1 lg:col-span-2 lg:row-span-5",
  "lg:col-start-5 lg:row-start-1 lg:col-span-4 lg:row-span-5",
  "lg:col-start-9 lg:row-start-1 lg:col-span-2 lg:row-span-5",
  "lg:col-start-11 lg:row-start-1 lg:col-span-2 lg:row-span-5",
  "lg:col-start-1 lg:row-start-6 lg:col-span-3 lg:row-span-7",
  "lg:col-start-4 lg:row-start-6 lg:col-span-3 lg:row-span-7",
  "lg:col-start-7 lg:row-start-6 lg:col-span-3 lg:row-span-7",
  "lg:col-start-10 lg:row-start-6 lg:col-span-3 lg:row-span-7",
];

/** Twelve-cell pricing mosaic filling the same 8 × 11 canvas on one medium. */
export const PRICING_GRID_CELLS = [
  "lg:col-start-3 lg:row-start-4 lg:col-span-2 lg:row-span-3",
  "lg:col-start-1 lg:row-start-5 lg:col-span-2 lg:row-span-4",
  "lg:col-start-1 lg:row-start-1 lg:col-span-2 lg:row-span-4",
  "lg:col-start-7 lg:row-start-1 lg:col-span-2 lg:row-span-4",
  "lg:col-start-7 lg:row-start-5 lg:col-span-2 lg:row-span-4",
  "lg:col-start-5 lg:row-start-4 lg:col-span-2 lg:row-span-3",
  "lg:col-start-5 lg:row-start-1 lg:col-span-2 lg:row-span-3",
  "lg:col-start-7 lg:row-start-9 lg:col-span-2 lg:row-span-3",
  "lg:col-start-1 lg:row-start-9 lg:col-span-2 lg:row-span-3",
  "lg:col-start-3 lg:row-start-1 lg:col-span-2 lg:row-span-3",
  "lg:col-start-3 lg:row-start-7 lg:col-span-2 lg:row-span-5",
  "lg:col-start-5 lg:row-start-7 lg:col-span-2 lg:row-span-5",
];

export const HOME_COPY = {
  images: {
    titleBefore: "",
    titleAccent: "Image",
    titleAfter: " generation",
    description: "Generate images from a prompt and keep every result in your library.",
    action: "Open gallery",
  },
  videos: {
    titleBefore: "",
    titleAccent: "Video",
    titleAfter: " generation",
    description: "Turn a prompt into motion across every ratio, without rebuilding the shot.",
    action: "Explore more",
  },
  pricing: {
    titleBefore: "",
    titleAccent: "Pricing",
    titleAfter: " per output",
    description:
      "Top up once and spend the balance across every image and video model. No monthly plan, no seat minimum, and nothing expires.",
    primaryAction: "See pricing",
    secondaryAction: "Billing dashboard",
    action: "Open gallery",
  },
};
