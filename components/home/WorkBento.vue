<template>
  <section id="works" class="work" aria-labelledby="home-work">
    <div class="section-head">
      <h2 id="home-work" class="micro"><span aria-hidden="true">01 / </span>{{ copy.selected }}</h2>
      <NuxtLink :to="`${base}/work`" class="more">{{ copy.all }} →</NuxtLink>
    </div>
    <ul class="bento grid">
      <li v-for="(p, i) in projects" :key="p.slug" class="tile card" :class="`is-${i}`" data-bento>
        <div class="media">
          <img
            :src="getArtworkPath(p.artwork, '16 / 9')"
            alt=""
            width="800"
            height="450"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div class="body">
          <p class="micro">{{ p.year }}</p>
          <h3>
            <NuxtLink :to="`${base}/work/${p.slug}`" class="link">{{ p.name }}</NuxtLink>
          </h3>
          <p class="summary">{{ p.summary }}</p>
          <ul class="tags" :aria-label="locale === 'fr' ? 'Technologies' : 'Stack'">
            <li v-for="t in p.techStack.slice(0, 4)" :key="t">{{ t }}</li>
          </ul>
        </div>
        <span class="arrow" aria-hidden="true">↗</span>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { WORK_ORDER, bentoCopy } from '~/data/homeBento'
import type { Locale } from '~/data/types'
import { getLocalizedProject } from '~/data/work'
import { getArtworkPath } from '~/utils/artworkRef'

const props = defineProps<{ locale: Locale }>()
const base = computed(() => (props.locale === 'fr' ? '/fr' : ''))
const copy = computed(() => bentoCopy(props.locale))
const projects = computed(() => WORK_ORDER.map((slug) => getLocalizedProject(slug, props.locale)))
</script>

<style scoped>
.work { padding-top: 64px; scroll-margin-top: 64px; }
h2 { margin: 0; }
.grid { margin: 0; padding: 0; list-style: none; }

/* 8 + 4 on the first row (two tall), then 4 + 4 + 4. */
.card { display: flex; flex-direction: column; grid-column: span 4; }
.card.is-0 { grid-column: span 7; }
.card.is-1 { grid-column: span 5; }

.media { overflow: hidden; aspect-ratio: 16 / 9; border-bottom: 1px solid var(--border-subtle); background: var(--bg-surface-2); }
.media img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s var(--ease-smooth-out); }

.body { display: flex; flex: 1; flex-direction: column; align-items: flex-start; padding: var(--tile-pad); }
h3 { margin: 12px 48px 0 0; font-family: var(--font-display); font-size: 20px; line-height: 1.12; letter-spacing: -0.02em; color: var(--text-primary); }
.is-0 h3 { font-size: clamp(24px, 2.6vw, 32px); }
.link { color: inherit; text-decoration: none; }
/* The title link covers the whole card, so the focus ring follows the card too. */
.link::after { content: ""; position: absolute; inset: 0; border-radius: var(--tile-radius); }
.card .link:focus-visible { outline: none; }
.link:focus-visible::after { outline: 2px solid var(--accent-primary); outline-offset: -2px; }

.summary { max-width: 62ch; margin: 12px 0 20px; font-size: 15px; line-height: 1.55; }
.tags { display: flex; flex-wrap: wrap; gap: 6px; margin: auto 0 0; padding: 0; list-style: none; }
.tags li { padding: 4px 10px; border-radius: 999px; background: var(--bg-surface-2); font: 11px var(--font-geist-mono); color: var(--text-secondary); }

.arrow { position: absolute; top: calc(16px); right: 16px; display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: rgba(0, 0, 0, 0.66); color: var(--text-primary); pointer-events: none; transition: transform 0.24s var(--ease-smooth-out), color 0.18s var(--ease-out); }

.card:active { transform: scale(0.995); }

@media (hover: hover) and (pointer: fine) {
  .card:hover .media img { transform: scale(1.03); }
  .card:hover .arrow { color: var(--accent-primary); transform: translate(3px, -3px); }
}

@media (max-width: 960px) {
  .card, .card.is-1 { grid-column: span 6; }
  .card.is-0 { grid-column: 1 / -1; }
}

@media (max-width: 700px) {
  .work { padding-top: 48px; }
  .card, .card.is-0, .card.is-1 { grid-column: 1 / -1; }
}

@media (prefers-reduced-motion: reduce) {
  .media img, .arrow { transition: none; }
  .card:hover .media img, .card:hover .arrow, .card:active { transform: none; }
}
</style>
