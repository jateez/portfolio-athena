import type { Metadata } from "next";
import { DM_Sans, Public_Sans } from "next/font/google";
import { Suspense } from "react";

import CommandPalette from "@/components/command-palette";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import NowPlaying, { NowPlayingFallback } from "@/components/now-playing";
import { site } from "@/data/site";
import { THEME_ATTR, THEME_STORAGE_KEY } from "@/lib/theme-constants";

import "./globals.css";

const publicSans = Public_Sans({ subsets: ["latin"], variable: "--font-public-sans" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });

// Tiny blocking script to apply saved light/dark preference before first paint (zero FOUC).
const THEME_BOOT_SCRIPT = `try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t==="light"||t==="dark"){document.documentElement.setAttribute(${JSON.stringify(THEME_ATTR)},t)}}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${publicSans.variable} ${dmSans.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <Navbar
          nowPlaying={
            <Suspense fallback={<NowPlayingFallback />}>
              <NowPlaying />
            </Suspense>
          }
        />
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12">{children}</main>
        <Footer />
        <CommandPalette />
      </body>
    </html>
  );
}
