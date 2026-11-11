import { NextResponse } from "next/server";
import { clearStudioCookie, sameOrigin } from "@/lib/auth";

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: "Blocked." }, { status: 403 });
  }
  await clearStudioCookie();
  return NextResponse.json({ ok: true });
}
