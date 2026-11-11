"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MenuIcon, XIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/episodes", label: "Episodes" },
  { href: "/watch", label: "Watch" },
  { href: "/about", label: "About" },
  { href: "/support", label: "Support" },
];

export function SiteHeader({ announcement }: { announcement?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-[#120c08]/90 backdrop-blur-md">
      {announcement ? (
        <div className="border-b border-brass/20 bg-[#1a120c] px-4 py-2 text-center text-xs tracking-wide text-parchment/80">
          {announcement}
        </div>
      ) : null}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/brand/cover.jpg"
            alt=""
            width={36}
            height={36}
            className="size-9 bg-[#f4efe4] object-cover"
          />
          <span className="font-display text-[15px] tracking-[0.16em] text-parchment sm:text-lg">
            DISTILLING
            <span className="text-brass"> THEOLOGY</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm tracking-wide transition-colors",
                  active ? "text-brass" : "text-muted-foreground hover:text-parchment",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center text-parchment md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
        </button>
      </div>
      {open ? (
        <nav className="border-t border-border/70 bg-[#140e0a] md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-4 py-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-2 py-3 text-sm tracking-wide text-parchment"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
