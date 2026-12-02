import type { MediaCategory, MediaFilter } from "./types";

export const MEDIA_CARD_COPY = {
  remix: "Remix",
  details: "Details",
  upload: "upload",
  uploadModel: "Upload",
  generation: "generation",
  generatedModel: "Generated",
};

export const UPLOAD_CATEGORY: MediaCategory = "Cinematic";
export const MEDIA_DATE_LOCALE = "en-US";

export const MEDIA_FILTER_OPTIONS: { value: MediaFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "video", label: "Video" },
  { value: "image", label: "Image" },
];
