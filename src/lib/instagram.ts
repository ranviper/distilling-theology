import { cacheLife, cacheTag } from "next/cache";
import type { InstagramPost } from "@/lib/types";

type GraphMedia = {
  id?: string;
  caption?: string;
  media_type?: string;
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
};

function safePost(post: GraphMedia): InstagramPost | null {
  const image = post.media_type === "VIDEO" ? post.thumbnail_url : post.media_url;
  if (!post.id || !image || !post.permalink) return null;
  try {
    const imageUrl = new URL(image);
    const permalink = new URL(post.permalink);
    if (imageUrl.protocol !== "https:" || permalink.protocol !== "https:") return null;
    if (!permalink.hostname.endsWith("instagram.com")) return null;
    return {
      id: post.id.slice(0, 40),
      imageUrl: imageUrl.toString(),
      permalink: permalink.toString(),
      caption: (post.caption ?? "").replace(/\s+/g, " ").trim().slice(0, 500),
    };
  } catch {
    return null;
  }
}

export async function getInstagramPosts(manual: InstagramPost[]): Promise<InstagramPost[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("instagram");
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return manual;
  try {
    const url = new URL("https://graph.instagram.com/me/media");
    url.searchParams.set(
      "fields",
      "id,caption,media_type,media_url,permalink,thumbnail_url,timestamp",
    );
    url.searchParams.set("limit", "8");
    url.searchParams.set("access_token", token);
    const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
    if (!response.ok) return manual;
    const payload = (await response.json()) as { data?: GraphMedia[] };
    const posts = (payload.data ?? []).flatMap((item) => {
      const post = safePost(item);
      return post ? [post] : [];
    });
    return posts.length > 0 ? posts.slice(0, 12) : manual;
  } catch {
    return manual;
  }
}
