<template>
  <div ref="rootRef" class="app-root">
    <span class="sr-only" role="status" aria-live="polite" aria-atomic="false">
      {{ article.title }}, Abhay Jadhav
    </span>

    <SiteHeader :locale="locale" />
    <main class="page">

      <div class="wra-layout">
      <nav class="wra-toc" :aria-label="locale === 'fr' ? 'Sommaire' : 'Table of contents'">
        <p class="wra-toc-title">{{ locale === 'fr' ? 'SUR CETTE PAGE' : 'ON THIS PAGE' }}</p>
        <div class="wra-toc-track">
          <span ref="barRef" class="wra-toc-bar" :class="{ 'is-ready': barReady }" aria-hidden="true" />
          <ul ref="listRef">
            <li v-for="item in toc" :key="item.id">
              <a
                :href="`#${item.id}`"
                class="wra-toc-item"
                :class="{ 'is-active': activeSection === item.id }"
                :aria-current="activeSection === item.id ? 'location' : undefined"
                @click.prevent="jumpToSection(item.id)"
              >{{ item.label }}</a>
            </li>
          </ul>
        </div>
      </nav>

      <article class="wra-article">
        <p class="wra-eyebrow">{{ locale === 'fr' ? 'NOTE' : 'FIELD NOTE' }} · {{ noteNumber }}</p>
        <h1 class="wra-title">{{ article.title }}</h1>
        <div class="wra-date">
          <time :datetime="article.published">{{ formatDate(article.published) }}</time>
          <template v-if="article.modified !== article.published">
            <span aria-hidden="true"> · </span>
            {{ locale === 'fr' ? 'Mis à jour le' : 'Updated' }}
            <time :datetime="article.modified">{{ formatDate(article.modified) }}</time>
          </template>
          <span aria-hidden="true"> · </span>{{ readingMinutes(article) }} min {{ locale === 'fr' ? 'de lecture' : 'read' }}
        </div>

        <div v-if="isShipping" class="wra-pipeline">
          <ClientOnly>
            <RequestPipeline3D :locale="locale" />
          </ClientOnly>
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

          <aside v-if="sec.id === 'input-validation'" class="wra-limits" data-reveal>
            <p class="wra-limits-title">{{ locale === 'fr' ? 'LIMITES DE DÉBIT & SEUILS D’API' : 'RATE LIMITING & API THRESHOLDS' }}</p>
            <p class="wra-limits-line">
              max <b>10 messages</b> · <b>{{ locale === 'fr' ? '1 500 caractères' : '1,500 chars' }}</b> · <b>10 req/min/IP</b> · <b>400/429</b> {{ locale === 'fr' ? 'avant l’API Gemini' : 'before Gemini API' }}
            </p>
          </aside>

          <ul v-if="sec.id === 'live-institutional-systems'" class="wra-metrics" data-reveal>
            <li><span>HTTPS</span>Let’s Encrypt</li>
            <li><span>{{ locale === 'fr' ? 'Exécution' : 'Runtime' }}</span>Docker Compose</li>
            <li><span>CI/CD</span>GitHub Actions</li>
          </ul>

          <p v-if="sec.linkLine" class="wra-p">
            {{ sec.linkLine.prefix }}
            <a :href="sec.linkLine.href" class="wra-inline-link">{{ sec.linkLine.label }}</a>
          </p>

          <aside v-if="sec.quote" class="wra-quote">
            <p v-for="(ql, qIdx) in sec.quote.lines" :key="qIdx">{{ ql }}</p>
            <footer class="wra-quote-by">{{ sec.quote.author }}</footer>
          </aside>

          <figure v-if="sec.media" class="wra-media" data-reveal>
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
          <h2 id="wra-refs-heading" class="wra-h2">Sources</h2>
          <ul>
            <li v-for="ref in article.references" :key="ref.url">
              <a :href="ref.url" class="wra-inline-link" target="_blank" rel="noopener noreferrer">{{ ref.title }}</a>
            </li>
          </ul>
        </section>
        <nav class="wra-pagination" :aria-label="locale === 'fr' ? 'Navigation entre les articles' : 'Article navigation'">
          <NuxtLink v-if="article.prev" :to="`${locale === 'fr' ? '/fr' : ''}/writings/${article.prev.slug}`" class="wra-page-link" data-reveal>
            <span class="wra-page-dir">← {{ locale === 'fr' ? 'Précédent' : 'Previous' }}</span>
            <span class="wra-page-title">{{ article.prev.title }}</span>
          </NuxtLink>
          <NuxtLink v-if="article.next" :to="`${locale === 'fr' ? '/fr' : ''}/writings/${article.next.slug}`" class="wra-page-link" data-reveal>
            <span class="wra-page-dir">{{ locale === 'fr' ? 'Suivant' : 'Next' }} →</span>
            <span class="wra-page-title">{{ article.next.title }}</span>
          </NuxtLink>
        </nav>
      </article>
      </div>
      <SiteFooter :locale="locale" />
    </main>

    <SiteDock :locale="locale" active-tab="none" />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import RequestPipeline3D from '~/components/three/cases/RequestPipeline3D.vue'
