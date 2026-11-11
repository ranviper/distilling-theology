import type { Metadata } from "next";
import { EpisodeArchive } from "@/components/episode-archive";
import { getEpisodes } from "@/lib/episodes";
import { getSite } from "@/lib/site";
import type { Episode } from "@/lib/types";

export const metadata: Metadata = {
  title: "Episodes",
  description: "Every episode of Distilling Theology, played from the Buzzsprout feed.",
};

export default async function EpisodesPage() {
  const site = await getSite();
  let episodes: Episode[] = [];
  let error = false;
  try {
    episodes = await getEpisodes();
  } catch {
    error = true;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <p className="text-[11px] uppercase tracking-[0.35em] text-brass">The archive</p>
      <h1 className="mt-3 font-display text-4xl tracking-wide text-parchment sm:text-5xl">Episodes</h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Audio plays from the Buzzsprout feed. New episodes show up here within the hour after they
        publish. Search by doctrine or by what was in the glass.
      </p>
      {error ? (
        <div className="mt-10 border border-border bg-[#1a120c] p-6">
          <p className="font-reading text-2xl text-parchment">The feed did not answer.</p>
          <a href={site.links.buzzsprout} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex text-sm text-brass">
            Listen on Buzzsprout
          </a>
        </div>
      ) : (
        <div className="mt-10">
          <EpisodeArchive episodes={episodes} />
        </div>
      )}
    </div>
  );
}
