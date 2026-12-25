"use client";

import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { navLinks, ROUTES, site } from "@/data/site";

// `nowPlaying` is the server-rendered Spotify status, passed in from the layout.
export default function Navbar({ nowPlaying }: { nowPlaying: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const linkClass = (href: string) =>
    `rounded-md border-2 px-3 py-1.5 text-sm font-medium transition ${
      pathname === href
        ? "border-line bg-accent text-accent-fg shadow-brutal-sm"
        : "border-transparent hover:border-line hover:bg-surface"
    }`;

  const links = navLinks.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      className={linkClass(link.href)}
      onClick={() => setOpen(false)}
    >
      {link.label}
    </Link>
  ));

  const resume = (
    <a
      href={site.cvUrl}
      download
      className="flex items-center justify-center gap-1.5 rounded-md border-2 border-line bg-surface px-3 py-1.5 text-sm font-medium shadow-brutal-sm transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
    >
      <Download size={15} /> resume
    </a>
  );

  return (
    <header className="sticky top-0 z-50 border-b-2 border-line bg-bg/90 backdrop-blur-md">
      <nav className="relative mx-auto flex max-w-4xl items-center justify-between gap-2 px-4 py-3.5 sm:gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
          <Link
            href={ROUTES.home}
            onClick={() => setOpen(false)}
            className="shrink-0 rounded-md border-2 border-line bg-fg px-3 py-1 font-heading text-lg font-extrabold tracking-tight text-bg shadow-brutal-sm transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none sm:text-xl"
          >
            {site.handle}
          </Link>
          {nowPlaying}
        </div>

        <div className="hidden shrink-0 items-center gap-1.5 md:flex">
          {links}
          <div className="ml-2">{resume}</div>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="shrink-0 rounded-md border-2 border-line bg-surface p-1.5 shadow-brutal-sm transition active:translate-x-0.5 active:translate-y-0.5 active:shadow-none md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-2 border-t-2 border-line bg-bg px-4 py-4 md:hidden">
          {links}
          <div className="pt-1">{resume}</div>
        </div>
      )}
    </header>
  );
}
