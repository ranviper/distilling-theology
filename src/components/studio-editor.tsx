"use client";

import { useState } from "react";
import type { SiteContent } from "@/lib/types";

const fields: { key: keyof SiteContent["links"]; label: string }[] = [
  { key: "apple", label: "Apple Podcasts" },
  { key: "spotify", label: "Spotify" },
  { key: "youtube", label: "YouTube" },
  { key: "patreon", label: "Patreon" },
  { key: "shop", label: "Shop" },
  { key: "instagram", label: "Instagram" },
  { key: "facebook", label: "Facebook" },
  { key: "x", label: "X" },
  { key: "rss", label: "RSS" },
  { key: "buzzsprout", label: "Buzzsprout" },
  { key: "sorp", label: "Society of Reformed Podcasters" },
];

export function StudioEditor({ initial }: { initial: SiteContent }) {
  const [site, setSite] = useState(initial);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function updateHost(index: number, key: "name" | "role" | "bio", value: string) {
    setSite((current) => ({
      ...current,
      hosts: current.hosts.map((host, hostIndex) =>
        hostIndex === index ? { ...host, [key]: value } : host,
      ),
    }));
  }

  async function save() {
    setSaving(true);
    setError("");
    setMessage("");
    const response = await fetch("/api/studio", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(site),
    });
    const payload = (await response.json()) as { error?: string };
    setSaving(false);
    if (!response.ok) {
      setError(payload.error || "Save failed.");
      return;
    }
    setMessage("Saved. The public pages will pick this up on the next visit.");
  }

  async function upload(file: File) {
    setError("");
    const body = new FormData();
    body.set("file", file);
    const response = await fetch("/api/studio/upload", { method: "POST", body });
    const payload = (await response.json()) as { url?: string; error?: string };
    if (!response.ok || !payload.url) {
      setError(payload.error || "Upload failed.");
      return;
    }
    setSite((current) => ({
      ...current,
      instagramPosts: [
        {
          id: crypto.randomUUID().slice(0, 8),
          imageUrl: payload.url!,
          permalink: current.links.instagram,
          caption: "",
        },
        ...current.instagramPosts,
      ].slice(0, 12),
    }));
  }

  const inputClass =
    "mt-2 w-full border border-border bg-[#120c08] px-3 py-2 text-sm text-parchment outline-none focus:border-brass";

  return (
    <form
      className="space-y-8"
      onSubmit={(event) => {
        event.preventDefault();
        void save();
      }}
    >
      <label className="block">
        <span className="text-[11px] uppercase tracking-[0.28em] text-brass">Banner</span>
        <input
          className={inputClass}
          value={site.announcement}
          maxLength={280}
          onChange={(event) => setSite({ ...site, announcement: event.target.value })}
        />
      </label>
      <label className="block">
        <span className="text-[11px] uppercase tracking-[0.28em] text-brass">Tagline</span>
        <textarea
          className={inputClass}
          rows={2}
          value={site.tagline}
          onChange={(event) => setSite({ ...site, tagline: event.target.value })}
        />
      </label>
      <label className="block">
        <span className="text-[11px] uppercase tracking-[0.28em] text-brass">About</span>
        <textarea
          className={inputClass}
          rows={8}
          value={site.about}
          onChange={(event) => setSite({ ...site, about: event.target.value })}
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.28em] text-brass">Scripture</span>
          <textarea
            className={inputClass}
            rows={3}
            value={site.scripture}
            onChange={(event) => setSite({ ...site, scripture: event.target.value })}
          />
        </label>
        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.28em] text-brass">Reference</span>
          <input
            className={inputClass}
            value={site.scriptureRef}
            onChange={(event) => setSite({ ...site, scriptureRef: event.target.value })}
          />
        </label>
      </div>
      <label className="block">
        <span className="text-[11px] uppercase tracking-[0.28em] text-brass">YouTube channel id</span>
        <input
          className={inputClass}
          value={site.youtubeChannelId}
          onChange={(event) => setSite({ ...site, youtubeChannelId: event.target.value.trim() })}
        />
      </label>

      <fieldset className="space-y-4">
        <legend className="text-[11px] uppercase tracking-[0.28em] text-brass">Hosts</legend>
        {site.hosts.map((host, index) => (
          <div key={index} className="grid gap-3 border border-border p-4">
            <input
              className={inputClass}
              value={host.name}
              onChange={(event) => updateHost(index, "name", event.target.value)}
            />
            <input
              className={inputClass}
              value={host.role}
              onChange={(event) => updateHost(index, "role", event.target.value)}
            />
            <textarea
              className={inputClass}
              rows={4}
              value={host.bio}
              onChange={(event) => updateHost(index, "bio", event.target.value)}
            />
          </div>
        ))}
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="col-span-full text-[11px] uppercase tracking-[0.28em] text-brass">
          Links
        </legend>
        {fields.map((field) => (
          <label key={field.key} className="block">
            <span className="text-xs text-muted-foreground">{field.label}</span>
            <input
              className={inputClass}
              value={site.links[field.key]}
              onChange={(event) =>
                setSite({
                  ...site,
                  links: { ...site.links, [field.key]: event.target.value },
                })
              }
            />
          </label>
        ))}
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-[11px] uppercase tracking-[0.28em] text-brass">
          Instagram pictures
        </legend>
        <label className="inline-flex h-11 cursor-pointer items-center border border-sage/50 px-4 text-sm text-sage">
          Upload a picture
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void upload(file);
              event.target.value = "";
            }}
          />
        </label>
        {site.instagramPosts.map((post, index) => (
          <div key={post.id} className="grid gap-3 border border-border p-4 sm:grid-cols-[96px_1fr]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.imageUrl} alt="" className="size-24 object-cover" />
            <div className="space-y-2">
              <input
                className={inputClass}
                placeholder="Caption"
                value={post.caption}
                onChange={(event) =>
                  setSite((current) => ({
                    ...current,
                    instagramPosts: current.instagramPosts.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, caption: event.target.value } : item,
                    ),
                  }))
                }
              />
              <input
                className={inputClass}
                placeholder="https://www.instagram.com/p/…"
                value={post.permalink}
                onChange={(event) =>
                  setSite((current) => ({
                    ...current,
                    instagramPosts: current.instagramPosts.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, permalink: event.target.value } : item,
                    ),
                  }))
                }
              />
              <button
                type="button"
                className="text-xs text-smoke hover:text-parchment"
                onClick={() =>
                  setSite((current) => ({
                    ...current,
                    instagramPosts: current.instagramPosts.filter((_, itemIndex) => itemIndex !== index),
                  }))
                }
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </fieldset>

      {error ? <p className="text-sm text-[#e0a090]">{error}</p> : null}
      {message ? <p className="text-sm text-sage">{message}</p> : null}
      <button
        type="submit"
        disabled={saving}
        className="h-11 bg-brass px-6 text-sm font-medium tracking-wide text-[#140e0a] disabled:opacity-60"
      >
        {saving ? "Saving…" : "Save the site"}
      </button>
    </form>
  );
}
