<template>
  <div ref="rootRef" class="app-root">
    <main class="ab-page">
      <nav class="ab-top" aria-label="Page navigation">
        <NuxtLink :to="locale === 'fr' ? '/fr' : '/'" class="ab-top-link">
          {{ locale === 'fr' ? '← Retour' : '← Back' }}
        </NuxtLink>
        <div class="ab-langs">
          <NuxtLink to="/about" class="ab-top-link" :class="{ 'is-active': locale === 'en' }">EN</NuxtLink>
          <span class="ab-sep" aria-hidden="true">/</span>
          <NuxtLink to="/fr/about" class="ab-top-link" :class="{ 'is-active': locale === 'fr' }">FR</NuxtLink>
        </div>
      </nav>

      <!-- Signature Phosphor Dossier Card framed with hatched margins -->
      <section class="ab-dossier-band" aria-label="Engineer dossier">
        <div class="ab-hatch ab-hatch-left" aria-hidden="true" />
        <div class="ab-dossier-card">
          <!-- Left: Halftone phosphor portrait -->
          <div
            class="ab-portrait-pane"
            @pointermove="onPortraitMove"
            @pointerleave="onPortraitLeave"
          >
            <canvas
              ref="portraitCanvasRef"
              class="ab-portrait-canvas"
              width="680"
              height="840"
              :aria-label="locale === 'fr' ? 'Portrait matriciel phosphore de Abhay Jadhav' : 'Phosphor halftone portrait of Abhay Jadhav'"
              role="img"
            />
            <div class="ab-portrait-scan" aria-hidden="true" />
          </div>

          <!-- Center: Identity & structured engineering dossier rows -->
          <div class="ab-id-pane">
            <div class="ab-id-header">
              <div class="ab-id-toprow">
                <span class="ab-id-role">
                  {{ locale === 'fr' ? 'Développeur full-stack' : 'Full-stack developer' }}
                </span>
                <span class="ab-avail-pill t-beam">
                  <span class="ab-avail-dot" aria-hidden="true" />
                  {{ locale === 'fr' ? 'Disponible' : 'Open for work' }}
                </span>
              </div>
              <h1 class="ab-id-name">Abhay Jadhav</h1>
              <p class="ab-id-subrow">
                <strong>@abhaynix</strong>
                <span aria-hidden="true">·</span>
                <span>{{ locale === 'fr' ? 'B.E. Génie informatique (SPPU)' : 'B.E. Computer Engineering (SPPU)' }}</span>
              </p>
            </div>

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

          <!-- Right: Shipped Systems Ledger + Pune dotted map & live IST clock -->
          <div class="ab-telemetry-pane">
            <div class="ab-ship-box">
              <div class="ab-ship-head">
                <span class="ab-ship-label">{{ locale === 'fr' ? 'Systèmes livrés' : 'Shipped systems' }}</span>
                <NuxtLink :to="locale === 'fr' ? '/fr/services' : '/services'" class="ab-ship-all">
                  Services
                </NuxtLink>
              </div>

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

              <div class="ab-ship-foot">
                <NuxtLink :to="locale === 'fr' ? '/fr/audit' : '/audit'" class="ab-ship-audit">
                  {{ locale === 'fr' ? 'Demander un audit gratuit' : 'Request a free audit' }}
                </NuxtLink>
              </div>
            </div>

            <div class="ab-map-box">
              <img
                src="/pune-map.webp"
                :alt="locale === 'fr' ? 'Carte de Pune, Maharashtra, Inde' : 'Map of Pune, Maharashtra, India'"
                class="ab-map-img"
                width="720"
                height="410"
                decoding="async"
              />
              <span class="ab-map-pin" aria-hidden="true">
                <span class="ab-map-pin-ring" />
                <span class="ab-map-pin-core" />
              </span>
              <a
                href="https://www.openstreetmap.org/?mlat=18.5204&mlon=73.8567#map=12/18.5204/73.8567"
                target="_blank"
                rel="noopener noreferrer"
                class="ab-map-credit"
                aria-label="Pune on OpenStreetMap"
              >
                18.52° N, 73.86° E · OSM ↗
              </a>

              <div class="ab-map-overlay">
                <div class="ab-map-title">
                  {{ locale === 'fr' ? 'Basé à Pune, IN' : 'Based in Pune, IN' }}
                </div>
                <div class="ab-map-sub">
                  {{
                    locale === 'fr'
                      ? 'Apps web, workflows IA & serveurs Linux VPS'
                      : 'Web apps, AI workflows & Linux VPS stacks'
                  }}
                </div>
                <div class="ab-map-clock">
                  <span class="ab-clock-dot" aria-hidden="true" />
                  <span class="ab-clock-time">{{ indiaTime || '--:-- --' }}</span>
                  <span>· IST (UTC+5:30)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="ab-hatch ab-hatch-right" aria-hidden="true" />
      </section>

      <!-- Concise Recruiter-Focused Professional Profile -->
      <article class="ab-profile" aria-label="Professional profile">
        <header class="ab-profile-head">
          <h2 class="ab-profile-title">
            {{ locale === 'fr' ? 'Profil' : 'Profile' }}
          </h2>
          <p class="ab-profile-summary">
            {{
              locale === 'fr'
                ? 'Je suis développeur Full-Stack et étudiant en B.E. Computer Engineering (SPPU) basé à Pune, Maharashtra, Inde. Je conçois et déploie des applications web, des API REST et des workflows IA avec React, Next.js, Node.js, Express, Python, FastAPI, MongoDB, PostgreSQL et Docker.'
                : 'I’m a Full-Stack Developer and B.E. Computer Engineering student (SPPU) based in Pune, Maharashtra, India. I build and deploy web applications, REST APIs, and AI workflows using React, Next.js, Node.js, Express, Python, FastAPI, MongoDB, PostgreSQL, and Docker.'
            }}
          </p>
        </header>

        <div class="ab-gh-wrap t-collapse" :class="{ 'is-collapsed': ghFailed }" :inert="ghFailed" :aria-hidden="ghFailed">
        <div>
        <section class="ab-section ab-gh-section" aria-label="GitHub activity" :aria-busy="!gh && !ghFailed">
          <h3 class="ab-sec-title">
            {{ locale === 'fr' ? 'Activité GitHub récente' : 'Latest GitHub activity' }}
          </h3>
          <div class="ab-gh-strip" :class="{ 'is-on': gh }">
            <a
              v-if="gh"
              class="ab-gh"
              :href="gh.url"
              :title="gh.message"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="`GitHub, ${gh.repo}: ${gh.message}, ${ghAgo}`"
            >
              <span class="ab-gh-row">
                <span class="ab-gh-prompt">~/abhaynix $ gh status</span>
                <span class="ab-gh-ago">{{ ghAgo }}</span>
              </span>
              <span class="ab-gh-row">
                <span class="ab-gh-repo">{{ gh.repo }}</span>
                <span class="ab-gh-msg">“{{ gh.message }}”</span>
              </span>
            </a>
            <div v-else class="ab-gh-skel" aria-hidden="true">
              <span class="t-skel ab-gh-skel-line" />
              <span class="t-skel ab-gh-skel-line is-short" />
            </div>
          </div>
        </section>
        </div>
        </div>

        <section class="ab-section">
          <h3 class="ab-sec-title">
            {{ locale === 'fr' ? 'Expérience & réalisations' : 'Experience & achievements' }}
          </h3>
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
        </section>

        <section class="ab-section">
          <h3 class="ab-sec-title">
            {{ locale === 'fr' ? 'Formation' : 'Education' }}
          </h3>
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
        </section>

        <section class="ab-section">
          <h3 class="ab-sec-title">
            {{ locale === 'fr' ? 'Compétences techniques' : 'Technical skills' }}
          </h3>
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
        </section>

        <section class="ab-section">
          <h3 class="ab-sec-title">
            {{ locale === 'fr' ? 'Contact & liens' : 'Contact & links' }}
          </h3>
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
        </section>
      </article>

      <!-- Closing CTA Band -->
      <section class="ab-closing">
        <h2 class="ab-closing-title">
          {{ locale === 'fr' ? 'Projets & demandes' : 'Work & inquiries' }}
        </h2>
        <p class="ab-closing-sub">
          {{
            locale === 'fr'
              ? 'Consultez les projets livrés ou demandez un audit gratuit.'
              : 'See shipped projects or request a free web audit.'
          }}
        </p>
        <div class="ab-closing-actions">
          <NuxtLink :to="locale === 'fr' ? '/fr/work' : '/work'" class="ab-btn-primary">
            {{ locale === 'fr' ? 'Voir les projets' : 'Explore work' }}
          </NuxtLink>
          <NuxtLink :to="locale === 'fr' ? '/fr/audit' : '/audit'" class="ab-btn-secondary">
            {{ locale === 'fr' ? 'Demander un audit' : 'Request audit' }}
          </NuxtLink>
        </div>
      </section>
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
  cleanup = createEntranceContext(rootRef.value, '.ab-dossier-card, .ab-profile-head, .ab-section, .ab-closing')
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
.ab-page {
  background: var(--color-bg);
  color: var(--color-text-secondary);
  min-height: 100dvh;
  padding: 84px 0 156px;
  position: relative;
}

