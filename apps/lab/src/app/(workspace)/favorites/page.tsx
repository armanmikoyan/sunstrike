import { Favorites } from "@/components/favorites";
import type { EngineAsset, MediaItem } from "@/components/media-card/types";
import { toMediaItem } from "@/components/media-card/utils";
import { mediaPath } from "@/lib/media/query";
import { engineGet } from "@/lib/engine/data";

export const metadata = {
  title: "Favorites",
};

export default async function Page() {
  const favorites = await engineGet<{ assets: EngineAsset[] }>(mediaPath({ favorite: true }));
  const items = (favorites?.assets ?? []).map(toMediaItem).filter((item): item is MediaItem => item !== null);

  return <Favorites items={items} />;
}
