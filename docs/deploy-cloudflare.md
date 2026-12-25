# Deploying to Cloudflare

This site runs on **Cloudflare Workers** using the [OpenNext adapter](https://opennext.js.org/cloudflare)
(`@opennextjs/cloudflare`). You manage it in the same **Workers & Pages** section of the Cloudflare dashboard.

> **Why not Cloudflare Pages?** Pages can only host a fully static export (`output: "export"`). This site renders
> part of the home page on every request (the Spotify "now playing" box), so it needs a server. The old Pages adapter
> (`@cloudflare/next-on-pages`) only supports the Edge runtime and doesn't support Next 16. OpenNext runs the normal
> `next build` output on Workers and supports Next 16, Partial Prerendering and `"use cache"`.

Run every command **inside WSL**, not in Windows. OpenNext doesn't fully support Windows.

---

## 1. Install the adapter

```bash
bun add @opennextjs/cloudflare
bun add -d wrangler
```

## 2. Add the config files

You can run `bunx @opennextjs/cloudflare migrate` to generate these files. Afterwards, check that they match the
files below. This site needs a few extra entries.

### `wrangler.jsonc`

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "portfolio-athena-v2", // must match the Worker name in the dashboard
  "main": ".open-next/worker.js",
  "compatibility_date": "2026-11-01", // the date you set this up
  "compatibility_flags": ["nodejs_compat", "global_fetch_strictly_public"],
  "assets": { "directory": ".open-next/assets", "binding": "ASSETS" },

  // Lets the Worker call itself (used by OpenNext for revalidation)
  "services": [{ "binding": "WORKER_SELF_REFERENCE", "service": "portfolio-athena-v2" }],

  // Cache for prerendered pages and "use cache" results
  "r2_buckets": [
    { "binding": "NEXT_INC_CACHE_R2_BUCKET", "bucket_name": "portfolio-athena-v2-cache" },
  ],

  // Queue that refreshes stale pages in the background (needed for time-based revalidation)
  "durable_objects": {
    "bindings": [{ "name": "NEXT_CACHE_DO_QUEUE", "class_name": "DOQueueHandler" }],
  },
  "migrations": [{ "tag": "v1", "new_sqlite_classes": ["DOQueueHandler"] }],

  // next/image optimization (project screenshots + Spotify album art)
  "images": { "binding": "IMAGES" },
}
```

### `open-next.config.ts`

```ts
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import doQueue from "@opennextjs/cloudflare/overrides/queue/do-queue";

export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
  queue: doQueue,
});
```

> **Why R2 + a queue?** Each page uses a 15-minute revalidate (that's the "Revalidate 15m" in the build output), which
> comes from the `"use cache"` footer year. OpenNext needs somewhere to store cached pages (R2) and a way to refresh
> them (the Durable Object queue).

### `public/_headers`

This lets browsers cache hashed build files forever:

```
/_next/static/*
  Cache-Control: public,max-age=31536000,immutable
```

### `package.json` scripts

Add these next to the existing scripts. Keep `build` as `next build`.

```json
"preview": "opennextjs-cloudflare build && opennextjs-cloudflare preview",
"deploy": "opennextjs-cloudflare build && opennextjs-cloudflare deploy"
```

### Ignore build output and local secrets

Add these lines to `.gitignore`:

```
# cloudflare
/.open-next/
/.wrangler/
.dev.vars*
```

Then add `".open-next/**"` to `ignorePatterns` in `.oxlintrc.json`.

## 3. Log in and create the cache bucket

```bash
bunx wrangler login                                       # opens the browser
bunx wrangler r2 bucket create portfolio-athena-v2-cache
```

R2 has a free tier, but you have to enable it on your account first (Dashboard → **R2**). Cloudflare asks for a
payment method when you do.

## 4. Test locally in the Workers runtime

`bun run dev` still works as before for day-to-day work. To test the real Worker before deploying, put the Spotify
values in `.dev.vars`:

```bash
# .dev.vars (git-ignored)
SPOTIFY_CLIENT_ID=...
SPOTIFY_CLIENT_SECRET=...
SPOTIFY_REFRESH_TOKEN=...
```

```bash
bun run preview   # builds and serves the Worker locally (usually http://localhost:8787)
```

## 5. Deploy

Pick one of these options.

### Option A: from your machine

```bash
bun run deploy
```

Then add the Spotify secrets once. They're kept across later deploys:

```bash
bunx wrangler secret put SPOTIFY_CLIENT_ID
bunx wrangler secret put SPOTIFY_CLIENT_SECRET
bunx wrangler secret put SPOTIFY_REFRESH_TOKEN
```

The site is live at `https://portfolio-athena-v2.<your-subdomain>.workers.dev`.

### Option B: auto-deploy from GitHub (works like Pages)

1. Push the repo to GitHub.
2. Dashboard → **Workers & Pages** → **Create application** → **Import a repository** → pick the repo.
3. Set the build settings:
   - **Project name**: `portfolio-athena-v2` (must match `name` in `wrangler.jsonc`, otherwise the build fails)
   - **Build command**: `npx opennextjs-cloudflare build`
   - **Deploy command**: `npx opennextjs-cloudflare deploy`
4. **Save and Deploy**.
5. Add the Spotify values: Worker → **Settings** → **Variables and Secrets** → **Add**, type **Secret**.

From then on, every push to `main` deploys to production. Other branches get preview URLs (Worker → **Previews**).

## 6. Custom domain

Worker → **Settings** → **Domains & Routes** → **Add** → **Custom domain** → `jateez.dev`.

The old portfolio still serves `jateez.dev` from its own Worker. Remove the domain from the old Worker first
(same menu). Then add it here.

---

## Troubleshooting

- **The Spotify box always says "Not playing"**: the secrets aren't set on the Worker, or the refresh token has the
  wrong scope. Check the logs with `bunx wrangler tail` while you load the page.
- **Build fails with a Worker name error**: the dashboard project name and `name` in `wrangler.jsonc` must match.
- **Images don't load**: check that the `images` binding is in `wrangler.jsonc`. Cloudflare Images includes a free
  monthly quota of transformations, which is plenty for this site.
- **Errors only on Windows**: run the command inside WSL.

More detail: [OpenNext Cloudflare docs](https://opennext.js.org/cloudflare) ·
[Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/)
