import { Music } from "lucide-react";

import NowPlayingPill from "@/components/now-playing-pill";
import { getNowPlaying } from "@/lib/spotify";

// Same height in every state, so nothing shifts when the real status streams in.
const idlePill =
  "flex h-9 min-w-0 max-w-36 items-center gap-2 rounded-md border-2 border-line bg-surface px-2.5 text-xs text-muted sm:max-w-52 sm:text-sm md:max-w-60";

// Compact Spotify status for the navbar. Rendered at request time; wrap it in
// <Suspense fallback={<NowPlayingFallback />}>.
export default async function NowPlaying() {
  const track = await getNowPlaying();

  if (!track) {
    return <Idle label="Not playing" />;
  }

  return <NowPlayingPill key={track.id} track={track} />;
}

export function NowPlayingFallback() {
  return <Idle label="Spotify" />;
}

function Idle({ label }: { label: string }) {
  return (
    <div className={idlePill}>
      <Music size={15} className="shrink-0" aria-hidden="true" />
      <span className="truncate">{label}</span>
    </div>
  );
}
