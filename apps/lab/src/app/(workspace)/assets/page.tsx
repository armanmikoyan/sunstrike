import { Assets } from "@/components/assets";
import type { EngineAsset, MediaItem } from "@/components/media-card/types";
import { toMediaItem } from "@/components/media-card/utils";
import { EMPTY_SITE } from "@/components/site/constants";
import type { SitePayload } from "@/components/site/types";
import { resolveMediaItems, sitePath } from "@/components/site/utils";
import { mediaPath } from "@/lib/media/query";
import { engineCached, engineGet } from "@/lib/engine/data";

export const metadata = {
  title: "Assets",
};

const TRENDING_VIDEOS = 3;

export default async function Page() {
  const [data, site] = await Promise.all([
    engineGet<{ assets: EngineAsset[] }>(mediaPath()),
    engineCached<SitePayload>(sitePath(["explore"])),
  ]);

  const explore = site ?? EMPTY_SITE;
  const assets = (data?.assets ?? []).map(toMediaItem).filter((item): item is MediaItem => item !== null);
  const favoriteIds = (data?.assets ?? []).filter((asset) => asset.favorite).map((asset) => asset.id);
  const trending = resolveMediaItems(explore.entries.explore?.items, explore.assets)
    .filter((item) => item.kind === "video")
    .slice(0, TRENDING_VIDEOS);

  return <Assets assets={assets} trending={trending} favoriteIds={favoriteIds} />;
}
