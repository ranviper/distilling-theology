import type { Metadata } from "next";
import Image from "next/image";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Justin VanRiper and Blake Cortright. Theology, distilled spirits, and dad jokes.",
};

export default async function AboutPage() {
  const site = await getSite();

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-[11px] uppercase tracking-[0.35em] text-brass">The show</p>
      <h1 className="mt-3 font-display text-4xl tracking-wide text-parchment sm:text-5xl">About</h1>
      <Image
        src="/brand/cover.jpg"
        alt="Distilling Theology crest"
        width={640}
        height={640}
        className="mt-8 h-auto w-full max-w-sm bg-[#f6f1e6] p-2"
      />
      <div className="font-reading mt-8 space-y-5 text-lg leading-relaxed text-parchment/90">
        {site.about.split(/\n\n+/).map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
      <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
        The crest reads Gratia, Fide, Christus, Scriptura, Soli Deo Gloria. The show is part of the{" "}
        <a className="text-brass" href={site.links.sorp} target="_blank" rel="noopener noreferrer">
          Society of Reformed Podcasters
        </a>
        .
      </p>
      <div className="mt-12 space-y-10">
        {site.hosts.map((host) => (
          <section key={host.name}>
            <h2 className="font-display text-3xl text-parchment">{host.name}</h2>
            <p className="mt-1 text-xs uppercase tracking-[0.22em] text-sage">{host.role}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{host.bio}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
