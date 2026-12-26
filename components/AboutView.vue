<template>
  <div ref="rootRef" class="app-root">
    <SiteHeader :locale="locale" />
    <main class="page">
      <header class="ab-head">
        <div class="ab-portrait glass">
          <div class="ab-frame">
            <ClientOnly>
              <ThreeHalftonePortrait3D
                :locale="locale"
                :label="locale === 'fr' ? 'Portrait matriciel phosphore de Abhay Jadhav' : 'Phosphor halftone portrait of Abhay Jadhav'"
              />
            </ClientOnly>
          </div>
          <span class="ab-tag mono">ABHAY JADHAV // DEV.MATRIX</span>
        </div>
        <div class="ab-id">
          <p class="eyebrow">@abhaynix · {{ locale === 'fr' ? 'Développeur full-stack' : 'Full-stack developer' }}</p>
          <h1 class="display">Abhay Jadhav</h1>
          <div class="ab-meta glass">
          <p class="ab-meta-head">KEY_METADATA // {{ locale === 'fr' ? 'APERÇU' : 'OVERVIEW' }}</p>
          <dl class="ab-id-rows">
              <div class="ab-id-row">
                <dt>{{ locale === 'fr' ? 'Spécialités' : 'Focus' }}</dt>
                <dd>{{ locale === 'fr' ? 'Apps web · API REST · DevOps' : 'Web Apps · REST APIs · DevOps' }}</dd>
              </div>
              <div class="ab-id-row">
                <dt>Stack</dt>
                <dd>Next.js · Express · FastAPI · Docker</dd>
              </div>
              <div class="ab-id-row">
                <dt>{{ locale === 'fr' ? 'Infrastructure' : 'Infra' }}</dt>
                <dd>Linux VPS · Traefik · Caddy · R2</dd>
              </div>
              <div class="ab-id-row">
                <dt>{{ locale === 'fr' ? 'Distinction' : 'Recognition' }}</dt>
                <dd>{{ locale === 'fr' ? 'Best Solution · Hackathon Kopargaon 2026' : 'Best Solution · Kopargaon Hackathon ’26' }}</dd>
              </div>
              <div class="ab-id-row">
                <dt>{{ locale === 'fr' ? 'Liens' : 'Channels' }}</dt>
                <dd class="ab-links-dd">
                  <a
                    href="https://github.com/abhaynix"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ab-inline-link"
                  >GitHub ↗</a>
                  <span class="ab-link-sep" aria-hidden="true">·</span>
                  <a
                    href="https://www.linkedin.com/in/abhay-jadhav-56a623309"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ab-inline-link"
                  >LinkedIn ↗</a>
                  <span class="ab-link-sep" aria-hidden="true">·</span>
                  <a href="mailto:abhayyy.dev@gmail.com" class="ab-inline-link">Email</a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <section class="ab-live glass" aria-label="Live status">
        <div class="ab-cell">
          <span class="ab-label">{{ locale === 'fr' ? 'Heure locale' : 'Local time' }}</span>
          <span class="ab-value ab-clock">{{ indiaTime || '--:-- --' }}</span>
          <span class="mono">IST · UTC+5:30</span>
        </div>
        <div class="ab-cell">
          <span class="ab-label">{{ locale === 'fr' ? 'Coordonnées' : 'Coordinates' }}</span>
          <span class="ab-value">Pune, IN</span>
          <span class="mono">18.52° N, 73.86° E</span>
        </div>
        <div class="ab-cell ab-commit" aria-live="polite" :aria-busy="!gh && !ghFailed">
          <span class="ab-label">{{ locale === 'fr' ? 'Dernier commit GitHub' : 'Latest GitHub commit' }}</span>
          <a v-if="gh" class="ab-gh t-reveal" :href="gh.url" :title="gh.message" target="_blank" rel="noopener noreferrer">
            <span class="ab-value ab-clip">{{ gh.message }}</span>
            <span class="mono ab-clip">{{ gh.repo }} · {{ ghAgo }}</span>
          </a>
          <a v-else-if="ghFailed" class="ab-gh is-fallback" href="https://github.com/abhaynix" target="_blank" rel="noopener noreferrer">
            <span class="ab-value">{{ locale === 'fr' ? 'Statut GitHub hors ligne' : 'GitHub status offline' }}</span>
            <span class="mono ab-clip">github.com/abhaynix ↗</span>
          </a>
          <span v-else class="ab-gh" aria-hidden="true">
            <span class="t-skel ab-skel" />
            <span class="t-skel ab-skel is-short" />
          </span>
        </div>
      </section>

      <section class="split">
        <h2>{{ locale === 'fr' ? 'Profil' : 'Profile' }}</h2>
        <div><p class="ab-summary">
            {{
              locale === 'fr'
                ? 'Je suis développeur Full-Stack et étudiant en B.E. Computer Engineering (SPPU) basé à Pune, Maharashtra, Inde. Je conçois et déploie des applications web, des API REST et des workflows IA avec React, Next.js, Node.js, Express, Python, FastAPI, MongoDB, PostgreSQL et Docker.'
                : 'I’m a Full-Stack Developer and B.E. Computer Engineering student (SPPU) based in Pune, Maharashtra, India. I build and deploy web applications, REST APIs, and AI workflows using React, Next.js, Node.js, Express, Python, FastAPI, MongoDB, PostgreSQL, and Docker.'
            }}
          </p></div>
      </section>

      <section class="split">
        <h2>{{ locale === 'fr' ? 'Systèmes livrés' : 'Shipped systems' }}</h2>
        <div>
          <ul class="ab-ship-list">
                <li>
                  <NuxtLink :to="locale === 'fr' ? '/fr/work/ssnlc' : '/work/ssnlc'" class="ab-ship-item">
                    <span class="ab-ship-name">SSNLC.IN</span>
                    <span class="ab-ship-meta">
                      <span class="ab-ship-stack">Next.js · Express</span>
                      <span class="ab-ship-arrow" aria-hidden="true">→</span>
                    </span>
                  </NuxtLink>
                </li>
                <li>
                  <NuxtLink :to="locale === 'fr' ? '/fr/work/interviewiq' : '/work/interviewiq'" class="ab-ship-item">
                    <span class="ab-ship-name">InterviewIQ.AI</span>
                    <span class="ab-ship-meta">
                      <span class="ab-ship-stack">React · Gemini &amp; Groq</span>
                      <span class="ab-ship-arrow" aria-hidden="true">→</span>
                    </span>
                  </NuxtLink>
                </li>
                <li>
                  <NuxtLink :to="locale === 'fr' ? '/fr/work/kisanpool' : '/work/kisanpool'" class="ab-ship-item">
                    <span class="ab-ship-name">KisanPool</span>
                    <span class="ab-ship-meta">
                      <span class="ab-ship-stack">Expo · Socket.io · Hackathon ’26</span>
                      <span class="ab-ship-arrow" aria-hidden="true">→</span>
                    </span>
                  </NuxtLink>
                </li>
                <li>
                  <NuxtLink :to="locale === 'fr' ? '/fr/work/vps-infra' : '/work/vps-infra'" class="ab-ship-item">
                    <span class="ab-ship-name">VPS &amp; CI/CD</span>
                    <span class="ab-ship-meta">
                      <span class="ab-ship-stack">Docker · Traefik · TLS</span>
                      <span class="ab-ship-arrow" aria-hidden="true">→</span>
                    </span>
                  </NuxtLink>
                </li>
              </ul>
        </div>
      </section>

      <div class="ab-bento" data-reveal-stagger>
      <section class="ab-card glass">
          <h2>
            {{ locale === 'fr' ? 'Expérience & réalisations' : 'Experience & achievements' }}
          </h2><div>
          <div class="ab-timeline">
            <div class="ab-tl-row">
              <div class="ab-tl-left">
                <strong>{{ locale === 'fr' ? 'Développeur Full-Stack Freelance' : 'Freelance Full-Stack Developer' }}</strong>
                <p class="ab-tl-desc">
                  {{
                    locale === 'fr'
                      ? 'Conception et mise en production de SSNLC.IN (Next.js, Express.js, MongoDB Atlas), d’une plateforme média Cloud Firestore et Cloudflare R2, et de services Linux VPS sous Docker et Traefik.'
                      : 'Built and deployed client web apps including SSNLC.IN (Next.js, Express.js, MongoDB Atlas), a Cloud Firestore and Cloudflare R2 media platform, and containerized Linux VPS setups with Docker and Traefik.'
                  }}
                </p>
              </div>
              <div class="ab-tl-right">2024 – {{ locale === 'fr' ? 'Présent' : 'Present' }}</div>
            </div>

            <div class="ab-tl-row">
              <div class="ab-tl-left">
                <strong>{{ locale === 'fr' ? 'Smart Kopargaon Hackathon : Lauréat, Best Solution (Transportation & Mobility)' : 'Smart Kopargaon Hackathon: Winner, Best Solution (Transportation & Mobility)' }}</strong>
                <p class="ab-tl-desc">
                  {{
                    locale === 'fr'
                      ? 'Conception de KisanPool, une application de transport partagé de produits agricoles (Expo, Express, Socket.io, MongoDB) qui associe les agriculteurs à des véhicules vérifiés.'
                      : 'Built KisanPool, a shared produce transport app (Expo, Express, Socket.io, MongoDB) that matches farmers with verified vehicles.'
                  }}
                </p>
              </div>
              <div class="ab-tl-right">2026</div>
            </div>
          </div>
        </div></section>

      <section class="ab-card glass">
          <h2>
            {{ locale === 'fr' ? 'Formation' : 'Education' }}
          </h2><div>
          <div class="ab-timeline">
            <div class="ab-tl-row">
              <div class="ab-tl-left">
                <strong>B.E. Computer Engineering</strong>
                <p class="ab-tl-desc">Savitribai Phule Pune University (SPPU), Pune</p>
              </div>
              <div class="ab-tl-right">{{ locale === 'fr' ? 'En cours' : 'Pursuing' }}</div>
            </div>

            <div class="ab-tl-row">
              <div class="ab-tl-left">
                <strong>Diploma in Computer Engineering</strong>
                <p class="ab-tl-desc">Maharashtra State Board of Technical Education (MSBTE)</p>
              </div>
              <div class="ab-tl-right">83.20%</div>
            </div>
          </div>
        </div></section>
      </div>

      <section class="split">
          <h2>
            {{ locale === 'fr' ? 'Compétences techniques' : 'Technical skills' }}
          </h2><div>
          <dl class="ab-stack-dl">
            <div class="ab-stack-row">
              <dt>Frontend</dt>
              <dd>React.js, Next.js, TypeScript, JavaScript (ES6+), Vite, Tailwind CSS, React Native (Expo)</dd>
            </div>
            <div class="ab-stack-row">
              <dt>Backend</dt>
              <dd>Node.js, Express.js, Python, FastAPI, REST APIs, OAuth, JWT</dd>
            </div>
            <div class="ab-stack-row">
              <dt>{{ locale === 'fr' ? 'Bases de données' : 'Databases' }}</dt>
              <dd>PostgreSQL, MongoDB, MySQL, Supabase, Prisma ORM, Cloud Firestore</dd>
            </div>
            <div class="ab-stack-row">
              <dt>DevOps &amp; Cloud</dt>
              <dd>Docker, Docker Compose, Linux, GitHub Actions CI/CD, Traefik, Caddy, Cloudflare R2, Vercel</dd>
            </div>
            <div class="ab-stack-row">
              <dt>{{ locale === 'fr' ? 'IA & Automatisation' : 'AI & Automation' }}</dt>
              <dd>Google Gemini API, Groq API, PDF parsing pipelines, structured prompt workflows</dd>
            </div>
          </dl>
        </div></section>

      <section class="split">
          <h2>
            {{ locale === 'fr' ? 'Contact & liens' : 'Contact & links' }}
          </h2><div>
          <dl class="ab-stack-dl">
            <div class="ab-stack-row">
              <dt>Email</dt>
              <dd>
                <a href="mailto:abhayyy.dev@gmail.com" class="ab-inline-link">abhayyy.dev@gmail.com</a>
              </dd>
            </div>
            <div class="ab-stack-row">
              <dt>GitHub</dt>
              <dd>
                <a
                  href="https://github.com/abhaynix"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ab-inline-link"
                >github.com/abhaynix</a>
              </dd>
            </div>
            <div class="ab-stack-row">
              <dt>LinkedIn</dt>
              <dd>
                <a
                  href="https://www.linkedin.com/in/abhay-jadhav-56a623309"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ab-inline-link"
                >linkedin.com/in/abhay-jadhav-56a623309</a>
              </dd>
            </div>
          </dl>
        </div></section>

      <section class="split">
        <h2>{{ locale === 'fr' ? 'Base' : 'Based in' }}</h2>
        <div class="ab-map-box">
              <img
                src="/pune-map.webp"
                :alt="locale === 'fr' ? 'Carte de Pune, Maharashtra, Inde' : 'Map of Pune, Maharashtra, India'"
                class="ab-map-img"
                width="720"
                height="410"
                decoding="async"
              />
          <span class="ab-map-pin" aria-hidden="true" />
        </div>
      </section>

      <SiteFooter :locale="locale" />
    </main>
    <SiteDock :locale="locale" active-tab="about" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { Locale } from '~/data/types'
