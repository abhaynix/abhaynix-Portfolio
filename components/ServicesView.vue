<template>
  <div ref="rootRef" class="app-root">
    <main class="srv-page">
      <div class="srv-container">
        <nav class="srv-top" aria-label="Page navigation">
          <NuxtLink :to="locale === 'fr' ? '/fr' : '/'" class="srv-top-link">
            {{ locale === 'fr' ? '← Retour' : '← Back' }}
          </NuxtLink>
          <div class="srv-langs">
            <NuxtLink to="/services" class="srv-top-link" :class="{ 'is-active': locale === 'en' }">EN</NuxtLink>
            <span class="srv-sep" aria-hidden="true">/</span>
            <NuxtLink to="/fr/services" class="srv-top-link" :class="{ 'is-active': locale === 'fr' }">FR</NuxtLink>
          </div>
        </nav>

        <div class="srv-layout">
          <!-- Sticky Left Table of Contents (Desktop XL+) -->
          <aside class="srv-toc" aria-label="Section index">
            <div class="srv-toc-label">{{ locale === 'fr' ? 'Sommaire' : 'On this page' }}</div>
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
            <!-- 1. Overview -->
            <header id="overview" class="srv-hero">
              <h1 class="srv-title">
                {{
                  locale === 'fr'
                    ? 'De l’idée à la mise en production.'
                    : 'From idea to production.'
                }}
              </h1>
              <p class="srv-intro">
                {{
                  locale === 'fr'
                    ? 'Un seul ingénieur pour votre application web, vos fonctionnalités IA et votre serveur Linux.'
                    : 'One engineer for your web app, AI features, and Linux server.'
                }}
              </p>
              <div class="srv-hero-actions">
                <NuxtLink :to="locale === 'fr' ? '/fr/audit' : '/audit'" class="srv-btn-primary">
                  {{ locale === 'fr' ? 'Discuter d’un projet' : 'Discuss a project' }}
                </NuxtLink>
                <NuxtLink :to="locale === 'fr' ? '/fr/work' : '/work'" class="srv-btn-secondary">
                  {{ locale === 'fr' ? 'Voir les projets' : 'Explore work' }}
                </NuxtLink>
              </div>
            </header>

            <!-- 2. Services -->
            <section id="services" class="srv-section" aria-labelledby="srv-services-heading">
              <h2 id="srv-services-heading" class="srv-sec-heading">
                {{ copy.headings.services }}
              </h2>
              <p v-if="copy.ledes.services" class="srv-lede">{{ copy.ledes.services }}</p>

              <div class="srv-list">
                <article v-for="service in services" :key="service.num" class="srv-item">
                  <div class="srv-item-head">
                    <h3 class="srv-item-title">{{ service.title }}</h3>
                  </div>

                  <div class="srv-item-body">
                    <p class="srv-item-desc">{{ service.description }}</p>

                    <ul class="srv-specs">
                      <li v-for="cap in service.capabilities" :key="cap">{{ cap }}</li>
                    </ul>

                    <div class="srv-item-foot">
                      <NuxtLink
                        :to="locale === 'fr' ? `/fr/work/${service.workSlug}` : `/work/${service.workSlug}`"
                        class="srv-sample-link"
                      >
                        {{ service.sampleLabel }}
                      </NuxtLink>
                      <NuxtLink
                        :to="locale === 'fr' ? '/fr/audit' : '/audit'"
                        class="srv-action-link"
                      >
                        <span>{{ locale === 'fr' ? 'Discuter d’un projet' : 'Discuss a project' }}</span>
                        <span class="srv-action-arrow" aria-hidden="true">→</span>
                      </NuxtLink>
                    </div>
                  </div>
                </article>
              </div>
            </section>

            <!-- 3. Selected Work -->
            <section id="work" class="srv-section" aria-labelledby="srv-work-heading">
              <h2 id="srv-work-heading" class="srv-sec-heading">
                {{ copy.headings.work }}
              </h2>
              <p v-if="copy.ledes.work" class="srv-lede">{{ copy.ledes.work }}</p>

              <div class="srv-work-grid">
                <article
                  v-for="item in selectedWork"
                  :key="item.slug"
                  class="srv-work-card"
                >
                  <NuxtLink
                    :to="locale === 'fr' ? `/fr/work/${item.slug}` : `/work/${item.slug}`"
                    class="srv-work-cover"
                    :aria-label="`${item.title} — ${locale === 'fr' ? 'Lire l’étude de cas' : 'Read case study'}`"
                  />
                  <div class="srv-work-main">
                    <div class="srv-work-top">
                      <span class="srv-work-name">{{ item.title }}</span>
                      <span class="srv-work-year">{{ item.year }}</span>
                    </div>
                    <p class="srv-work-desc">{{ item.summary }}</p>
                  </div>
                  <div class="srv-work-foot">
                    <span class="srv-work-tags">{{ item.tags }}</span>
                    <div class="srv-work-foot-right">
                      <div v-if="item.liveUrl || item.repoUrl" class="srv-work-actions">
                        <ProjectActionLinks
                          :live-url="item.liveUrl"
                          :repo-url="item.repoUrl"
                          :project-name="item.title"
                          :locale="locale"
                          variant="icon"
                        />
                      </div>
                      <span class="srv-work-arrow" aria-hidden="true">↗</span>
                    </div>
                  </div>
                </article>
              </div>
            </section>

            <!-- 4. Process -->
            <section id="process" class="srv-section" aria-labelledby="srv-process-heading">
              <h2 id="srv-process-heading" class="srv-sec-heading">
                {{ copy.headings.process }}
              </h2>
              <p v-if="copy.ledes.process" class="srv-lede">{{ copy.ledes.process }}</p>

              <ol class="srv-steps">
                <li v-for="step in processSteps" :key="step.num" class="srv-step">
                  <span class="srv-step-num">{{ step.num }}</span>
                  <div class="srv-step-body">
                    <h3>{{ step.title }}</h3>
                    <p>{{ step.description }}</p>
                  </div>
                </li>
              </ol>
            </section>

            <!-- 5. Technology Stack -->
            <section id="stack" class="srv-section" aria-labelledby="srv-stack-heading">
              <h2 id="srv-stack-heading" class="srv-sec-heading">
                {{ copy.headings.stack }}
              </h2>
              <p v-if="copy.ledes.stack" class="srv-lede">{{ copy.ledes.stack }}</p>

              <dl class="srv-stack-grid">
                <div v-for="group in stackGroups" :key="group.label" class="srv-stack-cell">
                  <dt>{{ group.label }}</dt>
                  <dd>{{ group.items }}</dd>
                </div>
              </dl>
            </section>

            <!-- 6. FAQ -->
            <section id="faq" class="srv-section" aria-labelledby="srv-faq-heading">
              <h2 id="srv-faq-heading" class="srv-sec-heading">
                {{ copy.headings.faq }}
              </h2>

              <div class="srv-faq">
                <div
                  v-for="(faq, idx) in copy.faqs"
                  :key="faq.question"
                  class="srv-faq-item"
                  :class="{ 'is-open': openFaqIndex === idx }"
                >
                  <h3 class="srv-faq-heading">
                    <button
                      :id="`srv-faq-trigger-${idx}`"
                      type="button"
                      class="srv-faq-trigger"
                      :aria-expanded="openFaqIndex === idx"
                      :aria-controls="`srv-faq-panel-${idx}`"
                      @click="toggleFaq(idx)"
                    >
                      <span class="srv-faq-q">{{ faq.question }}</span>
                      <svg
                        class="srv-faq-chevron"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 6L8 10L12 6"
                          stroke="currentColor"
                          stroke-width="1.5"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </button>
                  </h3>
                  <div
                    :id="`srv-faq-panel-${idx}`"
                    class="srv-faq-panel"
                    role="region"
                    :aria-labelledby="`srv-faq-trigger-${idx}`"
                    :aria-hidden="openFaqIndex !== idx"
                  >
                    <div class="srv-faq-panel-inner">
                      <p class="srv-faq-a">{{ faq.answer }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <!-- 7. Contact -->
            <section id="contact" class="srv-closing" aria-labelledby="srv-contact-heading">
              <h2 id="srv-contact-heading" class="srv-closing-title">
                {{ locale === 'fr' ? 'Un projet en tête ?' : 'Have a project in mind?' }}
              </h2>
              <p class="srv-closing-sub">
                {{
                  locale === 'fr'
                    ? 'Décrivez-moi ce que vous construisez.'
                    : 'Tell me what you’re building.'
                }}
              </p>
              <div class="srv-closing-actions">
                <NuxtLink :to="locale === 'fr' ? '/fr/audit' : '/audit'" class="srv-btn-primary">
                  {{ locale === 'fr' ? 'Discuter d’un projet' : 'Discuss a project' }}
                </NuxtLink>
                <NuxtLink :to="locale === 'fr' ? '/fr/work' : '/work'" class="srv-btn-secondary">
                  {{ locale === 'fr' ? 'Voir les projets' : 'Explore work' }}
                </NuxtLink>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>

    <SiteDock :locale="locale" active-tab="services" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { CASE_STUDIES } from '~/data/home'
import { SERVICES_COPY } from '~/data/services'
import type { Locale } from '~/data/types'
import { createEntranceContext, scrollToTarget } from '~/utils/motion'

const props = defineProps<{ locale: Locale }>()

const rootRef = ref<HTMLElement | null>(null)
const activeSection = ref('overview')
const openFaqIndex = ref<number | null>(null)

function toggleFaq(idx: number) {
  openFaqIndex.value = openFaqIndex.value === idx ? null : idx
}
const copy = computed(() => SERVICES_COPY[props.locale])

const tocItems = computed(() => [
  { id: 'overview', label: props.locale === 'fr' ? 'Aperçu' : 'Overview' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: props.locale === 'fr' ? 'Projets' : 'Selected work' },
  { id: 'process', label: props.locale === 'fr' ? 'Méthode' : 'Process' },
  { id: 'stack', label: 'Stack' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
])

const services = computed(() => {
  const isFr = props.locale === 'fr'
  return [
    {
      num: '01',
      title: isFr ? 'Développement full-stack' : 'Full-Stack Development',
      description: isFr
        ? 'Interface, API REST, base de données et authentification — conçus pour la production.'
        : 'UI, REST APIs, database, and auth—built for production.',
      capabilities: ['React', 'Next.js', 'Node.js', 'FastAPI', 'PostgreSQL', 'MongoDB'],
      workSlug: 'ssnlc',
      sampleLabel: isFr ? 'Exemple : SSNLC.IN' : 'Example: SSNLC.IN',
    },
    {
      num: '02',
      title: isFr ? 'Intégration IA & automatisation' : 'AI Integration & Automation',
      description: isFr
        ? 'Fonctionnalités LLM, analyse de PDF/documents et extraction structurée intégrées à votre application.'
        : 'LLM features, PDF/document parsing, and structured extraction wired into your app.',
      capabilities: isFr
        ? ['Gemini', 'Groq', 'Validation côté serveur', 'Pipelines documentaires']
        : ['Gemini', 'Groq', 'Server-side validation', 'Document pipelines'],
      workSlug: 'interviewiq',
      sampleLabel: isFr ? 'Exemple : InterviewIQ.AI' : 'Example: InterviewIQ.AI',
    },
    {
      num: '03',
      title: isFr ? 'DevOps & infrastructure' : 'DevOps & Infrastructure',
      description: isFr
        ? 'Applications conteneurisées sur VPS Linux avec HTTPS automatique et CI/CD.'
        : 'Containerized apps on Linux VPS with automated HTTPS and CI/CD.',
      capabilities: ['Docker', 'Linux', 'Traefik', 'Caddy', 'GitHub Actions'],
      workSlug: 'vps-infra',
      sampleLabel: isFr ? 'Exemple : VPS Infrastructure' : 'Example: VPS Infrastructure',
    },
  ]
})

const selectedWork = computed(() => {
  const isFr = props.locale === 'fr'
  const specs = [
    {
      slug: 'ssnlc',
      title: 'SSNLC.IN',
      tags: isFr ? 'Full-Stack · Production' : 'Full-Stack · Production',
      summary: isFr
        ? 'Portail institutionnel en production pour SSNLC Law College. Next.js, Express.js, MongoDB Atlas.'
        : 'Live institutional portal for SSNLC Law College. Next.js, Express.js, MongoDB Atlas.',
    },
    {
      slug: 'interviewiq',
      title: 'InterviewIQ.AI',
      tags: isFr ? 'IA · Full-Stack · Docker' : 'AI · Full-Stack · Docker',
      summary: isFr
        ? 'Simulateur d’entretien IA qui analyse les CV PDF et fiches de poste en questions ciblées.'
        : 'AI mock interviewer that parses resume PDFs and JDs into tailored questions.',
    },
    {
      slug: 'kisanpool',
      title: 'KisanPool',
      tags: isFr ? 'Prix Hackathon · Mobile' : 'Hackathon Winner · Mobile',
      summary: isFr
        ? 'Application de transport agricole partagé reliant les agriculteurs aux véhicules vérifiés avec suivi en direct et partage des frais.'
        : 'Shared produce transport app matching farmers to nearby verified vehicles with live tracking and split fares.',
    },
    {
      slug: 'vps-infra',
      title: isFr ? 'Infrastructure VPS' : 'VPS Infrastructure',
      tags: 'DevOps · Docker',
      summary: isFr
        ? 'Stack Linux auto-hébergée exécutant des applications conteneurisées derrière Traefik/Caddy avec SSL auto et GitHub Actions.'
        : 'Self-hosted Linux stack running containerized apps behind Traefik/Caddy with auto-SSL and GitHub Actions.',
    },
  ]
  return specs.map((spec) => {
    const study = CASE_STUDIES[spec.slug]
    return {
      slug: spec.slug,
      title: spec.title,
      year: study.year,
      tags: spec.tags,
      techStack: study.techStack,
      liveUrl: study.liveUrl,
      repoUrl: study.repoUrl,
      summary: spec.summary,
    }
  })
})

const processSteps = computed(() =>
  copy.value.processSteps.map((step, index) => ({
    num: String(index + 1).padStart(2, '0'),
    title: step.title,
    description: step.description,
  })),
)

const stackGroups = computed(() => {
  const isFr = props.locale === 'fr'
  return [
    { label: 'Frontend', items: 'React, Next.js, Vite, TypeScript, Tailwind CSS, React Native' },
    { label: 'Backend', items: 'Node.js, Express.js, Python, FastAPI, REST APIs' },
    { label: isFr ? 'Données' : 'Data', items: 'PostgreSQL, MongoDB, Prisma, Supabase, Cloud Firestore, Cloudflare R2' },
    { label: isFr ? 'Infra & IA' : 'Infra & AI', items: 'Docker, Linux, Traefik, Caddy, GitHub Actions, Gemini, Groq' },
  ]
})

let cleanup = () => {}
let onTocScrollCleanup = () => {}
let observer: IntersectionObserver | null = null

function jumpTo(id: string) {
  activeSection.value = id
  if (typeof window !== 'undefined') {
    history.replaceState(null, '', `#${id}`)
  }
  scrollToTarget(`#${id}`, { offset: -40 })
}

onMounted(() => {
  cleanup = createEntranceContext(rootRef.value, '.srv-hero, .srv-section, .srv-closing')

  const initialHash = window.location.hash.replace(/^#/, '')
  if (initialHash && tocItems.value.some((item) => item.id === initialHash)) {
    activeSection.value = initialHash
  }

  if (typeof IntersectionObserver !== 'undefined' && rootRef.value) {
    const sectionIds = tocItems.value.map((item) => item.id)
    const sections = sectionIds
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
      { rootMargin: '-18% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] },
    )

    sections.forEach((sec) => observer?.observe(sec))

    const syncEdgeSection = () => {
      if (window.scrollY <= 40) {
        activeSection.value = 'overview'
      } else if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
        activeSection.value = 'contact'
      }
    }
    window.addEventListener('scroll', syncEdgeSection, { passive: true })
    onTocScrollCleanup = () => window.removeEventListener('scroll', syncEdgeSection)
  }
})

onBeforeUnmount(() => {
  cleanup()
  onTocScrollCleanup()
  observer?.disconnect()
  observer = null
})
</script>

<style scoped>
/* Scoped palette aligned with Zinc dark-minimalist contrast tokens */
.srv-page {
  --srv-heading: #fafafa;
  --srv-body: #a1a1aa;
  --srv-muted: #8e8e98;
  --srv-border: rgba(39, 39, 42, 0.8);
  --srv-border-hover: #3f3f46;
  --srv-card-bg: rgba(24, 24, 27, 0.4);

  background: var(--color-bg);
  color: var(--srv-body);
  min-height: 100dvh;
  padding: 0 1.5rem 9rem;
  position: relative;
}

.srv-container {
  max-width: 56rem;
  margin: 0 auto;
}

/* TOP NAV */
.srv-top {
  padding-top: 1.25rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8125rem;
  color: var(--srv-muted);
}

.srv-langs {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.srv-sep {
  color: var(--srv-muted);
  opacity: 0.6;
}

.srv-top-link {
  min-width: 44px;
  min-height: 44px;
  display: inline-grid;
  place-items: center;
  color: var(--srv-muted);
  text-decoration: none;
  transition: color 0.18s ease-out;
}

.srv-top-link.is-active,
.srv-top-link:hover {
  color: var(--srv-heading);
}

.srv-top-link:focus-visible,
.srv-toc-link:focus-visible,
.srv-sample-link:focus-visible,
.srv-action-link:focus-visible,
.srv-btn-primary:focus-visible,
.srv-btn-secondary:focus-visible {
  outline: 2px solid var(--srv-heading);
  outline-offset: 3px;
}

/* LAYOUT: STICKY SIDEBAR + MAIN CONTENT */
.srv-layout {
  display: block;
}

.srv-toc {
  display: none;
}

.srv-shell {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6rem;
}

/* 1. HERO / OVERVIEW */
.srv-hero {
  padding-top: 5rem;
}

.srv-title {
  margin: 0;
  font-size: 2.25rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.12;
  color: var(--srv-heading);
  text-wrap: balance;
}

.srv-intro {
  margin: 1rem 0 0;
  max-width: 58ch;
  font-size: 1.0625rem;
  line-height: 1.625;
  color: var(--srv-body);
  text-wrap: pretty;
}

.srv-hero-actions {
  margin-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

/* SHARED SECTION HEADINGS */
.srv-section {
  scroll-margin-top: 3rem;
}

.srv-sec-heading {
  margin: 0 0 2rem;
  font-size: 1.25rem;
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 1.3;
  color: var(--srv-heading);
}

.srv-lede {
  margin: -1rem 0 2rem;
  max-width: 66ch;
  font-size: 0.9375rem;
  line-height: 1.625;
  color: var(--srv-body);
  text-wrap: pretty;
}

/* 2. SERVICES */
.srv-list {
  display: flex;
  flex-direction: column;
}

.srv-item {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  padding: 2.5rem 0;
  border-top: 1px solid var(--srv-border);
  align-items: start;
}

.srv-item-head {
  min-width: 0;
}

.srv-item-title {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 1.35;
  color: var(--srv-heading);
}

.srv-item-body {
  min-width: 0;
}

.srv-item-desc {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.625;
  color: var(--srv-body);
  text-wrap: pretty;
}

.srv-specs {
  list-style: none;
  margin: 1.25rem 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  row-gap: 0.5rem;
  column-gap: 1.5rem;
  font-size: 0.875rem;
  color: var(--srv-body);
}

.srv-specs li {
  position: relative;
  padding-left: 0.875rem;
  line-height: 1.5;
}

.srv-specs li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.55em;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--srv-muted);
}

.srv-item-foot {
  margin-top: 1.5rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.srv-sample-link {
  font-size: 0.875rem;
  color: var(--srv-muted);
  text-decoration: none;
  min-height: 36px;
  display: inline-flex;
  align-items: center;
  transition: color 0.18s ease-out;
}

.srv-sample-link:hover {
  color: var(--srv-heading);
}

.srv-action-link {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-height: 36px;
  color: var(--srv-heading);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.18s ease-out;
}

.srv-action-arrow {
  color: var(--srv-muted);
  transition: transform 0.18s ease-out, color 0.18s ease-out;
}

.srv-action-link:hover .srv-action-arrow {
  color: var(--srv-heading);
  transform: translateX(2px);
}

/* 3. SELECTED WORK (2x2 GRID) */
.srv-work-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
}

.srv-work-card {
  position: relative;
  height: 100%;
  padding: 1.5rem;
  border-radius: 0.75rem;
  border: 1px solid var(--srv-border);
  background: var(--srv-card-bg);
  text-decoration: none;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.25rem;
  transition: border-color 0.2s ease-out;
}

.srv-work-card:hover {
  border-color: var(--srv-border-hover);
}

.srv-work-card:hover .srv-work-arrow {
  color: var(--srv-heading);
}

.srv-work-cover {
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
}

.srv-work-cover:focus-visible {
  outline: 2px solid var(--srv-heading);
  outline-offset: -2px;
}

.srv-work-main {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
}

.srv-work-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.75rem;
}

.srv-work-name {
  font-size: 1rem;
  font-weight: 500;
  color: var(--srv-heading);
  line-height: 1.35;
}

.srv-work-year {
  font-family: var(--font-geist-mono);
  font-size: 0.8125rem;
  color: var(--srv-muted);
  white-space: nowrap;
}

.srv-work-desc {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.625;
  color: var(--srv-body);
}

.srv-work-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
}

