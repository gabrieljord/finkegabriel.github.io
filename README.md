# finkegabriel.com

Personal site, engineering case studies, and build logs built with **SvelteKit 2**, **Svelte 5**, **mdsvex**, and **Cloudflare Pages + D1**.

## Scripts

```sh
npm run dev      # Start development server
npm run check    # Sync SvelteKit types and run svelte-check
npm run build    # Build hybrid static + Cloudflare Pages output (.svelte-kit/cloudflare)
npm run preview  # Preview production build locally
```

## Architecture (Hybrid)

- **Top-level navigation:** `/` (Home), `/work` (Case Studies), `/notes` (Build Logs), `/about` (Bio & Contact)
- **Static prerendering:** `/work`, `/work/[slug]`, `/notes`, `/notes/[slug]`, `/about`, and legacy/secondary pages are prerendered at build time into `.svelte-kit/cloudflare/` and excluded from the Worker via `_routes.json`.
- **Dynamic edge runtime:** `/`, `POST /api/track`, `GET /api/trending`, and legacy redirects (`/blog`, `/post`, `/hireme`, `/bat/[id]`) execute on Cloudflare Pages Functions with the bound D1 database (`platform.env.DB`).

## Content (`src/content/`)

All case studies and build logs live as `.svx` files using `mdsvex` (`src/lib/content.ts`):

- `src/content/work/*.svx` (`type: "case-study"`) — Operational Framing, Engineering Deep Dive, Artifacts & Verification
- `src/content/notes/*.svx` (`type: "note"`) — Build logs supporting inline Svelte components

Heavy CAD binaries (`.step`, `.3mf`, `.stl`) are never committed here; link external hardware polyrepos via `cadRepo` frontmatter (auto-linked to GitHub Releases) and optional Cloudflare R2 `.glb` previews via `glbUrl`.

## Intent-Weighted Telemetry (Cloudflare D1)

1. Create a D1 database and replace `REPLACE_WITH_D1_DATABASE_ID` in `wrangler.toml`.
2. Apply migrations:
   ```sh
   npx wrangler d1 migrations apply finkegabriel-telemetry --remote
   ```
3. Server-side point weights in `src/routes/api/track/+server.ts`: `pageview` (1), `engaged_read` (3), `repo_click` (5), `demo_launch` (8), `contact_click` (15).
4. `GET /api/trending` and `/` compute rolling 14-day scores (`1.0x` days 0–6, `0.5x` days 7–13), excluding the `pinned: true` flagship, with `Cache-Control: public, s-maxage=900` and automatic fallback to the latest non-pinned case study when D1 is empty or unbound.
