import {
  WaveformIcon as AudioLines,
  SquaresFourIcon as Blocks,
  CameraIcon as Camera,
  UserCircleIcon as CircleUserRound,
  FilmSlateIcon as Clapperboard,
  VinylRecordIcon as Disc3,
  FilmStripIcon as Film,
  ImageIcon,
  CornersOutIcon as Maximize2,
  MicrophoneIcon as Mic,
  MusicNoteIcon as Music,
  ShapesIcon as Shapes,
  MagicWandIcon as WandSparkles,
  WavesIcon as Waves,
} from "@phosphor-icons/react/ssr";
import type { Icon as LucideIcon } from "@phosphor-icons/react";
import type { MegaMenu } from "./types";

export const NAV_FEATURE_ICONS: Record<string, LucideIcon> = {
  "audio-lines": AudioLines,
  blocks: Blocks,
  camera: Camera,
  "circle-user-round": CircleUserRound,
  clapperboard: Clapperboard,
  "disc-3": Disc3,
  film: Film,
  image: ImageIcon,
  "maximize-2": Maximize2,
  mic: Mic,
  music: Music,
  shapes: Shapes,
  "wand-sparkles": WandSparkles,
  waves: Waves,
};

export const MEGA_MENUS: MegaMenu[] = [
  {
    key: "image",
    label: "Image",
    eyebrow: "Image generation",
    title: "Images with a point of view",
    description: "Art-direct a frame with references, precise ratios and production-ready detail.",
    href: "/create/image",
    cta: "Open image studio",
    features: [
      {
        name: "Text to image",
        description: "Describe the frame. Get four directions.",
        href: "/create/image",
        icon: ImageIcon,
      },
      {
        name: "Reference mix",
        description: "Blend style, character and composition.",
        href: "/create/image",
        icon: Blocks,
      },
      {
        name: "Character",
        description: "Keep a face consistent across a series.",
        href: "/create/image",
        icon: CircleUserRound,
      },
      {
        name: "Product shot",
        description: "Studio scenes with accurate materials.",
        href: "/create/image",
        icon: Camera,
      },
      {
        name: "Relight",
        description: "Change the light, keep the subject.",
        href: "/create/image",
        icon: WandSparkles,
      },
      {
        name: "Upscale",
        description: "Print-ready detail up to 4x.",
        href: "/create/image",
        icon: Maximize2,
      },
    ],
    previews: [],
  },
  {
    key: "video",
    label: "Video",
    eyebrow: "Motion generation",
    title: "Shots that hold up in the edit",
    description: "Generate cinematic motion from an image or a prompt, then keep the good takes.",
    href: "/create/video",
    cta: "Open video studio",
    features: [
      {
        name: "Text to video",
        description: "A complete shot from a written direction.",
        href: "/create/video",
        icon: Film,
      },
      {
        name: "Image to video",
        description: "Bring an image into motion with camera cues.",
        href: "/create/video",
        icon: ImageIcon,
      },
      {
        name: "Camera control",
        description: "Push, orbit, crane and rack focus.",
        href: "/create/video",
        icon: Clapperboard,
      },
      {
        name: "Motion transfer",
        description: "Apply movement from a reference clip.",
        href: "/create/video",
        icon: Disc3,
      },
      {
        name: "Loop builder",
        description: "4 to 12 second loops",
        href: "/create/video",
        icon: Shapes,
      },
      {
        name: "Upscale",
        description: "Clean detail and extend to 4K.",
        href: "/create/video",
        icon: Maximize2,
      },
    ],
    previews: [],
  },
  {
    key: "audio",
    label: "Audio",
    eyebrow: "Audio generation",
    title: "Sound that carries the cut",
    description: "Generate voice, score and effects, then mix them into the scene.",
    href: "/create/audio",
    cta: "Open audio studio",
    features: [
      {
        name: "Text to speech",
        description: "Natural narration from a script.",
        href: "/create/audio",
        icon: Mic,
      },
      {
        name: "Voice clone",
        description: "Keep a voice consistent across takes.",
        href: "/create/audio",
        icon: CircleUserRound,
      },
      {
        name: "Music",
        description: "Score a scene from a prompt.",
        href: "/create/audio",
        icon: Music,
      },
      {
        name: "Sound effects",
        description: "Foley and ambience on demand.",
        href: "/create/audio",
        icon: Waves,
      },
      {
        name: "Lip sync",
        description: "Match dialogue to a performance.",
        href: "/create/audio",
        icon: AudioLines,
      },
      {
        name: "Cleanup",
        description: "Remove noise and tighten the mix.",
        href: "/create/audio",
        icon: WandSparkles,
      },
    ],
    previews: [],
  },
];

export const NOTIFICATIONS_COPY = {
  label: "Notifications",
  empty: "You're all caught up.",
};

export const MEGA_MENU_COPY = {
  priceNote: "Every generation shows its price before you start.",
  recentGenerations: "Recent generations",
  payg: "Pay as you go",
};

export const NAV_COPY = {
  home: "Wildscape.ai home",
  openNavigation: "Open navigation",
  tools: "Studio tools",
  search: "Search the studio",
  compactSearch: "Search",
  clearSearch: "Clear search",
};

export const NOTIFICATION_TYPE_LABELS: Record<string, string> = {
  generation_succeeded: "Generation ready",
  generation_failed: "Generation failed",
};

export const NARROW_QUERY = "(max-width: 767px)";

export const PANEL_MAX_WIDTH = 712;
export const PANEL_GUTTER = 8;
export const MENU_CLOSE_DELAY_MS = 110;
