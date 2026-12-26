<template>
  <div ref="rootRef" class="app-root">
    <SiteHeader :locale="locale" />
    <main class="page">
      <div class="srv-container">
        <div class="srv-layout">
          <div class="srv-shell">
            <!-- 1. Overview -->
            <header id="overview" class="srv-hero">
              <div class="srv-ambient" aria-hidden="true">
                <ClientOnly>
                  <ThreeAmbientGrid />
                </ClientOnly>
              </div>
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
                <NuxtLink :to="locale === 'fr' ? '/fr/audit' : '/audit'" class="btn btn-primary" data-magnetic>
                  {{ locale === 'fr' ? 'Discuter d’un projet' : 'Discuss a project' }}
                </NuxtLink>
                <NuxtLink :to="locale === 'fr' ? '/fr/work' : '/work'" class="btn srv-explore" data-magnetic>
                  {{ locale === 'fr' ? 'Voir les projets' : 'Explore work' }} <span aria-hidden="true">→</span>
                </NuxtLink>
              </div>
            </header>

            <!-- 2. Services -->
            <section id="services" class="srv-section" aria-labelledby="srv-services-heading">
              <h2 id="srv-services-heading" class="srv-sec-heading">
                {{ copy.headings.services }}
              </h2>
              <p v-if="copy.ledes.services" class="srv-lede">{{ copy.ledes.services }}</p>

              <div class="srv-list" data-reveal-stagger>
                <article v-for="service in services" :key="service.num" class="srv-item glass">
                  <div class="srv-item-head">
                    <svg class="srv-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path :d="ICONS[service.num]" />
                    </svg>
                    <h3 class="srv-item-title">{{ service.title }}</h3>
                  </div>

                  <div class="srv-item-body">
                    <p class="srv-item-desc">{{ service.description }}</p>

                    <TechStackBadges
                      :stack="service.capabilities"
                      compact
                      :aria-label="service.title"
                      class="srv-specs"
                    />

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

              <div class="srv-work-grid" data-reveal-stagger>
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

              <div ref="processRef" class="srv-process">
                <div class="srv-line" aria-hidden="true"><i ref="lineRef" /></div>
                <ol class="srv-steps">
                  <li v-for="step in processSteps" :key="step.num" class="srv-step">
                    <span class="srv-step-num">{{ step.num }}</span>
                    <h3>{{ step.title }}</h3>
                    <p>{{ step.description }}</p>
                  </li>
                </ol>
              </div>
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
                  <dd>
                    <TechStackBadges
                      :stack="group.items.split(', ')"
                      compact
                      :aria-label="group.label"
                    />
                  </dd>
                </div>
              </dl>
            </section>

            <!-- 6. FAQ -->
            <section id="faq" class="srv-section" aria-labelledby="srv-faq-heading">
              <h2 id="srv-faq-heading" class="srv-sec-heading">
                {{ copy.headings.faq }}
              </h2>

              <div class="srv-faq" data-reveal-stagger>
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
                          d="M8 3V13M3 8H13"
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
                <NuxtLink :to="locale === 'fr' ? '/fr/audit' : '/audit'" class="btn btn-primary">
                  {{ locale === 'fr' ? 'Discuter d’un projet' : 'Discuss a project' }}
                </NuxtLink>
                <NuxtLink :to="locale === 'fr' ? '/fr/work' : '/work'" class="btn">
                  {{ locale === 'fr' ? 'Voir les projets' : 'Explore work' }}
                </NuxtLink>
              </div>
            </section>
          </div>
        </div>
      </div>
      <SiteFooter :locale="locale" />
    </main>

    <SiteDock :locale="locale" active-tab="services" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { CASE_STUDIES } from '~/data/home'
import { SERVICES_COPY } from '~/data/services'
import type { Locale } from '~/data/types'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '~/utils/motion'
import { mountReveals } from '~/utils/reveal'

const props = defineProps<{ locale: Locale }>()

const rootRef = ref<HTMLElement | null>(null)
const openFaqIndex = ref<number | null>(null)

function toggleFaq(idx: number) {
  openFaqIndex.value = openFaqIndex.value === idx ? null : idx
}
const copy = computed(() => SERVICES_COPY[props.locale])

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