import { loadGsap, useGsapContext, useScrollReveal } from '~/composables/useScrollReveal'
import type { Locale } from '~/data/types'
import { getWritings } from '~/data/writings'
import { getArtworkPath } from '~/utils/artworkRef'
import { formatDate as formatIso, readingMinutes } from '~/utils/fieldNotes'
import { MOTION, scrollToTarget } from '~/utils/motion'

const props = defineProps<{
  locale: Locale
  slug: string
}>()

const writings = computed(() => getWritings(props.locale))
const article = computed(() => writings.value[props.slug] || writings.value['words-about-ai'])
const isShipping = computed(() => article.value.slug === 'portfolio-update')
const noteNumber = computed(() => String(Object.keys(writings.value).indexOf(article.value.slug) + 1).padStart(2, '0'))
const toc = computed(() => [
  ...article.value.sections.map((s) => ({ id: s.id, label: s.label })),
  ...(article.value.references?.length ? [{ id: 'wra-refs-heading', label: 'Sources' }] : []),
])
const activeSection = ref(article.value.sections[0]?.id || '')
const rootRef = ref<HTMLElement | null>(null)
const listRef = ref<HTMLElement | null>(null)
const barRef = ref<HTMLElement | null>(null)
const barReady = ref(false)

const formatDate = (iso: string) => formatIso(iso, props.locale)

function jumpToSection(id: string) {
  activeSection.value = id
  scrollToTarget(`#${id}`, { offset: -84 })
}

/** Slides the bar to the active entry using transforms only. */
function moveBar() {
  const link = listRef.value?.querySelector<HTMLElement>('.is-active')
  if (!link || !barRef.value) return
  barRef.value.style.transform = `translateY(${link.offsetTop}px) scaleY(${link.offsetHeight / 100})`
}
watch(activeSection, async () => {
  await nextTick()
  moveBar()
})

// Scroll-spy. It only updates state, so it also runs when motion is reduced.
if (import.meta.client) {
  let kill = () => {}
  let disposed = false
  onMounted(async () => {
    moveBar()
    const { ScrollTrigger } = await loadGsap()
    if (disposed || !rootRef.value) return
    const update = () => {
      const ids = toc.value.map((item) => item.id)
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 160) current = id
      }
      // The last heading may never reach the offset on tall screens.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = ids[ids.length - 1]
      activeSection.value = current
    }
    const trigger = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: update, onRefresh: update })
    update()
    moveBar()
    requestAnimationFrame(() => {
      if (!disposed) barReady.value = true
    })
    kill = () => trigger.kill()
  })
  onBeforeUnmount(() => {
    disposed = true
    kill()
  })
}

useScrollReveal(rootRef)
useGsapContext(rootRef, ({ gsap }) => {
  gsap.from('.wra-eyebrow, .wra-title, .wra-date', {
    opacity: 0,
    y: 8,
    duration: 0.24,
    stagger: 0.04,
    ease: MOTION.ease,
    clearProps: 'opacity,transform',
  })
})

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
</script>

