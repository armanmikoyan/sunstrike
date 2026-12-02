import { randomUUID } from "node:crypto";
import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { connectInfra, disconnectInfra } from "@/infra";
import { config } from "@/infra/config";
import { query } from "@/infra/database";
import { logger } from "@/infra/logger";
import * as storage from "@/infra/storage";
import { STORAGE_BUCKETS } from "@/infra/storage/constants";
import type { AspectRatio, MediaKind } from "@/modules/media";

interface SeedAsset {
  id: string;
  localPath: string;
  storageKey: string;
  kind: MediaKind;
  contentType: string;
  width: number;
  height: number;
  durationMs: number | null;
  aspectRatio: AspectRatio;
}

const repoRoot = fileURLToPath(new URL("../../..", import.meta.url));
const publicDir = resolve(repoRoot, "apps/lab/public");

const ASSET_IDS = {
  freediver: "10000000-0000-4000-8000-000000000001",
  marcoValdez: "10000000-0000-4000-8000-000000000002",
  shibuya: "10000000-0000-4000-8000-000000000003",
  extraTimeVideo: "10000000-0000-4000-8000-000000000011",
  extraTimeWall: "10000000-0000-4000-8000-000000000012",
  extraTimePoster: "10000000-0000-4000-8000-000000000013",
  orangeRoomVideo: "10000000-0000-4000-8000-000000000021",
  orangeRoomWall: "10000000-0000-4000-8000-000000000022",
  orangeRoomPoster: "10000000-0000-4000-8000-000000000023",
  horseRiderVideo: "10000000-0000-4000-8000-000000000031",
  horseRiderWall: "10000000-0000-4000-8000-000000000032",
  horseRiderPoster: "10000000-0000-4000-8000-000000000033",
} as const;

const SEED_ASSETS: SeedAsset[] = [
  {
    id: ASSET_IDS.freediver,
    localPath: "images/freediver.png",
    storageKey: "site/images/freediver.png",
    kind: "image",
    contentType: "image/png",
    width: 2480,
    height: 3312,
    durationMs: null,
    aspectRatio: "3:4",
  },
  {
    id: ASSET_IDS.marcoValdez,
    localPath: "images/marco-valdez.png",
    storageKey: "site/images/marco-valdez.png",
    kind: "image",
    contentType: "image/png",
    width: 1744,
    height: 2336,
    durationMs: null,
    aspectRatio: "3:4",
  },
  {
    id: ASSET_IDS.shibuya,
    localPath: "images/shibuya.png",
    storageKey: "site/images/shibuya.png",
    kind: "image",
    contentType: "image/png",
    width: 1744,
    height: 2336,
    durationMs: null,
    aspectRatio: "3:4",
  },
  {
    id: ASSET_IDS.extraTimeVideo,
    localPath: "videos/extra-time/preview.mp4",
    storageKey: "site/videos/extra-time/preview.mp4",
    kind: "video",
    contentType: "video/mp4",
    width: 1080,
    height: 1920,
    durationMs: 15_000,
    aspectRatio: "9:16",
  },
  {
    id: ASSET_IDS.extraTimeWall,
    localPath: "videos/extra-time/preview-wall.mp4",
    storageKey: "site/videos/extra-time/preview-wall.mp4",
    kind: "video",
    contentType: "video/mp4",
    width: 1080,
    height: 1920,
    durationMs: 15_000,
    aspectRatio: "9:16",
  },
  {
    id: ASSET_IDS.extraTimePoster,
    localPath: "videos/extra-time/poster.jpg",
    storageKey: "site/videos/extra-time/poster.jpg",
    kind: "image",
    contentType: "image/jpeg",
    width: 1080,
    height: 1920,
    durationMs: null,
    aspectRatio: "9:16",
  },
  {
    id: ASSET_IDS.orangeRoomVideo,
    localPath: "videos/orange-room/preview.mp4",
    storageKey: "site/videos/orange-room/preview.mp4",
    kind: "video",
    contentType: "video/mp4",
    width: 1080,
    height: 1920,
    durationMs: 30_000,
    aspectRatio: "9:16",
  },
  {
    id: ASSET_IDS.orangeRoomWall,
    localPath: "videos/orange-room/preview-wall.mp4",
    storageKey: "site/videos/orange-room/preview-wall.mp4",
    kind: "video",
    contentType: "video/mp4",
    width: 1080,
    height: 1920,
    durationMs: 30_000,
    aspectRatio: "9:16",
  },
  {
    id: ASSET_IDS.orangeRoomPoster,
    localPath: "videos/orange-room/poster.jpg",
    storageKey: "site/videos/orange-room/poster.jpg",
    kind: "image",
    contentType: "image/jpeg",
    width: 1080,
    height: 1920,
    durationMs: null,
    aspectRatio: "9:16",
  },
  {
    id: ASSET_IDS.horseRiderVideo,
    localPath: "videos/horse-rider/preview.mp4",
    storageKey: "site/videos/horse-rider/preview.mp4",
    kind: "video",
    contentType: "video/mp4",
    width: 1280,
    height: 720,
    durationMs: 17_000,
    aspectRatio: "16:9",
  },
  {
    id: ASSET_IDS.horseRiderWall,
    localPath: "videos/horse-rider/preview-wall.mp4",
    storageKey: "site/videos/horse-rider/preview-wall.mp4",
    kind: "video",
    contentType: "video/mp4",
    width: 1280,
    height: 720,
    durationMs: 17_000,
    aspectRatio: "16:9",
  },
  {
    id: ASSET_IDS.horseRiderPoster,
    localPath: "videos/horse-rider/poster.jpg",
    storageKey: "site/videos/horse-rider/poster.jpg",
    kind: "image",
    contentType: "image/jpeg",
    width: 1280,
    height: 720,
    durationMs: null,
    aspectRatio: "16:9",
  },
];

