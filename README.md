# portfolio-athena v2

Personal portfolio of Arya Wibowo Jati. Built with Next.js (App Router), React, Tailwind CSS v4 and Bun.

## Scripts

```bash
bun install      # install dependencies
bun run dev      # start dev server at http://localhost:3000
bun run build    # production build
bun run start    # serve the production build
bun run lint     # lint with oxlint (.oxlintrc.json)
bun run format   # format with oxfmt (.oxfmtrc.json), also sorts imports & Tailwind classes
```

## Where things live

```
src/
  app/            # routes: / (about), /projects, /experiences + layout & global styles
  components/     # navbar (only client component), footer, project card, tag, page header
  data/           # all site content — edit these to update the site
    site.ts         # name, resume URL, nav + social links, skill groups
    projects.ts     # projects (set `featured: true` to show on the home page)
    experiences.ts  # experiences, newest first
  lib/            # small helpers (date range formatting)
public/projects/  # project screenshots
```

## Styling

Minimalist neo-brutalist palette defined as CSS variables in `src/app/globals.css` (`bg`, `surface`, `fg`, `muted`,
`line`, `shadow`, `accent`, `accent-fg`, `tag`) and exposed to Tailwind v4 (`bg-bg`, `text-fg`, `border-line`,
`text-accent`, `bg-tag`, `shadow-brutal`, etc.): warm alabaster paper with crisp ink borders in light mode, true
obsidian with elevated charcoal surfaces in dark mode (following `prefers-color-scheme`), and one cobalt blue accent.
The `card` utility provides the outlined, hard-shadow look used across sections and project cards.

## Spotify "now playing"

The navbar shows what's playing on Spotify (`src/components/now-playing.tsx`, data from `src/lib/spotify.ts`).
It renders on each request and streams in behind a `<Suspense>` fallback. If the env vars are missing it just shows
"Not playing".

One-time setup:

1. Create an app at <https://developer.spotify.com/dashboard> and add `http://127.0.0.1:3000/callback` as a
   redirect URI (the page doesn't need to exist).
2. Open this URL in the browser (fill in your client ID) and approve:
   `https://accounts.spotify.com/authorize?client_id=CLIENT_ID&response_type=code&redirect_uri=http://127.0.0.1:3000/callback&scope=user-read-currently-playing`
3. Copy the `code` query param from the URL you land on, then exchange it for a refresh token:
   ```bash
   curl -X POST https://accounts.spotify.com/api/token \
     -u CLIENT_ID:CLIENT_SECRET \
     -d grant_type=authorization_code -d code=CODE \
     -d redirect_uri=http://127.0.0.1:3000/callback
   ```
4. Put the values in `.env.local` (git-ignored) and in your hosting provider's env settings:
   ```bash
   SPOTIFY_CLIENT_ID=...
   SPOTIFY_CLIENT_SECRET=...
   SPOTIFY_REFRESH_TOKEN=...   # "refresh_token" from step 3
   ```

## Deployment

Hosted on Cloudflare Workers via OpenNext. See [docs/deploy-cloudflare.md](docs/deploy-cloudflare.md) for the step-by-step guide.
