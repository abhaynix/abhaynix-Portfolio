<template>
  <div ref="rootRef" class="app-root">
    <SiteHeader :locale="locale" />
    <main class="page">
      <article class="cs" :class="[`cs-${study.slug}`]">
        <nav class="cs-crumb" :aria-label="fr ? 'Fil d’Ariane' : 'Breadcrumb'">
          <NuxtLink :to="`${base}/work`">← {{ fr ? 'Toutes les études de cas' : 'All case studies' }}</NuxtLink>
          <span aria-hidden="true">/work/{{ study.slug }}</span>
        </nav>

        <div class="cs-top" :class="{ 'is-split': isVps }">
          <header class="cs-head">
            <p class="cs-eyebrow">{{ eyebrow }}</p>
            <h1 class="cs-title">{{ title }}</h1>
            <p v-if="alias" class="cs-alias">{{ alias }}</p>
            <p class="cs-role">{{ study.roleLabel }}</p>
            <p class="cs-summary">{{ study.summary }}</p>
            <TechStackBadges
              :stack="study.techStack"
              variant="accent"
              :aria-label="fr ? 'Technologies utilisées' : 'Technology stack'"
              class="cs-stack"
            />
            <div class="cs-actions">
              <a v-if="study.liveUrl" class="btn btn-accent" :href="study.liveUrl" target="_blank" rel="noopener noreferrer">
                {{ fr ? 'En ligne' : 'Live' }} {{ host(study.liveUrl) }} <span aria-hidden="true">↗</span>
              </a>
              <a v-if="study.repoUrl" class="btn" :class="{ 'btn-accent': !study.liveUrl }" :href="study.repoUrl" target="_blank" rel="noopener noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <NuxtLink :to="`${fr ? '/fr' : '/'}?work=${study.slug}`" class="btn">{{ fr ? 'Aperçu rapide' : 'Quick view' }}</NuxtLink>
            </div>
          </header>

          <div v-if="isVps" class="cs-hero cs-hero-vps">
            <ClientOnly>
              <VpsArchitecture3D :locale="locale" />
            </ClientOnly>
          </div>
        </div>

        <div v-if="preview" class="cs-hero">
          <component :is="preview" :locale="locale" />
        </div>

        <ul v-if="stats.length" class="cs-stats" data-reveal>
          <li v-for="stat in stats" :key="stat.label">
            <b><span :data-count="stat.value">{{ stat.value }}</span>{{ stat.suffix }}</b>
            {{ stat.label }}
          </li>
        </ul>

        <div class="cs-body">
          <div class="cs-main">
            <section v-if="study.overview?.length" data-reveal>
              <h2>{{ fr ? 'Aperçu du projet' : 'Project overview' }}</h2>
              <p v-for="(para, i) in study.overview" :key="i">{{ para }}</p>
            </section>
            <section data-reveal>
              <h2>{{ fr ? 'Points techniques clés' : 'Technical highlights' }}</h2>
              <ul>
                <li v-for="item in study.highlights" :key="item">{{ item }}</li>
              </ul>
            </section>
            <section data-reveal>
              <h2>{{ fr ? 'Livrables' : 'Deliverables' }}</h2>
              <ul>
                <li v-for="item in study.deliverables" :key="item">{{ item }}</li>
              </ul>
            </section>
          </div>

          <aside v-if="study.facts?.length" class="cs-facts" aria-labelledby="cs-facts-heading" data-reveal>
            <h2 id="cs-facts-heading">{{ fr ? 'Faits clés' : 'Key facts' }}</h2>
            <dl>
              <div v-for="fact in study.facts" :key="fact.label">
                <dt>{{ fact.label }}</dt>
                <dd>
                  <span v-if="isAward(fact.label)" class="cs-winner">
                    <svg class="cs-winner-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                      <path d="M4 22h16" />
                      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                    </svg>
                    <span>{{ fact.value }}</span>
                  </span>
                  <a v-else-if="factHref(fact.value)" :href="factHref(fact.value)" target="_blank" rel="noopener noreferrer">{{ fact.value }}</a>
                  <template v-else>{{ fact.value }}</template>
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <section class="cs-related" aria-labelledby="cs-related-heading">
          <h2 id="cs-related-heading">{{ fr ? 'Autres réalisations & services' : 'Related work & services' }}</h2>
          <div class="cs-related-grid">
            <article v-for="rel in relatedProjects" :key="rel.slug" class="cs-rel" data-reveal>
              <NuxtLink :to="`${base}/work/${rel.slug}`" class="cs-rel-cover" :aria-label="`${rel.name} — ${fr ? 'Lire l’étude de cas' : 'Read case study'}`" />
              <div class="cs-rel-head">
                <span>{{ rel.name }}</span>
                <span v-if="rel.liveUrl || rel.repoUrl" class="cs-rel-actions">
                  <ProjectActionLinks :live-url="rel.liveUrl" :repo-url="rel.repoUrl" :project-name="rel.name" :locale="locale" variant="icon" />
                </span>
              </div>
              <TechStackBadges :stack="rel.techStack" compact :aria-label="fr ? 'Technologies utilisées' : 'Technology stack'" />
            </article>
          </div>
          <div class="cs-links">
            <NuxtLink :to="`${base}/services`">{{ fr ? 'Services Full-Stack, IA & DevOps' : 'Full-Stack, AI & DevOps services' }}</NuxtLink>
            <NuxtLink :to="`${base}/about`">{{ fr ? 'À propos d’Abhay Jadhav' : 'About Abhay Jadhav' }}</NuxtLink>
            <NuxtLink :to="`${base}/audit`">{{ fr ? 'Demander un audit web gratuit' : 'Request a free web audit' }}</NuxtLink>
          </div>
        </section>
      </article>
      <SiteFooter :locale="locale" />
    </main>

    <SiteDock :locale="locale" active-tab="works" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, type Component } from 'vue'