const DEMO_LIBRARY = [
  { assetId: ASSET_IDS.extraTimeVideo, daysAgo: 0, hoursAgo: 1, origin: "generated" },
  { assetId: ASSET_IDS.orangeRoomPoster, daysAgo: 0, hoursAgo: 3, origin: "uploaded" },
  { assetId: ASSET_IDS.freediver, daysAgo: 0, hoursAgo: 5, origin: "generated" },
  { assetId: ASSET_IDS.horseRiderVideo, daysAgo: 0, hoursAgo: 7, origin: "uploaded" },
  { assetId: ASSET_IDS.shibuya, daysAgo: 1, hoursAgo: 2, origin: "generated" },
  { assetId: ASSET_IDS.extraTimePoster, daysAgo: 1, hoursAgo: 5, origin: "uploaded" },
  { assetId: ASSET_IDS.orangeRoomVideo, daysAgo: 1, hoursAgo: 8, origin: "generated" },
  { assetId: ASSET_IDS.marcoValdez, daysAgo: 1, hoursAgo: 11, origin: "uploaded" },
  { assetId: ASSET_IDS.horseRiderPoster, daysAgo: 2, hoursAgo: 3, origin: "generated" },
  { assetId: ASSET_IDS.extraTimeWall, daysAgo: 2, hoursAgo: 6, origin: "uploaded" },
  { assetId: ASSET_IDS.shibuya, daysAgo: 2, hoursAgo: 9, origin: "generated" },
  { assetId: ASSET_IDS.orangeRoomWall, daysAgo: 2, hoursAgo: 12, origin: "uploaded" },
  { assetId: ASSET_IDS.horseRiderWall, daysAgo: 4, hoursAgo: 4, origin: "generated" },
  { assetId: ASSET_IDS.orangeRoomPoster, daysAgo: 4, hoursAgo: 7, origin: "uploaded" },
  { assetId: ASSET_IDS.freediver, daysAgo: 4, hoursAgo: 10, origin: "generated" },
  { assetId: ASSET_IDS.extraTimeVideo, daysAgo: 4, hoursAgo: 13, origin: "uploaded" },
] as const;

