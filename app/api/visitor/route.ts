import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { getVisitorCounts, recordVisitor } from "../../lib/server/visitor";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const cookieName = "yurim_visitor_id";
const uuid =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const headers = { "Cache-Control": "no-store" };
function unavailable() {
  return NextResponse.json(
    { error: "Visitor count is temporarily unavailable" },
    { status: 503, headers },
  );
}
export async function GET() {
  try {
    return NextResponse.json(await getVisitorCounts(), { headers });
  } catch {
    return unavailable();
  }
}
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (
    (origin && origin !== request.nextUrl.origin) ||
    request.headers.get("sec-fetch-site") === "cross-site"
  ) {
    return NextResponse.json(
      { error: "Invalid origin" },
      { status: 403, headers },
    );
  }
  const existing = request.cookies.get(cookieName)?.value;
  const id = existing && uuid.test(existing) ? existing : randomUUID();
  try {
    const counts = await recordVisitor(id);
    const response = NextResponse.json(counts, { headers });
    response.cookies.set(cookieName, id, {
      httpOnly: true,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
    return response;
  } catch {
    return unavailable();
  }
}
