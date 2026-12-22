<!-- Featured-first project grid, shared by Home and /work. -->
<template>
  <div class="pc-grid">
    <article
      v-for="(p, i) in projects"
      :key="p.slug"
      class="pc surface"
      :class="{ 'is-featured t-beam': i === 0 }"
    >
      <div class="pc-body">
        <p class="mono pc-meta">{{ p.year }} · {{ p.tags }}</p>
        <component :is="heading" class="pc-title">
          <NuxtLink :to="`${base}/work/${p.slug}`" class="pc-link">{{ p.name }}</NuxtLink>
        </component>
        <p class="pc-summary">{{ p.summary }}</p>
        <TechStackBadges :stack="p.techStack" compact />
        <div v-if="p.liveUrl || p.repoUrl" class="pc-actions">
          <ProjectActionLinks
            :live-url="p.liveUrl"
            :repo-url="p.repoUrl"
            :project-name="p.name"
            :locale="locale"
            variant="pill"
          />
        </div>
      </div>
      <div class="pc-media">
        <ProjectPreview :slug="p.slug" />
      </div>
    </article>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Locale } from '~/data/types'
import { getAllLocalizedProjects } from '~/data/work'

const props = withDefaults(defineProps<{ locale: Locale; heading?: 'h2' | 'h3' }>(), { heading: 'h2' })
const projects = computed(() => getAllLocalizedProjects(props.locale))
const base = computed(() => (props.locale === 'fr' ? '/fr' : ''))
</script>

<style scoped>
.pc-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.pc {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
}

.pc.is-featured {
  grid-column: span 2;
}

.pc-body {
  padding: 24px;
}

.pc-meta {
  margin: 0 0 12px;
}

.pc-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}

.is-featured .pc-title {
  font-size: clamp(24px, 3vw, 34px);
}

.pc-link {
  color: inherit;
  text-decoration: none;
}

/* The title link covers the whole card; action links sit above it. */
.pc-link::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
}

.pc {
  position: relative;
  transition: border-color var(--duration-quick) var(--ease-out), transform var(--duration-fast) var(--ease-out);
}

.pc-summary {
  margin: 12px 0 16px;
  font-size: 14px;
  line-height: 1.6;
}

.pc-actions {
  position: relative;
  z-index: 1;
  width: fit-content;
  margin-top: 16px;
}

.pc-media {
  display: flex;
  align-items: flex-end;
  padding: 16px 24px 0;
}

@media (hover: hover) and (pointer: fine) {
  .pc:hover {
    border-color: var(--color-border-glass-mid);
    transform: translateY(-2px);
  }
}

/* Tablet: two columns, featured card spans both. Mobile: one column. */
@media (max-width: 1000px) {
  .pc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .pc.is-featured { grid-column: 1 / -1; }
}

@media (max-width: 640px) {
  .pc-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>

<style>
@media (prefers-reduced-motion: reduce) {
  .pc { transition: border-color var(--duration-quick) ease !important; transform: none !important; }
}
</style>