const SHOWCASE_ITEMS = {
  extraTime: {
    id: "extra-time",
    title: "Extra Time",
    prompt:
      "Footballer in black tie and dress shirt striking a ball under stadium floodlights, night match, shallow depth of field",
    kind: "video",
    category: "Fashion",
    model: "Chronolab Motion 2",
    cost: 0.51,
    duration: "0:15",
    createdAt: "12 min ago",
    assetId: ASSET_IDS.extraTimeVideo,
    wallAssetId: ASSET_IDS.extraTimeWall,
    posterAssetId: ASSET_IDS.extraTimePoster,
  },
  orangeRoom: {
    id: "orange-room",
    title: "Orange Room",
    prompt:
      "Two men in tailored black and cream suits circling a suspended studio microphone against a tangerine backdrop, slow orbit",
    kind: "video",
    category: "Fashion",
    model: "Chronolab Motion Turbo",
    cost: 0.34,
    duration: "0:30",
    createdAt: "18 min ago",
    assetId: ASSET_IDS.orangeRoomVideo,
    wallAssetId: ASSET_IDS.orangeRoomWall,
    posterAssetId: ASSET_IDS.orangeRoomPoster,
  },
  ashfield: {
    id: "ashfield",
    title: "Ashfield",
    prompt:
      "Armored knight on a white horse riding through a burning battlefield, embers and smoke, anamorphic cinematic",
    kind: "video",
    category: "Cinematic",
    model: "Chronolab Motion Turbo",
    cost: 0.34,
    duration: "0:17",
    createdAt: "1 hr ago",
    assetId: ASSET_IDS.horseRiderVideo,
    wallAssetId: ASSET_IDS.horseRiderWall,
    posterAssetId: ASSET_IDS.horseRiderPoster,
  },
  extraTimeStill: {
    id: "extra-time-still",
    title: "Extra Time, Frame 12",
    prompt:
      "Footballer in black tie and dress shirt striking a ball under stadium floodlights, night match, shallow depth of field",
    kind: "image",
    category: "Fashion",
    model: "Chronolab Image 2",
    cost: 0.07,
    createdAt: "26 min ago",
    assetId: ASSET_IDS.extraTimePoster,
  },
  orangeRoomStill: {
    id: "orange-room-still",
    title: "Orange Room, Frame 04",
    prompt:
      "Two men in tailored black and cream suits circling a suspended studio microphone against a tangerine backdrop",
    kind: "image",
    category: "Fashion",
    model: "Chronolab Image Pro",
    cost: 0.12,
    createdAt: "33 min ago",
    assetId: ASSET_IDS.orangeRoomPoster,
  },
  ashfieldStill: {
    id: "ashfield-still",
    title: "Ashfield, Frame 08",
    prompt: "Armored knight on a white horse riding through a burning battlefield, embers and smoke",
    kind: "image",
    category: "Cinematic",
    model: "Chronolab Image 2",
    cost: 0.07,
    createdAt: "1 hr ago",
    assetId: ASSET_IDS.horseRiderPoster,
  },
  freediver: {
    id: "freediver",
    title: "Soft Object",
    prompt: "Freediver suspended in deep cyan water under shafts of afternoon sunlight, medium format editorial",
    kind: "image",
    category: "Nature",
    model: "Chronolab Image 2",
    cost: 0.07,
    createdAt: "44 min ago",
    assetId: ASSET_IDS.freediver,
  },
  shibuya: {
    id: "shibuya",
    title: "Neon Crossing",
    prompt: "Rain-slicked Tokyo crosswalk at dusk, neon signage reflections, 50mm street portrait",
    kind: "image",
    category: "City",
    model: "Chronolab Image Pro",
    cost: 0.12,
    createdAt: "51 min ago",
    assetId: ASSET_IDS.shibuya,
  },
  shibuyaStill: {
    id: "shibuya-still",
    title: "Neon Crossing, Frame 02",
    prompt: "Rain-slicked Tokyo crosswalk at dusk, neon signage reflections, 50mm street portrait",
    kind: "image",
    category: "City",
    model: "Chronolab Image Pro",
    cost: 0.12,
    createdAt: "58 min ago",
    assetId: ASSET_IDS.shibuya,
  },
  marcoValdez: {
    id: "marco-valdez",
    title: "Marco Valdez",
    prompt: "Studio portrait in warm tungsten key light, sharp tailoring, shallow focus on 85mm lens",
    kind: "image",
    category: "Portrait",
    model: "Chronolab Image Pro",
    cost: 0.12,
    createdAt: "2 hr ago",
    assetId: ASSET_IDS.marcoValdez,
  },
} as const;

const EXPLORE_VIDEO_ITEMS = [SHOWCASE_ITEMS.extraTime, SHOWCASE_ITEMS.orangeRoom, SHOWCASE_ITEMS.ashfield];

const EXPLORE_IMAGE_ITEMS = [
  SHOWCASE_ITEMS.freediver,
  SHOWCASE_ITEMS.shibuya,
  SHOWCASE_ITEMS.marcoValdez,
  SHOWCASE_ITEMS.extraTimeStill,
  SHOWCASE_ITEMS.orangeRoomStill,
  SHOWCASE_ITEMS.ashfieldStill,
  SHOWCASE_ITEMS.shibuyaStill,
];

