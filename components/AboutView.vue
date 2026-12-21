<template>
  <div ref="rootRef" class="app-root">
    <SiteHeader :locale="locale" />
    <main class="page">
      <header class="ab-head">
        <div class="ab-portrait" @pointermove="onPortraitMove" @pointerleave="onPortraitLeave">
          <canvas
            ref="portraitCanvasRef"
            width="680"
            height="840"
            role="img"
            :aria-label="locale === 'fr' ? 'Portrait matriciel phosphore de Abhay Jadhav' : 'Phosphor halftone portrait of Abhay Jadhav'"
          />
        </div>
        <div class="ab-id">
          <p class="mono">@abhaynix · {{ locale === 'fr' ? 'Développeur full-stack' : 'Full-stack developer' }}</p>
          <h1 class="display">Abhay Jadhav</h1>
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
      </header>

      <section class="ab-live surface" aria-label="Live status">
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
          <a v-else-if="ghFailed" class="ab-gh" href="https://github.com/abhaynix" target="_blank" rel="noopener noreferrer">
            <span class="ab-value ab-clip">{{ locale === 'fr' ? 'GitHub indisponible' : 'GitHub is unavailable' }}</span>
            <span class="mono ab-clip">github.com/abhaynix</span>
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
                    <span class="ab-ship-stack">Next.js · Express</span>
                  </NuxtLink>
                </li>
                <li>
                  <NuxtLink :to="locale === 'fr' ? '/fr/work/interviewiq' : '/work/interviewiq'" class="ab-ship-item">
                    <span class="ab-ship-name">InterviewIQ.AI</span>
                    <span class="ab-ship-stack">React · Gemini &amp; Groq</span>
                  </NuxtLink>
                </li>
                <li>
                  <NuxtLink :to="locale === 'fr' ? '/fr/work/kisanpool' : '/work/kisanpool'" class="ab-ship-item">
                    <span class="ab-ship-name">KisanPool</span>
                    <span class="ab-ship-stack">Expo · Socket.io · Hackathon ’26</span>
                  </NuxtLink>
                </li>
                <li>
                  <NuxtLink :to="locale === 'fr' ? '/fr/work/vps-infra' : '/work/vps-infra'" class="ab-ship-item">
                    <span class="ab-ship-name">VPS &amp; CI/CD</span>
                    <span class="ab-ship-stack">Docker · Traefik · TLS</span>
                  </NuxtLink>
                </li>
              </ul>
        </div>
      </section>

      <section class="split">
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

      <section class="split">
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
import { formatIndiaTime, samplePortraitHalftone } from '~/utils/dossier.mjs'
import { formatAgo } from '~/utils/ghStatus.mjs'
import { createEntranceContext, prefersReducedMotion } from '~/utils/motion'

const props = defineProps<{ locale: Locale }>()

const rootRef = ref<HTMLElement | null>(null)
const portraitCanvasRef = ref<HTMLCanvasElement | null>(null)
const indiaTime = ref('')
const gh = ref<{ repo: string; message: string; at: string; url: string } | null>(null)
const ghFailed = ref(false)
const nowMs = ref(0)
const ghAgo = computed(() => (gh.value && nowMs.value ? formatAgo(gh.value.at, nowMs.value, props.locale) : ''))

// Client only, so the prerendered page never waits on GitHub. Space is reserved
// while loading; on any failure the strip is removed and nothing is shown.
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
let pointerNx = 0.5
let pointerNy = 0.45
let pointerActive = false

function drawPortrait() {
  const canvas = portraitCanvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const w = canvas.width
  const h = canvas.height
  ctx.clearRect(0, 0, w, h)

  // Deep phosphor-tinted dark backing
  const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.36, 12, w * 0.5, h * 0.5, w * 0.85)
  bgGrad.addColorStop(0, '#102033')
  bgGrad.addColorStop(0.55, '#0b121c')
  bgGrad.addColorStop(1, '#07090d')
  ctx.fillStyle = bgGrad
  ctx.fillRect(0, 0, w, h)

  const cols = 84
  const rows = 104
  const cellW = w / cols
  const cellH = h / rows

  for (let row = 0; row < rows; row++) {
    const ny = (row + 0.5) / rows
    for (let col = 0; col < cols; col++) {
      const nx = (col + 0.5) / cols
      let lum = samplePortraitHalftone(nx, ny)
      if (pointerActive) {
        const dist = Math.hypot(nx - pointerNx, ny - pointerNy)
        if (dist < 0.24) {
          lum = Math.min(1, lum + (1 - dist / 0.24) * 0.24)
        }
      }
      const radius = 0.65 + lum * (Math.min(cellW, cellH) * 0.39)
      const alpha = 0.12 + lum * 0.86
      const colorMix = Math.max(0, Math.min(1, (lum - 0.48) / 0.30))
      const cr = Math.round(116 * (1 - colorMix) + 214 * colorMix)
      const cg = Math.round(184 * (1 - colorMix) + 238 * colorMix)
      ctx.fillStyle = `rgba(${cr}, ${cg}, 255, ${alpha.toFixed(3)})`
      ctx.beginPath()
      ctx.arc(col * cellW + cellW * 0.5, row * cellH + cellH * 0.5, radius, 0, Math.PI * 2)
      ctx.fill()
    }
  }
}