.ab-top {
  position: absolute;
  top: 18px;
  left: 24px;
  right: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: var(--color-text-placeholder);
  z-index: 10;
}

.ab-langs {
  display: flex;
  align-items: center;
  gap: 4px;
}

.ab-sep {
  color: var(--color-text-placeholder);
}

.ab-top-link {
  min-width: 44px;
  min-height: 44px;
  display: inline-grid;
  place-items: center;
  color: var(--color-text-dim);
  text-decoration: none;
  transition: color 0.18s ease-out;
}

.ab-top-link.is-active,
.ab-top-link:hover {
  color: var(--color-text-primary);
}

.ab-top-link:focus-visible,
.ab-inline-link:focus-visible,
.ab-btn-primary:focus-visible,
.ab-btn-secondary:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

/* PHOSPHOR DOSSIER HEADER BAND */
.ab-dossier-band {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(20px, 1fr) minmax(0, 1140px) minmax(20px, 1fr);
  border-top: 1px solid var(--color-border-soft);
  border-bottom: 1px solid var(--color-border-soft);
  background: linear-gradient(180deg, rgba(16, 24, 36, 0.36) 0%, rgba(11, 11, 11, 0) 100%);
}

.ab-hatch {
  background: var(--color-surface);
}

.ab-dossier-card {
  display: grid;
  grid-template-columns: 310px minmax(0, 1fr) 310px;
  border-left: 1px solid var(--color-border-soft);
  border-right: 1px solid var(--color-border-soft);
  background: linear-gradient(160deg, rgba(14, 21, 31, 0.72) 0%, rgba(10, 12, 16, 0.92) 60%, rgba(11, 15, 22, 0.85) 100%);
}

