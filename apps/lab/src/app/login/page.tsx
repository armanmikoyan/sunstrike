import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { REFRESH_COOKIE, SESSION_COOKIE } from "@/app/api/auth/constants";
import { Login } from "@/components/login";
import { EMPTY_SITE } from "@/components/site/constants";
import type { SitePayload } from "@/components/site/types";
import { resolveMediaItem, resolveMediaItems, sitePath } from "@/components/site/utils";
import { engineCached } from "@/lib/engine/data";
import type { LoginPageProps } from "./types";

export const instant = false;

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: true },
};

export default async function Page({ searchParams }: LoginPageProps) {
  const store = await cookies();

  if (store.has(SESSION_COOKIE) || store.has(REFRESH_COOKIE)) redirect("/");

  const [params, cached] = await Promise.all([searchParams, engineCached<SitePayload>(sitePath(["login"]))]);
  const site = cached ?? EMPTY_SITE;
  const next = typeof params.next === "string" ? params.next : undefined;
  const error = typeof params.error === "string" ? params.error : undefined;
  const login = site.entries.login;
  const hero = login?.hero ? resolveMediaItem(login.hero, site.assets) : null;
  const thumbnails = resolveMediaItems(login?.thumbnails, site.assets);

  return <Login next={next} initialError={error} hero={hero} thumbnails={thumbnails} />;
}
