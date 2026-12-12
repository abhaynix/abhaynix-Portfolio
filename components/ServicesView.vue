<template>
  <div ref="rootRef" class="app-root">
    <main class="srv-page">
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

      <!-- Fixed Left Table of Contents (Desktop) -->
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
                    {{ locale === 'fr' ? 'Discuter d’un projet' : 'Discuss a project' }}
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
              <div class="srv-work-top">
                <span class="srv-work-name">{{ item.title }}</span>
                <span class="srv-work-year">{{ item.year }}</span>
              </div>
              <p class="srv-work-desc">{{ item.summary }}</p>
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
              <div>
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
    </main>

    <SiteDock :locale="locale" active-tab="services" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { CASE_STUDIES } from '~/data/home'
import { SERVICES_COPY } from '~/data/services'
import type { Locale } from '~/data/types'
import { bindPointerSpotlight, createEntranceContext, scrollToTarget } from '~/utils/motion'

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
let cleanupSpotlight = () => {}
let onWorkScrollCleanup = () => {}
let onTocScrollCleanup = () => {}
let observer: IntersectionObserver | null = null
let workRevealObserver: IntersectionObserver | null = null
const workRevealTimers: number[] = []

function jumpTo(id: string) {
  activeSection.value = id
  if (typeof window !== 'undefined') {
    history.replaceState(null, '', `#${id}`)
  }
  scrollToTarget(`#${id}`, { offset: -40 })
}

onMounted(() => {
  cleanup = createEntranceContext(rootRef.value, '.srv-hero, .srv-section, .srv-closing')
  cleanupSpotlight = bindPointerSpotlight(rootRef.value, '.srv-work-card')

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

    const workCards = Array.from(rootRef.value.querySelectorAll<HTMLElement>('.srv-work-card'))
    const pendingWorkCards = new Set(
      workCards.filter((card) => card.getBoundingClientRect().top > window.innerHeight * 0.96),
    )
    if (pendingWorkCards.size) {
      const revealCard = (target: HTMLElement, idx = 0) => {
        if (!pendingWorkCards.has(target)) return
        pendingWorkCards.delete(target)
        const delayMs = idx * 65
        target.style.transitionDelay = `${delayMs}ms`
        target.classList.remove('is-pending-reveal')
        target.classList.add('is-revealed')
        workRevealTimers.push(window.setTimeout(() => {
          target.style.transitionDelay = ''
        }, delayMs + 580))
        workRevealObserver?.unobserve(target)
      }

      pendingWorkCards.forEach((card) => card.classList.add('is-pending-reveal'))
      workRevealObserver = new IntersectionObserver(
        (entries) => {
          let idx = 0
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            revealCard(entry.target as HTMLElement, idx)
            idx += 1
          }
        },
        { rootMargin: '0px 0px 80px 0px', threshold: 0 },
      )
      pendingWorkCards.forEach((card) => workRevealObserver?.observe(card))

      const onWorkScroll = () => {
        if (!pendingWorkCards.size) {
          window.removeEventListener('scroll', onWorkScroll)
          return
        }
        const cutoff = window.innerHeight + 80
        let idx = 0
        for (const card of Array.from(pendingWorkCards)) {
          if (card.getBoundingClientRect().top <= cutoff) {
            revealCard(card, idx)
            idx += 1
          }
        }
        if (!pendingWorkCards.size) {
          window.removeEventListener('scroll', onWorkScroll)
        }
      }
      window.addEventListener('scroll', onWorkScroll, { passive: true })
      workRevealTimers.push(window.setTimeout(onWorkScroll, 120))
      onWorkScrollCleanup = () => window.removeEventListener('scroll', onWorkScroll)
    }
  }
})

onBeforeUnmount(() => {
  cleanup()
  cleanupSpotlight()
  onWorkScrollCleanup()
  onTocScrollCleanup()
  observer?.disconnect()
  observer = null
  workRevealObserver?.disconnect()
  workRevealObserver = null
  for (const id of workRevealTimers) clearTimeout(id)
})
</script>

<style scoped>
.srv-page {
  background: var(--color-bg);
  color: var(--color-text-secondary);
  min-height: 100dvh;
  padding: 96px 20px 172px;
  position: relative;
}

.srv-top {
  position: absolute;
  top: 20px;
  left: 24px;
  right: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: var(--color-text-dim);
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
.srv-work-card:focus-visible,
.srv-btn-primary:focus-visible,
.srv-btn-secondary:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

/* LEFT TOC */
.srv-toc {
  position: fixed;
  top: 120px;
  left: max(20px, calc(50% - 560px));
  width: 148px;
  z-index: 15;
}

.srv-toc-label {
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-muted);
  margin-bottom: 12px;
}

.srv-toc-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.srv-toc-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 0;
  font-size: 13px;
  color: var(--color-text-dim);
  text-decoration: none;
  transition: color 0.18s ease-out;
}

.srv-toc-rail {
  width: 12px;
  height: 1px;
  background: rgba(255, 255, 255, 0.18);
  transition: width 0.22s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.22s ease-out;
}

.srv-toc-link:hover {
  color: var(--color-text-primary);
}

