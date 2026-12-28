# finkegabriel.github.io

Personal site and engineering blog built with SvelteKit 2 and Svelte 5.

## Scripts

```sh
npm run dev      # Start development server
npm run check    # Sync SvelteKit types and run svelte-check
npm run build    # Create production build
npm run preview  # Preview production build
```

## Structure

- `src/routes/` — SvelteKit routes (`/`, `/blog`, `/bat/[id]`, `/post`, `/hireme`, `/portfolio`, `/projects`, `/activeg`, `/iceddev`, `/medproject`, `/privacy-policy`, `/tools`)
- `src/lib/components/` — Reusable Svelte 5 UI components and migrated blog post components (`blog/`)
- `src/lib/posts/` — Post registry and image exports
- `src/lib/assets/` — Bundled images and icons
- `static/` — Static files copied directly to the build output (`CNAME`, `favicon.ico`, `manifest.json`, `_redirects`, `robots.txt`)

## Deployment Note

This project currently uses `@sveltejs/adapter-auto` with static prerendering (`src/routes/+layout.js`). For GitHub Pages static deployment, install `@sveltejs/adapter-static` and switch the adapter in `svelte.config.js`.
