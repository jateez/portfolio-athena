import type { Metadata } from "next";
import { DM_Sans, Public_Sans } from "next/font/google";
import { Suspense } from "react";

import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import NowPlaying, { NowPlayingFallback } from "@/components/now-playing";
import { site } from "@/data/site";

import "./globals.css";

const publicSans = Public_Sans({ subsets: ["latin"], variable: "--font-public-sans" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${publicSans.variable} ${dmSans.variable}`}>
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
      </body>
    </html>
  );
}
