import type { Metadata } from "next";
import { VideoGallery } from "@/components/video-gallery";
import { getSite } from "@/lib/site";
import { getVideos } from "@/lib/youtube";
import type { Video } from "@/lib/types";

export const metadata: Metadata = {
  title: "Watch",
  description: "Distilling Theology on YouTube. The longer format, in full.",
};

export default async function WatchPage() {
  const site = await getSite();
  let videos: Video[] = [];
  let error = false;
  try {
    videos = await getVideos(site.youtubeChannelId);
  } catch {
    error = true;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <p className="text-[11px] uppercase tracking-[0.35em] text-brass">YouTube</p>
      <h1 className="mt-3 font-display text-4xl tracking-wide text-parchment sm:text-5xl">Watch</h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Since the return at the end of 2025, episodes are published in full on the channel. Audio still
        lives on the podcast feed.
      </p>
      <div className="mt-10">
        {error || videos.length === 0 ? (
          <div className="border border-border bg-[#1a120c] p-6">
            <p className="font-reading text-2xl text-parchment">The channel feed did not answer.</p>
            <a href={site.links.youtube} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex text-sm text-brass">
              Open YouTube
            </a>
          </div>
        ) : (
          <VideoGallery videos={videos} featured />
        )}
      </div>
    </div>
  );
}
