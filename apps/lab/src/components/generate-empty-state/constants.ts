export type GenerateEmptyKind = "assets";

export const GENERATE_EMPTY_COPY: Record<GenerateEmptyKind, { title: string; description: string }> = {
  assets: {
    title: "No assets yet",
    description: "Upload a file above, or generate something new. Every output becomes an asset you can reuse.",
  },
};

export const GENERATE_EMPTY_ACTIONS = {
  video: "Generate a video",
  image: "Generate an image",
  trendingLabel: "Trending now",
  trendingDescription: "Shots people are building from right now.",
  trendingAction: "See all",
} as const;
