import type { GenerationMode, GenerationTask, InputSlot, PriceUnit } from "@/components/studio/types";

export const ASPECT_RATIOS = [
  { value: "16:9", label: "Landscape", shape: "h-2.25 w-4" },
  { value: "9:16", label: "Portrait", shape: "h-4 w-2.25" },
  { value: "1:1", label: "Square", shape: "size-3" },
  { value: "4:3", label: "Classic", shape: "h-3 w-4" },
  { value: "3:4", label: "Editorial", shape: "h-4 w-3" },
  { value: "21:9", label: "Cinema", shape: "h-1.75 w-4.5" },
];

export const QUOTE_URL = "/api/pricing/quote";
export const QUOTE_KIND = "create";
export const MICROS_PER_USD = 1_000_000;
export const PRICE_UNIT_SUFFIX: Record<PriceUnit, string> = {
  per_second: "/s",
  per_image: "/image",
};

export const SKELETON_BAR = "block rounded-full bg-white/6";
export const SKELETON_SURFACE = "rounded-lg border border-white/7 bg-white/1.5";
export const DURATION_SPOKEN_UNIT = "seconds";
export const ZERO_WIDTH_SPACE = "\u200b";

export const GENERATION_MODES: readonly GenerationMode[] = ["video", "image", "audio"];

export const STUDIO_LABELS: Record<GenerationMode, string> = {
  video: "Video Studio",
  image: "Image Studio",
  audio: "Audio Studio",
};

export type StudioTaskTab = {
  task: GenerationTask;
  label: string;
};

/** The ways to use a studio; the nav already carries image, video and audio. */
export const STUDIO_TASKS: Record<GenerationMode, readonly StudioTaskTab[]> = {
  video: [
    { task: "text_to_video", label: "Create Video" },
    { task: "video_to_video", label: "Edit Video" },
    { task: "motion_control", label: "Motion Control" },
  ],
  image: [
    { task: "text_to_image", label: "Create Image" },
    { task: "image_to_image", label: "Edit Image" },
  ],
  audio: [],
};

export const DEFAULT_TASK: Record<GenerationMode, GenerationTask | null> = {
  video: "text_to_video",
  image: "text_to_image",
  audio: null,
};

export type TaskFieldSet = {
  prompt: boolean;
  inputs: boolean;
  aspect: boolean;
  duration: boolean;
  resolution: boolean;
  audio: boolean;
  consent: boolean;
};

/** Each tab exposes only the controls its workflow needs, like Sume's studios. */
export const TASK_FIELDS: Record<GenerationTask, TaskFieldSet> = {
  text_to_video: {
    prompt: true,
    inputs: true,
    aspect: true,
    duration: true,
    resolution: true,
    audio: true,
    consent: false,
  },
  image_to_video: {
    prompt: true,
    inputs: true,
    aspect: true,
    duration: true,
    resolution: true,
    audio: true,
    consent: false,
  },
  first_last_frame: {
    prompt: true,
    inputs: true,
    aspect: true,
    duration: true,
    resolution: true,
    audio: true,
    consent: false,
  },
  video_to_video: {
    prompt: true,
    inputs: true,
    aspect: true,
    duration: true,
    resolution: true,
    audio: true,
    consent: false,
  },
  motion_control: {
    prompt: false,
    inputs: true,
    aspect: false,
    duration: false,
    resolution: true,
    audio: false,
    consent: true,
  },
  reference_image: {
    prompt: true,
    inputs: true,
    aspect: true,
    duration: true,
    resolution: true,
    audio: true,
    consent: false,
  },
  audio_to_video: {
    prompt: true,
    inputs: true,
    aspect: true,
    duration: true,
    resolution: true,
    audio: true,
    consent: false,
  },
  text_to_image: {
    prompt: true,
    inputs: false,
    aspect: true,
    duration: false,
    resolution: true,
    audio: false,
    consent: false,
  },
  image_to_image: {
    prompt: true,
    inputs: true,
    aspect: true,
    duration: false,
    resolution: true,
    audio: false,
    consent: false,
  },
};

/**
 * The slots a tab asks for when a model predates the synced slot list.
 * Mirrors Runware's request schema (referenceImages maxItems, referenceVideos
 * and so on); catalog:sync replaces these with each model's real slots.
 */
export const TAB_SLOTS: Partial<Record<GenerationTask, InputSlot[]>> = {
  text_to_video: [{ role: "reference_image", kind: "image", min: 0, max: 9 }],
  image_to_video: [{ role: "first_frame", kind: "image", min: 1, max: 1 }],
  first_last_frame: [
    { role: "first_frame", kind: "image", min: 1, max: 1 },
    { role: "last_frame", kind: "image", min: 0, max: 1 },
  ],
  video_to_video: [{ role: "source_video", kind: "video", min: 1, max: 1 }],
  motion_control: [
    { role: "reference_video", kind: "video", min: 1, max: 1 },
    { role: "reference_image", kind: "image", min: 1, max: 1 },
  ],
  reference_image: [{ role: "reference_image", kind: "image", min: 1, max: 9 }],
  image_to_image: [{ role: "reference_image", kind: "image", min: 1, max: 1 }],
};

