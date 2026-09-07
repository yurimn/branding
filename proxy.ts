import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const id = request.cookies.get("yurim_visitor_id")?.value;
  if (
    !id ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      id,
    )
  ) {
    response.cookies.set("yurim_visitor_id", crypto.randomUUID(), {
      httpOnly: true,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
  }
  // Retire the legacy per-page counter and user-agent-derived identifier.
  for (const name of ["yurim_visitor_key", "yurim_visit_count"]) {
    if (request.cookies.has(name)) response.cookies.delete(name);
  }
  return response;
}

export const config = { matcher: ["/", "/nemodemic"] };
