import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_HOSTS = new Set(["distillingtheology.com", "www.distillingtheology.com"]);

export function proxy(request: NextRequest) {
  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "")
    .split(",")[0]
    ?.trim()
    .toLowerCase()
    .replace(/:\d+$/, "");

  if (proto === "http" && host && PUBLIC_HOSTS.has(host)) {
    const destination = new URL(request.nextUrl.pathname + request.nextUrl.search, `https://${host}`);
    return NextResponse.redirect(destination, 308);
  }

  return NextResponse.next();
}
