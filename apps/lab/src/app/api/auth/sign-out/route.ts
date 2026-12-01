import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { clearSessionCookies } from "@/app/api/auth/cookies";
import { ENGINE_AUTH_PATHS, SESSION_COOKIE } from "@/app/api/auth/constants";
import { clearOAuthCookie } from "@/app/api/auth/oauth/cookies";
import { engineRequest } from "@/lib/engine";

export async function POST() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;

  if (token) {
    await engineRequest(ENGINE_AUTH_PATHS.signOut, { method: "POST", token });
  }

  const response = new NextResponse(null, { status: 204 });
  clearSessionCookies(response);
  clearOAuthCookie(response);

  return response;
}
