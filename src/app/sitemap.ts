import type { MetadataRoute } from "next";
import { getEpisodes } from "@/lib/episodes";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://distillingtheology.com";
  const staticRoutes = ["", "/episodes", "/watch", "/about", "/support"].map((path) => ({
    url: `${base}${path || "/"}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
  try {
    const episodes = await getEpisodes();
    return [
      ...staticRoutes,
      ...episodes.map((episode) => ({
        url: `${base}${episode.pageUrl}`,
        lastModified: episode.published,
        changeFrequency: "monthly" as const,
        priority: 0.5,
      })),
    ];
  } catch {
    return staticRoutes;
  }
}
