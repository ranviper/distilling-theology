export type Host = {
  name: string;
  role: string;
  bio: string;
};

export type SiteLinks = {
  apple: string;
  spotify: string;
  youtube: string;
  patreon: string;
  shop: string;
  facebook: string;
  instagram: string;
  x: string;
  rss: string;
  buzzsprout: string;
  sorp: string;
};

export type InstagramPost = {
  id: string;
  imageUrl: string;
  permalink: string;
  caption: string;
};

export type SiteContent = {
  announcement: string;
  tagline: string;
  about: string;
  scripture: string;
  scriptureRef: string;
  hosts: Host[];
  links: SiteLinks;
  youtubeChannelId: string;
  instagramPosts: InstagramPost[];
};

export type Chapter = {
  start: number;
  title: string;
};

export type Episode = {
  id: string;
  title: string;
  episode: number | null;
  doctrine: string | null;
  tasting: string | null;
  summary: string;
  html: string;
  audioUrl: string;
  duration: number;
  published: string;
  artwork: string;
  chapters: Chapter[];
  pageUrl: string;
};

export type Video = {
  id: string;
  title: string;
  published: string;
  thumbnail: string;
  description: string;
};
