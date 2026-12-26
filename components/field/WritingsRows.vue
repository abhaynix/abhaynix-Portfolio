<template>
  <div ref="root" class="app-root">
    <SiteHeader :locale="locale" />
    <main class="page">
      <header class="wn-head">
        <p class="wn-eyebrow">{{ fr ? 'CARNET' : 'FIELD NOTES' }} · {{ String(list.length).padStart(2, '0') }}</p>
        <h1 class="display">{{ fr ? 'Notes sur l’ingénierie, l’IA & les systèmes en production.' : 'Notes on engineering, AI & production systems.' }}</h1>
      </header>
      <div class="wn-glow" aria-hidden="true" />
      <ul class="wn-list">
        <li v-for="item in list" :key="item.slug" class="wn-item">
          <NuxtLink :to="`${fr ? '/fr' : ''}/writings/${item.slug}`" class="wn-row">
            <span class="wn-meta">
              <time :datetime="item.published">{{ formatDate(item.published, locale) }}</time>
              <span v-if="item.modified !== item.published">· {{ fr ? 'Mis à jour le' : 'Updated' }} {{ formatDate(item.modified, locale) }}</span>
              <span v-for="tag in ARTICLE_TAGS[item.slug]" :key="tag" class="wn-tag">{{ tag }}</span>
            </span>
            <h2 class="wn-title">{{ item.title }}</h2>
            <span class="wn-text">{{ item.summary }}</span>
            <span class="wn-arrow" aria-hidden="true">→</span>
          </NuxtLink>
        </li>
      </ul>
      <SiteFooter :locale="locale" />
    </main>
    <SiteDock :locale="locale" active-tab="notes" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useGsapContext } from '~/composables/useScrollReveal'
import type { Locale } from '~/data/types'
import { getWritings } from '~/data/writings'
import { ARTICLE_TAGS, formatDate } from '~/utils/fieldNotes'
import { MOTION } from '~/utils/motion'

const props = defineProps<{ locale: Locale }>()
const fr = computed(() => props.locale === 'fr')
const list = computed(() => Object.values(getWritings(props.locale)))
const root = ref<HTMLElement | null>(null)

useGsapContext(root, ({ gsap }) => {
  gsap.from('.wn-item', {
    opacity: 0,
    y: 8,
    duration: 0.24,
    stagger: 0.04,
    ease: MOTION.ease,
    clearProps: 'opacity,transform',
  })
  gsap.from('.wn-glow', {
    opacity: 0,
    scaleX: 0.65,
    duration: 0.26,
    ease: MOTION.ease,
    clearProps: 'opacity,transform',
  })
})
</script>

<style scoped>
.wn-head { padding: clamp(40px, 9vw, 96px) 0 clamp(28px, 5vw, 48px); }
.wn-eyebrow { margin: 0 0 14px; color: var(--color-accent); font: 12px var(--font-geist-mono); letter-spacing: 0.14em; }
.wn-glow { height: 1px; background: linear-gradient(90deg, transparent, var(--color-accent), transparent); box-shadow: var(--glow-shadow); }
.wn-list { margin: 0; padding: 0; list-style: none; }
.wn-item { border-bottom: var(--hairline); }
.wn-row { position: relative; display: block; padding: 32px 48px 32px 0; color: inherit; text-decoration: none; transition: transform var(--duration-press) var(--ease-out); }
.wn-row:active { transform: scale(0.992); }
.wn-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font: 12px var(--font-geist-mono); color: var(--color-text-dim); }
.wn-tag { padding: 2px 10px; border: 1px solid var(--color-phosphor-outline); border-radius: 999px; color: var(--color-accent); }
.wn-title { margin: 14px 0 8px; color: var(--color-text-primary); font: 600 clamp(21px, 3vw, 30px)/1.2 var(--font-display); letter-spacing: -0.02em; transition: color var(--duration-quick) var(--ease-out); }
.wn-text { display: block; max-width: 72ch; font-size: 15px; line-height: 1.65; }
.wn-arrow { position: absolute; top: 50%; right: 8px; color: var(--color-accent); font-size: 22px; transform: translate3d(0, -50%, 0); transition: transform var(--duration-fast) var(--ease-smooth-out); }
.wn-row:focus-visible .wn-title { color: var(--color-accent); }
.wn-row:focus-visible .wn-arrow { transform: translate3d(6px, -50%, 0); }
@media (hover: hover) and (pointer: fine) {
  .wn-row:hover .wn-arrow { transform: translate3d(6px, -50%, 0); }
  .wn-row:hover .wn-title { color: var(--color-accent); }
}
@media (prefers-reduced-motion: reduce) {
  .wn-row,
  .wn-arrow { transition: none; }
  .wn-row:active { transform: none; }
  .wn-arrow,
  .wn-row:focus-visible .wn-arrow { transform: translate3d(0, -50%, 0); }
}
</style>
