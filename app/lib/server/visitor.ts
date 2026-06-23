import { cookies, headers } from "next/headers";

export type VisitorInfo = {
  visitorKey: string;
  visitCount: number;
  userAgent: string;
  intro: string;
};

const FALLBACK_VISITOR_KEY = "anonymous";

function toPositiveInteger(value: string | null): number | null {
  if (!value) return null;

  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed < 1) return null;
  return parsed;
}

function createIntro(visitCount: number) {
  return `Visitor #${visitCount}, let me introduce myself.`;
}

export async function getVisitorInfo(): Promise<VisitorInfo> {
  const requestHeaders = await headers();
  const cookieStore = await cookies();

  const visitorKey =
    requestHeaders.get("x-yurim-visitor-key") ??
    cookieStore.get("yurim_visitor_key")?.value ??
    FALLBACK_VISITOR_KEY;
  const visitCount =
    toPositiveInteger(requestHeaders.get("x-yurim-visit-count")) ??
    toPositiveInteger(cookieStore.get("yurim_visit_count")?.value ?? null) ??
    1;
  const userAgent =
    requestHeaders.get("x-yurim-user-agent") ??
    requestHeaders.get("user-agent") ??
    "unknown";

  return {
    visitorKey,
    visitCount,
    userAgent,
    intro: createIntro(visitCount),
  };
}
