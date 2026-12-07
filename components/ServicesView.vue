<template>
  <div ref="rootRef" class="app-root">
    <main class="srv-page">
      <nav class="srv-top" aria-label="Page navigation">
        <NuxtLink :to="locale === 'fr' ? '/fr' : '/'" class="srv-top-link">
          {{ locale === 'fr' ? '← RETOUR' : '← BACK' }}
        </NuxtLink>
        <div class="srv-langs">
          <NuxtLink to="/services" class="srv-top-link" :class="{ 'is-active': locale === 'en' }">EN</NuxtLink>
          <span class="srv-sep" aria-hidden="true">/</span>
          <NuxtLink to="/fr/services" class="srv-top-link" :class="{ 'is-active': locale === 'fr' }">FR</NuxtLink>
        </div>
      </nav>

      <!-- Fixed Left Table of Contents (Desktop) -->
      <aside class="srv-toc" aria-label="Section index">
        <div class="srv-toc-label">{{ locale === 'fr' ? 'INDEX' : 'ON THIS PAGE' }}</div>
        <ul class="srv-toc-list">
          <li v-for="item in tocItems" :key="item.id">
            <a
              :href="`#${item.id}`"
              class="srv-toc-link"
              :class="{ 'is-active': activeSection === item.id }"
              @click.prevent="jumpTo(item.id)"
            >
              <span class="srv-toc-rail" aria-hidden="true" />
              <span>{{ item.label }}</span>
            </a>
          </li>
        </ul>
      </aside>

      <div class="srv-shell">
        <!-- Centered Hero Header -->
        <header id="overview" class="srv-hero">
          <p class="srv-eyebrow">{{ locale === 'fr' ? 'SERVICES & INGÉNIERIE' : 'SERVICES & ENGINEERING' }}</p>
          <h1 class="srv-title">{{ locale === 'fr' ? 'Services' : 'Services' }}</h1>
          <p class="srv-intro">
            {{
              locale === 'fr'
                ? 'Applications full-stack, workflows IA et infrastructure Docker auto-hébergée, pensés pour durer en production.'
                : 'Production-grade full-stack applications, AI workflows, and self-hosted Docker infrastructure built end-to-end.'
            }}
          </p>
        </header>

        <!-- 3-Card Blueprint Bento Grid (2 Top + 1 Full-Width Bottom) -->
        <section class="srv-bento" aria-label="Service offerings">
          <!-- Card 1: Full-Stack Web -->
          <article class="srv-card">
            <div class="srv-blueprint" aria-hidden="true">
              <svg viewBox="0 0 420 210" fill="none" class="srv-bp-svg">
                <defs>
                  <radialGradient id="bpGlow1" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stop-color="#60aaff" stop-opacity="0.22" />
                    <stop offset="100%" stop-color="#60aaff" stop-opacity="0" />
                  </radialGradient>
                </defs>
                <ellipse cx="210" cy="112" rx="158" ry="74" fill="url(#bpGlow1)" />
                <!-- Isometric stacked web + API + DB layers -->
                <g stroke="#7bc0ff" stroke-width="1.15" stroke-linejoin="round">
                  <!-- Bottom DB plane -->
                  <path d="M210 176 L98 134 L210 92 L322 134 Z" fill="rgba(96,170,255,0.05)" stroke-opacity="0.4" />
                  <!-- Middle API plane -->
                  <path d="M210 144 L98 102 L210 60 L322 102 Z" fill="rgba(96,170,255,0.08)" stroke-opacity="0.62" />
                  <!-- Top UI browser plane -->
                  <path d="M210 112 L98 70 L210 28 L322 70 Z" fill="rgba(16,28,44,0.72)" stroke="#cfeaff" stroke-opacity="0.92" />
                  <!-- UI grid wireframes on top plane -->
                  <path d="M132 70 L210 41 L288 70" stroke="#9ad0ff" stroke-opacity="0.55" />
                  <path d="M158 80 L236 51" stroke="#9ad0ff" stroke-opacity="0.45" />
                  <path d="M184 90 L262 61" stroke="#9ad0ff" stroke-opacity="0.45" />
                  <path d="M156 58 L200 75 L176 84 L132 67 Z" fill="rgba(207,234,255,0.14)" stroke="#cfeaff" stroke-opacity="0.7" />
                  <!-- Vertical connector pillars -->
                  <path d="M210 112 V176 M142 86 V150 M278 86 V150" stroke-dasharray="3 3" stroke-opacity="0.48" />
                </g>
                <circle cx="210" cy="28" r="3" fill="#e5f4ff" />
                <circle cx="98" cy="70" r="2.5" fill="#7bc0ff" />
                <circle cx="322" cy="70" r="2.5" fill="#7bc0ff" />
                <text x="26" y="194" fill="#6caeff" fill-opacity="0.65" font-family="monospace" font-size="9.5" letter-spacing="1.2">LAYER // UI · REST · SQL/NOSQL</text>
              </svg>
            </div>

            <div class="srv-card-body">
              <div class="srv-card-head">
                <span class="srv-card-idx">01</span>
                <h2>{{ locale === 'fr' ? 'Applications Full-Stack' : 'Full-Stack Web Apps' }}</h2>
              </div>
              <p class="srv-card-desc">
                {{
                  locale === 'fr'
                    ? 'Applications React et Next.js complètes adossées à des API Node.js/Express ou Python FastAPI sécurisées et des schémas de données propres.'
                    : 'End-to-end React and Next.js applications backed by hardened Node.js/Express or Python FastAPI services and clean database schemas.'
                }}
              </p>

              <ul class="srv-specs">
                <li>React / Next.js</li>
                <li>REST APIs</li>
                <li>MongoDB / Postgres</li>
                <li>Auth &amp; Security</li>
              </ul>

              <div class="srv-card-foot">
                <NuxtLink :to="locale === 'fr' ? '/fr?work=ssnlc' : '/?work=ssnlc'" class="srv-sample-link">
                  {{ locale === 'fr' ? 'Voir un exemple' : 'See a sample' }} ↗
                </NuxtLink>
                <NuxtLink :to="locale === 'fr' ? '/fr/audit' : '/audit'" class="srv-action-link">
                  {{ locale === 'fr' ? 'Démarrer' : 'Start project' }}
                </NuxtLink>
              </div>
            </div>
          </article>

          <!-- Card 2: AI & Automation -->
          <article class="srv-card">
            <div class="srv-blueprint" aria-hidden="true">
              <svg viewBox="0 0 420 210" fill="none" class="srv-bp-svg">
                <defs>
                  <radialGradient id="bpGlow2" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stop-color="#60aaff" stop-opacity="0.22" />
                    <stop offset="100%" stop-color="#60aaff" stop-opacity="0" />
                  </radialGradient>
                </defs>
                <ellipse cx="210" cy="108" rx="154" ry="70" fill="url(#bpGlow2)" />
                <!-- Isometric document -> parser -> LLM core -> structured output -->
                <g stroke="#7bc0ff" stroke-width="1.15" stroke-linejoin="round">
                  <!-- Input document block -->
                  <path d="M92 78 L138 60 L166 72 L120 90 Z" fill="rgba(96,170,255,0.08)" stroke-opacity="0.72" />
                  <path d="M92 78 V126 L120 138 V90" stroke-opacity="0.52" />
                  <path d="M120 138 L166 120 V72" stroke-opacity="0.45" />
                  <!-- Central AI inference prism -->
                  <path d="M210 52 L254 74 L210 96 L166 74 Z" fill="rgba(207,234,255,0.14)" stroke="#cfeaff" />
                  <path d="M166 74 V122 L210 144 V96" fill="rgba(96,170,255,0.09)" stroke="#9ad0ff" />
                  <path d="M254 74 V122 L210 144" fill="rgba(96,170,255,0.05)" stroke="#7bc0ff" />
                  <circle cx="210" cy="74" r="6" fill="rgba(207,234,255,0.28)" stroke="#e5f4ff" />
                  <!-- Output structured cards -->
                  <path d="M286 72 L332 54 L360 66 L314 84 Z" fill="rgba(96,170,255,0.1)" stroke="#cfeaff" stroke-opacity="0.82" />
                  <path d="M286 98 L332 80 L360 92 L314 110 Z" fill="rgba(96,170,255,0.07)" stroke-opacity="0.65" />
                  <path d="M286 124 L332 106 L360 118 L314 136 Z" fill="rgba(96,170,255,0.04)" stroke-opacity="0.48" />
                  <!-- Signal conduits -->
                  <path d="M148 92 H166 M254 96 H286" stroke="#cfeaff" stroke-dasharray="3 3" />
                </g>
                <circle cx="166" cy="92" r="2.5" fill="#e5f4ff" />
                <circle cx="286" cy="96" r="2.5" fill="#e5f4ff" />
                <text x="26" y="194" fill="#6caeff" fill-opacity="0.65" font-family="monospace" font-size="9.5" letter-spacing="1.2">PIPELINE // PDF · GEMINI · GROQ</text>
              </svg>
            </div>

            <div class="srv-card-body">
              <div class="srv-card-head">
                <span class="srv-card-idx">02</span>
                <h2>{{ locale === 'fr' ? 'IA & Automatisation' : 'AI & Automation' }}</h2>
              </div>
              <p class="srv-card-desc">
                {{
                  locale === 'fr'
                    ? 'Workflows intelligents propulsés par Google Gemini et Groq LLM : extraction PDF, réponses structurées et assistants métier fiables.'
                    : 'Intelligent product pipelines powered by Google Gemini and Groq LLM APIs, PDF parsing, and deterministic structured workflows.'
                }}
              </p>

              <ul class="srv-specs">
                <li>Gemini API</li>
                <li>Groq LLM</li>
                <li>PDF Parsing</li>
                <li>Structured JSON</li>
              </ul>

              <div class="srv-card-foot">
                <NuxtLink :to="locale === 'fr' ? '/fr?work=interviewiq' : '/?work=interviewiq'" class="srv-sample-link">
                  {{ locale === 'fr' ? 'Voir un exemple' : 'See a sample' }} ↗
                </NuxtLink>
                <NuxtLink :to="locale === 'fr' ? '/fr/audit' : '/audit'" class="srv-action-link">
                  {{ locale === 'fr' ? 'Démarrer' : 'Start project' }}
                </NuxtLink>
              </div>
            </div>
          </article>

          <!-- Card 3: Full-Width Bottom DevOps & Cloud -->
          <article class="srv-card srv-card-wide">
            <div class="srv-blueprint srv-blueprint-wide" aria-hidden="true">
              <svg viewBox="0 0 560 220" fill="none" class="srv-bp-svg">
                <defs>
                  <radialGradient id="bpGlow3" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stop-color="#60aaff" stop-opacity="0.2" />
                    <stop offset="100%" stop-color="#60aaff" stop-opacity="0" />
                  </radialGradient>
                </defs>
                <ellipse cx="280" cy="112" rx="220" ry="82" fill="url(#bpGlow3)" />
                <!-- Wide isometric VPS + Reverse Proxy + Containers + Object Storage -->
                <g stroke="#7bc0ff" stroke-width="1.15" stroke-linejoin="round">
                  <!-- Base Linux VPS host grid -->
                  <path d="M280 184 L74 114 L280 44 L486 114 Z" fill="rgba(96,170,255,0.04)" stroke-opacity="0.38" />
                  <!-- Traefik / Caddy TLS Edge Gateway (Left) -->
                  <path d="M168 88 L206 75 L244 88 L206 101 Z" fill="rgba(207,234,255,0.14)" stroke="#cfeaff" />
                  <path d="M168 88 V124 L206 137 V101" fill="rgba(96,170,255,0.08)" stroke="#9ad0ff" />
                  <path d="M244 88 V124 L206 137" fill="rgba(96,170,255,0.05)" />
                  <!-- Container Cluster Node A (Center) -->
                  <path d="M252 62 L292 48 L332 62 L292 76 Z" fill="rgba(207,234,255,0.16)" stroke="#cfeaff" />
                  <path d="M252 62 V104 L292 118 V76" fill="rgba(96,170,255,0.1)" stroke="#9ad0ff" />
                  <path d="M332 62 V104 L292 118" fill="rgba(96,170,255,0.06)" />
                  <!-- Container Cluster Node B (Center-Right) -->
                  <path d="M294 102 L334 88 L374 102 L334 116 Z" fill="rgba(207,234,255,0.12)" stroke="#9ad0ff" />
                  <path d="M294 102 V138 L334 152 V116" fill="rgba(96,170,255,0.07)" />
                  <path d="M374 102 V138 L334 152" fill="rgba(96,170,255,0.04)" />
                  <!-- Cloudflare R2 / CI-CD Edge Node (Far Right) -->
                  <path d="M376 76 L412 64 L448 76 L412 88 Z" fill="rgba(96,170,255,0.1)" stroke="#cfeaff" stroke-opacity="0.82" />
                  <path d="M376 76 V108 L412 120 V88" fill="rgba(96,170,255,0.06)" />
                  <path d="M448 76 V108 L412 120" fill="rgba(96,170,255,0.04)" />
                  <!-- Routing lines -->
                  <path d="M126 114 L168 106 M244 104 L252 94 M332 82 L376 90" stroke="#cfeaff" stroke-dasharray="3 3" />
                </g>
                <circle cx="126" cy="114" r="3" fill="#e5f4ff" />
                <circle cx="292" cy="48" r="2.8" fill="#e5f4ff" />
                <circle cx="412" cy="64" r="2.5" fill="#7bc0ff" />
                <text x="26" y="204" fill="#6caeff" fill-opacity="0.65" font-family="monospace" font-size="9.5" letter-spacing="1.2">INFRA // DOCKER · TRAEFIK · TLS · CI/CD · R2</text>
              </svg>
            </div>

            <div class="srv-card-body srv-card-body-wide">
              <div class="srv-card-head">
                <span class="srv-card-idx">03</span>
                <h2>{{ locale === 'fr' ? 'DevOps, VPS Linux & Cloud' : 'DevOps, Linux VPS & Cloud' }}</h2>
              </div>
              <p class="srv-card-desc">
                {{
                  locale === 'fr'
                    ? 'Conteneurisation Docker multi-stage, reverse proxy Traefik ou Caddy avec SSL Let’s Encrypt automatique, pipelines CI/CD GitHub Actions, stockage Cloudflare R2 et durcissement CORS/CSP.'
                    : 'Multi-stage Docker builds, Traefik and Caddy reverse proxies with automated Let’s Encrypt TLS, GitHub Actions CI/CD pipelines, Cloudflare R2 media storage, and CORS/CSP security hardening.'
                }}
              </p>

              <ul class="srv-specs">
                <li>Docker Compose</li>
                <li>Traefik / Caddy</li>
                <li>Linux VPS &amp; TLS</li>
                <li>CI/CD &amp; R2</li>
              </ul>

              <div class="srv-card-foot">
                <NuxtLink :to="locale === 'fr' ? '/fr?work=vps-infra' : '/?work=vps-infra'" class="srv-sample-link">
                  {{ locale === 'fr' ? 'Voir un exemple' : 'See a sample' }} ↗
                </NuxtLink>
                <NuxtLink :to="locale === 'fr' ? '/fr/audit' : '/audit'" class="srv-action-link">
                  {{ locale === 'fr' ? 'Demander un audit' : 'Request audit' }}
                </NuxtLink>
              </div>
            </div>
          </article>
        </section>

        <!-- Offer Section -->
        <section id="offer" class="srv-prose-section">
          <div class="srv-sec-label">01 // {{ locale === 'fr' ? 'OFFRE' : 'OFFER' }}</div>
          <h2 class="srv-sec-heading">
            {{
              locale === 'fr'
                ? 'Un seul interlocuteur technique, de l’interface au serveur.'
                : 'One engineer across UI, API, and production infrastructure.'
            }}
          </h2>
          <p class="srv-prose">
            {{
              locale === 'fr'
                ? 'La plupart des projets ralentissent à la frontière entre le design frontend, le backend API et le déploiement serveur. Je prends en charge la chaîne complète : architecture des données, interface rapide, intégrations IA et mise en ligne conteneurisée.'
                : 'Most web projects lose momentum at the handoff between frontend UI, backend APIs, and server deployment. I own the full stack from data modeling and responsive interfaces to AI integrations and containerized hosting.'
            }}
          </p>
        </section>

        <!-- 2-Column Giant Phosphor Highlights Band -->
        <section class="srv-highlights" aria-label="Verified engineering highlights">
          <div class="srv-hl-item">
            <div class="srv-hl-num">5+</div>
            <div class="srv-hl-title">
              {{ locale === 'fr' ? 'Systèmes livrés & déployés' : 'Production & shipped systems' }}
            </div>
            <p class="srv-hl-note">
              {{
                locale === 'fr'
                  ? 'SSNLC.IN, InterviewIQ.AI, KisanPool, plateforme média Firestore/R2 et stack VPS Linux auto-hébergé.'
                  : 'SSNLC.IN, InterviewIQ.AI, KisanPool, Firestore & Cloudflare R2 media platform, and self-hosted Linux VPS stack.'
              }}
            </p>
          </div>
          <div class="srv-hl-item">
            <div class="srv-hl-num">1st</div>
            <div class="srv-hl-title">
              {{ locale === 'fr' ? 'Prix Best Solution · 2026' : 'Best Solution · Hackathon 2026' }}
            </div>
            <p class="srv-hl-note">
              {{
                locale === 'fr'
                  ? 'Smart Kopargaon Hackathon 2026 (catégorie Transportation & Mobility) pour la plateforme logistique KisanPool.'
                  : 'Smart Kopargaon Hackathon 2026 (Transportation & Mobility track) awarded for the KisanPool rural logistics platform.'
              }}
            </p>
          </div>
        </section>

        <!-- Method Section -->
        <section id="method" class="srv-prose-section">
          <div class="srv-sec-label">02 // {{ locale === 'fr' ? 'MÉTHODE' : 'METHOD' }}</div>
          <h2 class="srv-sec-heading">
            {{ locale === 'fr' ? 'Comment se déroule une mission.' : 'How each build moves to production.' }}
          </h2>
          <div class="srv-steps">
            <div class="srv-step">
              <span class="srv-step-num">01</span>
              <div>
                <h3>{{ locale === 'fr' ? 'Architecture & Périmètre' : 'Architecture & Scope' }}</h3>
                <p>
                  {{
                    locale === 'fr'
                      ? 'Définition des parcours critiques, du modèle de données, des frontières API et des cibles de performance avant la première ligne de code.'
                      : 'Map core user flows, database schema, API contracts, and performance budgets before writing production code.'
                  }}
                </p>
              </div>
            </div>
            <div class="srv-step">
              <span class="srv-step-num">02</span>
              <div>
                <h3>{{ locale === 'fr' ? 'Construction Itérative' : 'Iterative Full-Stack Build' }}</h3>
                <p>
                  {{
                    locale === 'fr'
                      ? 'Développement vertical par fonctionnalité avec prévisualisations fréquentes, TypeScript strict et intégrations IA testées sur données réelles.'
                      : 'Vertical feature slices with frequent live previews, clean TypeScript interfaces, and real-data AI/API integration.'
                  }}
                </p>
              </div>
            </div>
            <div class="srv-step">
              <span class="srv-step-num">03</span>
              <div>
                <h3>{{ locale === 'fr' ? 'Durcissement & Sécurité' : 'Security & Performance Pass' }}</h3>
                <p>
                  {{
                    locale === 'fr'
                      ? 'Validation des entrées, sessions JWT/cookies sécurisées, en-têtes CORS/CSP, compression des médias et vérification responsive.'
                      : 'Input validation, hardened JWT/cookie auth, CORS/CSP headers, asset optimization, and responsive cross-device verification.'
                  }}
                </p>
              </div>
            </div>
            <div class="srv-step">
              <span class="srv-step-num">04</span>
              <div>
                <h3>{{ locale === 'fr' ? 'Déploiement & Transmission' : 'Containerized Ship & Handoff' }}</h3>
                <p>
                  {{
                    locale === 'fr'
                      ? 'Docker Compose, TLS automatique via Traefik/Caddy, pipeline CI/CD GitHub Actions et documentation claire pour votre équipe.'
                      : 'Docker Compose, automated Traefik/Caddy TLS, GitHub Actions CI/CD, and clean operational handoff documentation.'
                  }}
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- Stack Section -->
        <section id="stack" class="srv-prose-section">
          <div class="srv-sec-label">03 // STACK</div>
          <h2 class="srv-sec-heading">
            {{ locale === 'fr' ? 'Outils éprouvés en production.' : 'Production-tested engineering stack.' }}
          </h2>
          <dl class="srv-stack-grid">
            <div class="srv-stack-cell">
              <dt>Frontend</dt>
              <dd>React.js · Next.js · Vite · TypeScript · Tailwind CSS · React Native (Expo)</dd>
            </div>
            <div class="srv-stack-cell">
              <dt>Backend &amp; API</dt>
              <dd>Node.js · Express.js · Python · FastAPI · REST · OAuth / JWT</dd>
            </div>
            <div class="srv-stack-cell">
              <dt>{{ locale === 'fr' ? 'Données & Stockage' : 'Data & Storage' }}</dt>
              <dd>PostgreSQL · MongoDB · Prisma · Supabase · Cloud Firestore · Cloudflare R2</dd>
            </div>
            <div class="srv-stack-cell">
              <dt>DevOps &amp; AI</dt>
              <dd>Docker · Traefik · Caddy · Linux VPS · GitHub Actions · Gemini &amp; Groq APIs</dd>
            </div>
          </dl>
        </section>

        <!-- Closing CTA Band -->
        <section class="srv-closing">
          <h2 class="srv-closing-title">
            {{ locale === 'fr' ? 'Lançons votre prochain projet' : "Let's land your next project" }}
          </h2>
          <p class="srv-closing-sub">
            {{
              locale === 'fr'
                ? 'Besoin d’un audit rapide ou d’un développeur full-stack pour livrer votre produit ?'
                : 'Need a focused engineering audit or a full-stack build shipped cleanly?'
            }}
          </p>
          <div class="srv-closing-actions">
            <NuxtLink :to="locale === 'fr' ? '/fr#works-mosaic' : '/#works-mosaic'" class="srv-btn-primary">
              {{ locale === 'fr' ? 'Voir les projets' : 'Explore work' }}
              <span aria-hidden="true">→</span>
            </NuxtLink>
            <NuxtLink :to="locale === 'fr' ? '/fr/audit' : '/audit'" class="srv-btn-secondary">
              {{ locale === 'fr' ? 'Audit technique gratuit' : 'Free web / code audit' }}
            </NuxtLink>
          </div>
        </section>
      </div>
    </main>

    <SiteDock :locale="locale" active-tab="services" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { Locale } from '~/data/types'
