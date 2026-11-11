import { NextResponse } from "next/server";
import {
  allowAttempt,
  clientIp,
  passwordsMatch,
  sameOrigin,
  setStudioCookie,
  studioConfigured,
} from "@/lib/auth";

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: "Blocked." }, { status: 403 });
  }
  if (!studioConfigured()) {
    return NextResponse.json(
      { error: "Set STUDIO_PASSWORD before signing in." },
      { status: 503 },
    );
  }
  if (!allowAttempt(clientIp(request))) {
    return NextResponse.json(
      { error: "Too many tries. Wait a few minutes." },
      { status: 429 },
    );
  }
  let password = "";
  try {
    const body = (await request.json()) as { password?: unknown };
    password = typeof body.password === "string" ? body.password : "";
  } catch {
    return NextResponse.json({ error: "Send a password." }, { status: 400 });
  }
  if (!passwordsMatch(password)) {
    return NextResponse.json({ error: "That password does not match." }, { status: 401 });
  }
  await setStudioCookie();
  return NextResponse.json({ ok: true });
}
