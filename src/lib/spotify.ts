// Reads what's playing on Spotify right now. Needs SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET and
// SPOTIFY_REFRESH_TOKEN (scope: user-read-currently-playing) in .env.local — see README.
import { connection } from "next/server";

export type Track = {
  title: string;
  artist: string;
  albumImageUrl?: string;
  url: string;
};

type CurrentlyPlaying = {
  is_playing: boolean;
  item: {
    name: string;
    artists: { name: string }[];
    album: { images: { url: string }[] };
    external_urls: { spotify: string };
  } | null;
};

async function getAccessToken(clientId: string, clientSecret: string, refreshToken: string) {
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { Authorization: `Basic ${btoa(`${clientId}:${clientSecret}`)}` },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken }),
  });
  if (!res.ok) throw new Error(`Spotify token request failed (${res.status})`);
  const data: { access_token: string } = await res.json();
  return data.access_token;
}

/** Returns the track playing right now, or null if nothing is playing (or Spotify isn't set up). */
export async function getNowPlaying(): Promise<Track | null> {
  // Always run at request time, never bake the result into the prerendered page.
  await connection();

  const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } = process.env;
  if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET || !SPOTIFY_REFRESH_TOKEN) return null;

  try {
    const token = await getAccessToken(
      SPOTIFY_CLIENT_ID,
      SPOTIFY_CLIENT_SECRET,
      SPOTIFY_REFRESH_TOKEN,
    );
    const res = await fetch("https://api.spotify.com/v1/me/player/currently-playing", {
      headers: { Authorization: `Bearer ${token}` },
    });
    // 204 = nothing playing
    if (res.status === 204) return null;
    if (!res.ok) throw new Error(`Spotify currently-playing request failed (${res.status})`);

    const data: CurrentlyPlaying = await res.json();
    if (!data.is_playing || !data.item) return null;

    const { name, artists, album, external_urls } = data.item;
    return {
      title: name,
      artist: artists.map((artist) => artist.name).join(", "),
      // Images are sorted largest first; the last one is the small thumbnail.
      albumImageUrl: album.images.at(-1)?.url,
      url: external_urls.spotify,
    };
  } catch (error) {
    console.error(error);
    return null;
  }
}
