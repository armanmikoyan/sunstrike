import { NextResponse } from "next/server";
import {
  clearSessionCookies,
  isRejectedToken,
  readSessionTokens,
  requestRefresh,
  requestSession,
  sessionResponse,
} from "@/app/api/auth/session";
import { errorResponse } from "@/app/api/_engine";

function noSession() {
  const response = NextResponse.json({ user: null });
  clearSessionCookies(response);

  return response;
}

export async function GET() {
  const { accessToken, refreshToken } = await readSessionTokens();

  if (accessToken) {
    const current = await requestSession(accessToken);

    if (current.ok) return NextResponse.json({ user: current.data.user });

    if (!isRejectedToken(current.status)) return errorResponse(current);
  }

  if (!refreshToken) return noSession();

  const refreshed = await requestRefresh(refreshToken);

  if (!refreshed.ok) {
    return isRejectedToken(refreshed.status) ? noSession() : errorResponse(refreshed);
  }

  return sessionResponse(refreshed.data);
}
