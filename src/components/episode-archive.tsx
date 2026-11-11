"use client";

import { useMemo, useState } from "react";
import type { Episode } from "@/lib/types";
import { EpisodeCard } from "@/components/episode-card";

export function EpisodeArchive({ episodes }: { episodes: Episode[] }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return episodes;
    return episodes.filter((episode) =>
      [episode.title, episode.summary, episode.doctrine, episode.tasting]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(needle),
    );
  }, [episodes, query]);

  return (
    <div>
      <label className="block max-w-md">
        <span className="text-[11px] uppercase tracking-[0.28em] text-brass">Search the shelf</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Law, Weller, church, rye…"
          className="mt-2 h-11 w-full border border-border bg-[#140e0a] px-3 text-sm text-parchment outline-none placeholder:text-smoke focus:border-brass"
        />
      </label>
      <p className="mt-4 text-sm text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "episode" : "episodes"}
      </p>
      {filtered.length === 0 ? (
        <p className="mt-10 font-reading text-xl text-parchment">Nothing on the shelf matches that.</p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((episode) => (
            <EpisodeCard key={episode.id} episode={episode} />
          ))}
        </div>
      )}
    </div>
  );
}
