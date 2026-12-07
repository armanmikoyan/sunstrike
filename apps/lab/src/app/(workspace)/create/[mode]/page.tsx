import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { EngineBalance } from "@/components/billing/types";
import type { FavoriteAssetsResponse } from "@/components/favorites/types";
import { EMPTY_SITE } from "@/components/site/constants";
import type { SitePayload } from "@/components/site/types";
import { resolvePresetItems, sitePath } from "@/components/site/utils";
import { Studio } from "@/components/studio";
import { GENERATION_MODES, STUDIO_LABELS } from "@/components/studio/constants";
import type { EngineAsset, MediaItem } from "@/components/media-card/types";
import { toMediaItem } from "@/components/media-card/utils";
import type { OfferingsResponse } from "@/components/studio/types";
import { microsToUSD, toModelOption } from "@/components/studio/utils";
import { ENGINE_PATHS } from "@/lib/engine/constants";
import { engineCached, engineGet } from "@/lib/engine/data";
import type { CreatePageProps } from "./types";
import { isGenerationMode, studioTakes } from "./utils";

export function generateStaticParams() {
  return GENERATION_MODES.map((mode) => ({ mode }));
}

export async function generateMetadata({ params }: CreatePageProps): Promise<Metadata> {
  const { mode } = await params;

  return { title: isGenerationMode(mode) ? STUDIO_LABELS[mode] : undefined };
}

export default async function Page({ params }: CreatePageProps) {
  const { mode } = await params;
  if (!isGenerationMode(mode)) notFound();

  const [cachedSite, offerings, billing, media, favorites] = await Promise.all([
    engineCached<SitePayload>(sitePath(["studio"])),
    engineCached<OfferingsResponse>(ENGINE_PATHS.offerings),
    engineGet<{ balance: EngineBalance }>(ENGINE_PATHS.balance),
    engineGet<{ assets: EngineAsset[] }>(ENGINE_PATHS.media),
    engineGet<FavoriteAssetsResponse>(ENGINE_PATHS.favorites),
  ]);
  const site = cachedSite ?? EMPTY_SITE;
  const studio = site.entries.studio;
  const presets = resolvePresetItems([...(studio?.videoTakes ?? []), ...(studio?.imageTakes ?? [])], site.assets);
  const assets = (media?.assets ?? []).map(toMediaItem).filter((item): item is MediaItem => item !== null);
  const favoriteAssets = (favorites?.assets ?? []).map(toMediaItem).filter((item): item is MediaItem => item !== null);

  return (
    <Studio
      initialMode={mode}
      models={offerings?.offerings.map(toModelOption) ?? []}
      takes={studioTakes(mode, site)}
      presets={presets}
      assets={assets}
      favorites={favoriteAssets}
      balance={microsToUSD(billing?.balance.availableMicros ?? 0)}
    />
  );
}
