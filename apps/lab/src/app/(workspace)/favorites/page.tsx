import { Favorites } from "@/components/favorites";
import type { FavoriteAssetsResponse } from "@/components/favorites/types";
import type { MediaItem } from "@/components/media-card/types";
import { toMediaItem } from "@/components/media-card/utils";
import { ENGINE_PATHS } from "@/lib/engine/constants";
import { engineGet } from "@/lib/engine/data";

export const metadata = {
  title: "Favorites",
};

export default async function Page() {
  const favorites = await engineGet<FavoriteAssetsResponse>(ENGINE_PATHS.favorites);
  const items = (favorites?.assets ?? []).map(toMediaItem).filter((item): item is MediaItem => item !== null);

  return <Favorites items={items} />;
}
