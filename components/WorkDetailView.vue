<template>
  <div ref="rootRef" class="app-root">
    <SiteHeader :locale="locale" />
    <main class="page">

      <article class="wd-article">
        <header class="wd-head">
          <div class="wd-meta">
            <span>{{ study.tags }}</span>
            <span aria-hidden="true">·</span>
            <span>{{ study.year }}</span>
          </div>
          <h1 class="wd-title">{{ study.name }}</h1>
          <p class="wd-role">{{ study.roleLabel }}</p>
          <p class="wd-summary">{{ study.summary }}</p>
          <TechStackBadges
            :stack="study.techStack"
            class="wd-stack"
            :aria-label="locale === 'fr' ? 'Technologies utilisées' : 'Technology stack'"
          />

          <div class="wd-actions">
            <ProjectActionLinks
              :live-url="study.liveUrl"
              :repo-url="study.repoUrl"
              :project-name="study.name"
              :locale="locale"
              variant="pill"
            />
            <NuxtLink :to="locale === 'fr' ? `/fr?work=${study.slug}` : `/?work=${study.slug}`" class="wd-btn-secondary">
              {{ locale === 'fr' ? 'Aperçu rapide' : 'Quick view' }}
            </NuxtLink>
          </div>
        </header>

        <figure class="wd-media">
          <img
            :src="getArtworkPath(study.artwork, '16 / 9')"
            :alt="`${study.name} — ${study.stackLabel}`"
            width="800"
            height="450"
            decoding="async"
          />
          <figcaption class="wd-caption">{{ study.stackLabel }}</figcaption>
        </figure>

        <section v-if="study.overview?.length" class="wd-overview" aria-labelledby="wd-overview-heading">
          <h2 id="wd-overview-heading">
            {{ locale === 'fr' ? 'Aperçu du projet' : 'Project overview' }}
          </h2>
          <p v-for="(para, idx) in study.overview" :key="`ov-${idx}`">{{ para }}</p>
        </section>

        <section v-if="study.facts?.length" class="wd-facts" aria-labelledby="wd-facts-heading">
          <h2 id="wd-facts-heading">
            {{ locale === 'fr' ? 'Faits clés' : 'Key facts' }}
          </h2>
          <dl>
            <div v-for="fact in study.facts" :key="fact.label" class="wd-fact">
              <dt>{{ fact.label }}</dt>
              <dd>{{ fact.value }}</dd>
            </div>
          </dl>
        </section>

        <section class="wd-grid">
          <div class="wd-block">
            <h2>{{ locale === 'fr' ? 'Livrables' : 'Deliverables' }}</h2>
            <ul>
              <li v-for="item in study.deliverables" :key="item">{{ item }}</li>
            </ul>
          </div>

          <div class="wd-block">
            <h2>{{ locale === 'fr' ? 'Points techniques clés' : 'Technical highlights' }}</h2>
            <ul>
              <li v-for="item in study.highlights" :key="item">{{ item }}</li>
            </ul>
          </div>
        </section>

        <section class="wd-related" aria-labelledby="wd-related-heading">
          <h2 id="wd-related-heading">
            {{ locale === 'fr' ? 'Autres réalisations & services' : 'Related work & services' }}
          </h2>
          <div class="wd-related-grid">
            <article
              v-for="rel in relatedProjects"
              :key="rel.slug"
              class="wd-rel-card"
            >
              <NuxtLink
                :to="locale === 'fr' ? `/fr/work/${rel.slug}` : `/work/${rel.slug}`"
                class="wd-rel-cover"
                :aria-label="`${rel.name} — ${locale === 'fr' ? 'Lire l’étude de cas' : 'Read case study'}`"
              />
              <div class="wd-rel-head">
                <span class="wd-rel-name">{{ rel.name }}</span>
                <div v-if="rel.liveUrl || rel.repoUrl" class="wd-rel-actions">
                  <ProjectActionLinks
                    :live-url="rel.liveUrl"
                    :repo-url="rel.repoUrl"
                    :project-name="rel.name"
                    :locale="locale"
                    variant="icon"
                  />
                </div>
              </div>
              <TechStackBadges
                :stack="rel.techStack"
                compact
                :aria-label="locale === 'fr' ? 'Technologies utilisées' : 'Technology stack'"
              />
            </article>
          </div>
          <div class="wd-internal-links">
            <NuxtLink :to="locale === 'fr' ? '/fr/services' : '/services'" class="wd-inline-link">
              {{ locale === 'fr' ? 'Services Full-Stack, IA & DevOps' : 'Full-Stack, AI & DevOps services' }}
            </NuxtLink>
            <NuxtLink :to="locale === 'fr' ? '/fr/about' : '/about'" class="wd-inline-link">
              {{ locale === 'fr' ? 'À propos d’Abhay Jadhav' : 'About Abhay Jadhav' }}
            </NuxtLink>
            <NuxtLink :to="locale === 'fr' ? '/fr/audit' : '/audit'" class="wd-inline-link">
              {{ locale === 'fr' ? 'Demander un audit web gratuit' : 'Request a free web audit' }}
            </NuxtLink>
          </div>
        </section>
      </article>
      <SiteFooter :locale="locale" />
    </main>

    <SiteDock :locale="locale" active-tab="works" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { Locale } from '~/data/types'
