import type { Metadata } from "next";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description: "Support Distilling Theology on Patreon, or pick up something from the shop.",
};

export default async function SupportPage() {
  const site = await getSite();

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-[11px] uppercase tracking-[0.35em] text-brass">Keep it going</p>
      <h1 className="mt-3 font-display text-4xl tracking-wide text-parchment sm:text-5xl">Support</h1>
      <p className="font-reading mt-6 text-xl leading-relaxed text-parchment/90">
        Patrons have carried this show. The longer episodes, the filming, and the pours are possible
        because people stay at the table.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <a
          href={site.links.patreon}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-brass/40 bg-[#1a120c] p-6 transition hover:border-brass"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-brass">Patreon</p>
          <p className="mt-3 font-display text-2xl text-parchment">Support the show</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Join at patreon.com/DistillingTheology. Tiers and perks live there, so they stay current.
          </p>
        </a>
        <a href={site.links.shop} target="_blank" rel="noopener noreferrer" className="border border-border bg-[#1a120c] p-6 transition hover:border-sage">
          <p className="text-[11px] uppercase tracking-[0.28em] text-sage">Shop</p>
          <p className="mt-3 font-display text-2xl text-parchment">Shop DT</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Glasses, mugs, and the rest of the merch live on the shop. That store is separate from
            this site.
          </p>
        </a>
      </div>
    </div>
  );
}
