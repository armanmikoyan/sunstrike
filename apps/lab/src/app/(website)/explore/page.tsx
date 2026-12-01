import { engineCached } from "@/lib/engine/data";
import { EMPTY_SITE } from "@/components/site/constants";
import type { SitePayload } from "@/components/site/types";
import { Explore } from "@/components/explore";
import { resolveMediaItems, sitePath } from "@/components/site/utils";

export const metadata = {
  title: "Explore",
};

export default async function Page() {
  const site = (await engineCached<SitePayload>(sitePath(["explore"]))) ?? EMPTY_SITE;
  const items = resolveMediaItems(site.entries.explore?.items, site.assets);

  return <Explore items={items} />;
}
