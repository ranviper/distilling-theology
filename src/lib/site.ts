import { readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";
import type { SiteContent } from "@/lib/types";

const httpsUrl = z
  .string()
  .trim()
  .url()
  .refine((value) => value.startsWith("https://"), "Use an https link.");

const localOrRemoteImage = z
  .string()
  .trim()
  .max(500)
  .refine((value) => {
    if (value.startsWith("/instagram/")) {
      return /^\/instagram\/[a-zA-Z0-9._-]+$/.test(value);
    }
    try {
      const url = new URL(value);
      return url.protocol === "https:";
    } catch {
      return false;
    }
  }, "Use an https image or a file saved from the studio.");

export const siteSchema = z.object({
  announcement: z.string().trim().max(280),
  tagline: z.string().trim().min(8).max(240),
  about: z.string().trim().min(40).max(4000),
  scripture: z.string().trim().min(8).max(300),
  scriptureRef: z.string().trim().min(3).max(80),
  hosts: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(80),
        role: z.string().trim().max(80),
        bio: z.string().trim().min(1).max(800),
      }),
    )
    .min(1)
    .max(6),
  links: z.object({
    apple: httpsUrl,
    spotify: httpsUrl,
    youtube: httpsUrl,
    patreon: httpsUrl,
    shop: httpsUrl,
    facebook: httpsUrl,
    instagram: httpsUrl,
    x: httpsUrl,
    rss: httpsUrl,
    buzzsprout: httpsUrl,
    sorp: httpsUrl,
  }),
  youtubeChannelId: z.string().trim().regex(/^UC[\w-]{22}$/),
  instagramPosts: z
    .array(
      z.object({
        id: z.string().trim().min(1).max(40),
        imageUrl: localOrRemoteImage,
        permalink: httpsUrl,
        caption: z.string().trim().max(500),
      }),
    )
    .max(12),
});

export const sitePath = path.join(process.cwd(), "content", "site.json");

export async function getSite(): Promise<SiteContent> {
  "use cache";
  cacheLife("hours");
  cacheTag("site");
  const raw = await readFile(sitePath, "utf8");
  return siteSchema.parse(JSON.parse(raw));
}