.srv-toc-link.is-active {
  color: var(--color-accent);
}

.srv-toc-link.is-active .srv-toc-rail {
  width: 20px;
  background: var(--color-accent);
}

.srv-shell {
  max-width: 720px;
  margin: 0 auto;
}

/* 1. OVERVIEW */
.srv-hero {
  padding-bottom: 40px;
  border-bottom: 1px solid var(--color-border-soft);
}

.srv-title {
  margin: 0 0 16px;
  font-size: clamp(32px, 4.5vw, 44px);
  font-weight: 600;
  letter-spacing: -0.03em;
  color: var(--color-text-primary);
  line-height: 1.12;
  text-wrap: balance;
}

.srv-intro {
  margin: 0;
  max-width: 62ch;
  font-size: 16px;
  line-height: 1.65;
  color: var(--color-text-body);
  text-wrap: pretty;
}

/* SHARED SECTION RHYTHM */
.srv-section {
  margin-top: 56px;
}

.srv-lede {
  margin: -8px 0 24px;
  max-width: 68ch;
  font-size: 15px;
  line-height: 1.65;
  color: var(--color-text-body);
  text-wrap: pretty;
}
.srv-faq {
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--color-border-soft);
}
.srv-faq-item {
  border-bottom: 1px solid var(--color-border-soft);
}
.srv-faq-heading {
  margin: 0;
}
.srv-faq-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 4px;
  background: transparent;
  border: 0;
  text-align: left;
  cursor: pointer;
  color: var(--color-text-primary);
  transition: color 0.18s ease-out;
}
.srv-faq-trigger:hover .srv-faq-q,
.srv-faq-trigger:hover .srv-faq-chevron {
  color: var(--color-accent);
}
.srv-faq-trigger:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
  border-radius: 6px;
}
.srv-faq-q {
  font-family: var(--font-public-sans);
  font-size: 16px;
  font-weight: 500;
  line-height: 1.4;
  color: inherit;
  transition: color 0.18s ease-out;
}
.srv-faq-chevron {
  flex-shrink: 0;
  color: var(--color-text-dim);
  transform: rotate(0deg);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), color 0.18s ease-out;
}
.srv-faq-item.is-open .srv-faq-chevron {
  transform: rotate(180deg);
  color: var(--color-accent);
}
.srv-faq-panel {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease-out;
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
  padding: 0 4px 18px;
  max-width: 68ch;
  font-size: 14.5px;
  line-height: 1.65;
  color: var(--color-text-muted);
  text-wrap: pretty;
}
@media (prefers-reduced-motion: reduce) {
  .srv-faq-chevron,
  .srv-faq-panel {
    transition: none;
  }
}
.srv-sec-heading {
  margin: 0 0 22px;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.2;
  color: var(--color-text-primary);
}

/* 2. SERVICES LIST */
.srv-list {
  border-top: 1px solid var(--color-border-soft);
}

.srv-item {
  padding: 28px 0;
  border-bottom: 1px solid var(--color-border-soft);
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 24px;
  align-items: start;
}

.srv-item-head {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.srv-item-title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--color-text-primary);
  line-height: 1.3;
}

.srv-item-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.srv-item-desc {
  margin: 0;
  font-size: 15px;
  line-height: 1.62;
  color: var(--color-text-body);
  text-wrap: pretty;
}

.srv-specs {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 18px;
  font-size: 13.5px;
  color: var(--color-text-muted);
}

.srv-specs li {
  position: relative;
  padding-left: 14px;
  line-height: 1.45;
}

.srv-specs li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 8px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--color-text-placeholder);
}

.srv-item-foot {
  padding-top: 8px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.srv-sample-link {
  font-size: 13.5px;
  color: var(--color-text-dim);
  text-decoration: none;
  min-height: 36px;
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
  padding: 2px 0;
  border-bottom: 1px solid var(--color-border-glass-strong);
  color: var(--color-text-primary);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition: border-color 0.18s ease-out, color 0.18s ease-out;
}

.srv-action-link:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

/* 3. SELECTED WORK */
.srv-work-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.srv-work-card {
  position: relative;
  overflow: hidden;
  padding: 18px 20px;
  border-radius: 10px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-surface);
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition:
    opacity 0.52s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.2s ease-out,
    transform 0.24s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.24s cubic-bezier(0.16, 1, 0.3, 1);
}

.srv-work-card.is-pending-reveal {
  opacity: 0;
  transform: translate3d(0, 18px, 0) scale(0.985);
}

.srv-work-card.is-revealed {
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
}

.srv-work-card::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  opacity: 0;
  background: radial-gradient(
    240px circle at var(--card-mx, 50%) var(--card-my, 50%),
    rgba(207, 234, 255, 0.12),
    transparent 68%
  );
  transition: opacity 0.22s ease-out;
}

@media (hover: hover) and (pointer: fine) {
  .srv-work-card:hover {
    border-color: var(--color-phosphor-40);
    background: var(--color-surface-card);
    transform: translate3d(0, -3px, 0);
    box-shadow: inset 0 1px 0 rgba(207, 234, 255, 0.1);
  }
  .srv-work-card:hover::after {
    opacity: 1;
  }
  .srv-work-card:hover .srv-work-name {
    color: var(--color-accent);
  }
  .srv-work-card:hover .srv-work-arrow {
    color: var(--color-accent);
    opacity: 1;
    transform: translate3d(2px, -2px, 0);
  }
}