import { createEntranceContext, scrollToTarget } from '~/utils/motion'

const props = defineProps<{ locale: Locale }>()

const rootRef = ref<HTMLElement | null>(null)
const activeSection = ref('overview')

const tocItems = computed(() => [
  { id: 'overview', label: props.locale === 'fr' ? 'Aperçu' : 'Overview' },
  { id: 'offer', label: props.locale === 'fr' ? 'Offre' : 'Offer' },
  { id: 'method', label: props.locale === 'fr' ? 'Méthode' : 'Method' },
  { id: 'stack', label: 'Stack' },
])

let cleanup = () => {}
let observer: IntersectionObserver | null = null

function jumpTo(id: string) {
  activeSection.value = id
  scrollToTarget(`#${id}`, { offset: -40 })
}

onMounted(() => {
  cleanup = createEntranceContext(rootRef.value, '.srv-hero, .srv-card, .srv-highlights, .srv-prose-section')

  if (typeof IntersectionObserver !== 'undefined' && rootRef.value) {
    const sections = ['overview', 'offer', 'method', 'stack']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) {
          activeSection.value = visible.target.id
        }
      },
      { rootMargin: '-18% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    sections.forEach((sec) => observer?.observe(sec))
  }
})

onBeforeUnmount(() => {
  cleanup()
  observer?.disconnect()
  observer = null
})
</script>

