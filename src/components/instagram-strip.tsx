import type { InstagramPost } from "@/lib/types";

export function InstagramStrip({
  posts,
  profileUrl,
}: {
  posts: InstagramPost[];
  profileUrl: string;
}) {
  if (posts.length === 0) {
    return (
      <div className="border border-dashed border-sage/40 bg-[#16110d] px-6 py-10 sm:px-10">
        <p className="font-reading text-2xl text-parchment">The latest frames live on Instagram.</p>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Follow @distillingtheology for the tasting room, the bottles, and whatever Blake and Justin
          set on the table between episodes. Pictures added in the studio show up in this row.
        </p>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex h-11 items-center border border-sage/50 px-5 text-sm tracking-wide text-sage hover:border-sage hover:text-parchment"
        >
          Open Instagram
        </a>
      </div>
    );
  }

  return (
    <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-2 snap-x snap-mandatory sm:mx-0 sm:px-0">
      {posts.map((post) => (
        <a
          key={post.id}
          href={post.permalink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-[78%] shrink-0 snap-start sm:w-[280px]"
        >
          <span className="block aspect-square overflow-hidden border border-border bg-[#1a120c]">
            {/* Hosts paste these URLs; the host is not known ahead of time. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.imageUrl} alt="" className="h-full w-full object-cover" />
          </span>
          {post.caption ? (
            <span className="mt-3 block line-clamp-2 text-sm text-muted-foreground">{post.caption}</span>
          ) : null}
        </a>
      ))}
    </div>
  );
}