/**
 * The board pages hold fourteen frames each: three pages of video, three of
 * image, six mixed for All. Alternate the kinds so every mixed page has both,
 * and give each copy a unique id so infinite scroll keeps appending pages.
 */
const EXPLORE_ITEMS = Array.from({ length: 84 }, (_, index) => {
  const pool = index % 2 === 0 ? EXPLORE_VIDEO_ITEMS : EXPLORE_IMAGE_ITEMS;
  const base = pool[Math.floor(index / 2) % pool.length];

  return { ...base, id: `${base.id}-${String(index + 1).padStart(3, "0")}` };
});

const SEED_TEMPLATES = [
  {
    id: "20000000-0000-4000-8000-000000000001",
    sourceAssetId: ASSET_IDS.shibuya,
    name: "Product turntable",
    customizationOptions: {
      roles: ["product"],
      settings: { resolution: ["1080p"], duration: ["6s"], aspectRatio: ["1:1"] },
    },
  },
  {
    id: "20000000-0000-4000-8000-000000000002",
    sourceAssetId: ASSET_IDS.horseRiderVideo,
    name: "City push-in",
    customizationOptions: {
      roles: ["scene"],
      settings: { resolution: ["1080p"], duration: ["5s"], aspectRatio: ["16:9"] },
    },
  },
  {
    id: "20000000-0000-4000-8000-000000000003",
    sourceAssetId: ASSET_IDS.extraTimeVideo,
    name: "Motion transfer",
    customizationOptions: {
      roles: ["motion", "subject"],
      settings: { resolution: ["1080p"], duration: ["6s"], aspectRatio: ["9:16"] },
    },
  },
  {
    id: "20000000-0000-4000-8000-000000000004",
    sourceAssetId: ASSET_IDS.freediver,
    name: "Editorial image",
    customizationOptions: {
      roles: ["subject"],
      settings: { resolution: ["2 MP"], duration: [], aspectRatio: ["3:4"] },
    },
  },
];