/* Portrait pane */
.ab-portrait-pane {
  position: relative;
  border-right: 1px solid var(--color-border-soft);
  overflow: hidden;
  min-height: 390px;
  background: #080b10;
}

.ab-portrait-canvas {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

.ab-portrait-scan {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(
    180deg,
    rgba(207, 234, 255, 0.03) 0px,
    rgba(207, 234, 255, 0.03) 1px,
    transparent 1px,
    transparent 4px
  );
  box-shadow: inset 0 0 42px rgba(7, 10, 15, 0.72);
}

/* Center ID pane */
.ab-id-pane {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 24px 26px;
  border-right: 1px solid var(--color-border-soft);
  gap: 18px;
}

.ab-id-toprow {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.ab-id-role {
  font-size: 14px;
  color: var(--color-text-muted);
  font-weight: 500;
}

.ab-avail-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 4px 11px 4px 9px;
  border: 1px solid var(--color-border-soft);
  border-radius: 999px;
  font-size: 13px;
  color: var(--color-text-soft);
  font-weight: 500;
}

.ab-avail-pill::before {
  opacity: 0.7;
}

.ab-avail-dot {
  position: relative;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-status-success);
  flex-shrink: 0;
}

.ab-avail-dot::after,
.ab-clock-dot::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: inherit;
  opacity: 0.5;
  animation: ab-pulse 2.4s var(--ease-out) infinite;
}

@keyframes ab-pulse {
  0% {
    opacity: 0.5;
    transform: scale(1);
  }
  70%,
  100% {
    opacity: 0;
    transform: scale(2.6);
  }
}

.ab-id-name {
  margin: 0;
  font-size: clamp(28px, 3.2vw, 38px);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: var(--color-text-primary);
}

