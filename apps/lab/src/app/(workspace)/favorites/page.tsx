import { Favorites } from "@/components/favorites";
import type { MediaItem } from "@/components/media-card/types";
import { toMediaItem } from "@/components/media-card/utils";
import { getFavorites } from "@/lib/favorites/query";

export const metadata = {
  title: "Favorites",
};

export default async function Page() {
  const favorites = await getFavorites();
  const items = (favorites?.assets ?? []).map(toMediaItem).filter((item): item is MediaItem => item !== null);

  return <Favorites items={items} initialCursor={favorites?.nextCursor ?? null} />;
}