const SITE_ENTRIES: Record<string, unknown> = {
  nav: {
    megaMenus: [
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
            icon: "image",
          },
          {
            name: "Reference mix",
            description: "Blend style, character and composition.",
            href: "/create/image",
            icon: "blocks",
          },
          {
            name: "Character",
            description: "Keep a face consistent across a series.",
            href: "/create/image",
            icon: "circle-user-round",
          },
          {
            name: "Product shot",
            description: "Studio scenes with accurate materials.",
            href: "/create/image",
            icon: "camera",
          },
          {
            name: "Relight",
            description: "Change the light, keep the subject.",
            href: "/create/image",
            icon: "wand-sparkles",
          },
          {
            name: "Upscale",
            description: "Print-ready detail up to 4x.",
            href: "/create/image",
            icon: "maximize-2",
          },
        ],
        previews: [
          SHOWCASE_ITEMS.freediver,
          SHOWCASE_ITEMS.shibuya,
          SHOWCASE_ITEMS.marcoValdez,
          SHOWCASE_ITEMS.freediver,
        ],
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
            icon: "film",
          },
          {
            name: "Image to video",
            description: "Bring an image into motion with camera cues.",
            href: "/create/video",
            icon: "image",
          },
          {
            name: "Camera control",
            description: "Push, orbit, crane and rack focus.",
            href: "/create/video",
            icon: "clapperboard",
          },
          {
            name: "Motion transfer",
            description: "Apply movement from a reference clip.",
            href: "/create/video",
            icon: "disc-3",
          },
          {
            name: "Loop builder",
            description: "4 to 12 second loops",
            href: "/create/video",
            icon: "shapes",
          },
          {
            name: "Upscale",
            description: "Clean detail and extend to 4K.",
            href: "/create/video",
            icon: "maximize-2",
          },
        ],
        previews: [
          SHOWCASE_ITEMS.extraTime,
          SHOWCASE_ITEMS.orangeRoom,
          SHOWCASE_ITEMS.ashfield,
          SHOWCASE_ITEMS.orangeRoom,
        ],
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
            icon: "mic",
          },
          {
            name: "Voice clone",
            description: "Keep a voice consistent across takes.",
            href: "/create/audio",
            icon: "circle-user-round",
          },
          {
            name: "Music",
            description: "Score a scene from a prompt.",
            href: "/create/audio",
            icon: "music",
          },
          {
            name: "Sound effects",
            description: "Foley and ambience on demand.",
            href: "/create/audio",
            icon: "waves",
          },
          {
            name: "Lip sync",
            description: "Match dialogue to a performance.",
            href: "/create/audio",
            icon: "audio-lines",
          },
          {
            name: "Cleanup",
            description: "Remove noise and tighten the mix.",
            href: "/create/audio",
            icon: "wand-sparkles",
          },
        ],
        previews: [
          SHOWCASE_ITEMS.shibuya,
          SHOWCASE_ITEMS.marcoValdez,
          SHOWCASE_ITEMS.freediver,
          SHOWCASE_ITEMS.orangeRoom,
        ],
      },
    ],
  },
  sidebar: {
    primaryLinks: [
      { label: "Create", href: "/create/video", icon: "film" },
      { label: "Explore", href: "/explore", icon: "compass" },
      { label: "Assets", href: "/assets", icon: "folder-open" },
      { label: "Favorites", href: "/favorites", icon: "heart" },
    ],
    secondaryLinks: [
      { label: "Pricing", href: "/pricing", icon: "pricing" },
      { label: "Help", href: "/help", icon: "circle-help" },
    ],
    accountLinks: [{ label: "Settings", href: "/settings/account", icon: "settings" }],
  },
  footer: {
    groups: [
      {
        title: "Create",
        links: [
          { label: "Video studio", href: "/create/video" },
          { label: "Image studio", href: "/create/image" },
          { label: "Explore", href: "/explore" },
          { label: "Assets", href: "/assets" },
        ],
      },
      {
        title: "Account",
        links: [
          { label: "Pricing", href: "/pricing" },
          { label: "Billing", href: "/settings/billing" },
          { label: "Settings", href: "/settings/account" },
          { label: "Help", href: "/help" },
        ],
      },
    ],
    copy: {
      description: "Images and motion in one studio. No subscription, no seat count, no expiring balance.",
      status: "All systems operational",
      copyright: "© 2026 Wildscape.ai. All frames reserved.",
      terms: "Terms",
      privacy: "Privacy",
      payg: "Pay as you go",
    },
  },
  home: {
    wallColumns: [
      [SHOWCASE_ITEMS.extraTime, SHOWCASE_ITEMS.orangeRoom, SHOWCASE_ITEMS.ashfield],
      [SHOWCASE_ITEMS.orangeRoom, SHOWCASE_ITEMS.ashfield, SHOWCASE_ITEMS.extraTime],
      [SHOWCASE_ITEMS.ashfield, SHOWCASE_ITEMS.extraTime, SHOWCASE_ITEMS.orangeRoom],
      [SHOWCASE_ITEMS.extraTime, SHOWCASE_ITEMS.ashfield, SHOWCASE_ITEMS.orangeRoom],
      [SHOWCASE_ITEMS.orangeRoom, SHOWCASE_ITEMS.extraTime, SHOWCASE_ITEMS.ashfield],
    ],
    imageItems: [
      SHOWCASE_ITEMS.freediver,
      SHOWCASE_ITEMS.orangeRoomStill,
      SHOWCASE_ITEMS.shibuya,
      SHOWCASE_ITEMS.marcoValdez,
      SHOWCASE_ITEMS.ashfieldStill,
      SHOWCASE_ITEMS.extraTimeStill,
      SHOWCASE_ITEMS.shibuyaStill,
      SHOWCASE_ITEMS.freediver,
    ],
    videoItems: [
      SHOWCASE_ITEMS.extraTime,
      SHOWCASE_ITEMS.orangeRoom,
      SHOWCASE_ITEMS.ashfield,
      SHOWCASE_ITEMS.extraTime,
      SHOWCASE_ITEMS.orangeRoom,
      SHOWCASE_ITEMS.ashfield,
      SHOWCASE_ITEMS.extraTime,
      SHOWCASE_ITEMS.orangeRoom,
      SHOWCASE_ITEMS.ashfield,
      SHOWCASE_ITEMS.extraTime,
    ],
    pricingItems: [
      SHOWCASE_ITEMS.freediver,
      SHOWCASE_ITEMS.extraTime,
      SHOWCASE_ITEMS.shibuya,
      SHOWCASE_ITEMS.orangeRoom,
      SHOWCASE_ITEMS.marcoValdez,
      SHOWCASE_ITEMS.ashfield,
      SHOWCASE_ITEMS.extraTimeStill,
      SHOWCASE_ITEMS.orangeRoom,
      SHOWCASE_ITEMS.ashfieldStill,
      SHOWCASE_ITEMS.extraTime,
      SHOWCASE_ITEMS.orangeRoomStill,
      SHOWCASE_ITEMS.marcoValdez,
    ],
    pricingPoints: ["No subscription", "Balance never expires", "Cost shown up front"],
  },
  explore: {
    items: EXPLORE_ITEMS,
  },
  pricing: {
    topUpPacks: [
      { id: "five", price: 5, note: "A few shots", accent: "#9cf25e" },
      { id: "fifty", price: 50, note: "Viral reels every day", accent: "#74f01c", popular: true },
      { id: "two-fifty", price: 250, note: "Ad campaign", accent: "#34d399" },
      { id: "thousand", price: 1000, note: "Full production", accent: "#2dd4bf" },
      { id: "five-thousand", price: 5000, note: "Full movie", accent: "#22d3ee" },
      { id: "ten-thousand", price: 10000, note: "Billionaire era", accent: "#38bdf8" },
    ],
  },
  login: {
    hero: SHOWCASE_ITEMS.extraTime,
    thumbnails: [SHOWCASE_ITEMS.orangeRoom, SHOWCASE_ITEMS.ashfield, SHOWCASE_ITEMS.shibuya],
  },
  studio: {
    videoTakes: [SHOWCASE_ITEMS.extraTime, SHOWCASE_ITEMS.orangeRoom, SHOWCASE_ITEMS.ashfield],
    imageTakes: [SHOWCASE_ITEMS.freediver, SHOWCASE_ITEMS.shibuya, SHOWCASE_ITEMS.marcoValdez],
    audioTakes: [
      {
        id: "audio-1",
        title: "Neon Alley VO",
        posterAssetId: ASSET_IDS.shibuya,
        duration: "0:12",
        createdAt: "4 min ago",
      },
      {
        id: "audio-2",
        title: "Orange Room Score",
        posterAssetId: ASSET_IDS.orangeRoomPoster,
        duration: "0:30",
        createdAt: "22 min ago",
      },
      {
        id: "audio-3",
        title: "Last Light Ambience",
        posterAssetId: ASSET_IDS.freediver,
        duration: "0:18",
        createdAt: "1 hr ago",
      },
      {
        id: "audio-4",
        title: "Marco Valdez Theme",
        posterAssetId: ASSET_IDS.marcoValdez,
        duration: "0:24",
        createdAt: "3 hr ago",
      },
    ],
    referenceSamples: {
      subject: ASSET_IDS.marcoValdez,
      scene: ASSET_IDS.shibuya,
      product: ASSET_IDS.freediver,
      motion: ASSET_IDS.extraTimePoster,
    },
  },
};

