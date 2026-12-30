import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ChapterList } from "@/components/chapter-list";
import { InTheGlass } from "@/components/marks";
import { PlayButton } from "@/components/play-button";
import { getEpisodes } from "@/lib/episodes";
import { formatDuration, formatEpisodeDate } from "@/lib/format";

type Params = { id: string };

export async function generateStaticParams() {
  try {
    const episodes = await getEpisodes();
    return episodes.slice(0, 8).map((episode) => ({ id: episode.id }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { id } = await params;
  if (!/^\d{1,12}$/.test(id)) return { title: "Episode" };
  try {
    const episodes = await getEpisodes();
    const episode = episodes.find((item) => item.id === id);
    if (!episode) return { title: "Episode" };
    return {
      title: episode.doctrine ?? episode.title,
      description: episode.summary.slice(0, 180),
    };
  } catch {
    return { title: "Episode" };
  }
}

export default function EpisodeRoute({ params }: { params: Promise<Params> }) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-20 text-sm text-muted-foreground">
          Opening the episode…
        </div>
      }
    >
      <EpisodeBody params={params} />
    </Suspense>
  );
}

async function EpisodeBody({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  if (!/^\d{1,12}$/.test(id)) notFound();
  let episodes: Awaited<ReturnType<typeof getEpisodes>> = [];
  try {
    episodes = await getEpisodes();
  } catch {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <p className="font-reading text-2xl text-parchment">The feed did not answer.</p>
        <Link href="/episodes" className="mt-4 inline-flex text-sm text-brass">
          Back to episodes
        </Link>
      </div>
    );
  }
  const episode = episodes.find((item) => item.id === id);
  if (!episode) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <Link href="/episodes" className="text-xs uppercase tracking-[0.28em] text-brass">
        All episodes
      </Link>
      <p className="mt-6 text-xs tracking-[0.28em] text-sage">
        {episode.episode ? `Episode ${episode.episode}` : "Episode"} · {formatEpisodeDate(episode.published)}
        {episode.duration ? ` · ${formatDuration(episode.duration)}` : ""}
      </p>
      <h1 className="mt-3 font-display text-4xl leading-tight tracking-wide text-parchment sm:text-5xl">
        {episode.doctrine ?? episode.title}
      </h1>
      {episode.tasting ? (
        <InTheGlass className="mt-4 text-base">{episode.tasting}</InTheGlass>
      ) : null}
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <Image
          src={episode.artwork}
          alt=""
          width={288}
          height={288}
          unoptimized
          className="size-28 object-cover sm:size-36"
        />
        <PlayButton episode={episode} label="Play from Buzzsprout" />
      </div>
      {episode.chapters.length > 0 ? (
        <div className="mt-12">
          <h2 className="font-display text-2xl tracking-wide text-parchment">Chapters</h2>
          <div className="mt-4">
            <ChapterList episode={episode} />
          </div>
        </div>
      ) : null}
      {episode.html ? (
        <div className="mt-12">
          <h2 className="font-display text-2xl tracking-wide text-parchment">Show notes</h2>
          <div
            className="show-notes font-reading mt-4 text-lg leading-relaxed text-parchment/90"
            dangerouslySetInnerHTML={{ __html: episode.html }}
          />
        </div>
      ) : null}
    </article>
  );
}