<style scoped>
.srv-page {
  background: var(--color-bg);
  color: var(--color-text-secondary);
  min-height: 100dvh;
  padding: 96px 20px 156px;
  position: relative;
}

.srv-top {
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

.srv-langs {
  display: flex;
  align-items: center;
  gap: 4px;
}

.srv-sep {
  color: var(--color-text-placeholder);
}

.srv-top-link {
  min-width: 44px;
  min-height: 44px;
  display: inline-grid;
  place-items: center;
  color: var(--color-text-dim);
  text-decoration: none;
  transition: color 0.18s ease-out;
}

.srv-top-link.is-active,
.srv-top-link:hover {
  color: var(--color-text-primary);
}

.srv-top-link:focus-visible,
.srv-toc-link:focus-visible,
.srv-sample-link:focus-visible,
.srv-action-link:focus-visible,
.srv-btn-primary:focus-visible,
.srv-btn-secondary:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

/* FIXED LEFT TABLE OF CONTENTS */
.srv-toc {
  position: fixed;
  top: 152px;
  left: 28px;
  width: 136px;
  z-index: 8;
}

.srv-toc-label {
  font-family: var(--font-geist-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--color-text-placeholder);
  margin-bottom: 14px;
}

.srv-toc-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  border-left: 1px solid var(--color-border-soft);
}

