# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary audience (dual):** Founders/freelance clients looking to hire for end-to-end web, AI, or infrastructure builds and technical audits, alongside hiring managers and engineering recruiters evaluating full-time or internship full-stack and DevOps capability. Freelance and audit inquiries lead primary conversion CTAs.

## Product Purpose

Abhay Jadhav's (`ABHAYNIX`) personal engineering portfolio (`https://abhay.runs-on.dev/`). It demonstrates full-stack web, API, AI integration, and Linux VPS infrastructure engineering through case studies, technical writing, a developer dossier, a services breakdown, and live interactive software—converting visits into project inquiries, free system audit requests, or direct outreach via email, LinkedIn, and GitHub.

## Positioning

Instead of presenting a static resume, the portfolio proves engineering craft live inside the browser: interactive hardware/physics experiments (`DotMoon` hero canvas, interactive `/experiments/radio` Web Audio synthesizer), a deterministic phosphor halftone dossier built from Abhay's actual portrait (`/about`), an interactive `Ask` concierge backed by a server-side LLM endpoint (`server/api/chat.post.ts`), and a structured free Web & System Audit intake (`/audit`).

## Operating Context

- **Evaluation & Hiring:** Recruiters and clients inspect project architecture across desktop and mobile viewports (`360px`–desktop), verify real repositories on GitHub (`github.com/abhaynix`), and contact directly (`abhayyy.dev@gmail.com` or LinkedIn).
- **Pre-Engagement Audit Workflow:** Prospective clients use `/audit` to submit a target URL/scope and generate a structured audit request (`utils/auditEmail.mjs` mail draft with clipboard fallback).
- **Agentic & Search Discovery:** Machine-readable discovery is exposed via `public/llms.txt` and `public/robots.txt`, alongside prerendered English and French routes.
- **Location & Timezone:** Operated from Pune, India (`IST`, `UTC+5:30`).

## Capabilities and Constraints

- **Core Routes:** `/` (Home & case studies), `/about` (Engineer dossier, bio, experience, stack), `/services` (Web/API, AI integrations, Linux VPS DevOps), `/audit` (Free Web & System Audit intake), `/writings` & `/writings/[slug]` (Engineering essays), `/experiments/radio` (Web Audio FM noise synthesizer), plus French translations under `/fr/*`.
- **Interactive Concierge (`Ask`):** Uses `server/api/chat.post.ts` with `runtimeConfig.geminiApiKey` kept strictly server-side (verified empty in client/nitro bundle by `tests/optimization.test.mjs`).
- **Factual Integrity Constraint:** Future updates must maintain strict factual accuracy—never invent client names, testimonials, metrics, awards, or unverified claims.
- **Automated Regression Suite:** Changes must satisfy `node --test tests/*.test.mjs` (`design-spec`, `dossier-and-radio`, `flows`, `format-answer`, and `optimization` build verification).

## Brand Commitments

- **Identity:** Abhay Jadhav (`A. JADHAV` / `ABHAYNIX`), Full-Stack Developer & Computer Engineering student based in Pune, IN.
- **Real Voice & Copy:** Concise, technical, practitioner-led copy backed by observable shipped projects and real infrastructure details (`data/home.ts`, `data/writings.ts`, `data/audit.ts`).
- **Authentic Assets:** Real halftone portrait derived from Abhay's headshot (`utils/portraitData.mjs`), deterministic pre-rendered SVG artwork catalog (`server/utils/artworkCatalog` / `utils/svgArtwork.ts`), and real external profile links (`github.com/abhaynix`, `linkedin.com/in/abhay-jadhav-56a623309`, `abhayyy.dev@gmail.com`).

## Evidence on Hand

- **Selected Case Studies (`data/home.ts`):**
  - `ssnlc` — SSNLC.IN institutional portal (Next.js, Express.js REST API, MongoDB Atlas, admin dashboard).
  - `interviewiq` — InterviewIQ.AI mock interview app (React, Node.js/Express, MongoDB, Groq & Gemini APIs, Google OAuth, Alpine Docker).
  - `kisanpool` — KisanPool rural agricultural machinery rental platform (MERN; Best Solution winner at Smart Kopargaon Hackathon 2026).
  - `photostudio` — Commercial Media & Portfolio App / Photo Studio R2 (Cloud Firestore + Cloudflare R2).
  - `vps-infra` — Self-Hosted VPS & CI/CD Stack (Docker, Traefik, Caddy, Let's Encrypt SSL/TLS, GitHub Actions).
- **Engineering Essays (`data/writings.ts`):** `words-about-ai` and `portfolio-update`.
- **Absences not to fabricate:** Unconfirmed client testimonials, unmeasured conversion/uptime percentages, or unnamed enterprise logos.

## Product Principles

1. **Proof through live software:** Let working interactive surfaces, real code links, and concrete architecture notes establish credibility ahead of marketing claims.
2. **Audit-led conversion:** Make requesting a focused technical audit or starting a direct conversation effortless across desktop and mobile without diluting hiring evaluation paths.
3. **Strict factual honesty:** Represent only real projects, shipped stacks, verified credentials, and measured system behavior.
4. **Zero-leak production discipline:** Keep credentials server-side, assets pre-rendered/optimized, and regression tests green before shipping.

## Accessibility & Inclusion

- Motion-sensitive support via `prefers-reduced-motion` guards in `DotMoon.vue`, `HomeView.vue`, `AboutView.vue`, `SiteDock.vue`, and `assets/css/tokens.css`, paired with semantic HTML landmarks, ARIA labels on interactive canvases/controls, and multi-viewport mobile legibility (`>= 360px`).