.srv-work-tags {
  font-size: 0.8125rem;
  color: var(--srv-muted);
  line-height: 1.4;
}

.srv-work-foot-right {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.srv-work-actions {
  position: relative;
  z-index: 3;
}

.srv-work-arrow {
  font-family: var(--font-geist-mono);
  font-size: 0.8125rem;
  color: var(--srv-muted);
  transition: color 0.18s ease-out;
}

/* 4. PROCESS */
.srv-steps {
  margin: 0;
  padding: 0;
  list-style: none;
}

.srv-step {
  display: grid;
  grid-template-columns: 2.5rem minmax(0, 1fr);
  gap: 1.25rem;
  padding: 1.5rem 0;
  border-top: 1px solid var(--srv-border);
  align-items: baseline;
}

.srv-step-num {
  font-family: var(--font-geist-mono);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--srv-muted);
  font-variant-numeric: tabular-nums;
}

.srv-step-body {
  min-width: 0;
}

.srv-step h3 {
  margin: 0 0 0.375rem;
  font-size: 1rem;
  font-weight: 500;
  color: var(--srv-heading);
  line-height: 1.4;
}

.srv-step p {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.625;
  color: var(--srv-body);
  text-wrap: pretty;
}

/* 5. STACK */
.srv-stack-grid {
  margin: 0;
}