.srv-work-cover {
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
}

.srv-work-cover:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}

.srv-work-card:active {
  transform: translate3d(0, -1px, 0) scale(0.992);
}

.srv-work-foot-right {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.srv-work-actions {
  position: relative;
  z-index: 3;
}

.srv-work-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
}

.srv-work-name {
  font-size: 15px;
  font-weight: 500;
  color: var(--color-text-primary);
  transition: color 0.18s ease-out;
}

.srv-work-year {
  font-size: 13px;
  color: var(--color-text-dim);
  white-space: nowrap;
}

.srv-work-desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--color-text-muted);
}

.srv-work-foot {
  margin-top: auto;
  padding-top: 6px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.srv-work-tags {
  font-size: 13px;
  color: var(--color-text-dim);
}

.srv-work-arrow {
  font-family: var(--font-geist-mono);
  font-size: 13px;
  color: var(--color-text-dim);
  opacity: 0.7;
  transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), color 0.18s ease-out, opacity 0.18s ease-out;
}

/* 4. PROCESS */
.srv-steps {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--color-border-soft);
}

.srv-step {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  gap: 14px;
  padding: 18px 0;
  border-bottom: 1px solid var(--color-border-soft);
  align-items: baseline;
}

.srv-step-num {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-placeholder);
  font-variant-numeric: tabular-nums;
}

.srv-step h3 {
  margin: 0 0 4px;
  font-size: 15.5px;
  font-weight: 500;
  color: var(--color-text-primary);
}

.srv-step p {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--color-text-muted);
}

/* 5. TECHNOLOGY STACK */
.srv-stack-grid {
  margin: 0;
  border-top: 1px solid var(--color-border-soft);
}

.srv-stack-cell {
  display: grid;
  grid-template-columns: 168px minmax(0, 1fr);
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid var(--color-border-soft);
  align-items: baseline;
}

.srv-stack-cell dt {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--color-text-secondary);
}

.srv-stack-cell dd {
  margin: 0;
  font-size: 14px;
  line-height: 1.55;
  color: var(--color-text-muted);
}

/* 6. CONTACT */
.srv-closing {
  margin-top: 64px;
  padding-top: 40px;
  border-top: 1px solid var(--color-border-soft);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.srv-closing-title {
  margin: 0 0 10px;
  font-size: clamp(24px, 3.4vw, 32px);
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--color-text-primary);
}

.srv-closing-sub {
  margin: 0 0 24px;
  max-width: 48ch;
  font-size: 15px;
  line-height: 1.6;
  color: var(--color-text-muted);
}

.srv-hero-actions {
  margin-top: 24px;
}

.srv-hero-actions,
.srv-closing-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.srv-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  background: var(--color-accent);
  color: #090c10;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), filter 0.2s ease-out;
}

.srv-btn-primary:hover {
  transform: translateY(-1px);
  filter: brightness(1.05);
}

.srv-btn-secondary {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid var(--color-border-glass-strong);
  background: transparent;
  color: var(--color-text-primary);
  font-size: 14px;
  text-decoration: none;
  transition: border-color 0.2s ease-out, background-color 0.2s ease-out;
}

.srv-btn-secondary:hover {
  border-color: var(--color-phosphor-40);
  background: rgba(207, 234, 255, 0.06);
}

@media (width <= 1160px) {
  .srv-toc {
    position: static;
    width: 100%;
    max-width: 720px;
    margin: 0 auto 28px;
  }
  .srv-toc-label {
    margin-bottom: 10px;
  }
  .srv-toc-list {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 8px;
  }
  .srv-toc-link {
    min-height: 44px;
    padding: 0 14px;
    border-radius: 999px;
    border: 1px solid var(--color-border-subtle);
    font-size: 12.5px;
  }
  .srv-toc-link.is-active {
    border-color: var(--color-phosphor-40);
    background: rgba(207, 234, 255, 0.06);
  }
  .srv-toc-rail {
    display: none;
  }
}

@media (width <= 720px) {
  .srv-page {
    padding: 72px 16px 164px;
  }
  .srv-item {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 22px 0;
  }
  .srv-sample-link,
  .srv-action-link {
    min-height: 44px;
  }
  .srv-specs,
  .srv-work-grid,
  .srv-stack-cell {
    grid-template-columns: 1fr;
  }
  .srv-stack-cell {
    gap: 6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .srv-work-card,
  .srv-work-card::after,
  .srv-work-name,
  .srv-work-arrow,
  .srv-toc-rail,
  .srv-toc-link,
  .srv-sample-link,
  .srv-action-link,
  .srv-btn-primary,
  .srv-btn-secondary {
    transition: border-color 0.2s ease-out, color 0.2s ease-out, opacity 0.2s ease-out !important;
    transform: none !important;
  }
  .srv-work-card.is-pending-reveal {
    opacity: 1 !important;
  }
}
</style>
