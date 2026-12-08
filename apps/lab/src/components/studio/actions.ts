"use server";

import { ENGINE_PATHS } from "@/lib/engine/constants";
import { engineSend } from "@/lib/engine/data";
import { GENERATIONS_PAGE_SIZE } from "./constants";
import { mediaPath } from "@/lib/media/query";
import type {
  EngineAssetPage,
  EngineGenerationView,
  GenerationResponse,
  GetGeneratedMediaResult,
  GetGenerationResult,
  GetGenerationsResult,
  SubmitGenerationInput,
  SubmitGenerationResult,
} from "./types";

const IDEMPOTENCY_HEADER = "Idempotency-Key";

/** Create a generation from the studio; the idempotency key makes a retried press safe. */
export async function submitGeneration(input: SubmitGenerationInput): Promise<SubmitGenerationResult> {
  const result = await engineSend<GenerationResponse>(ENGINE_PATHS.generations, {
    method: "POST",
    headers: { [IDEMPOTENCY_HEADER]: input.idempotencyKey },
    body: {
      kind: "create",
      prompt: input.prompt,
      modelId: input.modelId,
      settings: input.settings,
      inputs: input.inputs,
    },
  });

  if (!result.ok) return { ok: false, status: result.status, message: result.message };

  return { ok: true, generation: result.data.generation };
}

export async function getGeneration(id: string): Promise<GetGenerationResult> {
  const result = await engineSend<{ generation: EngineGenerationView }>(
    `${ENGINE_PATHS.generations}/${encodeURIComponent(id)}`,
    {},
  );

  if (!result.ok) return { ok: false, status: result.status, message: result.message };

  return { ok: true, generation: result.data.generation };
}

export async function getActiveGenerations(): Promise<GetGenerationsResult> {
  const result = await engineSend<{ generations: EngineGenerationView[] }>(
    `${ENGINE_PATHS.generations}?status=active`,
    {},
  );

  if (!result.ok) return { ok: false, status: result.status, message: result.message };

  return { ok: true, generations: result.data.generations, nextCursor: null, total: result.data.generations.length };
}

/** One page of generated video or image media, newest first. */
export async function getGeneratedMedia(
  mode: "video" | "image",
  cursor: string | null,
): Promise<GetGeneratedMediaResult> {
  const result = await engineSend<EngineAssetPage>(
    mediaPath({ origin: "generated", kind: mode, limit: GENERATIONS_PAGE_SIZE, cursor }),
    {},
  );

  if (!result.ok) return { ok: false, status: result.status, message: result.message };

  return {
    ok: true,
    assets: result.data.assets,
    nextCursor: result.data.nextCursor,
  };
}