function onPortraitMove(e: PointerEvent) {
  if (prefersReducedMotion()) return
  const el = e.currentTarget as HTMLElement | null
  if (!el) return
  const rect = el.getBoundingClientRect()
  pointerNx = (e.clientX - rect.left) / rect.width
  pointerNy = (e.clientY - rect.top) / rect.height
  pointerActive = true
  drawPortrait()
}

function onPortraitLeave() {
  if (!pointerActive) return
  pointerActive = false
  drawPortrait()
}

onMounted(() => {
  drawPortrait()
  indiaTime.value = formatIndiaTime()
  nowMs.value = Date.now()
  void loadGhStatus()
  clockTimer = setInterval(() => {
    indiaTime.value = formatIndiaTime()
    nowMs.value = Date.now()
  }, 30000)
  cleanup = createEntranceContext(rootRef.value, '.ab-head, .ab-live')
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
.ab-head { display: grid; grid-template-columns: minmax(0, 300px) minmax(0, 1fr); gap: clamp(24px, 5vw, 64px); align-items: center; padding: clamp(32px, 7vw, 72px) 0 40px; }
.ab-portrait { overflow: hidden; border: var(--hairline); border-radius: var(--radius); aspect-ratio: 680 / 840; }
.ab-portrait canvas { display: block; width: 100%; height: 100%; }
.ab-id { min-width: 0; }
.ab-id .display { margin: 8px 0 24px; }
.ab-id-rows { margin: 0; }
.ab-id-row { display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: 16px; padding: 10px 0; border-top: var(--hairline); font-size: 14px; }
.ab-id-row dt { color: var(--color-text-muted); }
.ab-id-row dd { margin: 0; color: var(--color-text-secondary); }
.ab-link-sep { margin: 0 6px; }
.ab-live { display: grid; grid-template-columns: 1fr 1fr 2fr; margin-bottom: 48px; }
.ab-cell { display: flex; flex-direction: column; gap: 6px; min-width: 0; height: 112px; padding: 18px 20px; }
.ab-cell + .ab-cell { border-left: var(--hairline); }
.ab-label { font-size: 12px; line-height: 18px; color: var(--color-text-muted); }
.ab-value { display: block; height: 26px; line-height: 26px; color: var(--color-text-primary); font-size: 17px; font-weight: 500; }
.ab-cell .mono { display: block; height: 18px; line-height: 18px; }
.ab-clock { font-family: var(--font-geist-mono); font-variant-numeric: tabular-nums; }
.ab-clip { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ab-gh { display: flex; flex-direction: column; gap: 6px; min-width: 0; text-decoration: none; }
.ab-skel { display: block; height: 18px; margin: 4px 0; }
.ab-skel.is-short { width: 55%; height: 14px; margin: 2px 0; }
.ab-summary { max-width: 66ch; margin: 0; font-size: 17px; line-height: 1.7; }
.ab-ship-list { margin: 0; padding: 0; list-style: none; }
.ab-ship-item { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 16px; padding: 14px 0; border-bottom: var(--hairline); text-decoration: none; }
.ab-ship-name { color: var(--color-text-primary); font-weight: 600; }
.ab-ship-stack { font: 12px var(--font-geist-mono); color: var(--color-text-muted); }
.ab-tl-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px; padding-bottom: 20px; }
.ab-tl-left strong { color: var(--color-text-primary); }
.ab-tl-desc { margin: 6px 0 0; max-width: 62ch; font-size: 14px; }
.ab-tl-right { font: 12px var(--font-geist-mono); color: var(--color-text-muted); white-space: nowrap; }
.ab-stack-dl { margin: 0; }
.ab-stack-row { display: grid; grid-template-columns: 140px minmax(0, 1fr); gap: 16px; padding: 10px 0; border-bottom: var(--hairline); font-size: 14px; }
.ab-stack-row dt { color: var(--color-text-muted); }
.ab-stack-row dd { margin: 0; color: var(--color-text-secondary); }
.ab-inline-link { color: var(--color-text-primary); text-underline-offset: 3px; }
.ab-map-box { position: relative; overflow: hidden; border: var(--hairline); border-radius: var(--radius); aspect-ratio: 720 / 410; }
.ab-map-img { display: block; width: 100%; height: 100%; object-fit: cover; }
.ab-map-pin { position: absolute; top: 50%; left: 50%; width: 12px; height: 12px; margin: -6px; border: 2px solid var(--color-bg); border-radius: 50%; background: var(--color-accent); box-shadow: 0 0 0 6px var(--color-phosphor-22); }
@media (max-width: 760px) {
  .ab-head { grid-template-columns: minmax(0, 1fr); }
  .ab-portrait { max-width: 260px; }
  .ab-live { grid-template-columns: 1fr 1fr; }
  .ab-commit { grid-column: 1 / -1; border-left: 0 !important; border-top: var(--hairline); }
  .ab-id-row, .ab-stack-row { grid-template-columns: minmax(0, 1fr); gap: 2px; }
}
</style>