/** The roles each task reads, so a slot field only offers the relevant files. */
export const TASK_ROLES: Record<GenerationTask, readonly string[]> = {
  text_to_video: [],
  image_to_video: ["first_frame"],
  first_last_frame: ["first_frame", "last_frame"],
  video_to_video: ["source_video"],
  motion_control: ["reference_video", "reference_image"],
  reference_image: ["reference_image"],
  audio_to_video: ["reference_audio"],
  text_to_image: [],
  image_to_image: ["reference_image"],
};

export type GuideClip = "prompt" | "references" | "motion" | "character" | "generate";

export type TaskGuideStep = {
  title: string;
  detail: string;
  clip: GuideClip;
};

export type TaskGuide = {
  body: string;
  steps: readonly TaskGuideStep[];
};

/** What each task does, shown in the preview before a take is selected. */
export const TASK_GUIDES: Record<GenerationTask, TaskGuide> = {
  text_to_video: {
    body: "Describe a shot and the model generates an original clip.",
    steps: [
      { title: "Describe the shot", detail: "Subject, camera, light and motion.", clip: "prompt" },
      { title: "Add references", detail: "Optional images guide the look.", clip: "references" },
      { title: "Generate", detail: "Pick a model, length and resolution.", clip: "generate" },
    ],
  },
  reference_image: {
    body: "Describe a shot and guide it with images from your assets.",
    steps: [
      { title: "Describe the shot", detail: "Subject, camera, light and motion.", clip: "prompt" },
      { title: "Add references", detail: "Images steer the subject or style.", clip: "references" },
      { title: "Generate", detail: "Pick a model, length and resolution.", clip: "generate" },
    ],
  },
  image_to_video: {
    body: "Turn a still image into a moving shot.",
    steps: [
      { title: "Add a frame", detail: "Choose a start frame from assets.", clip: "references" },
      { title: "Describe motion", detail: "Camera move, subject action, pace.", clip: "prompt" },
      { title: "Generate", detail: "Pick a model, length and resolution.", clip: "generate" },
    ],
  },
  first_last_frame: {
    body: "Set the first and last frame, then let the model fill the motion.",
    steps: [
      { title: "Add frames", detail: "A start frame and an optional end frame.", clip: "references" },
      { title: "Describe motion", detail: "How the shot moves between them.", clip: "prompt" },
      { title: "Generate", detail: "Pick a model, length and resolution.", clip: "generate" },
    ],
  },
  video_to_video: {
    body: "Transform or restyle an existing clip.",
    steps: [
      { title: "Choose a clip", detail: "Pick a source video from assets.", clip: "references" },
      { title: "Describe the edit", detail: "Restyle, replace, extend or remove.", clip: "prompt" },
      { title: "Generate", detail: "Pick a model and output length.", clip: "generate" },
    ],
  },
  motion_control: {
    body: "Transfer motion from a short clip onto a character image.",
    steps: [
      { title: "Add motion", detail: "A 3–30s clip with one person.", clip: "motion" },
      { title: "Add a character", detail: "A clear face and body photo.", clip: "character" },
      { title: "Confirm and generate", detail: "Permission is required.", clip: "generate" },
    ],
  },
  audio_to_video: {
    body: "Build a video around an audio track.",
    steps: [
      { title: "Add audio", detail: "Choose a track from assets.", clip: "references" },
      { title: "Describe visuals", detail: "What should follow the sound.", clip: "prompt" },
      { title: "Generate", detail: "Pick a model and output length.", clip: "generate" },
    ],
  },
  text_to_image: {
    body: "Describe a frame and render a high-resolution still.",
    steps: [
      { title: "Describe the frame", detail: "Subject, light, lens and mood.", clip: "prompt" },
      { title: "Pick a shape", detail: "Aspect ratio and resolution.", clip: "generate" },
      { title: "Generate", detail: "Pick a model and render.", clip: "generate" },
    ],
  },
  image_to_image: {
    body: "Edit a reference image while keeping its composition.",
    steps: [
      { title: "Choose an image", detail: "Pick a reference from assets.", clip: "references" },
      { title: "Describe the edit", detail: "What should change or stay.", clip: "prompt" },
      { title: "Generate", detail: "Pick a model and resolution.", clip: "generate" },
    ],
  },
};

/** Short looping demos for the empty preview, keyed by what the step does. */
export const GUIDE_CLIPS = {
  prompt: { src: "/studio/guides/prompt.mp4", poster: "/studio/guides/prompt.jpg" },
  references: { src: "/studio/guides/references.mp4", poster: "/studio/guides/references.jpg" },
  motion: { src: "/studio/guides/motion.mp4", poster: "/studio/guides/motion.jpg" },
  character: { src: "/studio/guides/character.mp4", poster: "/studio/guides/character.jpg" },
  generate: { src: "/studio/guides/generate.mp4", poster: "/studio/guides/generate.jpg" },
} as const;