.ab-id-subrow {
  margin: 8px 0 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--color-text-muted);
}

.ab-id-subrow strong {
  font-family: var(--font-geist-mono);
  font-size: 12px;
  color: var(--color-accent);
  font-weight: 500;
}

.ab-id-rows {
  margin: 0;
  display: flex;
  flex-direction: column;
}

.ab-id-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 6px 14px;
  padding: 10px 0;
  border-top: 1px solid var(--color-border-soft);
}

.ab-id-row dt {
  font-size: 13px;
  color: var(--color-text-dim);
  flex-shrink: 0;
}

.ab-id-row dd {
  margin: 0;
  font-size: 13px;
  color: var(--color-text-primary);
  text-align: right;
}

.ab-links-dd {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
}

.ab-link-sep {
  color: var(--color-text-placeholder);
}

.ab-inline-link {
  color: var(--color-accent);
  text-decoration: none;
  border-bottom: 1px solid var(--color-phosphor-30);
  padding-bottom: 1px;
  transition: color 0.18s ease-out, border-color 0.18s ease-out;
}

.ab-inline-link:hover {
  color: var(--color-text-primary);
  border-color: var(--color-text-primary);
}

/* Right Telemetry & Shipped Systems Pane */
.ab-telemetry-pane {
  display: grid;
  grid-template-rows: auto 1fr auto;
}

.ab-ship-box {
  padding: 18px 20px 14px;
  border-bottom: 1px solid var(--color-border-soft);
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: rgba(14, 19, 27, 0.55);
}

.ab-ship-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
}

.ab-ship-label {

  font-size: 14px;
  color: var(--color-text-primary);
  font-weight: 600;
}

.ab-ship-all {

  font-size: 13px;
  color: var(--color-phosphor-85);
  text-decoration: none;
  font-weight: 500;
}

.ab-ship-all:hover {
  color: var(--color-text-primary);
}

.ab-ship-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
}

.ab-ship-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  min-height: 36px;
  padding: 8px 0;
  border-top: 1px solid var(--color-border-glass-subtle);
  text-decoration: none;
  transition: border-color 0.18s ease-out;
}

.ab-ship-name {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--color-text-primary);
  transition: color 0.18s ease-out, transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}

.ab-ship-stack {

  font-size: 13px;
  color: var(--color-text-dim);
  text-align: right;
  transition: color 0.18s ease-out;
}

.ab-ship-item:hover {
  border-top-color: var(--color-phosphor-22);
}

.ab-ship-item:hover .ab-ship-name,
.ab-ship-item:focus-visible .ab-ship-name {
  color: var(--color-accent);
  transform: translateX(3px);
}

.ab-ship-item:hover .ab-ship-stack {
  color: var(--color-text-soft);
}

.ab-ship-item:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.ab-ship-foot {
  padding-top: 8px;
  border-top: 1px solid var(--color-border-soft);
}

.ab-ship-audit {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--color-accent);
  text-decoration: none;
  transition: color 0.18s ease-out;
}

.ab-ship-audit:hover {
  color: var(--color-text-primary);
}

.ab-map-box {
  position: relative;
  overflow: hidden;
  min-height: 175px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 18px 20px;
  background: #090d14;
}

.ab-map-box::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(8, 11, 16, 0.16) 0%, rgba(8, 11, 16, 0.36) 44%, rgba(8, 11, 16, 0.92) 82%);
  pointer-events: none;
}

.ab-map-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  pointer-events: none;
}

.ab-map-pin {
  position: absolute;
  left: 49.88%;
  top: 31.72%;
  width: 24px;
  height: 24px;
  transform: translate(-50%, -50%);
  pointer-events: none;
  z-index: 1;
}

.ab-map-pin-ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1px solid rgba(207, 234, 255, 0.65);
  background: radial-gradient(circle, rgba(116, 184, 255, 0.28) 0%, transparent 72%);
}

.ab-map-pin-core {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  background: #e6f4ff;
  box-shadow: 0 0 8px rgba(130, 195, 255, 0.95);
}

.ab-map-credit {
  position: absolute;
  top: 10px;
  right: 12px;
  z-index: 2;
  padding: 5px 8px;
  border-radius: 4px;
  background: rgba(8, 11, 16, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.1);
  font-family: var(--font-geist-mono);
  font-size: 11px;
  letter-spacing: 0.04em;
  color: var(--color-text-dim);
  text-decoration: none;
  transition: color 0.18s ease-out, border-color 0.18s ease-out;
}

