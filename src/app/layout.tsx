import type { Metadata } from "next";
import { Cinzel, Outfit, Source_Serif_4, Geist_Mono } from "next/font/google";
import { PlayerProvider } from "@/components/player";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSite } from "@/lib/site";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://distillingtheology.com"),
  title: {
    default: "Distilling Theology",
    template: "%s · Distilling Theology",
  },
  description:
    "A podcast pairing discussions of theology and distilled spirits. And dad jokes. With Justin VanRiper and Blake Cortright.",
  openGraph: {
    title: "Distilling Theology",
    description:
      "Theology and distilled spirits, with Justin VanRiper and Blake Cortright. Est. 2019.",
    images: [{ url: "/brand/cover.jpg", width: 3000, height: 3000, alt: "Distilling Theology" }],
    type: "website",
  },
  icons: { icon: "/brand/cover.jpg" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();

  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${outfit.variable} ${sourceSerif.variable} ${geistMono.variable} h-full dark`}
    >
      <body className="leather-grain flex min-h-full flex-col">
        <PlayerProvider>
          <SiteHeader announcement={site.announcement} />
          <main className="flex-1">{children}</main>
          <SiteFooter
            links={site.links}
            scripture={site.scripture}
            scriptureRef={site.scriptureRef}
          />
        </PlayerProvider>
      </body>
    </html>
  );
}