import { formatIndiaTime } from '~/utils/dossier.mjs'
import { formatAgo } from '~/utils/ghStatus.mjs'
import { mountReveals } from '~/utils/reveal'

const props = defineProps<{ locale: Locale }>()

const rootRef = ref<HTMLElement | null>(null)
const indiaTime = ref('')
const gh = ref<{ repo: string; message: string; at: string; url: string } | null>(null)
const ghFailed = ref(false)
const nowMs = ref(0)
const ghAgo = computed(() => (gh.value && nowMs.value ? formatAgo(gh.value.at, nowMs.value, props.locale) : ''))

// Client only, so the prerendered page never waits on GitHub. Space is reserved
// while loading; on any failure a localized offline fallback link is shown.
async function loadGhStatus() {
  try {
    const data = await $fetch<typeof gh.value>('/api/gh-status')
    if (data && typeof data.repo === 'string') gh.value = data
    else ghFailed.value = true
  } catch {
    ghFailed.value = true
  }
}

let cleanup = () => {}
let clockTimer: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  indiaTime.value = formatIndiaTime()
  nowMs.value = Date.now()
  void loadGhStatus()
  clockTimer = setInterval(() => {
    indiaTime.value = formatIndiaTime()
    nowMs.value = Date.now()
  }, 30000)
  cleanup = mountReveals(rootRef.value)
})

