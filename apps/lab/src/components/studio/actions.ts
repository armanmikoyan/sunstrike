"use server";

import { ENGINE_PATHS } from "@/lib/engine/constants";
import { engineSend } from "@/lib/engine/data";
import type {
  EngineGenerationView,
  GenerationResponse,
  GetGenerationResult,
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

/** Read one generation; polling uses this until the job is terminal. */
export async function getGeneration(id: string): Promise<GetGenerationResult> {
  const result = await engineSend<{ generation: EngineGenerationView }>(
    `${ENGINE_PATHS.generations}/${encodeURIComponent(id)}`,
    {},
  );

  if (!result.ok) return { ok: false, status: result.status, message: result.message };

  return { ok: true, generation: result.data.generation };
}