.srv-toc-link {
  position: relative;
  display: flex;
  align-items: center;
  padding: 7px 0 7px 14px;
  font-size: 13px;
  color: var(--color-text-dim);
  text-decoration: none;
  transition: color 0.18s ease-out;
}

.srv-toc-rail {
  position: absolute;
  left: -1px;
  top: 6px;
  bottom: 6px;
  width: 2px;
  background: transparent;
  transition: background-color 0.2s ease-out, box-shadow 0.2s ease-out;
}

.srv-toc-link:hover {
  color: var(--color-text-primary);
}

.srv-toc-link.is-active {
  color: var(--color-accent);
}

.srv-toc-link.is-active .srv-toc-rail {
  background: var(--color-accent);
  box-shadow: 0 0 10px rgba(130, 195, 255, 0.8);
}

.srv-shell {
  max-width: 920px;
  margin: 0 auto;
}

/* HERO */
.srv-hero {
  text-align: center;
  max-width: 620px;
  margin: 0 auto 52px;
}

.srv-eyebrow {
  margin: 0 0 10px;
  font-family: var(--font-geist-mono);
  font-size: 11px;
  letter-spacing: 0.12em;
  color: var(--color-phosphor-85);
}

.srv-title {
  margin: 0 0 14px;
  font-size: clamp(36px, 5vw, 52px);
  font-weight: 500;
  letter-spacing: -0.035em;
  color: var(--color-text-primary);
  line-height: 1.08;
}