const ICONS: Record<string, string> = {
  '01': 'M12 3 3 8l9 5 9-5-9-5ZM3 13l9 5 9-5M3 17.5l9 5 9-5',
  '02': 'M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3M6 6h12v12H6zM10 10h4v4h-4z',
  '03': 'M4 4h16v7H4zM4 13h16v7H4zM8 7.5h.01M8 16.5h.01',
}

const processRef = ref<HTMLElement | null>(null)
const lineRef = ref<HTMLElement | null>(null)
let cleanup = () => {}

onMounted(() => {
  const unmountReveals = mountReveals(rootRef.value)
  let ctx: gsap.Context | null = null
  if (!prefersReducedMotion() && processRef.value && lineRef.value) {
    gsap.registerPlugin(ScrollTrigger)
    ctx = gsap.context(() => {
      gsap.fromTo(lineRef.value, { '--p': 0 }, {
        '--p': 1,
        ease: 'none',
        scrollTrigger: { trigger: processRef.value, start: 'top 85%', end: 'top 40%', scrub: 0.4 },
      })
    })
  }
  cleanup = () => {
    unmountReveals()
    ctx?.revert()
  }
})

onBeforeUnmount(() => cleanup())
</script>

<style scoped>
.srv-hero { position: relative; display: flex; flex-direction: column; align-items: center; padding: clamp(56px, 9vw, 104px) 0 64px; text-align: center; }
.srv-hero > :not(.srv-ambient) { position: relative; }
.srv-ambient { position: absolute; inset-block: 0; inset-inline: 0; width: 100%; overflow: hidden; pointer-events: none; }
.srv-title { max-width: 18ch; margin: 0; font-family: var(--font-display); font-size: clamp(38px, 7vw, 72px); line-height: 1.02; letter-spacing: -0.035em; }
.srv-intro, .srv-closing-sub { max-width: 52ch; margin: 20px 0 0; font-size: 18px; }
.srv-explore { border-color: var(--color-phosphor-50); color: var(--color-accent); }
.srv-hero-actions, .srv-closing-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 28px; }
.srv-closing-actions { justify-content: flex-start; }
.srv-section { padding: 48px 0; border-top: var(--hairline); scroll-margin-top: 84px; }
.srv-sec-heading { margin: 0 0 8px; font-family: var(--font-display); font-size: clamp(24px, 3vw, 32px); letter-spacing: -0.02em; }
.srv-lede { margin: 0 0 24px; max-width: 60ch; }
.srv-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-top: 24px; }
.srv-item, .srv-work-card { display: flex; flex-direction: column; min-width: 0; padding: 24px; border: var(--hairline); border-radius: var(--radius); background: var(--color-surface-card); box-shadow: var(--bevel); }
.srv-item-title { margin: 0 0 12px; font-size: 18px; }
.srv-item-body { display: flex; flex: 1; flex-direction: column; }
.srv-item-desc { margin: 0 0 16px; font-size: 14px; }
.srv-specs { margin: 0 0 24px; }
.srv-item-foot { display: flex; flex-direction: column; margin-top: auto; }
.srv-sample-link, .srv-action-link { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; font-size: 14px; color: var(--color-text-primary); text-underline-offset: 4px; transition: color var(--duration-quick) var(--ease-out); }
.srv-action-arrow { transition: transform var(--duration-quick) var(--ease-out); }
.srv-work-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 16px; margin-top: 24px; }
.srv-work-card { position: relative; justify-content: space-between; gap: 16px; transition: border-color var(--duration-quick) var(--ease-out), box-shadow var(--duration-quick) var(--ease-out), transform var(--duration-press) var(--ease-out); }
.srv-work-card:has(.srv-work-cover:focus-visible) { border-color: var(--color-accent); }
.srv-work-card:active { transform: scale(0.985); }
.srv-work-cover { position: absolute; inset: 0; border-radius: inherit; }
.srv-work-top, .srv-work-foot, .srv-work-foot-right { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.srv-work-name { color: var(--color-text-primary); font-weight: 600; }
.srv-work-year, .srv-work-tags { font: 12px var(--font-geist-mono); color: var(--color-text-muted); }
.srv-work-desc { margin: 10px 0 0; font-size: 14px; }
.srv-work-actions { position: relative; z-index: 1; }
.srv-work-arrow { color: var(--color-text-muted); transition: transform var(--duration-quick) var(--ease-out), color var(--duration-quick) var(--ease-out); }
.srv-process { margin-top: 32px; }
.srv-line { height: 2px; background: var(--color-border-glass); }
.srv-line i { --p: 1; display: block; height: 100%; background: var(--color-accent); box-shadow: 0 0 10px var(--color-accent); transform: scaleX(var(--p)); transform-origin: 0 50%; }
.srv-steps { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; margin: 0; padding: 0; list-style: none; }
.srv-step { padding-top: 20px; }
.srv-step-num { font: 12px var(--font-geist-mono); color: var(--color-accent); }
.srv-step h3 { margin: 6px 0; font-size: 16px; }
.srv-step p { margin: 0; font-size: 14px; }
.srv-icon { flex: none; color: var(--color-accent); }
.srv-item-head { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.srv-item-head .srv-item-title { margin: 0; }
.srv-stack-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; margin: 24px 0 0; }
.srv-stack-cell dt { margin-bottom: 10px; color: var(--color-accent); font-weight: 600; font-size: 14px; }
.srv-stack-cell dd { margin: 0; font-size: 14px; }
.srv-faq { display: flex; flex-direction: column; gap: 10px; margin-top: 16px; }
.srv-faq-item { border: var(--hairline); border-radius: var(--radius); background: var(--color-surface-card); padding: 0 18px; box-shadow: var(--bevel); transition: border-color var(--duration-quick) var(--ease-out), background-color var(--duration-quick) var(--ease-out); }
.srv-faq-item.is-open { border-color: var(--color-border-accent); }
.srv-faq-item:has(.srv-faq-trigger:focus-visible) { border-color: var(--color-accent); }
.srv-faq-heading { margin: 0; }
.srv-faq-trigger { display: flex; justify-content: space-between; align-items: center; gap: 16px; width: 100%; min-height: 56px; padding: 12px 0; border: 0; background: none; color: var(--color-text-primary); font-size: 16px; font-weight: 500; text-align: left; cursor: pointer; transition: color var(--duration-quick) var(--ease-out); }
.srv-faq-chevron { flex: none; color: var(--color-text-muted); transition: transform var(--duration-fast) var(--ease-out), color var(--duration-quick) var(--ease-out); }
.srv-faq-item.is-open .srv-faq-chevron { transform: rotate(45deg); color: var(--color-accent); }
.srv-faq-panel { display: grid; grid-template-rows: 0fr; opacity: 0; visibility: hidden; transition: grid-template-rows var(--duration-exit) var(--ease-out), opacity var(--duration-exit) var(--ease-out), visibility var(--duration-exit); }
.srv-faq-item.is-open .srv-faq-panel { grid-template-rows: 1fr; opacity: 1; visibility: visible; transition-duration: var(--duration-fast); }
.srv-faq-panel-inner { min-height: 0; overflow: hidden; }
.srv-faq-a { max-width: 66ch; margin: 0 0 20px; font-size: 14px; line-height: 1.7; color: var(--color-text-body); }
.srv-closing { padding: 56px 0 0; border-top: var(--hairline); }
.srv-closing-title { margin: 0; font-family: var(--font-display); font-size: clamp(28px, 4vw, 44px); }
@media (hover: hover) and (pointer: fine) {
  .srv-sample-link:hover,
  .srv-action-link:hover { color: var(--color-accent); }
  .srv-action-link:hover .srv-action-arrow { transform: translateX(3px); }
  .srv-work-card:hover { border-color: var(--color-border-hover); box-shadow: var(--bevel), 0 12px 32px var(--color-shadow-light); }
  .srv-work-card:hover .srv-work-arrow { color: var(--color-accent); transform: translate(2px, -2px); }
  .srv-faq-item:hover { border-color: var(--color-border-hover); }
  .srv-faq-item:hover .srv-faq-chevron { color: var(--color-text-primary); }
}
@media (prefers-reduced-motion: reduce) {
  .srv-faq-chevron,
  .srv-faq-panel,
  .srv-action-arrow,
  .srv-work-arrow { transition: none; }
  .srv-work-card { transition: border-color var(--duration-quick) var(--ease-out); }
  .srv-work-card:active { transform: none; }
}
@media (max-width: 960px) {
  .srv-list { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 860px) {
  .srv-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 520px) {
  .srv-steps { grid-template-columns: minmax(0, 1fr); }
}
</style>
