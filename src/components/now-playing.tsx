import { Music } from "lucide-react";
import Image from "next/image";

import { EXTERNAL_LINK_PROPS } from "@/data/site";
import { getNowPlaying } from "@/lib/spotify";

// Same height in every state, so nothing shifts when the real status streams in.
const pill =
  "flex h-9 min-w-0 max-w-36 items-center gap-2 rounded-md border-2 border-line bg-surface px-2.5 text-xs sm:max-w-52 sm:text-sm md:max-w-60";

// Compact Spotify status for the navbar. Rendered at request time; wrap it in
// <Suspense fallback={<NowPlayingFallback />}>.
export default async function NowPlaying() {
  const track = await getNowPlaying();

  if (!track) {
    return <Idle label="Not playing" />;
  }

  return (
    <a
      href={track.url}
      {...EXTERNAL_LINK_PROPS}
      title={`${track.title} · ${track.artist}`}
      className={`${pill} transition hover:border-accent`}
    >
      {track.albumImageUrl ? (
        <Image
          src={track.albumImageUrl}
          alt=""
          width={20}
          height={20}
          className="shrink-0 rounded-sm"
        />
      ) : (
        <Music size={15} className="shrink-0" aria-hidden="true" />
      )}
      <span className="size-2 shrink-0 rounded-full bg-accent motion-safe:animate-pulse" />
      <span className="truncate">
        <span className="sr-only">Now playing on Spotify: </span>
        <span className="font-medium">{track.title}</span>
        <span className="text-muted"> · {track.artist}</span>
      </span>
    </a>
  );
}

export function NowPlayingFallback() {
  return <Idle label="Spotify" />;
}

function Idle({ label }: { label: string }) {
  return (
    <div className={`${pill} text-muted`}>
      <Music size={15} className="shrink-0" aria-hidden="true" />
      <span className="truncate">{label}</span>
    </div>
  );
}