async function fileExists(path: string): Promise<boolean> {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function seedAssets(): Promise<void> {
  for (const asset of SEED_ASSETS) {
    const absolutePath = resolve(publicDir, asset.localPath);
    let sizeBytes: number;

    if (await fileExists(absolutePath)) {
      const body = await readFile(absolutePath);
      sizeBytes = body.length;
      await storage.putObject({
        bucket: STORAGE_BUCKETS.static,
        key: asset.storageKey,
        body,
        contentType: asset.contentType,
      });
      logger.info({ key: asset.storageKey, bytes: sizeBytes }, "Uploaded static asset");
    } else {
      const existing = await storage.headObject({ bucket: STORAGE_BUCKETS.static, key: asset.storageKey });

      if (!existing) {
        throw new Error(`Missing both local file (${asset.localPath}) and R2 object (${asset.storageKey}).`);
      }

      sizeBytes = existing.contentLength;
      logger.info({ key: asset.storageKey, bytes: sizeBytes }, "Reused existing static asset in R2");
    }

    await query(
      `insert into media_assets (
         id, owner_user_id, kind, origin, content_type, size_bytes, storage_key,
         width, height, duration_ms, aspect_ratio, completed_at
       )
       values ($1, null, $2, 'generated', $3, $4, $5, $6, $7, $8, $9, now())
       on conflict (id) do update set
         kind = excluded.kind,
         origin = excluded.origin,
         content_type = excluded.content_type,
         size_bytes = excluded.size_bytes,
         storage_key = excluded.storage_key,
         width = excluded.width,
         height = excluded.height,
         duration_ms = excluded.duration_ms,
         aspect_ratio = excluded.aspect_ratio,
         completed_at = coalesce(media_assets.completed_at, now())`,
      [
        asset.id,
        asset.kind,
        asset.contentType,
        sizeBytes,
        asset.storageKey,
        asset.width,
        asset.height,
        asset.durationMs,
        asset.aspectRatio,
      ],
    );
  }
}

function extensionFor(contentType: string): string {
  const extension = contentType.split("/")[1]?.toLowerCase() ?? "bin";

  return extension === "jpeg" ? "jpg" : extension;
}

/**
 * A demo library for local accounts: the same files across several upload
 * days, so the assets grid can show day grouping. Never runs in production,
 * and skips an object it already seeded.
 */
async function seedDemoLibrary(): Promise<void> {
  if (config.isProduction()) return;

  const users = await query<{ id: string }>("select id from users");

  if (users.length === 0) return;

  const assetsById = new Map(SEED_ASSETS.map((asset) => [asset.id, asset]));

  for (const user of users) {
    for (const [index, demo] of DEMO_LIBRARY.entries()) {
      const source = assetsById.get(demo.assetId);
      if (!source) continue;

      const key = `${user.id}/demo-${String(index + 1).padStart(2, "0")}.${extensionFor(source.contentType)}`;
      const existing = await query<{ id: string }>(
        "select id from media_assets where owner_user_id = $1 and storage_key = $2",
        [user.id, key],
      );

      if (existing.length > 0) {
        await query("update media_assets set origin = $2 where id = $1", [existing[0].id, demo.origin]);
        continue;
      }

      const object = await storage.getObject({ bucket: STORAGE_BUCKETS.static, key: source.storageKey });

      if (!object) {
        logger.warn({ key: source.storageKey }, "Demo library source missing from R2");
        continue;
      }

      await storage.putObject({
        bucket: STORAGE_BUCKETS.media,
        key,
        body: Buffer.from(object.body),
        contentType: source.contentType,
      });

      await query(
        `insert into media_assets (
           id, owner_user_id, kind, origin, content_type, size_bytes, storage_key,
           width, height, duration_ms, aspect_ratio, completed_at, created_at
         )
         values (
           $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11,
           now() - make_interval(days => $12, hours => $13),
           now() - make_interval(days => $12, hours => $13)
         )`,
        [
          randomUUID(),
          user.id,
          source.kind,
          demo.origin,
          source.contentType,
          object.body.length,
          key,
          source.width,
          source.height,
          source.durationMs,
          source.aspectRatio,
          demo.daysAgo,
          demo.hoursAgo,
        ],
      );
    }
  }

  logger.info({ users: users.length, assets: DEMO_LIBRARY.length }, "Seeded demo library.");
}

async function seedTemplates(): Promise<void> {
  for (const template of SEED_TEMPLATES) {
    await query(
      `insert into templates (id, source_asset_id, name, customization_options, active)
       values ($1, $2, $3, $4::jsonb, true)
       on conflict (id) do update set
         source_asset_id = excluded.source_asset_id,
         name = excluded.name,
         customization_options = excluded.customization_options,
         active = true`,
      [template.id, template.sourceAssetId, template.name, JSON.stringify(template.customizationOptions)],
    );
  }

  logger.info(`Seeded ${SEED_TEMPLATES.length} templates.`);
}

async function seedSiteEntries(): Promise<void> {
  const keys = Object.keys(SITE_ENTRIES);

  for (const key of keys) {
    await query(
      `insert into site_entries (key, data, updated_at)
       values ($1, $2::jsonb, now())
       on conflict (key) do update set
         data = excluded.data,
         updated_at = now()`,
      [key, JSON.stringify(SITE_ENTRIES[key])],
    );
  }

  logger.info({ keys }, `Seeded ${keys.length} site entries.`);
}

async function seed(): Promise<void> {
  await connectInfra();

  try {
    await seedAssets();
    await seedDemoLibrary();
    await seedTemplates();
    await seedSiteEntries();
    logger.info("Seed complete.");
  } finally {
    await disconnectInfra();
  }
}

try {
  await seed();
} catch (error) {
  logger.error({ err: error }, "Seed failed");
  process.exitCode = 1;
}