.srv-stack-cell {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  padding: 1.25rem 0;
  border-top: 1px solid var(--srv-border);
}

.srv-stack-cell dt {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--srv-muted);
  line-height: 1.625;
}

.srv-stack-cell dd {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.625;
  color: var(--srv-body);
}

/* 6. FAQ */
.srv-faq {
  margin: 0;
  padding: 0;
}

.srv-faq-item {
  border-top: 1px solid var(--srv-border);
}

.srv-faq-item:last-child {
  border-bottom: 1px solid var(--srv-border);
}

.srv-faq-heading {
  margin: 0;
}

.srv-faq-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.25rem 0;
  background: transparent;
  border: 0;
  text-align: left;
  cursor: pointer;
  color: var(--srv-heading);
  transition: color 0.18s ease-out;
}

.srv-faq-trigger:hover .srv-faq-q {
  color: #ffffff;
}

.srv-faq-trigger:hover .srv-faq-chevron {
  color: var(--srv-heading);
}

.srv-faq-trigger:focus-visible {
  outline: 2px solid var(--srv-heading);
  outline-offset: 2px;
  border-radius: 6px;
}

.srv-faq-q {
  font-family: var(--font-public-sans);
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.45;
  color: #e4e4e7;
  transition: color 0.18s ease-out;
}