.ab-map-credit:hover {
  color: var(--color-text-primary);
  border-color: var(--color-phosphor-40);
}

.ab-map-credit:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.ab-map-overlay {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ab-map-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-primary);
}

.ab-map-sub {
  font-size: 12px;
  color: var(--color-text-muted);
  line-height: 1.4;
}

.ab-map-clock {
  margin-top: 6px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: var(--font-geist-mono);
  font-size: 11px;
  color: var(--color-accent);
  letter-spacing: 0.04em;
}

.ab-clock-time {
  min-width: 8ch;
  font-variant-numeric: tabular-nums;
}

.ab-clock-dot {
  position: relative;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-accent);
  box-shadow: 0 0 8px rgba(130, 195, 255, 0.8);
  flex-shrink: 0;
}

/* The wrapper collapses (see .t-collapse) instead of unmounting, so a failed
   request closes the gap smoothly. The top spacing is padding, not margin, so it
   collapses with the content. */
.ab-gh-section.ab-section {
  margin-top: 0;
  padding-top: 36px;
}

.ab-gh-skel {
  display: grid;
  width: 100%;
  gap: 8px;
}

.ab-gh-skel-line {
  height: 10px;
  width: 72%;
}

.ab-gh-skel-line.is-short {
  width: 44%;
}

/* GH STATUS SECTION. Height is reserved while loading so late data never shifts
   layout; the border and background only appear once data is shown. */
.ab-gh-strip {
  min-width: 0;
  min-height: 58px;
  display: flex;
  align-items: center;
  padding: 12px 16px;
  box-sizing: border-box;
  border-radius: 7.434px;
  border: 1px solid transparent;
  transition: border-color 0.2s ease-out, background-color 0.2s ease-out;
}

.ab-gh-strip.is-on {
  border-color: var(--color-border-soft);
  background: var(--color-surface);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 4px 12px rgba(0, 0, 0, 0.25);
}

.ab-gh {
  min-width: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-family: var(--font-geist-mono);
  font-size: 11px;
  letter-spacing: 0.02em;
  line-height: 1.4;
  white-space: nowrap;
  color: var(--color-text-dim);
  text-decoration: none;
  animation: ab-gh-in var(--duration-enter) var(--ease-smooth-out) both;
}

.ab-gh-row {
  min-width: 0;
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.ab-gh-prompt {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--color-text-placeholder);
}

.ab-gh-ago {
  margin-left: auto;
  flex-shrink: 0;
}

.ab-gh-repo {
  max-width: 55%;
  flex-shrink: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--color-accent);
}

.ab-gh-msg {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ab-gh:hover .ab-gh-msg,
.ab-gh:focus-visible .ab-gh-msg {
  color: var(--color-text-primary);
}

.ab-gh:focus-visible {
  outline: 1px solid var(--color-accent);
  outline-offset: 3px;
}

@keyframes ab-gh-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .ab-gh {
    animation: none;
  }
}

/* RECRUITER-FOCUSED PROFESSIONAL PROFILE */
.ab-profile {
  max-width: 720px;
  margin: 56px auto 0;
  padding: 0 20px;
}

.ab-profile-head {
  padding-bottom: 24px;
  border-bottom: 1px solid var(--color-border-soft);
}

.ab-profile-title {
  margin: 0 0 12px;
  font-size: clamp(26px, 3.6vw, 34px);
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--color-text-primary);
}

.ab-profile-summary {
  margin: 0;
  max-width: 65ch;
  color: var(--color-text-body);
  font-size: 15.5px;
  line-height: 1.65;
  text-wrap: pretty;
}

.ab-section {
  margin-top: 36px;
}

.ab-sec-title {
  margin: 0 0 14px;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--color-text-primary);
}

.ab-timeline {
  border-top: 1px solid var(--color-border-soft);
}

.ab-tl-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 20px;
  padding: 14px 0;
  border-bottom: 1px solid var(--color-border-soft);
}

