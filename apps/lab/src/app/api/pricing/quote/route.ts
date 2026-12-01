import { NextResponse, type NextRequest } from "next/server";
import { engineRequest, errorResponse } from "@/lib/engine";
import { ENGINE_PATHS } from "@/lib/engine/constants";

export async function GET(request: NextRequest) {
  const result = await engineRequest<unknown>(`${ENGINE_PATHS.quote}${request.nextUrl.search}`);

  if (!result.ok) return errorResponse(result);

  return NextResponse.json(result.data);
}