import { getLocalizedProject } from '~/data/work'
import { getArtworkPath } from '~/utils/artworkRef'
import { bindPointerSpotlight, createEntranceContext } from '~/utils/motion'

const props = defineProps<{
  locale: Locale
  slug: string
}>()

const study = computed(() => getLocalizedProject(props.slug, props.locale))
const relatedProjects = computed(() =>
  study.value.relatedSlugs.map((s) => getLocalizedProject(s, props.locale)),
)

const rootRef = ref<HTMLElement | null>(null)
let cleanup = () => {}
let cleanupSpotlight = () => {}

onMounted(() => {
  cleanup = createEntranceContext(rootRef.value, '.wd-head, .wd-media, .wd-grid, .wd-rel-card', {
    y: 14,
    scale: 0.988,
    duration: 0.5,
    stagger: 0.055,
  })
  cleanupSpotlight = bindPointerSpotlight(rootRef.value, '.wd-rel-card')
})

onBeforeUnmount(() => {
  cleanup()
  cleanupSpotlight()
})
</script>

<style scoped>
.wd-head { padding: clamp(40px, 8vw, 88px) 0 40px; }
.wd-meta { display: flex; flex-wrap: wrap; gap: 8px; font: 12px var(--font-geist-mono); color: var(--color-text-muted); }
.wd-title { margin: 16px 0 0; font-family: var(--font-display); font-size: clamp(32px, 6vw, 60px); line-height: 1.05; letter-spacing: -0.03em; overflow-wrap: anywhere; }
.wd-role { margin: 12px 0 0; color: var(--color-accent); font-size: 14px; }
.wd-summary { max-width: 62ch; margin: 20px 0; font-size: 18px; line-height: 1.6; }
.wd-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 24px; }
.wd-btn-secondary, .wd-inline-link { display: inline-flex; align-items: center; min-height: 44px; color: var(--color-text-primary); font-size: 14px; text-underline-offset: 4px; }
.wd-media { margin: 0 0 48px; }
.wd-media img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; border: var(--hairline); border-radius: var(--radius); }
.wd-caption { margin-top: 10px; font: 12px var(--font-geist-mono); color: var(--color-text-muted); }
.wd-overview, .wd-facts, .wd-related { display: grid; grid-template-columns: 220px minmax(0, 1fr); column-gap: 32px; padding: 40px 0; border-top: var(--hairline); }
.wd-overview > h2, .wd-facts > h2, .wd-related > h2 { grid-row: span 6; margin: 0; font-size: 15px; }
.wd-overview p { grid-column: 2; max-width: 66ch; margin: 0 0 16px; line-height: 1.7; }
.wd-facts dl { margin: 0; }
.wd-fact { display: grid; grid-template-columns: 140px minmax(0, 1fr); gap: 16px; padding: 12px 0; border-bottom: var(--hairline); font-size: 14px; }
.wd-fact:first-child { padding-top: 0; }
.wd-fact dt { color: var(--color-text-muted); }
.wd-fact dd { margin: 0; color: var(--color-text-secondary); }
.wd-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; padding: 40px 0; border-top: var(--hairline); }
.wd-block { padding: 24px; border: var(--hairline); border-radius: var(--radius); background: var(--color-surface-card); }
.wd-block h2 { margin: 0 0 16px; font-size: 15px; }
.wd-block ul { margin: 0; padding-left: 18px; line-height: 1.7; font-size: 14px; }
.wd-related-grid, .wd-internal-links { grid-column: 2; }
.wd-related-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 12px; }
.wd-rel-card { position: relative; min-width: 0; padding: 16px; border: var(--hairline); border-radius: var(--radius); }
.wd-rel-cover { position: absolute; inset: 0; border-radius: inherit; }
.wd-rel-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 12px; color: var(--color-text-primary); }
.wd-rel-actions { position: relative; z-index: 1; }
.wd-internal-links { display: flex; flex-wrap: wrap; gap: 0 24px; margin-top: 16px; }
@media (max-width: 760px) {
  .wd-overview, .wd-facts, .wd-related, .wd-grid { grid-template-columns: minmax(0, 1fr); row-gap: 16px; }
  .wd-overview p, .wd-related-grid, .wd-internal-links { grid-column: 1; }
  .wd-overview > h2, .wd-facts > h2, .wd-related > h2 { grid-row: auto; }
  .wd-fact { grid-template-columns: minmax(0, 1fr); gap: 4px; }
}
</style>
