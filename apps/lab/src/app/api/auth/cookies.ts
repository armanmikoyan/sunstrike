import { NextResponse } from "next/server";
import { REFRESH_COOKIE, REFRESH_MAX_AGE, SESSION_COOKIE } from "./constants";
import type { AuthSession } from "./types";
import { cookieOptions, sessionMaxAge } from "./utils";

export function setSessionCookies(response: NextResponse, session: AuthSession): void {
  response.cookies.set(SESSION_COOKIE, session.accessToken, cookieOptions(sessionMaxAge(session.expiresAt)));
  response.cookies.set(REFRESH_COOKIE, session.refreshToken, cookieOptions(REFRESH_MAX_AGE));
}

export function clearSessionCookies(response: NextResponse): void {
  response.cookies.set(SESSION_COOKIE, "", cookieOptions(0));
  response.cookies.set(REFRESH_COOKIE, "", cookieOptions(0));
}

/** The signed-in user for the browser, with the session stored in cookies. */
export function sessionResponse(session: AuthSession): NextResponse {
  const response = NextResponse.json({ user: session.user });
  setSessionCookies(response, session);

  return response;
}