.srv-faq-item.is-open .srv-faq-q {
  color: var(--srv-heading);
}

.srv-faq-chevron {
  flex-shrink: 0;
  color: var(--srv-muted);
  transform: rotate(0deg);
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), color 0.18s ease-out;
}

.srv-faq-item.is-open .srv-faq-chevron {
  transform: rotate(180deg);
  color: var(--srv-heading);
}

.srv-faq-panel {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease-out;
}

.srv-faq-item.is-open .srv-faq-panel {
  grid-template-rows: 1fr;
  opacity: 1;
}

.srv-faq-panel-inner {
  min-height: 0;
  overflow: hidden;
}

.srv-faq-a {
  margin: 0;
  padding: 0 0 1.25rem;
  max-width: 68ch;
  font-size: 0.9375rem;
  line-height: 1.625;
  color: var(--srv-body);
  text-wrap: pretty;
}

/* 7. FOOTER CTA */
.srv-closing {
  padding-top: 4rem;
  border-top: 1px solid var(--srv-border);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  scroll-margin-top: 3rem;
}

.srv-closing-title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 1.25;
  color: var(--srv-heading);
}

.srv-closing-sub {
  margin: 0.75rem 0 0;
  max-width: 48ch;
  font-size: 0.9375rem;
  line-height: 1.625;
  color: var(--srv-body);
}

