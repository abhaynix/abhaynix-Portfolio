<template>
  <div ref="rootRef" class="app-root">
    <main class="ab-page">
      <nav class="ab-top" aria-label="Page navigation">
        <NuxtLink :to="locale === 'fr' ? '/fr' : '/'" class="ab-top-link">
          {{ locale === 'fr' ? '← RETOUR' : '← BACK' }}
        </NuxtLink>
        <div class="ab-top-right">
          <span class="ab-file-tag">FILE // 25805-A-2026</span>
          <div class="ab-langs">
            <NuxtLink to="/about" class="ab-top-link" :class="{ 'is-active': locale === 'en' }">EN</NuxtLink>
            <span class="ab-sep" aria-hidden="true">/</span>
            <NuxtLink to="/fr/about" class="ab-top-link" :class="{ 'is-active': locale === 'fr' }">FR</NuxtLink>
          </div>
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
            <div class="ab-portrait-badge" aria-hidden="true">
              <span>IMG // 01</span>
              <span>HALFTONE-P4</span>
            </div>
          </div>

          <!-- Center: Identity & structured dossier rows -->
          <div class="ab-id-pane">
            <div class="ab-id-header">
              <div class="ab-id-role">
                {{ locale === 'fr' ? 'DÉVELOPPEUR FULL-STACK' : 'FULL-STACK DEVELOPER' }}
              </div>
              <h1 class="ab-id-name">A. JADHAV</h1>
              <div class="ab-id-subrow">
                <span>{{ locale === 'fr' ? 'AUSSI CONNU SOUS' : 'ALSO KNOWN AS' }} <strong>ABHAYNIX</strong></span>
                <span class="ab-access">ACCESS ********</span>
              </div>
            </div>

            <dl class="ab-id-rows">
              <div class="ab-id-row">
                <dt>{{ locale === 'fr' ? 'FONCTION' : 'FUNCTION' }}</dt>
                <dd>WEB / API / DEVOPS</dd>
              </div>
              <div class="ab-id-row">
                <dt>{{ locale === 'fr' ? 'EN SERVICE' : 'IN SERVICE' }}</dt>
                <dd>{{ locale === 'fr' ? '2+ ANS' : '2+ YEARS' }}</dd>
              </div>
              <div class="ab-id-row">
                <dt>{{ locale === 'fr' ? 'SPÉCIALITÉS' : 'SPECIAL SKILLS' }}</dt>
                <dd>FULL-STACK + AI + VPS</dd>
              </div>
              <div class="ab-id-row">
                <dt>{{ locale === 'fr' ? 'LOCALISATION' : 'LAST KNOWN LOCATION' }}</dt>
                <dd>PUNE, IN</dd>
              </div>
              <div class="ab-id-row">
                <dt>OPEN SOURCE</dt>
                <dd>
                  <a
                    href="https://github.com/abhaynix"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ab-inline-link"
                  >
                    GITHUB ↗
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <!-- Right: Biometric scan + Pune dotted map & live IST clock -->
          <div class="ab-telemetry-pane">
            <div class="ab-bio-box">
              <div class="ab-bio-meta">
                <div><span>MODEL:</span> ENGINEER</div>
                <div><span>SEC CODE:</span> 25805-A-2026</div>
              </div>

              <div class="ab-fingerprint-wrap" aria-hidden="true">
                <svg class="ab-fingerprint" viewBox="0 0 120 128" fill="none">
                  <g stroke="#8fc7ff" stroke-linecap="round" stroke-width="1.35">
                    <path d="M60 14c-22 0-38 16-38 39v16c0 17 7 31 18 41" stroke-opacity="0.32" />
                    <path d="M60 14c22 0 38 16 38 39v13c0 16-5 29-14 39" stroke-opacity="0.32" />
                    <path d="M31 44c4-14 15-22 29-22 17 0 30 13 30 31v15c0 14-4 25-12 34" stroke-opacity="0.5" />
                    <path d="M30 57v13c0 15 6 28 16 37" stroke-opacity="0.52" />
                    <path d="M38 47c3-11 11-17 22-17 13 0 22 10 22 23v16c0 12-4 22-10 30" stroke-opacity="0.7" />
                    <path d="M38 61v10c0 13 5 24 14 32" stroke-opacity="0.68" />
                    <path d="M46 53c0-8 6-14 14-14s14 6 14 14v17c0 11-3 20-9 27" stroke-opacity="0.88" />
                    <path d="M46 65v6c0 11 4 20 11 27" stroke-opacity="0.84" />
                    <path d="M54 54c0-3.5 2.7-6 6-6s6 2.5 6 6v17c0 9-2.5 16-7 22" stroke-opacity="0.96" />
                    <path d="M54 65v7c0 7 2 13 6 18" stroke-opacity="0.92" />
                    <path d="M60 55v16c0 6-1 11-3 15" stroke="#cfeaff" stroke-width="1.6" />
                  </g>
                  <line x1="18" y1="64" x2="102" y2="64" stroke="#cfeaff" stroke-opacity="0.5" stroke-width="1" stroke-dasharray="2 3" />
                </svg>
              </div>

              <div class="ab-bio-foot">
                <span class="ab-bio-label">VERIFY</span>
                <span class="ab-bio-match">MATCH 99.7%</span>
              </div>
            </div>

            <div class="ab-map-box">
              <svg class="ab-map-svg" viewBox="0 0 260 150" fill="none" aria-hidden="true">
                <defs>
                  <radialGradient id="abPuneGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#9ad0ff" stop-opacity="0.65" />
                    <stop offset="55%" stop-color="#60aaff" stop-opacity="0.16" />
                    <stop offset="100%" stop-color="#60aaff" stop-opacity="0" />
                  </radialGradient>
                </defs>
                <!-- Subtle phosphor latitude / longitude arcs -->
                <path d="M12 36 Q130 22 248 44" stroke="#60aaff" stroke-opacity="0.14" stroke-width="0.9" />
                <path d="M10 82 Q130 68 250 88" stroke="#60aaff" stroke-opacity="0.16" stroke-width="0.9" />
                <path d="M16 126 Q130 112 244 130" stroke="#60aaff" stroke-opacity="0.12" stroke-width="0.9" />
                <path d="M78 8 Q92 75 72 146" stroke="#60aaff" stroke-opacity="0.12" stroke-width="0.9" />
                <path d="M164 8 Q152 75 170 146" stroke="#60aaff" stroke-opacity="0.14" stroke-width="0.9" />
                <!-- Dotted India & Arabian Sea phosphor silhouette -->
                <g fill="#7bbcff">
                  <circle v-for="(pt, idx) in mapDots" :key="idx" :cx="pt.x" :cy="pt.y" :r="pt.r" :fill-opacity="pt.o" />
                </g>
                <!-- Pune beacon reticle -->
                <circle cx="152" cy="84" r="24" fill="url(#abPuneGlow)" />
                <circle cx="152" cy="84" r="9" stroke="#cfeaff" stroke-opacity="0.45" stroke-width="1" />
                <circle cx="152" cy="84" r="3.2" fill="#e6f4ff" />
                <path d="M152 67v5M152 96v5M135 84h5M164 84h5" stroke="#cfeaff" stroke-opacity="0.55" stroke-width="1" />
              </svg>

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
                  <span>{{ indiaTime ? `${indiaTime} · IST (UTC+5:30)` : 'IST (UTC+5:30)' }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="ab-hatch ab-hatch-right" aria-hidden="true" />
      </section>

      <!-- Editorial Declassified Background Report -->
      <article class="ab-report">
        <header class="ab-report-head">
          <h2 class="ab-report-title">{{ locale === 'fr' ? 'À propos' : 'About me' }}</h2>
          <dl class="ab-report-meta">
            <div>
              <dt>{{ locale === 'fr' ? 'SUJET' : 'SUBJECT' }}</dt>
              <dd>{{ locale === 'fr' ? 'Rapport de parcours' : 'Background report' }}</dd>
            </div>
            <div>
              <dt>REF</dt>
              <dd>25805-A-2026 / BIO</dd>
            </div>
            <div>
              <dt>{{ locale === 'fr' ? 'ACCRÉDITATION' : 'CLEARANCE' }}</dt>
              <dd>{{ locale === 'fr' ? 'Public / déclassifié' : 'Public / declassified' }}</dd>
            </div>
            <div>
              <dt>PAGE</dt>
              <dd>01 / 01</dd>
            </div>
          </dl>
        </header>

        <section class="ab-section">
          <h3 class="ab-sec-title">01. {{ locale === 'fr' ? 'Parcours' : 'Background' }}</h3>
          <p class="ab-p">
            {{
              locale === 'fr'
                ? 'Basé à Pune, Maharashtra, Inde, je suis développeur Full-Stack et étudiant en génie informatique (B.E. Computer Engineering, SPPU). Je conçois, conteneurise et déploie des applications web, des API sécurisées et des intégrations IA en production.'
                : 'Based in Pune, Maharashtra, India, I am a Full-Stack Developer and Computer Engineering undergraduate (B.E., SPPU). I design, containerize, and deploy production web applications, resilient REST APIs, and AI-assisted workflows end-to-end.'
            }}
          </p>
          <p class="ab-p">
            {{
              locale === 'fr'
                ? 'Mon approche privilégie les systèmes propres, rapides et maintenables : schémas de données solides, authentification rigoureuse, performances réelles et déploiement autonome sur VPS Linux avec Docker et Traefik.'
                : 'My work prioritizes clean, fast, maintainable systems: clear data models, hardened authentication, measurable frontend performance, and self-hosted Linux VPS infrastructure powered by Docker and Traefik.'
            }}
          </p>
        </section>

        <section class="ab-section">
          <h3 class="ab-sec-title">02. {{ locale === 'fr' ? 'Expérience & Formation' : 'Experience & Education' }}</h3>
          <div class="ab-timeline">
            <div class="ab-tl-row">
              <div class="ab-tl-left">
                <strong>{{ locale === 'fr' ? 'Développeur Full-Stack Freelance Indépendant' : 'Independent Freelance Full-Stack Developer' }}</strong>
                <span>{{ locale === 'fr' ? 'SSNLC.IN · Plateforme média R2/Firestore · VPS Docker' : 'SSNLC.IN · Firestore & R2 Media Platform · Docker VPS' }}</span>
              </div>
              <div class="ab-tl-right">2024 – {{ locale === 'fr' ? 'Présent' : 'Present' }}</div>
            </div>

            <div class="ab-tl-row">
              <div class="ab-tl-left">
                <strong>{{ locale === 'fr' ? 'Lauréat — Best Solution (Transportation & Mobility)' : 'Winner — Best Solution (Transportation & Mobility)' }}</strong>
                <span>Smart Kopargaon Hackathon · KisanPool</span>
              </div>
              <div class="ab-tl-right">2026</div>
            </div>

            <div class="ab-tl-row">
              <div class="ab-tl-left">
                <strong>{{ locale === 'fr' ? 'B.E. en Computer Engineering' : 'Bachelor of Engineering (B.E.) in Computer Engineering' }}</strong>
                <span>Savitribai Phule Pune University (SPPU) · Pune, India</span>
              </div>
              <div class="ab-tl-right">{{ locale === 'fr' ? 'En cours' : 'Pursuing' }}</div>
            </div>

            <div class="ab-tl-row">
              <div class="ab-tl-left">
                <strong>Diploma in Computer Engineering</strong>
                <span>Maharashtra State Board of Technical Education (MSBTE)</span>
              </div>
              <div class="ab-tl-right">83.20%</div>
            </div>
          </div>
        </section>

        <section class="ab-section">
          <h3 class="ab-sec-title">03. {{ locale === 'fr' ? 'Stack Technique' : 'Technical Stack' }}</h3>
          <dl class="ab-stack-dl">
            <div class="ab-stack-row">
              <dt>Frontend</dt>
              <dd>React.js, Next.js, Vite, TypeScript, JavaScript (ES6+), Tailwind CSS, React Native (Expo), HTML5, CSS3</dd>
            </div>
            <div class="ab-stack-row">
              <dt>Backend</dt>
              <dd>Node.js, Express.js, Python, FastAPI, RESTful API Design, OAuth, JWT & Cookie Session Auth</dd>
            </div>
            <div class="ab-stack-row">
              <dt>{{ locale === 'fr' ? 'Bases de données' : 'Databases' }}</dt>
              <dd>MongoDB, PostgreSQL, MySQL, SQLite, Supabase, Prisma ORM, Cloud Firestore, Cloudflare R2</dd>
            </div>
            <div class="ab-stack-row">
              <dt>DevOps &amp; Cloud</dt>
              <dd>Docker, Docker Compose, Linux CLI, Git &amp; GitHub Actions CI/CD, Traefik, Caddy, Let’s Encrypt SSL, Vercel, Netlify</dd>
            </div>
            <div class="ab-stack-row">
              <dt>{{ locale === 'fr' ? 'IA & Automatisation' : 'AI & Automation' }}</dt>
              <dd>Google Gemini API, Groq LLM API, PDF Parsing Pipelines, Structured Prompting &amp; Workflow Automation</dd>
            </div>
          </dl>
        </section>

        <section class="ab-section">
          <h3 class="ab-sec-title">04. {{ locale === 'fr' ? 'Approche & Contact' : 'Approach & Direct Channels' }}</h3>
          <p class="ab-p">
            {{
              locale === 'fr'
                ? 'Chaque projet commence par l’architecture : définir les flux critiques, sécuriser les frontières API, optimiser les actifs et livrer un déploiement reproductible.'
                : 'Every build starts at the architecture layer: mapping critical user flows, tightening API boundaries, optimizing assets, and shipping a reproducible production setup.'
            }}
          </p>
          <div class="ab-channels">
            <a href="mailto:abhayyy.dev@gmail.com" class="ab-channel-link">abhayyy.dev@gmail.com ↗</a>
            <a href="https://github.com/abhaynix" target="_blank" rel="noopener noreferrer" class="ab-channel-link">github.com/abhaynix ↗</a>
            <a href="https://www.linkedin.com/in/abhayjadhavdev" target="_blank" rel="noopener noreferrer" class="ab-channel-link">linkedin.com/in/abhayjadhavdev ↗</a>
          </div>
        </section>

        <div class="ab-eof" aria-hidden="true">
          <span class="ab-eof-line" />
          <span>{{ locale === 'fr' ? 'FIN DU DOSSIER' : 'END OF FILE' }}</span>
          <span class="ab-eof-line" />
        </div>
      </article>

      <!-- Closing CTA Band matching rmoon.me -->
      <section class="ab-closing">
        <h2 class="ab-closing-title">
          {{ locale === 'fr' ? 'Lançons votre prochain projet' : "Let's land your next project" }}
        </h2>
        <p class="ab-closing-sub">
          {{
            locale === 'fr'
              ? 'Applications full-stack, intégrations IA ou infrastructure Docker sur VPS Linux.'
              : 'Full-stack web apps, AI workflows, or self-hosted Linux VPS infrastructure.'
          }}
        </p>
        <div class="ab-closing-actions">
          <NuxtLink :to="locale === 'fr' ? '/fr#works-mosaic' : '/#works-mosaic'" class="ab-btn-primary">
            {{ locale === 'fr' ? 'Voir les projets' : 'Explore work' }}
            <span aria-hidden="true">→</span>
          </NuxtLink>
          <NuxtLink :to="locale === 'fr' ? '/fr/audit' : '/audit'" class="ab-btn-secondary">
            {{ locale === 'fr' ? 'Audit technique gratuit' : 'Free web / code audit' }}
          </NuxtLink>
        </div>
        <p class="ab-closing-avail">
          <span class="ab-clock-dot" aria-hidden="true" />
          {{
            locale === 'fr'
              ? 'Disponible pour missions freelance & opportunités produit'
              : 'Available for freelance builds & engineering roles'
          }}
        </p>
      </section>
    </main>

    <SiteDock :locale="locale" active-tab="about" />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { Locale } from '~/data/types'
import { formatIndiaTime, samplePortraitHalftone } from '~/utils/dossier.mjs'
import { createEntranceContext, prefersReducedMotion } from '~/utils/motion'

defineProps<{ locale: Locale }>()

const rootRef = ref<HTMLElement | null>(null)
const portraitCanvasRef = ref<HTMLCanvasElement | null>(null)
const indiaTime = ref('')

let cleanup = () => {}
let clockTimer: ReturnType<typeof setInterval> | null = null
let pointerNx = 0.5
let pointerNy = 0.45
let pointerActive = false

// Deterministic phosphor dot-matrix clusters roughly tracing India & western coast around Pune
const mapDots = (() => {
  const dots: Array<{ x: number; y: number; r: number; o: number }> = []
  const regions = [
    // Northern & Central India
    { cx: 158, cy: 48, rx: 32, ry: 26, step: 7 },
    // Deccan / Maharashtra / Pune corridor
    { cx: 158, cy: 84, rx: 24, ry: 26, step: 6.5 },
    // Southern peninsula
    { cx: 162, cy: 118, rx: 14, ry: 20, step: 6.5 },
    // Western & eastern faint oceanic grid
    { cx: 92, cy: 76, rx: 46, ry: 34, step: 11, faint: true },
    { cx: 218, cy: 74, rx: 28, ry: 34, step: 10, faint: true },
  ]
  for (const reg of regions) {
    for (let y = reg.cy - reg.ry; y <= reg.cy + reg.ry; y += reg.step) {
      for (let x = reg.cx - reg.rx; x <= reg.cx + reg.rx; x += reg.step) {
        const d = Math.hypot((x - reg.cx) / reg.rx, (y - reg.cy) / reg.ry)
        if (d <= 1) {
          const nearPune = Math.hypot(x - 152, y - 84) < 30
          dots.push({
            x: Number(x.toFixed(1)),
            y: Number(y.toFixed(1)),
            r: reg.faint ? 1.0 : nearPune ? 1.55 : 1.25,
            o: reg.faint ? 0.14 * (1 - d * 0.5) : nearPune ? 0.72 : Number((0.46 * (1 - d * 0.45)).toFixed(2)),
          })
        }
      }
    }
  }
  return dots
})()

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
  clockTimer = setInterval(() => {
    indiaTime.value = formatIndiaTime()
  }, 30000)
  cleanup = createEntranceContext(rootRef.value, '.ab-dossier-card, .ab-report-head, .ab-section, .ab-closing')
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
  font-family: var(--font-geist-mono);
  font-size: 11.5px;
  letter-spacing: 0.05em;
  color: var(--color-text-placeholder);
  z-index: 10;
}

