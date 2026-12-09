import { engineCached } from "@/lib/engine/data";
import { EMPTY_SITE } from "@/components/site/constants";
import type { SitePayload } from "@/components/site/types";
import { Explore } from "@/components/explore";
import { resolveMediaItems, sitePath } from "@/components/site/utils";
import { getFavoriteIds } from "@/lib/favorites/query";

export const metadata = {
  title: "Explore",
};

export default async function Page() {
  const [site, favoriteIds] = await Promise.all([engineCached<SitePayload>(sitePath(["explore"])), getFavoriteIds()]);
  const items = resolveMediaItems((site ?? EMPTY_SITE).entries.explore?.items, (site ?? EMPTY_SITE).assets);

  return <Explore items={items} favoriteIds={favoriteIds} />;
}
