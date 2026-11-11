import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { StudioEditor } from "@/components/studio-editor";
import { StudioGate } from "@/components/studio-gate";
import { isStudioAuthed, studioConfigured } from "@/lib/auth";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Studio",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-16 text-sm text-muted-foreground">
          Opening the studio…
        </div>
      }
    >
      <StudioBody />
    </Suspense>
  );
}

async function StudioBody() {
  await connection();
  const enabled = studioConfigured();
  const authed = enabled && (await isStudioAuthed());
  const site = authed ? await getSite() : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-[11px] uppercase tracking-[0.35em] text-brass">Private</p>
      <h1 className="mt-3 font-display text-4xl tracking-wide text-parchment">Studio</h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Change the banner, the about copy, the links, and the Instagram row. Episodes and YouTube
        videos come from the feeds and do not need a hand. Edits made here live on this server.
        Edits made to content/site.json in Cursor survive the next deploy.
      </p>
      <div className="mt-8">
        {!enabled ? (
          <div className="border border-border bg-[#1a120c] p-6 text-sm leading-relaxed text-muted-foreground">
            Set <span className="text-parchment">STUDIO_PASSWORD</span> in the host environment
            (at least 10 characters) and restart. Until then, update the site by editing{" "}
            <span className="text-parchment">content/site.json</span>.
          </div>
        ) : authed && site ? (
          <StudioEditor initial={site} />
        ) : (
          <StudioGate />
        )}
      </div>
    </div>
  );
}