<style scoped>
.wra-layout { display: grid; grid-template-columns: 220px minmax(0, 700px); justify-content: space-between; gap: 48px; padding-top: clamp(32px, 7vw, 80px); }
.wra-article { min-width: 0; }
.wra-toc { position: sticky; top: 84px; align-self: start; max-height: calc(100dvh - 160px); overflow-y: auto; }
.wra-toc-title { margin: 0 0 12px; font: 11px var(--font-geist-mono); letter-spacing: 0.12em; color: var(--color-text-dim); }
.wra-toc-track { position: relative; border-left: 2px solid var(--color-border-glass); }
.wra-toc ul { margin: 0; padding: 0; list-style: none; }
.wra-toc-bar { position: absolute; top: 0; left: -2px; width: 2px; height: 100px; background: var(--color-accent); box-shadow: var(--glow-shadow); transform: scaleY(0); transform-origin: top; }
.wra-toc-bar.is-ready { transition: transform var(--duration-fast) var(--ease-smooth-out); }
.wra-toc-item { display: block; padding: 7px 14px; color: var(--color-text-muted); font-size: 13px; text-decoration: none; transition: color var(--duration-quick) var(--ease-out); }
.wra-toc-item.is-active { color: var(--color-accent); }
.wra-eyebrow { margin: 0 0 12px; color: var(--color-accent); font: 12px var(--font-geist-mono); letter-spacing: 0.14em; }
.wra-title { margin: 0; color: var(--color-text-primary); font-family: var(--font-display); font-size: clamp(32px, 5vw, 52px); line-height: 1.08; letter-spacing: -0.03em; overflow-wrap: anywhere; }
.wra-date { margin: 16px 0 32px; font: 12px var(--font-geist-mono); color: var(--color-text-muted); }
.wra-pipeline { height: 210px; margin: 0 0 32px; overflow: hidden; border: var(--hairline); border-radius: var(--radius-sm); background: var(--color-surface); box-shadow: var(--bevel); }
.wra-summary { margin: 0 0 32px; padding: 20px 24px; border: var(--hairline); border-radius: var(--radius); background: var(--color-surface-card); box-shadow: var(--bevel); color: var(--color-text-secondary); line-height: 1.65; }
.wra-h2 { margin: 48px 0 16px; color: var(--color-text-primary); font-size: 22px; scroll-margin-top: 84px; }
.wra-p { margin: 0 0 18px; font-size: 17px; line-height: 1.75; }
.wra-inline-link { color: var(--color-accent); text-underline-offset: 3px; transition: color var(--duration-quick) var(--ease-out); }
.wra-limits { margin: 28px 0; padding: 20px; border: 1px solid var(--color-border-accent); border-radius: var(--radius-sm); background: var(--color-bg-glass); -webkit-backdrop-filter: var(--glass-filter); backdrop-filter: var(--glass-filter); box-shadow: var(--bevel); font-family: var(--font-geist-mono); }
.wra-limits p { margin: 0; }
.wra-limits p.wra-limits-title { margin-bottom: 8px; font-size: 11px; letter-spacing: 0.12em; color: var(--color-text-muted); }
.wra-limits-line { color: var(--color-text-primary); font-size: 14px; line-height: 1.8; }
.wra-limits b { color: var(--color-accent); font-weight: 500; }
.wra-metrics { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin: 28px 0; padding: 0; overflow: hidden; list-style: none; border: 1px solid var(--color-phosphor-outline); border-radius: var(--radius-sm); background: rgb(var(--phosphor) / 0.05); }
.wra-metrics li { padding: 12px 16px; color: var(--color-text-primary); font-size: 14px; }
.wra-metrics li + li { border-left: 1px solid var(--color-phosphor-outline); }
.wra-metrics span { display: block; font: 11px var(--font-geist-mono); color: var(--color-text-dim); }
.wra-quote { margin: 32px 0; padding-left: 20px; border-left: 2px solid var(--color-accent); color: var(--color-text-primary); font-size: 20px; line-height: 1.5; }
.wra-quote-by { margin-top: 8px; font-size: 13px; color: var(--color-text-muted); }
.wra-media { margin: 32px 0; }
.wra-media-asset { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; border: var(--hairline); border-radius: var(--radius); }
.wra-refs ul { padding-left: 18px; line-height: 1.9; }
.wra-pagination { display: grid; gap: 12px; margin-top: 48px; }
.wra-page-link { display: flex; flex-direction: column; gap: 6px; padding: 20px; border: 1px solid var(--color-phosphor-outline); border-radius: var(--radius-sm); background: var(--color-surface-card); box-shadow: var(--bevel); text-decoration: none; transition: border-color var(--duration-quick) var(--ease-out), transform var(--duration-press) var(--ease-out); }
.wra-page-link:active { transform: scale(var(--scale-press)); }
.wra-page-dir { font: 12px var(--font-geist-mono); color: var(--color-accent); }
.wra-page-title { color: var(--color-text-primary); font-size: 17px; font-weight: 600; }
@media (hover: hover) and (pointer: fine) {
  .wra-toc-item:hover { color: var(--color-text-primary); }
  .wra-inline-link:hover { color: var(--color-text-primary); }
  .wra-page-link:hover { border-color: var(--color-accent); }
}
@media (prefers-reduced-transparency: reduce) {
  .wra-limits { -webkit-backdrop-filter: none; backdrop-filter: none; background: var(--color-surface-card); }
}
@media (max-width: 960px) {
  .wra-layout { grid-template-columns: minmax(0, 700px); justify-content: center; }
  .wra-toc { display: none; }
}
@media (max-width: 520px) {
  .wra-metrics { grid-template-columns: minmax(0, 1fr); }
  .wra-metrics li + li { border-left: 0; border-top: 1px solid var(--color-phosphor-outline); }
}
@media (prefers-reduced-motion: reduce) {
  .wra-toc-bar.is-ready { transition: none; }
  .wra-page-link { transition: border-color var(--duration-quick) var(--ease-out); }
  .wra-page-link:active { transform: none; }
}
</style>
