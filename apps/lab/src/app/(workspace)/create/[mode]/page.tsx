import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { EngineBalance } from "@/components/billing/types";
import { EMPTY_SITE } from "@/components/site/constants";
import type { SitePayload } from "@/components/site/types";
import { sitePath } from "@/components/site/utils";
import { Studio } from "@/components/studio";
import { GENERATION_MODES, STUDIO_LABELS } from "@/components/studio/constants";
import type { OfferingsResponse, Template } from "@/components/studio/types";
import { microsToUSD, toModelOption } from "@/components/studio/utils";
import { ENGINE_PATHS } from "@/lib/engine/constants";
import { engineCached, engineGet } from "@/lib/engine/data";
import type { CreatePageProps } from "./types";
import { isGenerationMode, studioReferencePoster, studioTakes } from "./utils";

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

  const [cachedSite, offerings, templates, billing] = await Promise.all([
    engineCached<SitePayload>(sitePath(["studio"])),
    engineCached<OfferingsResponse>(ENGINE_PATHS.offerings),
    engineCached<{ templates: Template[] }>(ENGINE_PATHS.templates),
    engineGet<{ balance: EngineBalance }>(ENGINE_PATHS.balance),
  ]);
  const site = cachedSite ?? EMPTY_SITE;

  return (
    <Studio
      initialMode={mode}
      models={offerings?.offerings.map(toModelOption) ?? []}
      takes={studioTakes(mode, site)}
      templates={templates?.templates ?? []}
      balance={microsToUSD(billing?.balance.availableMicros ?? 0)}
      referencePoster={studioReferencePoster(site)}
    />
  );
}
