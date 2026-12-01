import { Library } from "@/components/library";
import type { EngineGeneration } from "@/components/library/types";
import { toGenerationItem } from "@/components/library/utils";
import type { EngineAsset, MediaItem } from "@/components/media-card/types";
import { ENGINE_PATHS } from "@/lib/engine/constants";
import { engineGet } from "@/lib/engine/data";

export const metadata = {
  title: "Library",
};

async function libraryItem(generation: EngineGeneration): Promise<MediaItem | null> {
  if (generation.status !== "succeeded" || !generation.outputAssetId) return null;

  const output = await engineGet<{ asset: EngineAsset }>(
    `${ENGINE_PATHS.media}/${encodeURIComponent(generation.outputAssetId)}`,
  );

  return output ? toGenerationItem(generation, output.asset) : null;
}

export default async function Page() {
  const data = await engineGet<{ generations: EngineGeneration[] }>(ENGINE_PATHS.generations);
  const items = await Promise.all((data?.generations ?? []).map(libraryItem));

  return <Library items={items.filter((item): item is MediaItem => item !== null)} />;
}