.ab-tl-left {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.ab-tl-left strong {
  font-size: 15px;
  font-weight: 500;
  color: var(--color-text-primary);
  line-height: 1.4;
}

.ab-tl-desc {
  margin: 0;
  max-width: 62ch;
  font-size: 14px;
  line-height: 1.55;
  color: var(--color-text-muted);
}

.ab-tl-right {

  font-size: 13.5px;
  font-variant-numeric: tabular-nums;
  color: var(--color-text-dim);
  white-space: nowrap;
  flex-shrink: 0;
}

.ab-stack-dl {
  margin: 0;
  border-top: 1px solid var(--color-border-soft);
}

.ab-stack-row {
  display: grid;
  grid-template-columns: 152px minmax(0, 1fr);
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid var(--color-border-soft);
  align-items: baseline;
}

.ab-stack-row dt {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--color-text-secondary);
}

.ab-stack-row dd {
  margin: 0;
  font-size: 14px;
  line-height: 1.55;
  color: var(--color-text-muted);
}

/* CLOSING CTA BAND */
.ab-closing {
  max-width: 720px;
  margin: 56px auto 0;
  padding: 40px 20px 0;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.ab-closing-title {
  margin: 0 0 12px;
  font-size: clamp(28px, 4vw, 38px);
  font-weight: 500;
  letter-spacing: -0.03em;
  color: var(--color-text-primary);
}

.ab-closing-sub {
  margin: 0 0 26px;
  max-width: 460px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--color-text-muted);
}

.ab-closing-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

.ab-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  background: linear-gradient(180deg, #e5f3ff 0%, #bfdfff 100%);
  color: #090c10;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.36);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), filter 0.2s ease-out;
}

.ab-btn-primary:hover {
  transform: translateY(-1px);
  filter: brightness(1.04);
}

.ab-btn-secondary {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid var(--color-border-glass-strong);
  background: rgba(255, 255, 255, 0.02);
  color: var(--color-text-primary);
  font-size: 14px;
  text-decoration: none;
  transition: border-color 0.2s ease-out, background-color 0.2s ease-out;
}

.ab-btn-secondary:hover {
  border-color: var(--color-phosphor-40);
  background: rgba(96, 170, 255, 0.08);
}

.ab-closing-avail {
  margin: 20px 0 0;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  color: var(--color-text-dim);
}

@media (width <= 1020px) {
  .ab-dossier-band {
    grid-template-columns: 1fr;
  }
  .ab-hatch {
    display: none;
  }
  .ab-dossier-card {
    grid-template-columns: 1fr;
    border-left: none;
    border-right: none;
  }
  .ab-portrait-pane {
    width: 100%;
    max-width: 340px;
    aspect-ratio: 340 / 420;
    min-height: 0;
    max-height: none;
    margin: 0 auto;
    border-left: 1px solid var(--color-border-soft);
    border-right: 1px solid var(--color-border-soft);
    border-bottom: 1px solid var(--color-border-soft);
  }
  .ab-id-pane {
    border-right: none;
    border-bottom: 1px solid var(--color-border-soft);
  }
  .ab-telemetry-pane {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto;
  }
  .ab-ship-box {
    border-bottom: none;
    border-right: 1px solid var(--color-border-soft);
  }
}

@media (width <= 640px) {
  .ab-page {
    padding: 76px 0 148px;
  }
  .ab-portrait-pane {
    max-width: none;
    border-left: none;
    border-right: none;
  }
  .ab-telemetry-pane {
    grid-template-columns: 1fr;
  }
  .ab-id-pane {
    padding: 20px;
  }
  .ab-ship-box {
    border-right: none;
    border-bottom: 1px solid var(--color-border-soft);
  }
  .ab-tl-row {
    flex-direction: column;
    gap: 6px;
  }
  .ab-stack-row {
    grid-template-columns: 1fr;
    gap: 6px;
  }
  .ab-links-dd {
    gap: 2px 8px;
  }
  .ab-inline-link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }
  .ab-ship-all {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }
  .ab-ship-item {
    min-height: 44px;
    align-items: center;
    padding: 8px 0;
  }
  .ab-ship-audit {
    min-height: 44px;
  }
  .ab-map-credit {
    top: 4px;
    right: 8px;
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    padding: 0 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ab-ship-name,
  .ab-ship-stack {
    transition: color 0.18s ease-out !important;
    transform: none !important;
  }
}
</style>
