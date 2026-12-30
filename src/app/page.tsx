import Image from "next/image";
import Link from "next/link";
import { EpisodeCard } from "@/components/episode-card";
import { InstagramStrip } from "@/components/instagram-strip";
import { BookMark, BrassRule, CrossMark, GlassMark, InTheGlass } from "@/components/marks";
import { PlayButton } from "@/components/play-button";
import { VideoGallery } from "@/components/video-gallery";
import { getEpisodes } from "@/lib/episodes";
import { formatDuration, formatEpisodeDate } from "@/lib/format";
import { getInstagramPosts } from "@/lib/instagram";
import { getSite } from "@/lib/site";
import type { Episode, Video } from "@/lib/types";
import { getVideos } from "@/lib/youtube";

async function safeEpisodes() {
  try {
    return { episodes: await getEpisodes(), error: false };
  } catch {
    return { episodes: [] as Episode[], error: true };
  }
}

async function safeVideos(channelId: string) {
  try {
    return await getVideos(channelId);
  } catch {
    return [] as Video[];
  }
}

export default async function HomePage() {
  const site = await getSite();
  const [{ episodes, error }, videos, posts] = await Promise.all([
    safeEpisodes(),
    safeVideos(site.youtubeChannelId),
    getInstagramPosts(site.instagramPosts),
  ]);
  const latest = episodes[0];
  const recent = episodes.slice(1, 7);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    name: "Distilling Theology",
    url: "https://distillingtheology.com",
    description: site.tagline,
    webFeed: site.links.rss,
    image: "https://distillingtheology.com/brand/cover.jpg",
    author: site.hosts.map((host) => ({ "@type": "Person", name: host.name })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 45% at 80% 20%, rgba(142,174,159,0.12), transparent 55%), radial-gradient(ellipse 40% 40% at 10% 80%, rgba(196,163,90,0.12), transparent 50%)",
          }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
          <div>
            <p className="text-[11px] uppercase tracking-[0.4em] text-brass">
              Est. 2019
            </p>
            <h1 className="mt-4 font-display text-5xl leading-[0.95] tracking-[0.08em] text-parchment sm:text-6xl">
              DISTILLING
              <span className="mt-1 block text-brass">THEOLOGY</span>
            </h1>
            <BrassRule className="mt-6 max-w-sm">
              <GlassMark className="size-5" />
              <CrossMark className="size-5 text-sage" />
            </BrassRule>
            <p className="font-reading mt-6 max-w-md text-xl leading-relaxed text-parchment/90">
              {site.tagline}
            </p>
            <div className="mt-6 grid max-w-md grid-cols-2 gap-2 sm:gap-3">
              <div className="flex items-center gap-2 border border-brass/35 bg-brass/[0.06] px-2.5 py-2.5 sm:gap-3 sm:px-3 sm:py-3">
                <GlassMark className="size-6 text-brass sm:size-7" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-brass sm:tracking-[0.26em]">The glass</p>
                  <p className="font-reading text-base leading-none text-parchment sm:text-lg">A spirit</p>
                </div>
              </div>
              <div className="flex items-center gap-2 border border-sage/30 bg-sage/[0.06] px-2.5 py-2.5 sm:gap-3 sm:px-3 sm:py-3">
                <CrossMark className="size-6 text-sage sm:size-7" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-sage sm:tracking-[0.26em]">The text</p>
                  <p className="font-reading text-base leading-none text-parchment sm:text-lg">A doctrine</p>
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm tracking-wide text-muted-foreground">
              Justin VanRiper and Blake Cortright
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {latest ? <PlayButton episode={latest} label="Play the latest" /> : null}
              <Link
                href="/episodes"
                className="inline-flex h-11 items-center border border-parchment/30 px-5 text-sm tracking-wide text-parchment hover:border-brass hover:text-brass"
              >
                All episodes
              </Link>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs uppercase tracking-[0.18em] text-smoke">
              {(
                [
                  ["apple", "Apple"],
                  ["spotify", "Spotify"],
                  ["youtube", "YouTube"],
                  ["rss", "RSS"],
                ] as const
              ).map(([key, label]) => (
                <li key={key}>
                  <a
                    className="hover:text-brass"
                    href={site.links[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative justify-self-center">
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-10 -z-10 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(166, 92, 42, 0.28) 0%, rgba(166, 92, 42, 0.08) 42%, transparent 70%)",
              }}
            />
            <div className="relative px-3 py-3">
              <span aria-hidden className="absolute top-0 left-0 size-7 border-t border-l border-brass/80" />
              <span aria-hidden className="absolute top-0 right-0 size-7 border-t border-r border-brass/80" />
              <span aria-hidden className="absolute bottom-0 left-0 size-7 border-b border-l border-brass/80" />
              <span aria-hidden className="absolute right-0 bottom-0 size-7 border-r border-b border-brass/80" />
              <Image
                src="/brand/cover.jpg"
                alt="Distilling Theology crest: an open book, a tasting glass, and the words Gratia, Fide, Christus, Scriptura, Soli Deo Gloria."
                width={880}
                height={880}
                priority
                className="h-auto w-full max-w-[440px] bg-[#f6f1e6] p-2 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
              />
            </div>
            <p className="mt-4 text-center text-[11px] uppercase tracking-[0.38em] text-brass">
              A spirit · A doctrine
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border/70">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-[11px] uppercase tracking-[0.35em] text-brass">Latest pour</p>
          {error ? (
            <div className="mt-6 border border-border bg-[#1a120c] p-6">
              <p className="font-reading text-2xl text-parchment">The feed is quiet right now.</p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Buzzsprout did not answer. The episode is still on Apple Podcasts, Spotify, and the
                Buzzsprout page.
              </p>
              <a
                href={site.links.buzzsprout}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex text-sm text-brass"
              >
                Open the Buzzsprout page
              </a>
            </div>
          ) : latest ? (
            <div className="mt-6 grid gap-8 border border-border bg-[#1a120c] p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="text-xs tracking-[0.28em] text-sage">
                  {latest.episode ? `EPISODE ${latest.episode}` : "EPISODE"} ·{" "}
                  {formatEpisodeDate(latest.published)}
                  {latest.duration ? ` · ${formatDuration(latest.duration)}` : ""}
                </p>
                <h2 className="mt-3 font-display text-3xl tracking-wide text-parchment sm:text-4xl">
                  {latest.doctrine ?? latest.title}
                </h2>
                {latest.tasting ? (
                  <InTheGlass className="mt-3 text-sm">{latest.tasting}</InTheGlass>
                ) : null}
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {latest.summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <PlayButton episode={latest} />
                  <Link href={latest.pageUrl} className="inline-flex h-11 items-center text-sm text-parchment hover:text-brass">
                    Show notes and chapters
                  </Link>
                </div>
              </div>
              <Image
                src={latest.artwork}
                alt=""
                width={640}
                height={640}
                unoptimized
                className="aspect-square h-auto w-full max-w-sm justify-self-end object-cover"
              />
            </div>
          ) : null}
        </div>
      </section>

      {recent.length > 0 ? (
        <section className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl tracking-wide text-parchment">On the shelf</h2>
            <Link href="/episodes" className="text-sm text-brass">
              Full archive
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {recent.map((episode) => (
              <EpisodeCard key={episode.id} episode={episode} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.35em] text-brass">On camera</p>
            <h2 className="mt-2 font-display text-3xl tracking-wide text-parchment">Latest on YouTube</h2>
          </div>
          <a href={site.links.youtube} target="_blank" rel="noopener noreferrer" className="text-sm text-brass">
            Channel
          </a>
        </div>
        <div className="mt-8">
          {videos.length > 0 ? (
            <VideoGallery videos={videos.slice(0, 3)} />
          ) : (
            <p className="text-sm text-muted-foreground">
              The channel feed did not answer.{" "}
              <a className="text-brass" href={site.links.youtube} target="_blank" rel="noopener noreferrer">
                Watch on YouTube.
              </a>
            </p>
          )}
        </div>
      </section>

      <section className="border-y border-border/70 bg-[#100c09]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.35em] text-sage">@distillingtheology</p>
              <h2 className="mt-2 font-display text-3xl tracking-wide text-parchment">Instagram</h2>
            </div>
            <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className="text-sm text-sage">
              Follow
            </a>
          </div>
          <div className="mt-8">
            <InstagramStrip posts={posts} profileUrl={site.links.instagram} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-[11px] uppercase tracking-[0.35em] text-brass">The order of an episode</p>
        <h2 className="mt-3 max-w-xl font-display text-3xl tracking-wide text-parchment">
          A glass, a prayer, then the doctrine
        </h2>
        <ol className="mt-10 grid gap-px bg-border/70 sm:grid-cols-3">
          {(
            [
              ["01", "The pour", "A comparative tasting. Two or three spirits, side by side, before anyone opens a confession.", GlassMark],
              ["02", "The prayer", "A reading from The Valley of Vision. The table gets quiet.", CrossMark],
              ["03", "The doctrine", "Reformed, confessional, and usually longer than the tasting. Creeds, the law, the church, Christ.", BookMark],
            ] as const
          ).map(([index, title, copy, Mark]) => (
            <li key={index} className="bg-[#120c08] px-6 py-8">
              <Mark className="size-7 text-brass" />
              <p className="mt-4 font-display text-sm tracking-[0.28em] text-brass">{index}</p>
              <h3 className="mt-3 font-display text-2xl text-parchment">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-border/70">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.35em] text-brass">The table</p>
            <h2 className="mt-3 font-display text-3xl tracking-wide text-parchment">Two hosts</h2>
            <div className="mt-8 space-y-8">
              {site.hosts.map((host) => (
                <div key={host.name}>
                  <p className="font-display text-2xl text-parchment">{host.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.22em] text-sage">{host.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{host.bio}</p>
                </div>
              ))}
            </div>
            <Link href="/about" className="mt-8 inline-flex text-sm text-brass">
              More about the show
            </Link>
          </div>
          <div className="border border-brass/30 bg-[#1a120c] p-8">
            <p className="text-[11px] uppercase tracking-[0.35em] text-brass">Patreon</p>
            <h2 className="mt-3 font-display text-3xl text-parchment">Keep the bottle and the mic on</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              The show has been carried by listeners, and especially by Patrons, since the early
              episodes. Support keeps the longer format going.
            </p>
            <a
              href={site.links.patreon}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 items-center bg-brass px-5 text-sm font-medium text-[#140e0a]"
            >
              Support on Patreon
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
