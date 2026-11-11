import { XMLParser } from "fast-xml-parser";
import { cacheLife, cacheTag } from "next/cache";
import { decodeEntities, toPlainText, toSafeHtml } from "@/lib/sanitize";
import type { Chapter, Episode } from "@/lib/types";

export const FEED_URL = "https://rss.buzzsprout.com/628474.rss";

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  isArray: (name) => name === "item" || name === "psc:chapter",
});

function asText(value: unknown): string {
  if (typeof value === "string") return decodeEntities(value.trim());
  if (typeof value === "number") return String(value);
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    if (typeof record.__cdata === "string") return decodeEntities(record.__cdata.trim());
    if (typeof record["#text"] === "string") return decodeEntities(record["#text"].trim());
  }
  return "";
}

function clockToSeconds(value: string) {
  const parts = value.split(":").map((part) => Number(part));
  if (parts.some((part) => Number.isNaN(part))) return 0;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 1) return parts[0];
  return 0;
}

function parseDuration(value: unknown) {
  const raw = asText(value);
  if (/^\d+$/.test(raw)) return Number(raw);
  return clockToSeconds(raw);
}

function allowedAudio(url: string) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && parsed.hostname.endsWith("buzzsprout.com");
  } catch {
    return false;
  }
}

function allowedArt(url: string) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && parsed.hostname === "storage.buzzsprout.com";
  } catch {
    return false;
  }
}

function splitTitle(title: string) {
  const match = title.trim().match(/^Ep\.?\s*(\d+)\s*:\s*(.+?)\s*\/\/\s*(.+)$/i);
  if (!match) {
    const numberMatch = title.match(/Ep\.?\s*(\d+)/i);
    return {
      episode: numberMatch ? Number(numberMatch[1]) : null,
      doctrine: null,
      tasting: null,
    };
  }
  return {
    episode: Number(match[1]),
    doctrine: match[2].trim(),
    tasting: match[3].replace(/^tasting\s+/i, "").trim(),
  };
}

function chaptersFrom(item: Record<string, unknown>): Chapter[] {
  const block = item["psc:chapters"] as Record<string, unknown> | undefined;
  const raw = block?.["psc:chapter"];
  if (!Array.isArray(raw)) return [];
  return raw
    .map((chapter) => {
      const record = chapter as Record<string, unknown>;
      const title = asText(record["@_title"]);
      const start = clockToSeconds(asText(record["@_start"]));
      return { title, start };
    })
    .filter((chapter) => chapter.title);
}

function parseFeed(xml: string, showArt: string): Episode[] {
  const parsed = parser.parse(xml) as {
    rss?: { channel?: Record<string, unknown> };
  };
  const channel = parsed.rss?.channel;
  if (!channel) return [];
  const channelArt = asText(
    (channel["itunes:image"] as Record<string, unknown> | undefined)?.["@_href"],
  );
  const artworkFallback = allowedArt(channelArt) ? channelArt : showArt;
  const items = Array.isArray(channel.item) ? channel.item : [];

  return items.flatMap((item) => {
    const record = item as Record<string, unknown>;
    const guid = asText(record.guid);
    const id = guid.replace(/^Buzzsprout-/, "");
    if (!/^\d{1,12}$/.test(id)) return [];
    const enclosure = record.enclosure as Record<string, unknown> | undefined;
    const audioUrl = asText(enclosure?.["@_url"]);
    if (!allowedAudio(audioUrl)) return [];
    const title = asText(record.title) || "Untitled episode";
    const htmlSource = asText(record["content:encoded"]) || asText(record.description);
    const summarySource = toPlainText(asText(record["itunes:summary"]) || htmlSource);
    const itemArt = asText(
      (record["itunes:image"] as Record<string, unknown> | undefined)?.["@_href"],
    );
    const split = splitTitle(title);
    const episodeNumber = asText(record["itunes:episode"]);
    return [
      {
        id,
        title,
        episode: episodeNumber ? Number(episodeNumber) : split.episode,
        doctrine: split.doctrine,
        tasting: split.tasting,
        summary: summarySource.slice(0, 420),
        html: toSafeHtml(htmlSource),
        audioUrl,
        duration: parseDuration(record["itunes:duration"]),
        published: new Date(asText(record.pubDate)).toISOString(),
        artwork: allowedArt(itemArt) ? itemArt : artworkFallback,
        chapters: chaptersFrom(record),
        pageUrl: `/episodes/${id}`,
      } satisfies Episode,
    ];
  });
}

export async function getEpisodes(): Promise<Episode[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("episodes");
  const response = await fetch(FEED_URL, {
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) {
    throw new Error(`Buzzsprout feed answered ${response.status}`);
  }
  const xml = await response.text();
  if (xml.length > 5_000_000) throw new Error("Buzzsprout feed was larger than expected.");
  return parseFeed(xml, "/brand/cover.jpg");
}
