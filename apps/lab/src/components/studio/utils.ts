import { formatUSDRate } from "@/components/pricing/utils";
import type {
  GenerationMode,
  GenerationTask,
  InputRole,
  InputSlot,
  ModelOption,
  Offering,
  QuoteRequest,
} from "./types";
import {
  ASPECT_RATIOS,
  DURATION_SPOKEN_UNIT,
  MICROS_PER_USD,
  PRICE_UNIT_SUFFIX,
  QUOTE_KIND,
  TAB_SLOTS,
  TASK_ROLES,
} from "./constants";

export function aspectRatiosFor(model: ModelOption) {
  return ASPECT_RATIOS.filter((ratio) => model.capabilities.aspectRatios.includes(ratio.value));
}

export function durationsFor(model: ModelOption) {
  return model.capabilities.durationsSeconds;
}

export function resolutionsFor(model: ModelOption) {
  return model.capabilities.resolutions;
}

export function microsToUSD(micros: number) {
  return micros / MICROS_PER_USD;
}

export function toModelOption({ model, price }: Offering): ModelOption {
  const { tiers, resolutionMultipliers, audioMultiplier } = price.rules;

  return {
    id: model.id,
    slug: model.slug,
    displayName: model.name,
    summary: model.summary,
    vendor: model.vendor,
    capabilities: model.capabilities,
    unit: price.unit,
    unitPrice: microsToUSD(price.unitPriceMicros),
    priceVaries: Object.values(resolutionMultipliers).some((multiplier) => multiplier > 1) || audioMultiplier > 1,
    tiers: tiers.map((tier) => ({ minQuantity: tier.minQuantity, unitPrice: microsToUSD(tier.unitPriceMicros) })),
    example: { units: price.example.units, total: microsToUSD(price.example.totalMicros) },
  };
}

export function modelsForMode(models: readonly ModelOption[], mode: GenerationMode) {
  return models.filter((model) => model.capabilities.modes.includes(mode));
}

/** Synced tasks win; before a sync, infer from mode and which input kinds the model accepts. */
export function supportsModelTask(model: ModelOption, task: GenerationTask) {
  const tasks = model.capabilities.tasks;
  const inputs = model.capabilities.inputs;

  if (tasks && tasks.length > 0) return tasks.includes(task);

  switch (task) {
    case "text_to_video":
      return model.capabilities.modes.includes("video");
    case "text_to_image":
      return model.capabilities.modes.includes("image");
    case "video_to_video":
    case "motion_control":
      return model.capabilities.modes.includes("video") && inputs.includes("video");
    default:
      return inputs.includes("image") || inputs.includes("audio");
  }
}

/** The slots a task reads, in the order the engine expects them. */
export function inputSlotsForTask(model: ModelOption, task: GenerationTask): InputSlot[] {
  const roles = TASK_ROLES[task];
  const declared = (model.capabilities.inputSlots ?? []).filter((slot) => roles.includes(slot.role));

  if (declared.length > 0) return declared;

  return TAB_SLOTS[task] ?? [];
}

/** Create Video becomes reference-to-video once images are attached. */
export function resolveGenerationTask(tab: GenerationTask, inputs: readonly { role: string }[]): GenerationTask {
  if (tab === "text_to_video" && inputs.some((input) => input.role === "reference_image")) return "reference_image";

  return tab;
}

export function formatDuration(seconds: number) {
  return `${seconds}s`;
}

export function formatDurationRange(options: readonly number[]) {
  const first = options[0];
  const last = options.at(-1);

  if (first === undefined || last === undefined) return "";

  return first === last ? formatDuration(first) : `${first}–${formatDuration(last)}`;
}

export function spokenDuration(seconds: number) {
  return `${seconds} ${DURATION_SPOKEN_UNIT}`;
}

export function durationIndex(options: readonly number[], seconds: number) {
  return Math.max(0, options.indexOf(seconds));
}

export function formatRate(model: ModelOption) {
  return `${formatUSDRate(model.unitPrice)}${PRICE_UNIT_SUFFIX[model.unit]}`;
}

export function quoteQuery(request: QuoteRequest) {
  const params = new URLSearchParams({
    kind: QUOTE_KIND,
    modelId: request.modelId,
    mode: request.mode,
    resolution: request.resolution,
    aspectRatio: request.aspectRatio,
    audio: String(request.audio),
  });

  if (request.durationSeconds !== null) params.set("durationSeconds", String(request.durationSeconds));

  return params.toString();
}

export function slots(count: number) {
  return Array.from({ length: count }, (_, index) => index);
}

const ROLE_LABELS: Record<InputRole, string> = {
  first_frame: "Start frame",
  last_frame: "End frame",
  reference_image: "Reference images",
  source_video: "Source video",
  reference_video: "Reference video",
  reference_audio: "Audio",
};

const ROLE_HINTS: Record<InputRole, string> = {
  first_frame: "The frame the shot opens on.",
  last_frame: "The frame the shot ends on.",
  reference_image: "Optional — guide the look or subject.",
  source_video: "The clip to edit.",
  reference_video: "A clip that carries the motion.",
  reference_audio: "Optional — guide the soundtrack.",
};

export function slotLabel(task: GenerationTask, role: InputRole): string {
  if (task === "motion_control" && role === "reference_video") return "Motion video";
  if (task === "motion_control" && role === "reference_image") return "Character image";
  if (task === "motion_control" && role === "source_video") return "Motion video";

  return ROLE_LABELS[role];
}

export function slotHint(task: GenerationTask, role: InputRole): string {
  if (task === "motion_control" && role === "reference_video") return "A 3–30s clip of one person.";
  if (task === "motion_control" && role === "reference_image") return "A photo that shows the face and body.";

  return ROLE_HINTS[role];
}