import InterviewPreview from '~/components/case/InterviewPreview.vue'
import KisanPreview from '~/components/case/KisanPreview.vue'
import PhotoPreview from '~/components/case/PhotoPreview.vue'
import SsnlcPreview from '~/components/case/SsnlcPreview.vue'
import VpsArchitecture3D from '~/components/three/cases/VpsArchitecture3D.vue'
import { useScrollReveal } from '~/composables/useScrollReveal'
import { CASE_STUDIES } from '~/data/home'
import type { Locale } from '~/data/types'
import { getLocalizedProject } from '~/data/work'

const props = defineProps<{ locale: Locale; slug: string }>()

const fr = computed(() => props.locale === 'fr')
const base = computed(() => (fr.value ? '/fr' : ''))
const study = computed(() => getLocalizedProject(props.slug, props.locale))
const relatedProjects = computed(() => study.value.relatedSlugs.map((s) => getLocalizedProject(s, props.locale)))

const PREVIEWS: Record<string, Component> = {
  ssnlc: SsnlcPreview,
  interviewiq: InterviewPreview,
  kisanpool: KisanPreview,
  photostudio: PhotoPreview,
}
const preview = computed(() => PREVIEWS[study.value.slug])
const isVps = computed(() => study.value.slug === 'vps-infra')

const KIND: Record<string, [string, string]> = {
  ssnlc: ['CLIENT', 'CLIENT'],
  interviewiq: ['AI INTEGRATION', 'INTÉGRATION IA'],
  kisanpool: ['HACKATHON WINNER', 'LAURÉAT HACKATHON'],
  photostudio: ['CLIENT', 'CLIENT'],
  'vps-infra': ['DEVOPS', 'DEVOPS'],
}
const eyebrow = computed(() => {
  const number = Object.keys(CASE_STUDIES).indexOf(study.value.slug) + 1
  return `${fr.value ? 'ÉTUDE DE CAS' : 'CASE STUDY'} · ${String(number).padStart(2, '0')} · ${KIND[study.value.slug]?.[fr.value ? 1 : 0] ?? ''}`
})

// "SSNLC.IN: SSNLC Law College" renders as a short headline plus a chip.
const nameParts = computed(() => study.value.name.split(/\s*:\s+/))
const title = computed(() => nameParts.value[0])
const alias = computed(() => nameParts.value[1])

