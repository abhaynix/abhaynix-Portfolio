# Abhay Jadhav — Portfolio

Personal portfolio and engineering showcase for **Abhay Jadhav** (Full-Stack Developer, Pune, India), built with Nuxt 3, Vue 3, and Nitro.

## Highlights

- **Bilingual (EN / FR)**: Dedicated English (`/`) and French (`/fr`) routes across Home, Works, Services, About, Writings, and Audit.
- **Interactive 3D Lunar Hero (`DotMoon`)**: WebGL dot-matrix Moon with Canvas2D fallback, orbital ring, and a 3D lunar orbiter spacecraft (`utils/satellite3d.mjs`).
- **Works & Case Studies**: Curated project mosaic on `/` with a case-study lightbox and dedicated SEO-optimized `/work` and `/work/[slug]` pages.
- **AI Portfolio Assistant (`POST /api/chat`)**: Floating `SiteDock` Q&A assistant backed by Gemini (`GEMINI_API`) with per-IP sliding-window rate limiting (`server/utils/rateLimit.mjs`).
- **SEO & Performance**: Prerendered HTML + SVG artwork routes (`/artwork/[file]`), `sitemap.xml`, `robots.txt`, `llms.txt`, JSON-LD structured data, and `@vercel/analytics`.

## Routes

| Section | English | French |
| --- | --- | --- |
| Home | `/` | `/fr` |
| Works | `/work`, `/work/[slug]` | `/fr/work`, `/fr/work/[slug]` |
| Services | `/services` | `/fr/services` |
| About | `/about` | `/fr/about` |
| Writings | `/writings`, `/writings/[slug]` | `/fr/writings`, `/fr/writings/[slug]` |
| Audit | `/audit` | `/fr/audit` |

## Local Development

```bash
npm install
cp .env.example .env
# Add your Gemini key to .env (GEMINI_API=...)
npm run dev
```

The dev server starts at `http://localhost:3000/`.

## Environment Variables

See [`.env.example`](.env.example):

- `GEMINI_API` — Required for the `/api/chat` Ask assistant.
- `NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — Optional Google Search Console verification token.
- `NUXT_PUBLIC_BING_SITE_VERIFICATION` — Optional Bing Webmaster Tools verification token.

## Scripts

- `npm run dev` — Start Nuxt development server on `0.0.0.0:3000`
- `npm run build` — Build production bundle into `.output/`
- `npm run start` — Run production Nitro server (`node .output/server/index.mjs`)
- `npm test` — Run Node test suite (`node --test tests/*.test.mjs`)

## Docker Deployment

A multi-stage production [`Dockerfile`](Dockerfile) is included (Node 20 Alpine, non-root `nextjs` user, port `3000`):

```bash
docker build -t portfolio .
docker run -p 3000:3000 -e GEMINI_API=your_key portfolio
```
