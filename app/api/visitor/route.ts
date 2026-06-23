import { NextResponse } from "next/server";
import { getVisitorInfo } from "../../lib/server/visitor";

export async function GET() {
  const visitor = await getVisitorInfo();

  return NextResponse.json({
    visitorKey: visitor.visitorKey,
    visitCount: visitor.visitCount,
    intro: visitor.intro,
  });
}
