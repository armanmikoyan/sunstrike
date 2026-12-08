import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { EngineBalance } from "@/components/billing/types";
import { EMPTY_SITE } from "@/components/site/constants";
import type { SitePayload } from "@/components/site/types";
import { resolvePresetItems, sitePath } from "@/components/site/utils";
import { Studio } from "@/components/studio";
import { GENERATION_MODES, GENERATIONS_PAGE_SIZE, STUDIO_LABELS } from "@/components/studio/constants";
import type { EngineAsset, MediaItem } from "@/components/media-card/types";
import { toMediaItem } from "@/components/media-card/utils";
import type { EngineAssetPage, OfferingsResponse } from "@/components/studio/types";
import { assetToRender, microsToUSD, toModelOption } from "@/components/studio/utils";
import { ENGINE_PATHS } from "@/lib/engine/constants";
import { mediaPath } from "@/lib/media/query";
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

  const generated =
    mode === "audio"
      ? Promise.resolve(null)
      : engineGet<EngineAssetPage>(mediaPath({ origin: "generated", kind: mode, limit: GENERATIONS_PAGE_SIZE }));

  const [cachedSite, offerings, billing, media, favorites, history] = await Promise.all([
    engineCached<SitePayload>(sitePath(["studio"])),
    engineCached<OfferingsResponse>(ENGINE_PATHS.offerings),
    engineGet<{ balance: EngineBalance }>(ENGINE_PATHS.balance),
    engineGet<{ assets: EngineAsset[] }>(mediaPath()),
    engineGet<{ assets: EngineAsset[] }>(mediaPath({ favorite: true })),
    generated,
  ]);
  const site = cachedSite ?? EMPTY_SITE;
  const studio = site.entries.studio;
  const models = offerings?.offerings.map(toModelOption) ?? [];
  const presets = resolvePresetItems([...(studio?.videoTakes ?? []), ...(studio?.imageTakes ?? [])], site.assets);
  const assets = (media?.assets ?? []).map(toMediaItem).filter((item): item is MediaItem => item !== null);
  const favoriteAssets = (favorites?.assets ?? []).map(toMediaItem).filter((item): item is MediaItem => item !== null);
  const initialGenerations = (history?.assets ?? []).map(assetToRender);

  return (
    <Studio
      initialMode={mode}
      models={models}
      takes={studioTakes(mode, site)}
      presets={presets}
      assets={assets}
      favorites={favoriteAssets}
      balance={microsToUSD(billing?.balance.availableMicros ?? 0)}
      initialGenerations={initialGenerations}
      initialGenerationsCursor={history?.nextCursor ?? null}
    />
  );
}
