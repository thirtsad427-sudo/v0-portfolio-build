# AGENTS.md

## Cursor Cloud specific instructions

This is a single-page **Next.js 16 (App Router) + Tailwind CSS v4** portfolio site. Package manager is **pnpm** (see `pnpm-lock.yaml`).

### Run / build / test
- Dev server: `pnpm dev` (http://localhost:3000). This is the main way to develop and verify the UI.
- Production build: `pnpm build` (uses Turbopack).
- `pnpm lint` is currently **broken**: the `lint` script calls `eslint .` but `eslint` is not a dependency, so it exits with `eslint: not found`. This is a pre-existing repo issue, not an environment problem.

### Non-obvious notes
- `next.config.mjs` sets `images.unoptimized: true` and `typescript.ignoreBuildErrors: true`, so `pnpm build` will NOT fail on type errors — rely on the dev server and runtime behavior to catch issues.
- Remote skill/tech icons are loaded from `cdn.jsdelivr.net`, `cdn.worldvectorlogo.com`, and `upload.wikimedia.org`; these hosts are whitelisted in `next.config.mjs` `images.remotePatterns`. Add new external image hosts there or `next/image` will throw.
- All portfolio content/components live in `components/portfolio/*`; the page is assembled in `app/page.tsx`. Local images are under `public/images/`.
- Scroll-reveal animations use an `IntersectionObserver` in `components/portfolio/reveal.tsx`; the marquee/reveal keyframes are defined in `app/globals.css`.
