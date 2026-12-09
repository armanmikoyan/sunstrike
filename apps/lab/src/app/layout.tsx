import { Suspense, type ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Providers } from "@/app/providers";
import { AppShell } from "@/app/shell";
import { SOCIAL_SRC } from "@/components/brand/constants";
import { GoogleOneTap } from "@/components/auth/google-one-tap";
import { CookieConsent } from "@/components/cookie-consent";
import type { EngineBalance } from "@/components/billing/types";
import { NavBalance, NavBalanceSkeleton } from "@/components/nav/nav-balance";
import type { SerializedMegaMenu } from "@/components/nav/types";
import { formatUSD } from "@/components/pricing/utils";
import { EMPTY_SITE } from "@/components/site/constants";
import type { SitePayload } from "@/components/site/types";
import { resolveMediaItems, sitePath } from "@/components/site/utils";
import { microsToUSD } from "@/components/studio/utils";
import { ENGINE_PATHS } from "@/lib/engine/constants";
import { engineCached, engineGet } from "@/lib/engine/data";
import { INSTRUMENT_SERIF, INTER, SPACE_GROTESK, SPACE_MONO } from "@/app/fonts";
import "./globals.css";

const SITE_URL = process.env.SITE_URL ?? "https://wildscape.ai";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Wildscape.ai",
  title: {
    default: "Wildscape.ai — Generative Studio",
    template: "%s — Wildscape.ai",
  },
  description: "Generate cinematic video and images from a prompt. Pay as you go, keep every frame.",
  icons: {
    icon: [
      { url: "/brand/favicon.ico", sizes: "any" },
      { url: "/brand/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: { url: "/brand/apple-icon.png", sizes: "180x180" },
  },
  openGraph: {
    title: "Wildscape.ai — Generative Studio",
    description: "Generate cinematic video and images from a prompt. Pay as you go, keep every frame.",
    siteName: "Wildscape.ai",
    type: "website",
    images: [{ url: SOCIAL_SRC, width: 1200, height: 630, alt: "Wildscape.ai" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [SOCIAL_SRC],
  },
};

export const viewport: Viewport = {
  themeColor: "#0f1113",
  colorScheme: "dark",
};

async function balance(): Promise<number> {
  const data = await engineGet<{ balance: EngineBalance }>(ENGINE_PATHS.balance);

  return microsToUSD(data?.balance.availableMicros ?? 0);
}

async function NavSession() {
  return <NavBalance balance={await balance()} />;
}

async function SidebarBalance() {
  return <>{formatUSD(await balance())}</>;
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const site = (await engineCached<SitePayload>(sitePath(["nav", "sidebar"]))) ?? EMPTY_SITE;
  const navMenus: SerializedMegaMenu[] | undefined = site.entries.nav?.megaMenus.map((menu) => ({
    ...menu,
    previews: resolveMediaItems(menu.previews, site.assets),
  }));
  const sidebar = site.entries.sidebar ?? null;

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`dark scroll-smooth motion-reduce:scroll-auto ${INTER.variable} ${SPACE_GROTESK.variable} ${SPACE_MONO.variable} ${INSTRUMENT_SERIF.variable}`}
    >
      <body>
        <Providers>
          <AppShell
            navMenus={navMenus}
            sidebar={sidebar}
            navSession={
              <Suspense fallback={<NavBalanceSkeleton />}>
                <NavSession />
              </Suspense>
            }
            sidebarBalance={
              <Suspense fallback={<span className="inline-block h-3.5 w-11 skeleton-pulse rounded bg-white/8" />}>
                <SidebarBalance />
              </Suspense>
            }
          >
            {children}
          </AppShell>
          <GoogleOneTap />
          <CookieConsent />
        </Providers>
      </body>
    </html>
  );
}