// Counts taken from the KisanPool facts and highlights, not performance claims.
const stats = computed(() => {
  if (study.value.slug !== 'kisanpool') return []
  return [
    { value: 60, suffix: '/40', label: fr.value ? 'partage du coût du trajet' : 'trip cost split' },
    { value: 2, suffix: '', label: fr.value ? 'rôles dans une seule app Expo' : 'user roles in one Expo app' },
    { value: 5, suffix: '', label: fr.value ? 'services tiers intégrés' : 'third-party integrations' },
  ]
})

const host = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')
const factHref = (value: string) => (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(value) ? `https://${value}` : undefined)
const isAward = (label: string) => study.value.slug === 'kisanpool' && (label === 'Award' || label === 'Distinction')

const rootRef = ref<HTMLElement | null>(null)
useScrollReveal(rootRef)
</script>

<style scoped>
.cs-crumb { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 16px; padding-top: 16px; font-size: 14px; }
.cs-crumb a { display: inline-flex; align-items: center; min-height: 44px; color: var(--color-accent); text-decoration: none; transition: color var(--duration-quick) var(--ease-out); }
.cs-crumb span { font: 12px var(--font-geist-mono); color: var(--color-text-dim); }
.cs-head { min-width: 0; padding: clamp(24px, 5vw, 56px) 0 32px; }
.cs-eyebrow { margin: 0 0 14px; color: var(--color-accent); font: 12px var(--font-geist-mono); letter-spacing: 0.14em; }
.cs-title { margin: 0; color: var(--color-text-primary); font-family: var(--font-display); font-size: clamp(34px, 6vw, 60px); line-height: 1.06; letter-spacing: -0.03em; overflow-wrap: anywhere; }
.cs-alias { display: inline-block; margin: 14px 0 0; padding: 4px 12px; border: var(--hairline); border-radius: 999px; font-size: 13px; color: var(--color-text-secondary); }
.cs-role { margin: 14px 0 0; color: var(--color-text-soft); font-size: 17px; }
.cs-summary { max-width: 62ch; margin: 10px 0 20px; line-height: 1.65; }
.cs-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px; }
.cs-top.is-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; gap: 24px; }
.cs-hero { overflow: hidden; border: 1px solid var(--color-border-accent); border-radius: var(--radius); background: var(--color-surface); box-shadow: var(--bevel); }
.cs-hero-vps { height: 420px; }
.cs-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin: 20px 0 0; padding: 0; list-style: none; font-size: 13px; }
.cs-stats li { padding: 16px; border: var(--hairline); border-radius: var(--radius-sm); background: var(--color-surface-card); box-shadow: var(--bevel); }
.cs-stats b { display: block; color: var(--color-text-primary); font: 600 28px var(--font-display); font-variant-numeric: tabular-nums; }
.cs-body { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 360px); align-items: start; gap: 40px; padding: 48px 0; }
.cs-main section + section { margin-top: 36px; }
.cs-main h2::after { content: ""; display: block; width: 32px; height: 2px; margin-top: 8px; background: var(--color-accent); }
.cs-main h2 { margin: 0 0 14px; color: var(--color-text-primary); font-size: 20px; }
.cs-main p { max-width: 66ch; margin: 0 0 14px; line-height: 1.75; }
.cs-main ul { margin: 0; padding-left: 18px; line-height: 1.8; }
.cs-main li::marker { color: var(--color-accent); }
.cs-facts { position: sticky; top: 84px; padding: 22px; border: var(--hairline); border-radius: var(--radius-sm); background: var(--color-surface-card); box-shadow: var(--bevel); font: 12.5px/1.6 var(--font-geist-mono); }
.cs-facts h2 { margin: 0 0 8px; color: var(--color-text-primary); font: 600 14px var(--font-geist-mono); }
.cs-facts dl { margin: 0; }
.cs-facts dl div { display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 12px; padding: 10px 0; border-top: var(--hairline); }
.cs-facts dt { color: var(--color-text-dim); }
.cs-facts dd { margin: 0; text-align: right; color: var(--color-text-primary); overflow-wrap: anywhere; }
.cs-facts a { display: inline-block; padding-block: 4px; color: var(--color-accent); text-underline-offset: 3px; }
.cs-winner { display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border: 1px solid var(--color-status-success-border); border-radius: 6px; background: var(--color-status-success-bg); color: var(--color-status-success); text-align: left; }
.cs-winner-icon { flex: none; }
.cs-related { padding-top: 40px; border-top: var(--hairline); }
.cs-related > h2 { margin: 0 0 16px; font-size: 15px; }
.cs-related-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 12px; }
.cs-rel { position: relative; min-width: 0; padding: 16px; border: var(--hairline); border-radius: var(--radius); background: var(--color-surface-card); box-shadow: var(--bevel); transition: border-color var(--duration-quick) var(--ease-out), box-shadow var(--duration-quick) var(--ease-out), transform var(--duration-press) var(--ease-out); }
.cs-rel:has(.cs-rel-cover:focus-visible) { border-color: var(--color-accent); }
.cs-rel:active { transform: scale(0.985); }
.cs-rel-cover { position: absolute; inset: 0; border-radius: inherit; }
.cs-rel-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 12px; color: var(--color-text-primary); }
.cs-rel-actions { position: relative; z-index: 1; }
.cs-links { display: flex; flex-wrap: wrap; gap: 0 24px; margin-top: 16px; }
.cs-links a { display: inline-flex; align-items: center; min-height: 44px; color: var(--color-text-primary); font-size: 14px; text-underline-offset: 4px; transition: color var(--duration-quick) var(--ease-out); }
@media (hover: hover) and (pointer: fine) {
  .cs-crumb a:hover,
  .cs-links a:hover { color: var(--color-accent); }
  .cs-rel:hover { border-color: var(--color-border-hover); box-shadow: var(--bevel), 0 12px 32px var(--color-shadow-light); }
}
/* InterviewIQ reads as a centred product reveal. */
.cs-interviewiq .cs-head { display: flex; flex-direction: column; align-items: center; text-align: center; }
.cs-interviewiq .cs-stack :deep(.ts-list), .cs-interviewiq .cs-actions { justify-content: center; }
.cs-kisanpool { position: relative; isolation: isolate; }
.cs-kisanpool::before { content: ""; position: absolute; z-index: -1; inset: 0 0 auto; height: 560px; background-image: linear-gradient(var(--color-border-glass-faint) 1px, transparent 1px), linear-gradient(90deg, var(--color-border-glass-faint) 1px, transparent 1px); background-size: 48px 48px; -webkit-mask-image: linear-gradient(#000 40%, transparent); mask-image: linear-gradient(#000 40%, transparent); }
/* Ordered entry for above-the-fold header & hero; below-the-fold sections use scroll reveal. */
@media (prefers-reduced-motion: no-preference) {
  .cs-crumb, .cs-head > *, .cs-hero { animation: cs-enter var(--duration-enter) var(--ease-smooth-out) var(--cs-delay, 0ms) backwards; }
  .cs-eyebrow { --cs-delay: 30ms; }
  .cs-title { --cs-delay: 60ms; }
  .cs-alias, .cs-role, .cs-summary { --cs-delay: 90ms; }
  .cs-stack, .cs-actions { --cs-delay: 120ms; }
  .cs-hero { --cs-delay: 150ms; }
}
@keyframes cs-enter { from { opacity: 0; transform: translate3d(0, 8px, 0); } }
@media (prefers-reduced-motion: reduce) {
  .cs-rel { transition: border-color var(--duration-quick) var(--ease-out); }
  .cs-rel:active { transform: none; }
}
@media (max-width: 860px) {
  .cs-top.is-split, .cs-body { grid-template-columns: minmax(0, 1fr); }
  .cs-facts { position: static; }
  .cs-hero-vps { height: 300px; }
}
@media (max-width: 480px) { .cs-stats { grid-template-columns: minmax(0, 1fr); } }
</style>
