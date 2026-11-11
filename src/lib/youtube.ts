import { XMLParser } from "fast-xml-parser";
import { cacheLife, cacheTag } from "next/cache";
import { decodeEntities, toPlainText } from "@/lib/sanitize";
import type { Video } from "@/lib/types";

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  isArray: (name) => name === "entry",
});

function asText(value: unknown): string {
  if (typeof value === "string") return decodeEntities(value.trim());
  if (typeof value === "number") return String(value);
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    if (typeof record["#text"] === "string") return decodeEntities(record["#text"].trim());
  }
  return "";
}

export async function getVideos(channelId: string): Promise<Video[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("youtube");
  if (!/^UC[\w-]{22}$/.test(channelId)) return [];
  const url = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`YouTube feed answered ${response.status}`);
  const xml = await response.text();
  if (xml.length > 2_000_000) throw new Error("YouTube feed was larger than expected.");
  const parsed = parser.parse(xml) as { feed?: { entry?: Record<string, unknown>[] } };
  const entries = parsed.feed?.entry ?? [];
  return entries.slice(0, 12).flatMap((entry) => {
    const id = asText(entry["yt:videoId"]);
    if (!/^[\w-]{11}$/.test(id)) return [];
    const group = entry["media:group"] as Record<string, unknown> | undefined;
    const thumb = group?.["media:thumbnail"] as Record<string, unknown> | undefined;
    const thumbnail = asText(thumb?.["@_url"]);
    let safeThumb = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
    try {
      const parsedThumb = new URL(thumbnail);
      if (parsedThumb.protocol === "https:" && parsedThumb.hostname.endsWith("ytimg.com")) {
        safeThumb = thumbnail;
      }
    } catch {
      /* keep the known thumbnail host */
    }
    return [
      {
        id,
        title: asText(entry.title) || "Distilling Theology",
        published: new Date(asText(entry.published)).toISOString(),
        thumbnail: safeThumb,
        description: toPlainText(asText(group?.["media:description"])).slice(0, 280),
      } satisfies Video,
    ];
  });
}