.srv-intro {
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-text-muted);
  text-wrap: pretty;
}

/* 3-CARD BLUEPRINT BENTO GRID */
.srv-bento {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.srv-card {
  border-radius: 16px;
  border: 1px solid var(--color-border-subtle);
  background: linear-gradient(180deg, rgba(16, 22, 31, 0.65) 0%, rgba(14, 15, 18, 0.96) 55%);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: border-color 0.24s ease-out, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease-out;
}

@media (hover: hover) and (pointer: fine) {
  .srv-card:hover {
    border-color: var(--color-phosphor-30);
    transform: translateY(-2px);
    box-shadow: 0 18px 46px rgba(0, 0, 0, 0.45), 0 0 32px rgba(96, 170, 255, 0.08);
  }
}

.srv-card-wide {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: 1.15fr 1fr;
}

.srv-blueprint {
  border-bottom: 1px solid var(--color-border-soft);
  background:
    radial-gradient(circle at 50% 42%, rgba(96, 170, 255, 0.12), transparent 68%),
    linear-gradient(180deg, #0b1018 0%, #090b0f 100%);
  padding: 14px 12px 6px;
  display: grid;
  place-items: center;
}

.srv-blueprint-wide {
  border-bottom: none;
  border-right: 1px solid var(--color-border-soft);
  padding: 18px 16px;
}

.srv-bp-svg {
  width: 100%;
  height: auto;
  display: block;
}

.srv-card-body {
  padding: 22px 24px 24px;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 14px;
}

.srv-card-body-wide {
  justify-content: center;
  padding: 28px;
}

.srv-card-head {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.srv-card-idx {
  font-family: var(--font-geist-mono);
  font-size: 11px;
  color: var(--color-phosphor-70);
}

.srv-card-head h2 {
  margin: 0;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--color-text-primary);
}

.srv-card-desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.62;
  color: var(--color-text-muted);
  text-wrap: pretty;
}

.srv-specs {
  list-style: none;
  margin: 4px 0 0;
  padding: 14px 0 0;
  border-top: 1px solid var(--color-border-soft);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 14px;
  font-family: var(--font-geist-mono);
  font-size: 11.5px;
  color: var(--color-text-secondary);
}

.srv-specs li {
  position: relative;
  padding-left: 12px;
}

.srv-specs li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 7px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--color-phosphor-70);
}

