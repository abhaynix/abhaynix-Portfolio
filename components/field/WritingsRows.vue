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

const props = defineProps<{ locale: Locale }>()
const fr = computed(() => props.locale === 'fr')
const list = computed(() => Object.values(getWritings(props.locale)))
const root = ref<HTMLElement | null>(null)

useGsapContext(root, ({ gsap }) => {
  gsap.from('.wn-item', { opacity: 0, y: 18, duration: 0.55, stagger: 0.12, ease: 'power3.out', clearProps: 'all' })
  gsap.from('.wn-glow', { opacity: 0, scaleX: 0.2, duration: 0.9, ease: 'power2.out' })
})
</script>

<style scoped>
.wn-head { padding: clamp(40px, 9vw, 96px) 0 clamp(28px, 5vw, 48px); }
.wn-eyebrow { margin: 0 0 14px; color: var(--color-accent, #78beff); font: 12px var(--font-geist-mono); letter-spacing: 0.14em; }
.wn-glow { height: 1px; background: linear-gradient(90deg, transparent, var(--color-accent, #78beff), transparent); box-shadow: var(--glow-shadow); }
.wn-list { margin: 0; padding: 0; list-style: none; }
.wn-item { border-bottom: var(--hairline); }
.wn-row { position: relative; display: block; padding: 32px 48px 32px 0; color: inherit; text-decoration: none; }
.wn-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font: 12px var(--font-geist-mono); color: var(--color-text-dim, #8f8f8f); }
.wn-tag { padding: 2px 10px; border: 1px solid var(--color-phosphor-outline, #78beff26); border-radius: 999px; color: var(--color-accent, #78beff); }
.wn-title { margin: 14px 0 8px; color: var(--color-text-primary, #fafafa); font: 600 clamp(21px, 3vw, 30px)/1.2 var(--font-display); letter-spacing: -0.02em; transition: color 0.16s ease; }
.wn-text { display: block; max-width: 72ch; font-size: 15px; line-height: 1.65; }
.wn-arrow { position: absolute; top: 50%; right: 8px; color: var(--color-accent, #78beff); font-size: 22px; transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1); }
@media (hover: hover) and (pointer: fine) { .wn-row:hover .wn-arrow { transform: translateX(6px); } }
.wn-row:focus-visible .wn-arrow { transform: translateX(6px); }
.wn-row:hover .wn-title { color: var(--color-accent, #78beff); }
@media (prefers-reduced-motion: reduce) { .wn-arrow { transition: none; transform: none !important; } }
</style>
