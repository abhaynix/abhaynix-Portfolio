<template>
  <div ref="rootRef" class="app-root">
    <span class="sr-only" role="status" aria-live="polite" aria-atomic="false">
      {{ article.title }}, Abhay Jadhav
    </span>

    <main class="wr-page">
      <nav class="wr-top" aria-label="Breadcrumb">
        <NuxtLink :to="locale === 'fr' ? '/fr/writings' : '/writings'" class="wr-link">
          {{ locale === 'fr' ? '← RETOUR' : '← BACK' }}
        </NuxtLink>

        <div class="wr-langs">
          <NuxtLink
            :to="`/writings/${article.slug}`"
            class="wr-link"
            :class="{ 'is-active': locale === 'en' }"
            lang="en"
          >EN</NuxtLink>
          <span class="wr-sep" aria-hidden="true">/</span>
          <NuxtLink
            :to="`/fr/writings/${article.slug}`"
            class="wr-link"
            :class="{ 'is-active': locale === 'fr' }"
            lang="fr"
          >FR</NuxtLink>
        </div>
      </nav>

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
        <div class="wra-date">{{ article.date }}</div>
        <h1 class="wra-title">{{ article.title }}</h1>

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
              v-if="sec.media.tag === 'video'"
              class="wra-media-asset"
              :src="buildArtworkDataUri({ variant: sec.media.variant, accent: sec.media.accent, title: sec.media.caption }, '16 / 9')"
              :alt="sec.media.caption"
              loading="lazy"
              decoding="async"
            />
            <img
              v-else
              class="wra-media-asset"
              :src="buildArtworkDataUri({ variant: sec.media.variant, accent: sec.media.accent, title: sec.media.caption }, '16 / 9')"
              :alt="sec.media.caption"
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
          <span class="wra-page-dir">← {{ locale === 'fr' ? 'PRÉCÉDENT' : 'PREVIOUS' }}</span>
          <span class="wra-page-title">{{ article.prev.title }}</span>
        </NuxtLink>
        <span v-else aria-hidden="true" />

        <NuxtLink
          v-if="article.next"
          :to="`${locale === 'fr' ? '/fr' : ''}/writings/${article.next.slug}`"
          class="wra-page-link is-next"
        >
          <span class="wra-page-dir">{{ locale === 'fr' ? 'SUIVANT' : 'NEXT' }} →</span>
          <span class="wra-page-title">{{ article.next.title }}</span>
        </NuxtLink>
      </nav>
    </main>

    <SiteDock :locale="locale" active-tab="none" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { getWritings, type Locale } from '~/data/portfolio'
import { buildArtworkDataUri } from '~/utils/svgArtwork'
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
.wr-page {
  background: var(--color-bg);
  color: var(--color-accent);
  min-height: 100dvh;
  padding: 96px 16px 140px;
  position: relative;
  font-family: var(--font-public-sans);
  font-size: 12px;
}

.wr-top {
  position: absolute;
  top: 20px;
  left: 24px;
  right: 24px;
  height: 33px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-geist-mono);
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-placeholder);
}

.wr-langs {
  display: flex;
  align-items: center;
  gap: 6px;
}

.wr-link {
  color: var(--color-text-dim);
  text-decoration: none;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  padding: 6px 8px;
  transition: color 0.15s ease-out;
}

.wr-link.is-active,
.wr-link:hover {
  color: var(--color-text-primary);
}

.wra-toc {
  position: fixed;
  top: 96px;
  left: 40px;
  width: 220px;
}

.wra-toc ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
}

.wra-toc-item {
  display: flex;
  align-items: center;
  min-height: 36px;
  margin-left: -1px;
  padding: 4px 0 4px 12px;
  border-left: 1px solid var(--color-border-glass);
  color: var(--color-text-dim);
  font-size: 13px;
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.15s ease-out, border-color 0.15s ease-out;
}

.wra-toc-item:hover {
  color: var(--color-text-soft);
}

.wra-toc-item.is-active {
  color: var(--color-text-primary);
  border-left-color: var(--color-text-primary);
}

.wra-article {
  max-width: 600px;
  margin: 0 auto;
}

.wra-date {
  margin: 0 0 14px;
  font-family: var(--font-geist-mono);
  font-size: 12px;
  line-height: 1.5;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-dim);
}

.wra-title {
  margin: 0 0 40px;
  color: var(--color-text-primary);
  font-size: 32px;
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 1.15;
}

.wra-p {
  margin: 0 0 18px;
  color: var(--color-text-body);
  font-size: 16px;
  line-height: 1.65;
  text-wrap: pretty;
}

.wra-inline-link {
  color: var(--color-text-primary);
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: var(--color-highlight-muted);
}

.wra-h2 {
  margin: 56px 0 14px;
  font-family: var(--font-geist-mono);
  font-size: 11px;
  font-weight: 400;
  line-height: 1.64;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-phosphor-85);
  scroll-margin-top: 48px;
}

.wra-h2::before {
  content: "// ";
  color: var(--color-phosphor-50);
}

.wra-quote {
  margin: 32px 0;
  padding: 2px 0 2px 20px;
  border-left: 1px solid var(--color-highlight-soft);
  color: var(--color-text-secondary);
  font-size: 16px;
}

.wra-quote p {
  margin: 0 0 12px;
  font-size: 16px;
  line-height: 1.65;
}

.wra-quote-by {
  font-family: var(--font-geist-mono);
  font-size: 12px;
  line-height: 1.65;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-phosphor-55);
}

.wra-media {
  margin: 32px 0;
  width: min(818px, calc(100vw - 32px));
  margin-left: 50%;
  transform: translateX(-50%);
}

.wra-media-asset {
  width: 100%;
  aspect-ratio: 818 / 422;
  border-radius: 11px;
  border: 1px solid var(--color-border-glass-strong);
  object-fit: cover;
  display: block;
  box-shadow: 0 18px 48px var(--color-shadow);
}

.wra-pagination {
  max-width: 600px;
  margin: 64px auto 0;
  padding-top: 24px;
  border-top: 1px solid var(--color-border-glass);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.wra-page-link {
  min-height: 44px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-decoration: none;
}

.wra-page-link.is-next {
  grid-column: 2;
  text-align: right;
}

.wra-page-dir {
  font-family: var(--font-geist-mono);
  font-size: 12px;
  letter-spacing: 0.08em;
  color: var(--color-text-dim);
}

.wra-page-title {
  font-size: 15px;
  font-weight: 500;
  color: var(--color-text-primary);
}

.wra-page-link:hover .wra-page-title {
  color: var(--color-accent);
}

.wra-page-link:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

@media (width <= 1199px) {
  .wra-toc {
    display: none;
  }
}

@media (width <= 767px) {
  .wr-page {
    padding: 72px 16px 140px;
  }
}
</style>
