// Reads what's playing on Spotify right now, falling back to the most recently played track
// if `user-read-recently-played` is granted alongside `user-read-currently-playing`.
import { connection } from "next/server";

export type Track = {
  id: string;
  title: string;
  artist: string;
  albumImageUrl?: string;
  url: string;
  status: "playing" | "recent";
  progressMs?: number;
  durationMs?: number;
};

type SpotifyTrackItem = {
  id?: string;
  name: string;
  duration_ms?: number;
  artists?: { name: string }[];
  album?: { images?: { url: string }[] };
  external_urls?: { spotify?: string };
};

type CurrentlyPlaying = {
  is_playing: boolean;
  progress_ms?: number;
  item: SpotifyTrackItem | null;
};

type RecentlyPlayed = {
  items?: { track?: SpotifyTrackItem }[];
};

const SPOTIFY_TOKEN_URL = "https://accounts.spotify.com/api/token";
const SPOTIFY_CURRENTLY_PLAYING_URL = "https://api.spotify.com/v1/me/player/currently-playing";
const SPOTIFY_RECENTLY_PLAYED_URL = "https://api.spotify.com/v1/me/player/recently-played?limit=1";

function toTrack(
  item: SpotifyTrackItem | null | undefined,
  status: "playing" | "recent",
  progressMs?: number,
): Track | null {
  if (!item?.external_urls?.spotify) return null;
  return {
    id: item.id ?? item.external_urls.spotify,
    title: item.name,
    artist: (item.artists ?? []).map((artist) => artist.name).join(", "),
    // Images are sorted largest first; the last one is the small thumbnail.
    albumImageUrl: item.album?.images?.at(-1)?.url,
    url: item.external_urls.spotify,
    status,
    progressMs,
    durationMs: item.duration_ms,
  };
}

async function getAccessToken(clientId: string, clientSecret: string, refreshToken: string) {
  const res = await fetch(SPOTIFY_TOKEN_URL, {
    method: "POST",
    headers: { Authorization: `Basic ${btoa(`${clientId}:${clientSecret}`)}` },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Spotify token request failed (${res.status})`);
  const data: { access_token: string } = await res.json();
  return data.access_token;
}

async function getRecentlyPlayed(token: string): Promise<Track | null> {
  try {
    const res = await fetch(SPOTIFY_RECENTLY_PLAYED_URL, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    // 403 simply means the refresh token only has `user-read-currently-playing` scope.
    if (!res.ok) return null;
    const data: RecentlyPlayed = await res.json();
    return toTrack(data.items?.[0]?.track, "recent");
  } catch {
    return null;
  }
}

/** Returns the live track, or the last played track when idle, or null if Spotify isn't set up. */
export async function getNowPlaying(): Promise<Track | null> {
  // Always run at request time, never bake the result into the prerendered page.
  await connection();

  const clientId = process.env.SPOTIFY_CLIENT_ID?.trim();
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET?.trim();
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN?.trim();
  if (!clientId || !clientSecret || !refreshToken) return null;

  try {
    const token = await getAccessToken(clientId, clientSecret, refreshToken);
    const res = await fetch(SPOTIFY_CURRENTLY_PLAYING_URL, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });

    if (res.status === 204) {
      return await getRecentlyPlayed(token);
    }
    if (!res.ok) throw new Error(`Spotify currently-playing request failed (${res.status})`);

    const data: CurrentlyPlaying = await res.json();
    if (data.is_playing) {
      const liveTrack = toTrack(data.item, "playing", data.progress_ms);
      if (liveTrack) return liveTrack;
    }

    return await getRecentlyPlayed(token);
  } catch (error) {
    console.error(error);
    return null;
  }
}