.srv-closing-actions {
  margin-top: 1.5rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

/* BUTTONS */
.srv-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 1.25rem;
  border-radius: 999px;
  background: var(--srv-heading);
  color: #09090b;
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.18s ease-out;
}

.srv-btn-primary:hover {
  background: #e4e4e7;
}

.srv-btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 1.25rem;
  border-radius: 999px;
  border: 1px solid var(--srv-border);
  background: transparent;
  color: var(--srv-heading);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  transition: border-color 0.18s ease-out, background-color 0.18s ease-out;
}

.srv-btn-secondary:hover {
  border-color: var(--srv-border-hover);
  background: rgba(39, 39, 42, 0.35);
}

/* TABLET & DESKTOP (md: >= 768px) */
@media (min-width: 768px) {
  .srv-page {
    padding: 0 2.5rem 9rem;
  }

  .srv-shell {
    gap: 7rem;
  }

  .srv-hero {
    padding-top: 7rem;
  }

  .srv-title {
    font-size: 3rem;
    line-height: 1.08;
  }

  .srv-sec-heading {
    font-size: 1.5rem;
  }

  .srv-item {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }

  .srv-item-head {
    grid-column: span 4 / span 4;
  }

  .srv-item-body {
    grid-column: span 8 / span 8;
  }

  .srv-work-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .srv-step {
    grid-template-columns: 3rem minmax(0, 1fr);
    gap: 1.5rem;
  }

  .srv-stack-cell {
    flex-direction: row;
    align-items: baseline;
    gap: 1.5rem;
  }

  .srv-stack-cell dt {
    width: 9rem;
    flex-shrink: 0;
  }

  .srv-closing-title {
    font-size: 1.875rem;
  }
}