onBeforeUnmount(() => {
  cleanup()
  if (clockTimer) {
    clearInterval(clockTimer)
    clockTimer = null
  }
})
</script>

<style scoped>
.ab-head { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 40px); align-items: center; padding: clamp(32px, 7vw, 72px) 0 40px; }
.ab-portrait { display: flex; flex-direction: column; align-items: center; gap: 14px; min-width: 0; padding: 20px; }
.ab-frame { position: relative; width: min(100%, 360px); aspect-ratio: 680 / 840; background: radial-gradient(60% 55% at 50% 42%, var(--color-phosphor-16), transparent); }
.ab-tag { max-width: 100%; padding: 4px 12px; border: var(--hairline); border-radius: 8px; background: var(--color-surface); text-align: center; }
.ab-meta { overflow: hidden; }
.ab-meta-head { margin: 0; padding: 14px 18px; border-bottom: var(--hairline); font: 12px var(--font-geist-mono); color: var(--color-accent); }
.ab-meta .ab-id-row { padding: 12px 18px; }
.ab-meta .ab-id-row:first-child { border-top: 0; }
.ab-bento { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-bottom: 48px; }
.ab-card { min-width: 0; padding: 24px; }
.ab-card h2 { margin: 0 0 20px; font: 600 13px var(--font-geist-mono); letter-spacing: 0.12em; text-transform: uppercase; color: var(--color-accent); }
.ab-id { min-width: 0; }
.ab-id .display { margin: 8px 0 24px; }
.ab-id-rows { margin: 0; }
.ab-id-row { display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: 16px; padding: 10px 0; border-top: var(--hairline); font-size: 14px; }
.ab-id-row dt { color: var(--color-text-muted); }
.ab-id-row dd { margin: 0; color: var(--color-text-secondary); }
.ab-links-dd { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 6px; }
.ab-link-sep { margin: 0 2px; color: var(--color-text-dim); }
.ab-live { display: grid; grid-template-columns: 1fr 1fr 2fr; margin-bottom: 48px; }
.ab-cell { display: flex; flex-direction: column; justify-content: center; gap: 6px; min-width: 0; min-height: 112px; padding: 18px 20px; }
.ab-cell + .ab-cell { border-left: var(--hairline); }
.ab-label { font-size: 12px; line-height: 18px; color: var(--color-text-muted); }
.ab-value { display: block; min-height: 24px; line-height: 1.4; color: var(--color-text-primary); font-size: 17px; font-weight: 500; }
.ab-cell .mono { display: block; min-height: 18px; line-height: 1.4; }
.ab-clock { font-family: var(--font-geist-mono); font-variant-numeric: tabular-nums; }
.ab-clip { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ab-gh { display: flex; flex-direction: column; gap: 6px; min-width: 0; text-decoration: none; transition: color var(--duration-quick) var(--ease-out); }
.ab-gh.is-fallback .ab-value { color: var(--color-text-secondary); white-space: normal; }
.ab-gh.is-fallback .mono { color: var(--color-accent); }
.ab-skel { display: block; height: 18px; margin: 4px 0; }
.ab-skel.is-short { width: 55%; height: 14px; margin: 2px 0; }
.ab-summary { max-width: 66ch; margin: 0; font-size: 17px; line-height: 1.7; }
.ab-ship-list { margin: 0; padding: 0; list-style: none; }
.ab-ship-item { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 6px 16px; min-height: 52px; padding: 14px 4px; border-bottom: var(--hairline); text-decoration: none; transition: border-color var(--duration-quick) var(--ease-out), transform var(--duration-press) var(--ease-out); }
.ab-ship-item:active { transform: scale(0.99); }
.ab-ship-name { color: var(--color-text-primary); font-weight: 600; transition: color var(--duration-quick) var(--ease-out); }
.ab-ship-meta { display: inline-flex; align-items: center; gap: 10px; }
.ab-ship-stack { font: 12px var(--font-geist-mono); color: var(--color-text-muted); }
.ab-ship-arrow { color: var(--color-text-dim); font-size: 15px; transition: transform var(--duration-quick) var(--ease-out), color var(--duration-quick) var(--ease-out); }
.ab-ship-item:focus-visible .ab-ship-name { color: var(--color-accent); }
.ab-ship-item:focus-visible .ab-ship-arrow { color: var(--color-accent); transform: translateX(4px); }
.ab-tl-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px; padding-bottom: 20px; }
.ab-tl-left strong { color: var(--color-text-primary); }
.ab-tl-desc { margin: 6px 0 0; max-width: 62ch; font-size: 14px; }
.ab-tl-right { font: 12px var(--font-geist-mono); color: var(--color-text-muted); white-space: nowrap; }
.ab-stack-dl { margin: 0; }
.ab-stack-row { display: grid; grid-template-columns: 140px minmax(0, 1fr); gap: 16px; padding: 10px 0; border-bottom: var(--hairline); font-size: 14px; }
.ab-stack-row dt { color: var(--color-text-muted); }
.ab-stack-row dd { margin: 0; color: var(--color-text-secondary); }
.ab-inline-link {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding-block: 4px;
  color: var(--color-text-primary);
  text-underline-offset: 3px;
  transition: color var(--duration-quick) var(--ease-out);
}
@media (hover: hover) and (pointer: fine) {
  .ab-gh:hover .ab-value { color: var(--color-accent); }
  .ab-ship-item:hover { border-color: var(--color-border-hover); }
  .ab-ship-item:hover .ab-ship-name { color: var(--color-accent); }
  .ab-ship-item:hover .ab-ship-arrow { color: var(--color-accent); transform: translateX(4px); }
  .ab-inline-link:hover { color: var(--color-accent); }
}
@media (prefers-reduced-motion: reduce) {
  .ab-ship-item,
  .ab-ship-arrow { transition: none; }
  .ab-ship-item:active { transform: none; }
  .ab-ship-item:focus-visible .ab-ship-arrow { transform: none; }
}
.ab-map-box { position: relative; overflow: hidden; border: var(--hairline); border-radius: var(--radius); aspect-ratio: 720 / 410; }
.ab-map-img { display: block; width: 100%; height: 100%; object-fit: cover; }
.ab-map-pin { position: absolute; top: 50%; left: 50%; width: 12px; height: 12px; margin: -6px; border: 2px solid var(--color-bg); border-radius: 50%; background: var(--color-accent); box-shadow: 0 0 0 6px var(--color-phosphor-22); }
@media (max-width: 900px) {
  .ab-head, .ab-bento { grid-template-columns: minmax(0, 1fr); }
  .ab-live { grid-template-columns: 1fr 1fr; }
  .ab-commit { grid-column: 1 / -1; border-left: 0; border-top: var(--hairline); }
  .ab-id-row, .ab-stack-row { grid-template-columns: minmax(0, 1fr); gap: 2px; }
}
@media (max-width: 520px) {
  .ab-live { grid-template-columns: minmax(0, 1fr); }
  .ab-cell + .ab-cell { border-left: 0; border-top: var(--hairline); }
  .ab-tl-row { grid-template-columns: minmax(0, 1fr); gap: 6px; }
}
</style>