.srv-card-foot {
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid var(--color-border-soft);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.srv-sample-link {
  font-family: var(--font-geist-mono);
  font-size: 12px;
  color: var(--color-text-dim);
  text-decoration: none;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  transition: color 0.18s ease-out;
}

.srv-sample-link:hover {
  color: var(--color-accent);
}

.srv-action-link {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid var(--color-phosphor-30);
  background: rgba(96, 170, 255, 0.08);
  color: var(--color-accent);
  font-family: var(--font-geist-mono);
  font-size: 11.5px;
  text-decoration: none;
  transition: background-color 0.18s ease-out, border-color 0.18s ease-out, color 0.18s ease-out;
}

.srv-action-link:hover {
  background: rgba(96, 170, 255, 0.16);
  border-color: var(--color-phosphor-50);
  color: var(--color-text-primary);
}

/* PROSE SECTIONS */
.srv-prose-section {
  max-width: 680px;
  margin: 84px auto 0;
}

.srv-sec-label {
  font-family: var(--font-geist-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  color: var(--color-phosphor-85);
  margin-bottom: 12px;
}

.srv-sec-heading {
  margin: 0 0 16px;
  font-size: clamp(24px, 3.4vw, 32px);
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 1.2;
  color: var(--color-text-primary);
}

.srv-prose {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.7;
  color: var(--color-text-body);
  text-wrap: pretty;
}

/* GIANT PHOSPHOR HIGHLIGHTS BAND */
.srv-highlights {
  margin-top: 68px;
  padding: 40px 0;
  border-top: 1px solid var(--color-border-soft);
  border-bottom: 1px solid var(--color-border-soft);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 36px;
}

.srv-hl-item {
  padding: 0 12px;
}

.srv-hl-num {
  font-family: var(--font-geist-mono);
  font-size: clamp(48px, 6.5vw, 76px);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--color-accent);
  text-shadow: 0 0 36px rgba(96, 170, 255, 0.32);
  margin-bottom: 12px;
}

.srv-hl-title {
  font-size: 16px;
  font-weight: 500;
  color: var(--color-text-primary);
  margin-bottom: 6px;
}

.srv-hl-note {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--color-text-muted);
}