/* XL DESKTOP (xl: >= 1280px) — STICKY SIDEBAR */
@media (min-width: 1280px) {
  .srv-container {
    max-width: 64rem;
  }

  .srv-layout {
    display: flex;
    align-items: flex-start;
    gap: 4rem;
  }

  .srv-toc {
    display: block;
    position: sticky;
    top: 3.5rem;
    margin-top: 7rem;
    width: 10rem;
    flex-shrink: 0;
  }

  .srv-toc-label {
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--srv-muted);
    margin-bottom: 0.875rem;
  }

  .srv-toc-list {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
  }

  .srv-toc-link {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    padding: 0.375rem 0;
    font-size: 0.8125rem;
    color: var(--srv-muted);
    text-decoration: none;
    transition: color 0.18s ease-out;
  }

  .srv-toc-rail {
    width: 0.75rem;
    height: 1px;
    background: var(--srv-border-hover);
    transition: width 0.2s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.18s ease-out;
  }

  .srv-toc-link:hover {
    color: var(--srv-body);
  }

  .srv-toc-link.is-active {
    color: var(--srv-heading);
  }

  .srv-toc-link.is-active .srv-toc-rail {
    width: 1.25rem;
    background: var(--srv-heading);
  }

  .srv-shell {
    flex: 1;
    min-width: 0;
  }
}

/* SMALL MOBILE TOUCH TARGETS */
@media (max-width: 479px) {
  .srv-specs {
    grid-template-columns: minmax(0, 1fr);
  }

  .srv-sample-link,
  .srv-action-link {
    min-height: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .srv-faq-chevron,
  .srv-faq-panel,
  .srv-toc-rail,
  .srv-toc-link,
  .srv-work-card,
  .srv-work-arrow,
  .srv-action-arrow,
  .srv-sample-link,
  .srv-action-link,
  .srv-btn-primary,
  .srv-btn-secondary {
    transition: none !important;
    transform: none !important;
  }
}
</style>
