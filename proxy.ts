import { NextRequest, NextResponse } from "next/server";

const VISITOR_KEY_COOKIE = "yurim_visitor_key";
const VISIT_COUNT_COOKIE = "yurim_visit_count";

function parseVisitCount(value: string | undefined) {
  if (!value) return 0;

  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed < 0) return 0;
  return parsed;
}

async function sha256(input: string) {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function proxy(request: NextRequest) {
  const userAgent = request.headers.get("user-agent") ?? "unknown";
  const existingVisitorKey = request.cookies.get(VISITOR_KEY_COOKIE)?.value;
  const visitCount = parseVisitCount(
    request.cookies.get(VISIT_COUNT_COOKIE)?.value,
  );
  const nextVisitCount = visitCount + 1;
  const visitorKey =
    existingVisitorKey ??
    (await sha256(`${userAgent}:${request.nextUrl.hostname}`)).slice(0, 20);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-yurim-visitor-key", visitorKey);
  requestHeaders.set("x-yurim-visit-count", String(nextVisitCount));
  requestHeaders.set("x-yurim-user-agent", userAgent);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  response.cookies.set(VISITOR_KEY_COOKIE, visitorKey, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  response.cookies.set(VISIT_COUNT_COOKIE, String(nextVisitCount), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });

  return response;
}

export const config = {
  matcher: ["/"],
};
