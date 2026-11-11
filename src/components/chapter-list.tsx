"use client";

import { formatClock } from "@/lib/format";
import type { Episode } from "@/lib/types";
import { usePlayer } from "@/components/player";

export function ChapterList({ episode }: { episode: Episode }) {
  const { play, track, currentTime } = usePlayer();
  if (episode.chapters.length === 0) return null;
  const active = track?.id === episode.id;

  return (
    <ol className="divide-y divide-border/70 border-y border-border/70">
      {episode.chapters.map((chapter) => {
        const here =
          active &&
          currentTime >= chapter.start &&
          currentTime <
            (episode.chapters.find((item) => item.start > chapter.start)?.start ?? Infinity);
        return (
          <li key={`${chapter.start}-${chapter.title}`}>
            <button
              type="button"
              onClick={() => play(episode, chapter.start)}
              className="flex w-full items-baseline gap-4 py-3 text-left hover:text-brass"
            >
              <span className="w-16 shrink-0 font-mono text-xs text-brass">
                {formatClock(chapter.start)}
              </span>
              <span className={here ? "text-parchment" : "text-muted-foreground"}>{chapter.title}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