.ab-top-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.ab-file-tag {
  color: var(--color-text-placeholder);
  font-size: 11px;
  letter-spacing: 0.08em;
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
.ab-channel-link:focus-visible,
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
  background-image: repeating-linear-gradient(
    -45deg,
    rgba(255, 255, 255, 0.032) 0px,
    rgba(255, 255, 255, 0.032) 1px,
    transparent 1px,
    transparent 9px
  );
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

.ab-portrait-badge {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 24px 14px 12px;
  display: flex;
  justify-content: space-between;
  font-family: var(--font-geist-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  color: var(--color-phosphor-85);
  background: linear-gradient(180deg, transparent 0%, rgba(7, 10, 15, 0.88) 72%);
  pointer-events: none;
}

/* Center ID pane */
.ab-id-pane {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 26px 28px;
  border-right: 1px solid var(--color-border-soft);
  gap: 20px;
}

.ab-id-role {
  font-family: var(--font-geist-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  color: var(--color-text-dim);
  margin-bottom: 6px;
}

.ab-id-name {
  margin: 0;
  font-family: var(--font-geist-mono);
  font-size: clamp(32px, 4vw, 44px);
  font-weight: 500;
  line-height: 1.04;
  letter-spacing: -0.02em;
  color: var(--color-accent);
  text-shadow: 0 0 28px rgba(96, 170, 255, 0.34);
}

.ab-id-subrow {
  margin-top: 10px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  font-family: var(--font-geist-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  color: var(--color-text-dim);
}

.ab-id-subrow strong {
  color: var(--color-text-primary);
  font-weight: 500;
}

.ab-access {
  color: var(--color-phosphor-70);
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
  gap: 16px;
  padding: 11px 0;
  border-top: 1px solid var(--color-border-soft);
  font-family: var(--font-geist-mono);
  font-size: 11.5px;
  letter-spacing: 0.06em;
}

.ab-id-row dt {
  color: var(--color-text-placeholder);
}

.ab-id-row dd {
  margin: 0;
  color: var(--color-text-primary);
  text-align: right;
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

/* Right Telemetry Pane */
.ab-telemetry-pane {
  display: grid;
  grid-template-rows: 1fr 1fr;
}

.ab-bio-box {
  padding: 18px 20px;
  border-bottom: 1px solid var(--color-border-soft);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
  background: radial-gradient(circle at 50% 54%, rgba(96, 170, 255, 0.09), transparent 70%);
}

.ab-bio-meta {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-family: var(--font-geist-mono);
  font-size: 10px;
  letter-spacing: 0.07em;
  color: var(--color-text-primary);
}

.ab-bio-meta span {
  color: var(--color-text-placeholder);
}

.ab-fingerprint-wrap {
  display: grid;
  place-items: center;
  padding: 4px 0;
}

.ab-fingerprint {
  width: 96px;
  height: 102px;
  filter: drop-shadow(0 0 12px rgba(96, 170, 255, 0.35));
}

.ab-bio-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-geist-mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
}

.ab-bio-label {
  color: var(--color-text-placeholder);
}

.ab-bio-match {
  color: var(--color-accent);
}

.ab-map-box {
  position: relative;
  overflow: hidden;
  min-height: 185px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 18px 20px;
  background: radial-gradient(circle at 60% 50%, rgba(96, 170, 255, 0.08), rgba(8, 11, 16, 0.85) 75%);
}

.ab-map-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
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

.ab-clock-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-accent);
  box-shadow: 0 0 8px rgba(130, 195, 255, 0.8);
  flex-shrink: 0;
}

/* EDITORIAL BACKGROUND REPORT */
.ab-report {
  max-width: 680px;
  margin: 72px auto 0;
  padding: 0 20px;
}

.ab-report-head {
  padding-bottom: 24px;
  border-bottom: 1px solid var(--color-border-soft);
}

.ab-report-title {
  margin: 0 0 22px;
  font-size: clamp(30px, 4vw, 40px);
  font-weight: 500;
  letter-spacing: -0.03em;
  color: var(--color-text-primary);
}

.ab-report-meta {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-top: 1px solid var(--color-border-soft);
}

.ab-report-meta > div {
  padding: 12px 0;
  border-bottom: 1px solid var(--color-border-soft);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ab-report-meta > div:nth-child(odd) {
  padding-right: 16px;
}

.ab-report-meta dt {
  font-family: var(--font-geist-mono);
  font-size: 10.5px;
  letter-spacing: 0.09em;
  color: var(--color-text-placeholder);
}

.ab-report-meta dd {
  margin: 0;
  font-family: var(--font-geist-mono);
  font-size: 12px;
  color: var(--color-text-secondary);
}

.ab-section {
  margin-top: 48px;
}

.ab-sec-title {
  margin: 0 0 18px;
  font-family: var(--font-geist-mono);
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: var(--color-phosphor-85);
}

.ab-p {
  margin: 0 0 16px;
  color: var(--color-text-body);
  font-size: 15.5px;
  line-height: 1.72;
  text-wrap: pretty;
}

.ab-timeline {
  border-top: 1px solid var(--color-border-soft);
}

.ab-tl-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid var(--color-border-soft);
}

.ab-tl-left {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ab-tl-left strong {
  font-size: 15px;
  font-weight: 500;
  color: var(--color-text-primary);
}

.ab-tl-left span {
  font-size: 13.5px;
  color: var(--color-text-muted);
}

.ab-tl-right {
  font-family: var(--font-geist-mono);
  font-size: 12px;
  color: var(--color-phosphor-70);
  white-space: nowrap;
}

.ab-stack-dl {
  margin: 0;
  border-top: 1px solid var(--color-border-soft);
}

.ab-stack-row {
  display: grid;
  grid-template-columns: 148px minmax(0, 1fr);
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid var(--color-border-soft);
}

.ab-stack-row dt {
  font-family: var(--font-geist-mono);
  font-size: 12px;
  color: var(--color-text-primary);
}

.ab-stack-row dd {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--color-text-muted);
}

.ab-channels {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  margin-top: 18px;
}

.ab-channel-link {
  font-family: var(--font-geist-mono);
  font-size: 12.5px;
  color: var(--color-accent);
  text-decoration: none;
  border-bottom: 1px solid var(--color-phosphor-30);
  padding-bottom: 3px;
  transition: color 0.18s ease-out, border-color 0.18s ease-out;
}

.ab-channel-link:hover {
  color: var(--color-text-primary);
  border-color: var(--color-text-primary);
}

.ab-eof {
  margin-top: 54px;
  display: flex;
  align-items: center;
  gap: 14px;
  font-family: var(--font-geist-mono);
  font-size: 11px;
  letter-spacing: 0.12em;
  color: var(--color-text-placeholder);
}

.ab-eof-line {
  flex: 1;
  height: 1px;
  background: var(--color-border-soft);
}

/* CLOSING CTA BAND */
.ab-closing {
  max-width: 680px;
  margin: 72px auto 0;
  padding: 48px 20px 0;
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
  box-shadow: 0 0 24px rgba(116, 184, 255, 0.28);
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
  font-family: var(--font-geist-mono);
  font-size: 11.5px;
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
  .ab-bio-box {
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
  .ab-file-tag {
    display: none;
  }
  .ab-telemetry-pane {
    grid-template-columns: 1fr;
  }
  .ab-bio-box {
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
  .ab-report-meta {
    grid-template-columns: 1fr;
  }
}
</style>
