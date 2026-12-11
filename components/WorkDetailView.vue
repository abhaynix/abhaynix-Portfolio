<template>
  <div ref="rootRef" class="app-root">
    <main class="wd-page">
      <nav class="wd-top" aria-label="Breadcrumb">
        <NuxtLink :to="locale === 'fr' ? '/fr/work' : '/work'" class="wd-link">
          {{ locale === 'fr' ? '← Projets' : '← Projects' }}
        </NuxtLink>
        <div class="wd-langs">
          <NuxtLink :to="`/work/${study.slug}`" class="wd-link" :class="{ 'is-active': locale === 'en' }" lang="en">EN</NuxtLink>
          <span aria-hidden="true">/</span>
          <NuxtLink :to="`/fr/work/${study.slug}`" class="wd-link" :class="{ 'is-active': locale === 'fr' }" lang="fr">FR</NuxtLink>
        </div>
      </nav>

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
              {{ locale === 'fr' ? 'Ouvrir dans la mosaïque' : 'Open in mosaic view' }}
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
.wd-page {
  background: var(--color-bg);
  color: var(--color-text-secondary);
  min-height: 100dvh;
  padding: 96px 20px 148px;
  position: relative;
}

.wd-top {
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

.wd-langs {
  display: flex;
  align-items: center;
  gap: 6px;
}

.wd-link {
  min-width: 44px;
  min-height: 44px;
  display: inline-grid;
  place-items: center;
  color: var(--color-text-dim);
  text-decoration: none;
}

.wd-link.is-active,
.wd-link:hover {
  color: var(--color-text-primary);
}

.wd-article {
  max-width: 720px;
  margin: 0 auto;
}

.wd-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 10px;
  font-size: 13.5px;
  color: var(--color-text-dim);
  margin-bottom: 14px;
}

.wd-title {
  margin: 0 0 8px;
  font-size: clamp(28px, 4.2vw, 40px);
  font-weight: 600;
  letter-spacing: -0.03em;
  color: var(--color-text-primary);
  line-height: 1.15;
}

.wd-role {
  margin: 0 0 18px;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--color-accent);
}

.wd-summary {
  margin: 0 0 22px;
  max-width: 62ch;
  font-size: 17px;
  line-height: 1.65;
  text-wrap: pretty;
  color: var(--color-text-body);
}

.wd-stack {
  margin-bottom: 24px;
}

.wd-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.wd-btn-primary {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 18px;
  border-radius: 999px;
  background: var(--color-accent);
  color: #090c10;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
}

.wd-btn-secondary {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid var(--color-border-glass-strong);
  color: var(--color-text-primary);
  font-size: 14px;
  text-decoration: none;
}

.wd-media {
  margin: 32px 0;
}

.wd-media img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 12px;
  border: 1px solid var(--color-border-glass-strong);
  display: block;
}

.wd-caption {
  margin-top: 10px;
  font-size: 13px;
  color: var(--color-text-dim);
}

.wd-overview,
.wd-facts {
  padding: 28px 0 0;
  border-top: 1px solid var(--color-border-soft);
}
.wd-overview h2,
.wd-facts h2 {
  margin: 0 0 14px;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.3;
  color: var(--color-text-primary);
}
.wd-overview p {
  margin: 0 0 14px;
  max-width: 68ch;
  font-size: 15px;
  line-height: 1.7;
  color: var(--color-text-body);
  text-wrap: pretty;
}
.wd-facts {
  margin-bottom: 28px;
}
.wd-facts dl {
  margin: 0;
}
.wd-fact {
  display: grid;
  grid-template-columns: minmax(110px, 160px) minmax(0, 1fr);
  gap: 16px;
  padding: 10px 0;
  border-bottom: 1px solid var(--color-border-soft);
  font-size: 14px;
  line-height: 1.55;
}
.wd-fact dt {
  color: var(--color-text-muted);
}
.wd-fact dd {
  margin: 0;
  color: var(--color-text-primary);
}
@media (width <= 560px) {
  .wd-fact {
    grid-template-columns: 1fr;
    gap: 2px;
  }
}
.wd-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  padding: 28px 0;
  border-top: 1px solid var(--color-border-soft);
  border-bottom: 1px solid var(--color-border-soft);
}

.wd-block h2,
.wd-related h2 {
  margin: 0 0 14px;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.3;
  color: var(--color-text-primary);
}

.wd-block ul {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--color-text-muted);
}

.wd-related {
  margin-top: 36px;
}

.wd-related-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 20px;
}

.wd-rel-card {
  position: relative;
  overflow: hidden;
  padding: 16px;
  border-radius: 10px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-surface);
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition:
    border-color 0.2s ease-out,
    transform 0.24s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.24s cubic-bezier(0.16, 1, 0.3, 1);
}

.wd-rel-card::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  opacity: 0;
  background: radial-gradient(
    220px circle at var(--card-mx, 50%) var(--card-my, 50%),
    rgba(207, 234, 255, 0.12),
    transparent 68%
  );
  transition: opacity 0.22s ease-out;
}

@media (hover: hover) and (pointer: fine) {
  .wd-rel-card:hover {
    border-color: var(--color-phosphor-40);
    background: var(--color-surface-card);
    transform: translate3d(0, -3px, 0);
    box-shadow: inset 0 1px 0 rgba(207, 234, 255, 0.1);
  }
  .wd-rel-card:hover::after {
    opacity: 1;
  }
  .wd-rel-card:hover .wd-rel-name {
    color: var(--color-accent);
  }
}

.wd-rel-card:active {
  transform: translate3d(0, -1px, 0) scale(0.992);
}

.wd-rel-cover {
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
}

.wd-rel-cover:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}

.wd-rel-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.wd-rel-actions {
  position: relative;
  z-index: 3;
  flex-shrink: 0;
}

.wd-rel-name {
  font-size: 15px;
  font-weight: 500;
  color: var(--color-text-primary);
  transition: color 0.18s ease-out;
}

.wd-rel-tags {
  font-family: var(--font-geist-mono);
  font-size: 11px;
  color: var(--color-text-dim);
}

.wd-internal-links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
}

.wd-inline-link {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  font-size: 14.5px;
  color: var(--color-accent);
}

.wd-inline-link {
  text-decoration: underline;
  text-decoration-color: var(--color-phosphor-30);
  text-underline-offset: 4px;
  transition: text-decoration-color 0.18s ease-out;
}

.wd-inline-link:hover {
  text-decoration-color: var(--color-accent);
}

.wd-inline-link:focus-visible,
.wd-link:focus-visible,
.wd-btn-secondary:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
  border-radius: 4px;
}

@media (width <= 640px) {
  .wd-page {
    padding: 72px 16px 140px;
  }
  .wd-grid,
  .wd-related-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wd-rel-card,
  .wd-rel-card::after,
  .wd-rel-name {
    transition: border-color 0.2s ease-out, color 0.2s ease-out, opacity 0.2s ease-out !important;
    transform: none !important;
  }
}
</style>
