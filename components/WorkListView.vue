<template>
  <div ref="rootRef" class="app-root">
    <main class="wk-page">
      <nav class="wk-top" aria-label="Breadcrumb">
        <NuxtLink :to="locale === 'fr' ? '/fr' : '/'" class="wk-link">
          {{ locale === 'fr' ? '← RETOUR' : '← BACK' }}
        </NuxtLink>
        <div class="wk-langs">
          <NuxtLink to="/work" class="wk-link" :class="{ 'is-active': locale === 'en' }" lang="en">EN</NuxtLink>
          <span aria-hidden="true">/</span>
          <NuxtLink to="/fr/work" class="wk-link" :class="{ 'is-active': locale === 'fr' }" lang="fr">FR</NuxtLink>
        </div>
      </nav>

      <div class="wk-shell">
        <header class="wk-head">
          <h1 class="wk-title">
            {{ locale === 'fr' ? 'Projets sélectionnés & études de cas' : 'Selected projects & case studies' }}
          </h1>
          <p class="wk-intro">
            {{
              locale === 'fr'
                ? 'Applications web full-stack, intégrations IA et infrastructures Linux VPS conteneurisées conçues par Abhay Jadhav.'
                : 'Production full-stack web applications, AI integrations, and containerized Linux VPS infrastructure engineered by Abhay Jadhav.'
            }}
          </p>
        </header>

        <section class="wk-grid" aria-label="Case studies">
          <article v-for="project in projects" :key="project.slug" class="wk-card">
            <NuxtLink
              :to="locale === 'fr' ? `/fr/work/${project.slug}` : `/work/${project.slug}`"
              class="wk-card-cover"
              :aria-label="`${project.name} — ${locale === 'fr' ? 'Lire l’étude de cas' : 'Read case study'}`"
            />
            <div class="wk-card-link">
              <div class="wk-card-media">
                <img
                  :src="getArtworkPath(project.artwork, '16 / 9')"
                  :alt="`${project.name} — ${project.stackLabel}`"
                  width="800"
                  height="450"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div class="wk-card-body">
                <div class="wk-card-meta">
                  <span>{{ project.tags }}</span>
                  <span>{{ project.year }}</span>
                </div>
                <h2 class="wk-card-title">{{ project.name }}</h2>
                <p class="wk-card-summary">{{ project.summary }}</p>
                <TechStackBadges
                  :stack="project.techStack"
                  :aria-label="locale === 'fr' ? 'Technologies utilisées' : 'Technology stack'"
                />
                <div class="wk-card-foot">
                  <span class="wk-card-cta">
                    {{ locale === 'fr' ? 'Lire l’étude de cas' : 'Read case study' }}
                  </span>
                  <div v-if="project.liveUrl || project.repoUrl" class="wk-card-actions">
                    <ProjectActionLinks
                      :live-url="project.liveUrl"
                      :repo-url="project.repoUrl"
                      :project-name="project.name"
                      :locale="locale"
                      variant="pill"
                    />
                  </div>
                </div>
              </div>
            </div>
          </article>
        </section>

        <footer class="wk-foot">
          <NuxtLink :to="locale === 'fr' ? '/fr/services' : '/services'" class="wk-foot-link">
            {{ locale === 'fr' ? 'Voir les services techniques' : 'Explore engineering services' }}
          </NuxtLink>
          <NuxtLink :to="locale === 'fr' ? '/fr/audit' : '/audit'" class="wk-foot-cta">
            {{ locale === 'fr' ? 'Demander un audit gratuit' : 'Request a free audit' }}
          </NuxtLink>
        </footer>
      </div>
    </main>

    <SiteDock :locale="locale" active-tab="works" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { Locale } from '~/data/types'
import { getAllLocalizedProjects } from '~/data/work'
import { getArtworkPath } from '~/utils/artworkRef'
import { bindPointerSpotlight, createEntranceContext } from '~/utils/motion'

const props = defineProps<{ locale: Locale }>()
const projects = computed(() => getAllLocalizedProjects(props.locale))
const rootRef = ref<HTMLElement | null>(null)
let cleanup = () => {}
let cleanupSpotlight = () => {}

onMounted(() => {
  cleanup = createEntranceContext(rootRef.value, '.wk-head, .wk-card', {
    y: 16,
    scale: 0.985,
    duration: 0.52,
    stagger: 0.065,
  })
  cleanupSpotlight = bindPointerSpotlight(rootRef.value, '.wk-card')
})

onBeforeUnmount(() => {
  cleanup()
  cleanupSpotlight()
})
</script>

<style scoped>
.wk-page {
  background: var(--color-bg);
  color: var(--color-text-secondary);
  min-height: 100dvh;
  padding: 96px 20px 148px;
  position: relative;
}