export const AUDIO_GUIDE: TaskGuide = {
  body: "Describe the voice, score or sound you want.",
  steps: [
    { title: "Describe the sound", detail: "Tone, instruments and pacing.", clip: "prompt" },
    { title: "Pick a format", detail: "Match the output to your edit.", clip: "generate" },
    { title: "Generate", detail: "Audio generation is coming soon.", clip: "generate" },
  ],
};

export const STUDIO_COPY = {
  header: {
    backHome: "Back home",
    video: "Video",
    image: "Image",
    audio: "Audio",
  },
  controls: {
    prompt: "Prompt",
    quality: "Quality",
    placeholders: {
      video: "Describe the shot, subject and movement...",
      image: "Describe the frame, light and lens...",
      audio: "Describe the voice, score or sound...",
    },
    library: "Assets",
    add: "Add",
    addReference: "Add reference",
    noAssets: "No matching assets yet.",
    openAssets: "Open assets",
    required: "Required",
    optional: "Optional",
    remove: "Remove",
    done: "Done",
    upTo: "Up to",
    selected: "selected",
    search: "Search assets",
    noMatches: "No assets match this filter.",
    showAll: "Show all assets",
    referenceOrder: "Assets have numbers. Optionally, use them in your prompt to be more specific.",
    character: "Character image",
    motion: "Motion video",
    source: "Source video",
    referenceImage: "Reference image",
    consent:
      "I am the person in this photo, or I have their permission to use their likeness. I won't use it to impersonate anyone or to mislead people.",
    clear: "Clear",
    model: "Model",
    aspectRatio: "Aspect ratio",
    duration: "Duration",
    resolution: "Resolution",
    format: "Format",
    audio: "Native audio",
    audioOutput: "Audio output",
    silent: "Silent",
    audioHint: "Use the model's generated soundtrack.",
    pricing: "Calculating price",
    generate: {
      video: "Generate video",
      image: "Generate image",
      audio: "Generate audio",
      signIn: "Sign in to generate",
    },
    queuing: "Queuing…",
  },
  unavailable: {
    title: "Models are unavailable",
    body: "We couldn't load the models right now. Try again in a moment.",
  },
  preview: {
    title: "Preview",
    tabs: {
      guide: "How it works",
      history: "History",
      output: "Output",
    },
    generating: {
      video: "Rendering your video…",
      image: "Rendering your image…",
      audio: "Rendering your audio…",
      queued: "Queued",
      body: "You can keep working. This take will appear in History when it's ready.",
    },
    downloadPreview: "Download preview",
    moreOptions: "More options",
    play: "Play preview",
    image: "image",
    imageUnit: "1 MP",
    times: { video: "00:02", image: "00:00", audio: "0:00" },
    pause: "Pause",
    volume: "Volume",
    fullscreen: "Fullscreen",
    download: "Download",
  },
  takes: {
    title: "Recent takes",
    viewAll: "View all",
    emptyTitle: "No takes yet",
    emptyBody: "Generated takes appear here. Select one to preview it in the studio.",
  },
  queue: {
    title: "Generation queued",
    submittingTitle: "Queuing your generation",
    submittingBody: "Holding the price while your job joins the queue.",
    acceptedBody: "is queued. The price is held until it renders, and refunded if it fails.",
    keepDirecting: "Keep directing",
    openLibrary: "Open assets",
    recipe: "Recipe",
    reserved: "reserved.",
    audioUnsupported: "Audio generation isn't available yet.",
    retry: "Try again",
    errorTitle: "Generation didn't start",
    errorBody: "Couldn't start this generation. Try again.",
    fundsTitle: "Not enough balance",
    topUp: "Top up",
    signInTitle: "Sign in to generate",
    signInBody: "Sign in to run this generation and keep it in your assets.",
    signIn: "Sign in",
  },
};

export const STUDIO_PREVIEW_SIZES = "(max-width: 1024px) 100vw, 1600px";

/* The stage takes the whole preview column; the max-width only kicks in when
   the viewport is too short to show the frame plus the info and takes. */
export const STUDIO_FRAME_CLASSES: Record<string, string> = {
  "16:9": "aspect-video max-w-[calc((100dvh_-_9.5rem)_*_1.7778)] lg:max-w-[calc((100dvh_-_16rem)_*_1.7778)]",
  "9:16":
    "aspect-9/16 max-w-[min(22.5rem,calc((100dvh_-_9.5rem)_*_0.5625))] lg:max-w-[min(22.5rem,calc((100dvh_-_16rem)_*_0.5625))]",
  "1:1": "aspect-square max-w-[calc(100dvh_-_9.5rem)] lg:max-w-[calc(100dvh_-_16rem)]",
  "4:3": "aspect-4/3 max-w-[calc((100dvh_-_9.5rem)_*_1.3333)] lg:max-w-[calc((100dvh_-_16rem)_*_1.3333)]",
  "3:4":
    "aspect-3/4 max-w-[min(22.5rem,calc((100dvh_-_9.5rem)_*_0.75))] lg:max-w-[min(22.5rem,calc((100dvh_-_16rem)_*_0.75))]",
  "21:9": "aspect-21/9 max-w-[calc((100dvh_-_9.5rem)_*_2.3333)] lg:max-w-[calc((100dvh_-_16rem)_*_2.3333)]",
};
