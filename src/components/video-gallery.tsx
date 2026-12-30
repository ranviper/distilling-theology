"use client";

import Image from "next/image";
import { useState } from "react";
import { formatEpisodeDate } from "@/lib/format";
import type { Video } from "@/lib/types";

export function VideoGallery({ videos, featured = false }: { videos: Video[]; featured?: boolean }) {
  const [active, setActive] = useState<string | null>(featured ? videos[0]?.id ?? null : null);
  if (videos.length === 0) return null;
  const current = videos.find((video) => video.id === active) ?? null;

  return (
    <div>
      {current ? (
        <div className="overflow-hidden border border-border bg-black">
          <div className="aspect-video">
            <iframe
              title={current.title}
              src={`https://www.youtube-nocookie.com/embed/${current.id}?rel=0`}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      ) : null}
      <ul className={`grid gap-4 ${current ? "mt-4 sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
        {videos.map((video) => (
          <li key={video.id}>
            <button
              type="button"
              onClick={() => setActive(video.id)}
              className={`group block w-full text-left ${active === video.id ? "ring-1 ring-brass" : ""}`}
            >
              <span className="relative block aspect-video overflow-hidden bg-[#1a120c]">
                <Image
                  src={video.thumbnail}
                  alt=""
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </span>
              <span className="mt-3 block font-display text-lg leading-snug tracking-wide text-parchment group-hover:text-brass">
                {video.title.replace(/^Distilling Theology\s*\|\s*/, "")}
              </span>
              <span className="mt-1 block text-xs tracking-wide text-smoke">
                {formatEpisodeDate(video.published)}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
