/** A generation as the engine lists it; the output file is fetched by `outputAssetId`. */
export type EngineGeneration = {
  id: string;
  status: string;
  prompt: string | null;
  modelId: string;
  settings: { aspectRatio?: string; durationSeconds?: number };
  priceMicros: number;
  outputAssetId: string | null;
  createdAt: string;
};