/* METHOD STEPS */
.srv-steps {
  margin-top: 24px;
  border-top: 1px solid var(--color-border-soft);
}

.srv-step {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  gap: 16px;
  padding: 18px 0;
  border-bottom: 1px solid var(--color-border-soft);
}

.srv-step-num {
  font-family: var(--font-geist-mono);
  font-size: 12px;
  color: var(--color-phosphor-70);
  padding-top: 2px;
}

.srv-step h3 {
  margin: 0 0 6px;
  font-size: 15.5px;
  font-weight: 500;
  color: var(--color-text-primary);
}

.srv-step p {
  margin: 0;
  font-size: 14px;
  line-height: 1.62;
  color: var(--color-text-muted);
}

/* STACK GRID */
.srv-stack-grid {
  margin: 24px 0 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.srv-stack-cell {
  padding: 18px;
  border-radius: 12px;
  border: 1px solid var(--color-border-subtle);
  background: rgba(255, 255, 255, 0.02);
}

.srv-stack-cell dt {
  font-family: var(--font-geist-mono);
  font-size: 11.5px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-phosphor-85);
  margin-bottom: 8px;
}

.srv-stack-cell dd {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--color-text-secondary);
}

/* CLOSING CTA BAND */
.srv-closing {
  max-width: 680px;
  margin: 84px auto 0;
  padding-top: 48px;
  border-top: 1px solid var(--color-border-soft);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.srv-closing-title {
  margin: 0 0 12px;
  font-size: clamp(28px, 4vw, 38px);
  font-weight: 500;
  letter-spacing: -0.03em;
  color: var(--color-text-primary);
}

.srv-closing-sub {
  margin: 0 0 26px;
  max-width: 460px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--color-text-muted);
}

.srv-closing-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

.srv-btn-primary {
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

.srv-btn-primary:hover {
  transform: translateY(-1px);
  filter: brightness(1.04);
}

.srv-btn-secondary {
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

.srv-btn-secondary:hover {
  border-color: var(--color-phosphor-40);
  background: rgba(96, 170, 255, 0.08);
}

@media (width <= 1220px) {
  .srv-toc {
    display: none;
  }
}

@media (width <= 820px) {
  .srv-bento {
    grid-template-columns: 1fr;
  }
  .srv-card-wide {
    grid-template-columns: 1fr;
  }
  .srv-blueprint-wide {
    border-right: none;
    border-bottom: 1px solid var(--color-border-soft);
  }
  .srv-highlights {
    grid-template-columns: 1fr;
  }
  .srv-stack-grid {
    grid-template-columns: 1fr;
  }
}
</style>
