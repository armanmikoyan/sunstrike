import { Assets } from "@/components/assets";
import type { EngineAsset, MediaItem } from "@/components/media-card/types";
import { toMediaItem } from "@/components/media-card/utils";
import { ENGINE_PATHS } from "@/lib/engine/constants";
import { engineGet } from "@/lib/engine/data";

export const metadata = {
  title: "Assets",
};

export default async function Page() {
  const data = await engineGet<{ assets: EngineAsset[] }>(ENGINE_PATHS.media);
  const assets = (data?.assets ?? []).map(toMediaItem).filter((item): item is MediaItem => item !== null);

  return <Assets assets={assets} />;
}
