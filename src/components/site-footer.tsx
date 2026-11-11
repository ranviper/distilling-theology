import { BrassRule, CrossMark, GlassMark } from "@/components/marks";
import type { SiteLinks } from "@/lib/types";

const year = new Date().getFullYear();

const names: { key: keyof SiteLinks; label: string }[] = [
  { key: "apple", label: "Apple Podcasts" },
  { key: "spotify", label: "Spotify" },
  { key: "youtube", label: "YouTube" },
  { key: "instagram", label: "Instagram" },
  { key: "facebook", label: "Facebook" },
  { key: "x", label: "X" },
  { key: "patreon", label: "Patreon" },
  { key: "shop", label: "Shop" },
  { key: "rss", label: "RSS" },
];

export function SiteFooter({
  links,
  scripture,
  scriptureRef,
}: {
  links: SiteLinks;
  scripture: string;
  scriptureRef: string;
}) {
  return (
    <footer className="mt-20 border-t border-border/70">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <BrassRule className="mx-auto max-w-xs">
          <GlassMark className="size-5" />
          <CrossMark className="size-5 text-sage" />
        </BrassRule>
        <p className="mt-4 text-center text-[11px] uppercase tracking-[0.32em] text-brass">
          A spirit · A doctrine
        </p>
        <p className="mt-6 text-center text-[11px] uppercase tracking-[0.42em] text-sage">
          Gratia · Fide · Christus · Scriptura · Soli Deo Gloria
        </p>
        <p className="font-reading mx-auto mt-6 max-w-xl text-center text-lg leading-relaxed text-parchment/90">
          {scripture}
        </p>
        <p className="mt-2 text-center text-xs tracking-[0.28em] text-brass">{scriptureRef}</p>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-3">
          {names.map((item) => (
            <li key={item.key}>
              <a
                href={links[item.key]}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground transition hover:text-brass"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-xs leading-relaxed text-smoke">
          © {year} Distilling Theology. Spirits are for adults.
          <br />
          Est. 2019
        </p>
      </div>
    </footer>
  );
}
