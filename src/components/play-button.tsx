"use client";

import { PauseIcon, PlayIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Episode } from "@/lib/types";
import { usePlayback, usePlayer } from "@/components/player";

export function PlayButton({
  episode,
  label = "Play episode",
  className,
}: {
  episode: Episode;
  label?: string;
  className?: string;
}) {
  const { play, toggle } = usePlayer();
  const playback = usePlayback();
  const active = playback.trackId === episode.id;
  const isPlaying = active && playback.playing;

  return (
    <button
      type="button"
      onClick={() => (active ? toggle() : play(episode))}
      className={cn(
        "inline-flex h-11 items-center gap-2 bg-brass px-5 text-sm font-medium tracking-wide text-[#140e0a] transition hover:bg-[#d4b56a]",
        className,
      )}
    >
      {isPlaying ? <PauseIcon className="size-4" /> : <PlayIcon className="size-4" />}
      {isPlaying ? "Pause" : label}
    </button>
  );
}
