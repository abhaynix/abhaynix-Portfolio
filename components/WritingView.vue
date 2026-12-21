<template>
  <div ref="rootRef" class="app-root">
    <span class="sr-only" role="status" aria-live="polite" aria-atomic="false">
      {{ article.title }}, Abhay Jadhav
    </span>

    <SiteHeader :locale="locale" />
    <main class="page">

      <nav class="wra-toc" aria-label="Table of contents">
        <ul>
          <li v-for="sec in article.sections" :key="sec.id">
            <a
              :href="`#${sec.id}`"
              class="wra-toc-item"
              :class="{ 'is-active': activeSection === sec.id }"
              @click.prevent="jumpToSection(sec.id)"
            >
              {{ sec.label }}
            </a>
          </li>
        </ul>
      </nav>

      <article class="wra-article">
        <h1 class="wra-title">{{ article.title }}</h1>
        <div class="wra-date">
          <time :datetime="article.published">{{ formatDate(article.published) }}</time>
          <template v-if="article.modified !== article.published">
            <span aria-hidden="true"> · </span>
            {{ locale === 'fr' ? 'Mis à jour le' : 'Updated' }}
            <time :datetime="article.modified">{{ formatDate(article.modified) }}</time>
          </template>
        </div>

        <p v-if="article.summary" class="wra-summary">{{ article.summary }}</p>

        <p v-for="(p, idx) in article.intro" :key="`intro-${idx}`" class="wra-p">
          {{ p }}
        </p>

        <template v-for="sec in article.sections" :key="sec.id">
          <h2 :id="sec.id" class="wra-h2">{{ sec.heading }}</h2>

          <p
            v-for="(p, pIdx) in sec.paragraphs"
            :key="`${sec.id}-p-${pIdx}`"
            class="wra-p"
          >
            <template
              v-for="(seg, sIdx) in splitParagraphLinks(p, sec.inlineLinks)"
              :key="sIdx"
            >
              <NuxtLink v-if="seg.url" :to="seg.url" class="wra-inline-link">{{ seg.text }}</NuxtLink>
              <template v-else>{{ seg.text }}</template>
            </template>
          </p>

          <p v-if="sec.linkLine" class="wra-p">
            {{ sec.linkLine.prefix }}
            <a :href="sec.linkLine.href" class="wra-inline-link">{{ sec.linkLine.label }}</a>
          </p>

          <aside v-if="sec.quote" class="wra-quote">
            <p v-for="(ql, qIdx) in sec.quote.lines" :key="qIdx">{{ ql }}</p>
            <footer class="wra-quote-by">{{ sec.quote.author }}</footer>
          </aside>

          <figure v-if="sec.media" class="wra-media">
            <img
              class="wra-media-asset"
              :src="getArtworkPath({ variant: sec.media.variant, accent: sec.media.accent, title: sec.media.caption }, '16 / 9')"
              :alt="sec.media.caption"
              width="800"
              height="450"
              loading="lazy"
              decoding="async"
            />
          </figure>

          <p
            v-for="(p, aIdx) in sec.afterParagraphs || []"
            :key="`${sec.id}-after-${aIdx}`"
            class="wra-p"
          >
            {{ p }}
          </p>
        </template>

        <section v-if="article.references?.length" class="wra-refs" aria-labelledby="wra-refs-heading">
          <h2 id="wra-refs-heading" class="wra-h2">{{ locale === 'fr' ? 'Sources' : 'Sources' }}</h2>
          <ul>
            <li v-for="ref in article.references" :key="ref.url">
              <a :href="ref.url" class="wra-inline-link" target="_blank" rel="noopener noreferrer">{{ ref.title }}</a>
            </li>
          </ul>
        </section>
      </article>

      <nav
        class="wra-pagination"
        aria-label="Article navigation"
      >
        <NuxtLink
          v-if="article.prev"
          :to="`${locale === 'fr' ? '/fr' : ''}/writings/${article.prev.slug}`"
          class="wra-page-link is-prev"
        >
          <span class="wra-page-dir">← {{ locale === 'fr' ? 'Précédent' : 'Previous' }}</span>
          <span class="wra-page-title">{{ article.prev.title }}</span>
        </NuxtLink>
        <span v-else aria-hidden="true" />

        <NuxtLink
          v-if="article.next"
          :to="`${locale === 'fr' ? '/fr' : ''}/writings/${article.next.slug}`"
          class="wra-page-link is-next"
        >
          <span class="wra-page-dir">{{ locale === 'fr' ? 'Suivant' : 'Next' }} →</span>
          <span class="wra-page-title">{{ article.next.title }}</span>
        </NuxtLink>
      </nav>
      <SiteFooter :locale="locale" />
    </main>

    <SiteDock :locale="locale" active-tab="none" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { Locale } from '~/data/types'
