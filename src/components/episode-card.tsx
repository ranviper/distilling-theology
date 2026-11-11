import Link from "next/link";
import { formatDuration, formatEpisodeDate } from "@/lib/format";
import type { Episode } from "@/lib/types";
import { InTheGlass } from "@/components/marks";
import { PlayButton } from "@/components/play-button";

export function EpisodeCard({ episode }: { episode: Episode }) {
  return (
    <article className="flex h-full flex-col border border-border/80 bg-[#1a120c] p-5">
      <p className="text-[11px] uppercase tracking-[0.28em] text-brass">
        {episode.episode ? `Episode ${episode.episode}` : "Episode"}
      </p>
      <h3 className="mt-3 font-display text-xl leading-tight tracking-wide text-parchment">
        <Link href={episode.pageUrl} className="hover:text-brass">
          {episode.doctrine ?? episode.title}
        </Link>
      </h3>
      {episode.tasting ? (
        <InTheGlass className="mt-2 text-sm">{episode.tasting}</InTheGlass>
      ) : null}
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
        {episode.summary}
      </p>
      <p className="mt-4 text-xs tracking-wide text-smoke">
        {formatEpisodeDate(episode.published)}
        {episode.duration ? ` · ${formatDuration(episode.duration)}` : ""}
      </p>
      <div className="mt-5 flex items-center gap-4">
        <PlayButton episode={episode} label="Play" className="h-9 px-4 text-xs" />
        <Link href={episode.pageUrl} className="text-xs tracking-wide text-muted-foreground hover:text-parchment">
          Notes
        </Link>
      </div>
    </article>
  );
}
