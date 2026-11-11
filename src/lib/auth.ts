import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";

const COOKIE = "dt_studio";
const MAX_AGE = 60 * 60 * 24 * 7;

const attempts = new Map<string, { count: number; reset: number }>();

function password() {
  const value = process.env.STUDIO_PASSWORD ?? "";
  if (value.length < 10) return null;
  return value;
}

export function studioConfigured() {
  return password() !== null;
}

export function passwordsMatch(input: string) {
  const expected = password();
  if (!expected) return false;
  const left = createHash("sha256").update(input).digest();
  const right = createHash("sha256").update(expected).digest();
  return timingSafeEqual(left, right);
}

function sign(expires: number) {
  const secret = password();
  if (!secret) return null;
  const body = `v1.${expires}`;
  const mac = createHmac("sha256", secret).update(body).digest("base64url");
  return `${body}.${mac}`;
}

export async function isStudioAuthed() {
  const secret = password();
  if (!secret) return false;
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return false;
  const [version, expires, mac] = token.split(".");
  if (version !== "v1" || !expires || !mac) return false;
  const expiry = Number(expires);
  if (!Number.isFinite(expiry) || expiry < Date.now()) return false;
  const expected = createHmac("sha256", secret).update(`${version}.${expires}`).digest("base64url");
  const left = Buffer.from(mac);
  const right = Buffer.from(expected);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

async function cookieSecure() {
  const proto = (await headers()).get("x-forwarded-proto")?.split(",")[0]?.trim();
  return proto === "https";
}

export async function setStudioCookie() {
  const token = sign(Date.now() + MAX_AGE * 1000);
  if (!token) return;
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: await cookieSecure(),
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function clearStudioCookie() {
  (await cookies()).set(COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: await cookieSecure(),
    path: "/",
    maxAge: 0,
  });
}

export function allowAttempt(ip: string) {
  const now = Date.now();
  const row = attempts.get(ip);
  if (!row || row.reset < now) {
    attempts.set(ip, { count: 1, reset: now + 15 * 60 * 1000 });
    return true;
  }
  row.count += 1;
  return row.count <= 8;
}

export function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "local";
}

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