import { getWritings } from '~/data/writings'
import { getArtworkPath } from '~/utils/artworkRef'
import { createEntranceContext, scrollToTarget } from '~/utils/motion'

const props = defineProps<{
  locale: Locale
  slug: string
}>()

function jumpToSection(id: string) {
  activeSection.value = id
  scrollToTarget(`#${id}`, { offset: -48 })
}

const rootRef = ref<HTMLElement | null>(null)
let cleanup = () => {}

const writings = computed(() => getWritings(props.locale))
const article = computed(() => writings.value[props.slug] || writings.value['words-about-ai'])
const activeSection = ref(article.value.sections[0]?.id || '')

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(props.locale === 'fr' ? 'fr-FR' : 'en-GB', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

interface TextSegment {
  text: string
  url?: string
}

/** Splits paragraph text so matching link phrases render inline without extra block spacing. */
function splitParagraphLinks(text: string, links?: { text: string; url: string }[]): TextSegment[] {
  if (!links || links.length === 0) return [{ text }]
  let segments: TextSegment[] = [{ text }]
  for (const link of links) {
    const next: TextSegment[] = []
    for (const seg of segments) {
      if (seg.url) {
        next.push(seg)
        continue
      }
      const idx = seg.text.indexOf(link.text)
      if (idx === -1) {
        next.push(seg)
        continue
      }
      if (idx > 0) next.push({ text: seg.text.slice(0, idx) })
      next.push({ text: link.text, url: link.url })
      const tail = seg.text.slice(idx + link.text.length)
      if (tail) next.push({ text: tail })
    }
    segments = next
  }
  return segments
}

function onScroll() {
  const sections = article.value.sections
  for (let i = sections.length - 1; i >= 0; i--) {
    const el = document.getElementById(sections[i].id)
    if (el && el.getBoundingClientRect().top <= 160) {
      activeSection.value = sections[i].id
      return
    }
  }
  if (sections[0]) activeSection.value = sections[0].id
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  cleanup = createEntranceContext(rootRef.value, '.wra-date, .wra-title, .wra-p, .wra-h2, .wra-media', { stagger: 0.04 })
})

onBeforeUnmount(() => {
  cleanup()
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
.wra-article { min-width: 0; max-width: 680px; margin: 0 auto; padding-top: clamp(40px, 8vw, 88px); }
.wra-toc { position: fixed; top: 160px; left: max(24px, calc(50% - 600px)); width: 180px; }
.wra-toc ul { margin: 0; padding: 0; list-style: none; border-left: var(--hairline); }
.wra-toc-item { display: block; margin-left: -1px; padding: 6px 14px; border-left: 1px solid transparent; color: var(--color-text-muted); font-size: 13px; text-decoration: none; transition: color var(--duration-quick) ease; }
.wra-toc-item.is-active { color: var(--color-text-primary); border-left-color: var(--color-accent); }
.wra-title { margin: 0; font-family: var(--font-display); font-size: clamp(32px, 5vw, 52px); line-height: 1.08; letter-spacing: -0.03em; overflow-wrap: anywhere; }
.wra-date { margin: 16px 0 32px; font: 12px var(--font-geist-mono); color: var(--color-text-muted); }
.wra-summary { margin: 0 0 32px; padding: 20px 24px; border: var(--hairline); border-radius: var(--radius); background: var(--color-surface-card); color: var(--color-text-secondary); line-height: 1.65; }
.wra-h2 { margin: 48px 0 16px; font-size: 22px; scroll-margin-top: 24px; }
.wra-p { margin: 0 0 18px; font-size: 17px; line-height: 1.75; }
.wra-inline-link { color: var(--color-accent); text-underline-offset: 3px; }
.wra-quote { margin: 32px 0; padding-left: 20px; border-left: 2px solid var(--color-accent); color: var(--color-text-primary); font-size: 20px; line-height: 1.5; }
.wra-quote-by { margin-top: 8px; font-size: 13px; color: var(--color-text-muted); }
.wra-media { margin: 32px 0; }
.wra-media-asset { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; border: var(--hairline); border-radius: var(--radius); }
.wra-refs ul { padding-left: 18px; line-height: 1.9; }
.wra-pagination { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; max-width: 680px; margin: 48px auto 0; }
.wra-page-link { display: flex; flex-direction: column; gap: 6px; min-width: 0; padding: 16px; border: var(--hairline); border-radius: var(--radius); text-decoration: none; }
.wra-page-link.is-next { text-align: right; }
.wra-page-dir { font: 12px var(--font-geist-mono); color: var(--color-text-muted); }
.wra-page-title { color: var(--color-text-primary); font-size: 14px; }
@media (max-width: 1100px) {
  .wra-toc { display: none; }
}
</style>