.wk-top {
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

.wk-langs {
  display: flex;
  align-items: center;
  gap: 6px;
}

.wk-link {
  min-width: 44px;
  min-height: 44px;
  display: inline-grid;
  place-items: center;
  color: var(--color-text-dim);
  text-decoration: none;
}

.wk-link.is-active,
.wk-link:hover {
  color: var(--color-text-primary);
}

.wk-shell {
  max-width: 820px;
  margin: 0 auto;
}

.wk-head {
  margin-bottom: 40px;
  padding-bottom: 28px;
  border-bottom: 1px solid var(--color-border-soft);
}

.wk-title {
  margin: 0 0 12px;
  font-size: clamp(28px, 4vw, 38px);
  font-weight: 600;
  letter-spacing: -0.03em;
  color: var(--color-text-primary);
  line-height: 1.15;
}

.wk-intro {
  margin: 0;
  max-width: 62ch;
  font-size: 15.5px;
  line-height: 1.65;
  color: var(--color-text-body);
}

.wk-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.wk-card {
  position: relative;
  border-radius: 14px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-surface);
  overflow: hidden;
  transition:
    border-color 0.2s ease-out,
    transform 0.24s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.24s cubic-bezier(0.16, 1, 0.3, 1);
}

.wk-card::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  border-radius: inherit;
  opacity: 0;
  background: radial-gradient(
    320px circle at var(--card-mx, 50%) var(--card-my, 50%),
    rgba(207, 234, 255, 0.12),
    transparent 68%
  );
  transition: opacity 0.22s ease-out;
}

@media (hover: hover) and (pointer: fine) {
  .wk-card:hover {
    border-color: var(--color-phosphor-40);
    background: var(--color-surface-card);
    transform: translate3d(0, -3px, 0);
    box-shadow: inset 0 1px 0 rgba(207, 234, 255, 0.12);
  }
  .wk-card:hover::after {
    opacity: 1;
  }
  .wk-card:hover .wk-card-title {
    color: var(--color-accent);
  }
  .wk-card:hover .wk-card-cta {
    transform: translateX(4px);
    color: var(--color-text-primary);
  }
}

.wk-card:active {
  transform: translate3d(0, -1px, 0) scale(0.992);
}

.wk-card-cover {
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
}

.wk-card-cover:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}

.wk-card-link {
  position: relative;
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  color: inherit;
  pointer-events: none;
}

.wk-card-foot {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 14px;
}

.wk-card-actions {
  position: relative;
  z-index: 3;
  pointer-events: auto;
}

.wk-card-media {
  overflow: hidden;
  background: #090b0f;
  border-right: 1px solid var(--color-border-soft);
}

.wk-card-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.wk-card-body {
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wk-card-meta {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
  color: var(--color-text-dim);
}

.wk-card-meta > span:last-child {
  white-space: nowrap;
  flex-shrink: 0;
}

.wk-card-title {
  margin: 0;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.25;
  color: var(--color-text-primary);
  transition: color 0.18s ease-out;
}

.wk-card-summary {
  margin: 0;
  font-size: 15px;
  line-height: 1.6;
  text-wrap: pretty;
  color: var(--color-text-muted);
}

.wk-card-cta {
  margin-top: auto;
  padding-top: 6px;
  display: inline-block;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-accent);
  text-decoration: underline;
  text-decoration-color: var(--color-phosphor-30);
  text-underline-offset: 4px;
  transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), color 0.18s ease-out;
}

.wk-foot {
  margin-top: 44px;
  padding-top: 24px;
  border-top: 1px solid var(--color-border-soft);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.wk-foot-link,
.wk-foot-cta {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  font-size: 14px;
  text-decoration: none;
}

.wk-foot-link {
  color: var(--color-text-muted);
}

.wk-foot-link:hover {
  color: var(--color-text-primary);
}

.wk-link:focus-visible,
.wk-foot-link:focus-visible,
.wk-foot-cta:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
  border-radius: 4px;
}

.wk-foot-cta {
  color: var(--color-accent);
  font-weight: 500;
}

@media (width <= 720px) {
  .wk-page {
    padding: 72px 16px 140px;
  }
  .wk-card-link {
    grid-template-columns: 1fr;
  }
  .wk-card-media {
    border-right: none;
    border-bottom: 1px solid var(--color-border-soft);
    aspect-ratio: 16 / 9;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wk-card,
  .wk-card::after,
  .wk-card-media img,
  .wk-card-title,
  .wk-card-cta {
    transition: border-color 0.2s ease-out, color 0.2s ease-out, opacity 0.2s ease-out !important;
    transform: none !important;
  }
}
</style>
