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
            <ul class="cs-pills" :aria-label="fr ? 'Technologies utilisées' : 'Technology stack'">
              <li v-for="tech in study.techStack" :key="tech">{{ tech }}</li>
            </ul>
            <div class="cs-actions">
              <a v-if="study.liveUrl" class="cs-btn is-primary" :href="study.liveUrl" target="_blank" rel="noopener noreferrer">
                {{ fr ? 'En ligne' : 'Live' }} {{ host(study.liveUrl) }} <span aria-hidden="true">↗</span>
              </a>
              <a v-if="study.repoUrl" class="cs-btn" :class="{ 'is-primary': !study.liveUrl }" :href="study.repoUrl" target="_blank" rel="noopener noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <NuxtLink :to="`${fr ? '/fr' : '/'}?work=${study.slug}`" class="cs-btn">{{ fr ? 'Aperçu rapide' : 'Quick view' }}</NuxtLink>
            </div>
          </header>

          <div v-if="isVps" class="cs-hero cs-hero-vps">
            <ClientOnly>
              <VpsArchitecture3D :locale="locale" />
            </ClientOnly>
          </div>
        </div>

        <div v-if="preview" class="cs-hero" data-reveal>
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
                  <span v-if="isAward(fact.label)" class="cs-winner">🏆 {{ fact.value }}</span>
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
.cs-crumb a { display: inline-flex; align-items: center; min-height: 44px; color: var(--color-accent, #78beff); text-decoration: none; }
.cs-crumb span { font: 12px var(--font-geist-mono); color: var(--color-text-dim, #8f8f8f); }
.cs-head { min-width: 0; padding: clamp(24px, 5vw, 56px) 0 32px; }
.cs-eyebrow { margin: 0 0 14px; color: var(--color-accent, #78beff); font: 12px var(--font-geist-mono); letter-spacing: 0.14em; }
.cs-title { margin: 0; color: var(--color-text-primary, #fafafa); font-family: var(--font-display); font-size: clamp(34px, 6vw, 60px); line-height: 1.06; letter-spacing: -0.03em; overflow-wrap: anywhere; }
.cs-alias { display: inline-block; margin: 14px 0 0; padding: 4px 12px; border: 1px solid var(--color-border-glass, #ffffff14); border-radius: 999px; font-size: 13px; }
.cs-role { margin: 14px 0 0; color: var(--color-text-soft, #d3d3d3); font-size: 17px; }
.cs-summary { max-width: 62ch; margin: 10px 0 20px; line-height: 1.65; }
.cs-pills { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; list-style: none; }
.cs-pills li { padding: 4px 12px; border: 1px solid var(--color-phosphor-outline, #78beff26); border-radius: 999px; background: #78beff0d; color: var(--color-accent, #78beff); font-size: 12.5px; }
.cs-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px; }
.cs-btn { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 18px; border: 1px solid var(--color-border-glass-mid, #ffffff24); border-radius: 10px; color: var(--color-text-primary, #fafafa); font-size: 14px; font-weight: 500; text-decoration: none; transition: transform 0.16s ease-out; }
.cs-btn.is-primary { border-color: var(--color-accent, #78beff); background: var(--color-accent, #78beff); box-shadow: var(--glow-shadow); color: #07121f; }
.cs-btn:active { transform: scale(0.97); }
@media (hover: hover) and (pointer: fine) { .cs-btn:hover { transform: translateY(-1px); } }
.cs-top.is-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; gap: 24px; }
.cs-hero { overflow: hidden; border: 1px solid var(--color-accent, #78beff); border-radius: 16px; background: #0e0e0e; box-shadow: var(--glow-shadow); }
.cs-hero-vps { height: 420px; }
.cs-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin: 20px 0 0; padding: 0; list-style: none; font-size: 13px; }
.cs-stats li { padding: 16px; border: 1px solid var(--color-border-glass, #ffffff14); border-radius: 12px; background: var(--color-surface-card, #ffffff0d); }
.cs-stats b { display: block; color: var(--color-text-primary, #fafafa); font: 600 28px var(--font-display); font-variant-numeric: tabular-nums; }
.cs-body { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 360px); align-items: start; gap: 40px; padding: 48px 0; }
.cs-main section + section { margin-top: 36px; }
.cs-main h2::after { content: ""; display: block; width: 32px; height: 2px; margin-top: 8px; background: var(--color-accent, #78beff); }
.cs-main h2 { margin: 0 0 14px; color: var(--color-text-primary, #fafafa); font-size: 20px; }
.cs-main p { max-width: 66ch; margin: 0 0 14px; line-height: 1.75; }
.cs-main ul { margin: 0; padding-left: 18px; line-height: 1.8; }
.cs-main li::marker { color: var(--color-accent, #78beff); }
.cs-facts { position: sticky; top: 24px; padding: 22px; border: 1px solid var(--color-accent, #78beff); border-radius: 14px; background: var(--color-surface-card, #ffffff0d); font: 12.5px/1.6 var(--font-geist-mono); }
.cs-facts h2 { margin: 0 0 8px; color: var(--color-text-primary, #fafafa); font: 600 14px var(--font-geist-mono); }
.cs-facts dl { margin: 0; }
.cs-facts dl div { display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 12px; padding: 10px 0; border-top: 1px solid var(--color-border-glass, #ffffff14); }
.cs-facts dt { color: var(--color-text-dim, #8f8f8f); }
.cs-facts dd { margin: 0; text-align: right; color: var(--color-text-primary, #fafafa); overflow-wrap: anywhere; }
.cs-facts a { color: var(--color-accent, #78beff); }
.cs-winner { display: inline-block; padding: 4px 8px; border: 1px solid rgb(74 222 128 / 0.4); border-radius: 6px; color: var(--color-status-success, #4ade80); }
.cs-related { padding-top: 40px; border-top: var(--hairline); }
.cs-related > h2 { margin: 0 0 16px; font-size: 15px; }
.cs-related-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 12px; }
.cs-rel { position: relative; min-width: 0; padding: 16px; border: var(--hairline); border-radius: var(--radius); }
.cs-rel-cover { position: absolute; inset: 0; border-radius: inherit; }
.cs-rel-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 12px; color: var(--color-text-primary, #fafafa); }
.cs-rel-actions { position: relative; z-index: 1; }
.cs-links { display: flex; flex-wrap: wrap; gap: 0 24px; margin-top: 16px; }
.cs-links a { display: inline-flex; align-items: center; min-height: 44px; color: var(--color-text-primary, #fafafa); font-size: 14px; }
/* InterviewIQ reads as a centred product reveal. */
.cs-interviewiq .cs-head { display: flex; flex-direction: column; align-items: center; text-align: center; }
.cs-interviewiq .cs-pills, .cs-interviewiq .cs-actions { justify-content: center; }
.cs-kisanpool { position: relative; isolation: isolate; }
.cs-kisanpool::before { content: ""; position: absolute; z-index: -1; inset: 0 0 auto; height: 560px; background-image: linear-gradient(var(--color-border-glass-faint) 1px, transparent 1px), linear-gradient(90deg, var(--color-border-glass-faint) 1px, transparent 1px); background-size: 48px 48px; -webkit-mask-image: linear-gradient(#000 40%, transparent); mask-image: linear-gradient(#000 40%, transparent); }
/* Ordered entry. `backwards` fill hands control back to the scroll reveals once done. */
@media (prefers-reduced-motion: no-preference) {
  .cs-crumb, .cs-head > *, .cs-hero, .cs-body { animation: cs-enter 0.3s cubic-bezier(0.22, 1, 0.36, 1) var(--cs-delay, 0ms) backwards; }
  .cs-eyebrow { --cs-delay: 40ms; }
  .cs-title { --cs-delay: 80ms; }
  .cs-alias, .cs-role, .cs-summary { --cs-delay: 120ms; }
  .cs-pills, .cs-actions { --cs-delay: 160ms; }
  .cs-hero { --cs-delay: 200ms; }
  .cs-body { --cs-delay: 240ms; }
}
@keyframes cs-enter { from { opacity: 0; transform: translateY(10px); } }
@media (max-width: 860px) {
  .cs-top.is-split, .cs-body { grid-template-columns: minmax(0, 1fr); }
  .cs-facts { position: static; }
  .cs-hero-vps { height: 300px; }
}
@media (max-width: 480px) { .cs-stats { grid-template-columns: minmax(0, 1fr); } }
</style>
