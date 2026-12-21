<template>
  <div ref="rootRef" class="app-root">
    <SiteLoaderQuote v-if="quotePhase" :hiding="quotePhase === 'out'" :locale="locale" />
    <span class="sr-only" role="status" aria-live="polite" aria-atomic="false">
      {{ meta.designerName }}, {{ meta.role }}
    </span>

    <main
      class="nh-page"
      :class="{ 'is-receding': Boolean(activeStudy || focusedTile), 'is-intro': isIntro }"
    >
      <section class="nh-hero" :inert="Boolean(activeStudy || focusedTile)" :aria-hidden="Boolean(activeStudy || focusedTile)">
        <div class="nh-stars nh-reveal" :style="starsTransformStyle" aria-hidden="true">
          <span
            v-for="(star, i) in stars"
            :key="i"
            class="nh-star"
            :style="star"
          />
        </div>

        <DotMoon ref="moonCompRef" />

        <nav class="nh-langs nh-reveal" aria-label="Language">
          <NuxtLink
            to="/"
            class="nh-lang"
            :class="{ 'is-active': locale === 'en' }"
            lang="en"
            :aria-current="locale === 'en' ? 'true' : undefined"
            @click="onLangClick($event, '/', 'en')"
          >EN</NuxtLink>
          <span class="nh-langs-sep" aria-hidden="true">/</span>
          <NuxtLink
            to="/fr"
            class="nh-lang"
            :class="{ 'is-active': locale === 'fr' }"
            lang="fr"
            :aria-current="locale === 'fr' ? 'true' : undefined"
            @click="onLangClick($event, '/fr', 'fr')"
          >FR</NuxtLink>
        </nav>
        <ClientOnly>
          <Teleport to="body">
            <div class="lang-veil" :class="{ 'is-on': langVeilOn }" aria-hidden="true" />
          </Teleport>
        </ClientOnly>

        <div class="nh-copy" :style="copyDepthStyle">
          <h1 class="nh-identity">
            <span
              ref="nameRef"
              class="nh-name nh-reveal"
              @mouseenter="toggleDisplayName"
            >{{ displayName }}</span>
            <span class="nh-role nh-reveal">{{ meta.role }}</span>
          </h1>

          <p class="nh-intro nh-reveal">{{ meta.intro }}</p>

          <div class="nh-actions nh-reveal">
            <span class="nh-cta-wrap">
              <a
                href="#works-mosaic"
                class="nh-cta"
                :class="{ 'is-lit': ctaLit }"
                :style="{ '--nh-cta-mx': `${ctaMx}px`, '--nh-cta-my': `${ctaMy}px` }"
                @mouseenter="ctaLit = true"
                @mouseleave="ctaLit = false"
                @pointermove="onCtaMove"
                @click.prevent="scrollToMosaic"
              >
                <span class="nh-cta-fill" aria-hidden="true" />
                <span class="nh-cta-label">{{ meta.bookCall }}</span>
                <span class="nh-cta-icon" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 2.5V11.25M7 11.25L3.5 7.75M7 11.25L10.5 7.75" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
              </a>
            </span>

            <span
              class="nh-secondary-wrap"
              :style="{ '--nh-secondary-mx': `${secMx}px`, '--nh-secondary-my': `${secMy}px` }"
            >
              <NuxtLink
                :to="locale === 'fr' ? '/fr/audit' : '/audit'"
                class="nh-secondary"
                @pointermove="onSecondaryMove"
              >{{ meta.auditCta }}</NuxtLink>
              <span
                class="nh-secondary-halo"
                aria-hidden="true"
              />
            </span>
          </div>

          <p class="nh-availability nh-reveal">
            <span class="nh-availability-dot" aria-hidden="true" />
            {{ meta.availability }}
          </p>
        </div>

        <nav class="nh-clients nh-reveal" aria-labelledby="nh-clients-title">
          <h2 id="nh-clients-title" class="nh-clients-title">{{ meta.clientsTitle }}</h2>
          <ul>
            <li v-for="client in clients" :key="client.name">
              <a
                :href="locale === 'fr' ? `/fr/work/${client.slug}` : `/work/${client.slug}`"
                class="nh-client"
                @click.prevent="openWorkByClient(client.slug)"
              >
                {{ client.name }}
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M3 9L9 3M9 3H4.5M9 3V7.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </a>
            </li>
          </ul>
        </nav>
      </section>

      <ShowcaseTiles
        class="nh-showcase"
        :locale="locale"
        :inert="Boolean(activeStudy || focusedTile)"
        :aria-hidden="Boolean(activeStudy || focusedTile)"
      />

      <nav id="works-mosaic" class="nh-mosaic" aria-labelledby="works-mosaic-heading" :inert="Boolean(activeStudy || focusedTile)" :aria-hidden="Boolean(activeStudy || focusedTile)">
        <h2 id="works-mosaic-heading" class="sr-only">
          {{ locale === 'fr' ? 'Projets sélectionnés et réalisations' : 'Selected projects and engineering work' }}
        </h2>
        <div
          v-for="col in [1, 2, 3]"
          :key="col"
          class="nh-mosaic-column"
        >
          <div
            v-for="cell in cellsByColumn(col as 1 | 2 | 3)"
            :key="cell.id"
            class="nh-mosaic-cell"
            :class="{
              'is-media': cell.kind === 'media',
              'is-testimonial': cell.kind === 'testimonial',
              'is-entry': cell.kind === 'entry',
            }"
            :data-tile="cell.id"
            :style="{ order: cell.order }"
          >
            <!-- TESTIMONIAL TILE (div, matching original DOM) -->
            <div
              v-if="cell.kind === 'testimonial'"
              class="site-testimonial is-linked"
              :class="{ 'is-light': cell.light }"
            >
              <img
                :src="getTestimonialBgPath(cell.testimonialAccent || '#60aaff', cell.light)"
                alt=""
                width="600"
                height="360"
                loading="lazy"
                decoding="async"
                class="site-testimonial-bg"
              />
              <a
                v-if="cell.workSlug"
                :href="locale === 'fr' ? `/fr/work/${cell.workSlug}` : `/work/${cell.workSlug}`"
                class="site-testimonial-cover"
                :aria-label="`${locale === 'fr' ? 'Voir le projet' : 'Go to project'}: ${cell.labelName}`"
                @click.prevent="openWork(cell.workSlug)"
              />
              <div class="site-testimonial-shade" aria-hidden="true" />
              <span class="media-hover-label" aria-hidden="true">
                <span class="media-hover-label-text">
                  <span class="media-hover-label-name">{{ cell.labelName }}</span>
                  <span v-if="cell.labelTags" class="media-hover-label-tags">{{ cell.labelTags }}</span>
                </span>
                <span class="media-hover-label-arrow">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
              </span>

              <svg class="site-testimonial-mark" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M10.2 6.5H5.8C4.8 6.5 4 7.3 4 8.3V12.7C4 13.7 4.8 14.5 5.8 14.5H8.2V15.5C8.2 16.6 7.3 17.5 6.2 17.5H5.5V19.5H6.2C8.4 19.5 10.2 17.7 10.2 15.5V6.5ZM20 6.5H15.6C14.6 6.5 13.8 7.3 13.8 8.3V12.7C13.8 13.7 14.6 14.5 15.6 14.5H18V15.5C18 16.6 17.1 17.5 16 17.5H15.3V19.5H16C18.2 19.5 20 17.7 20 15.5V6.5Z"
                  :fill="cell.light ? '#1a1b18' : '#fafafa'"
                />
              </svg>

              <div class="site-testimonial-body">
                <p class="site-testimonial-quote">{{ cell.quote }}</p>
                <div class="site-testimonial-meta">
                  <span class="site-testimonial-company">{{ cell.companyMark }}</span>
                  <div class="site-testimonial-author">
                    <img
                      :src="getAvatarPath(cell.authorName?.slice(0, 1) || 'A', cell.light)"
                      :alt="cell.authorName || ''"
                      class="site-testimonial-avatar"
                      width="20"
                      height="20"
                      loading="lazy"
                      decoding="async"
                    />
                    <a
                      :href="cell.workSlug ? (locale === 'fr' ? `/fr/work/${cell.workSlug}` : `/work/${cell.workSlug}`) : (locale === 'fr' ? '/fr/about' : '/about')"
                      class="site-testimonial-name is-link"
                      @click.prevent="cell.workSlug ? openWork(cell.workSlug) : undefined"
                    >
                      {{ cell.authorName }}
                    </a>
                    <span class="site-testimonial-role">{{ cell.authorRole }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- WRITING / EXPERIMENT ENTRY TILE (<article class="entry">) -->
            <article
              v-else-if="cell.kind === 'entry'"
              class="entry"
              :class="{ 'is-object': cell.entryKind === 'experiment' }"
            >
              <div
                class="image-card group"
                :style="cell.ratio ? { '--tile-ratio': cell.ratio } : undefined"
              >
                <img
                  :src="
                    cell.artwork
                      ? getArtworkPath(cell.artwork, cell.ratio)
                      : getArtworkPath({ variant: 'entry-excerpt', accent: '#cfeaff', title: cell.excerpt || cell.labelName }, cell.ratio)
                  "
                  :alt="cell.excerpt || cell.labelName"
                  :width="parseArtworkDims(cell.ratio).w"
                  :height="parseArtworkDims(cell.ratio).h"
                  :loading="cell.order >= 3 ? 'lazy' : undefined"
                  class="image-card-img is-visible"
                  decoding="async"
                />
              </div>

              <span v-if="cell.entryKind !== 'experiment'" class="entry-kind" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M16.25 12V5.75C16.25 4.64543 15.3546 3.75 14.25 3.75H4.75C3.64543 3.75 2.75 4.64543 2.75 5.75V17.75C2.75 19.1307 3.86929 20.25 5.25 20.25H18.5M16.25 12V17.75C16.25 19.1307 17.3693 20.25 18.75 20.25C20.1307 20.25 21.25 19.1307 21.25 17.75V14C21.25 12.8954 20.3546 12 19.25 12H16.25ZM6.75 15.75H12.25M6.75 7.75H12.25V12.25H6.75V7.75Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>

              <span class="media-hover-label" aria-hidden="true">
                <span class="media-hover-label-text">
                  <span class="media-hover-label-name">{{ cell.labelName }}</span>
                </span>
                <span class="media-hover-label-arrow">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
              </span>

              <NuxtLink
                :to="cell.href || '/'"
                class="entry-link"
                :aria-label="cell.entryKind === 'experiment' ? `See experiment: ${cell.labelName}` : `Read article: ${cell.labelName}`"
              />
            </article>

            <!-- LINKED MEDIA TILE -->
            <div
              v-else-if="cell.workSlug"
              class="image-card group has-hover-label"
              :style="{ '--tile-ratio': cell.ratio || '16 / 10' }"
            >
              <a
                :href="locale === 'fr' ? `/fr/work/${cell.workSlug}` : `/work/${cell.workSlug}`"
                class="image-card-cover"
                :aria-label="cell.labelName"
                @click.prevent="openWork(cell.workSlug)"
              />
              <img
                class="image-card-img is-visible"
                :src="getArtworkPath(cell.artwork!, cell.ratio)"
                :alt="cell.labelTags ? `${cell.labelName} — ${cell.labelTags}` : cell.labelName"
                :width="parseArtworkDims(cell.ratio).w"
                :height="parseArtworkDims(cell.ratio).h"
                :loading="cell.order >= 3 ? 'lazy' : undefined"
                decoding="async"
              />
              <div
                v-if="CASE_STUDIES[cell.workSlug]?.liveUrl || CASE_STUDIES[cell.workSlug]?.repoUrl"
                class="media-hover-links"
              >
                <ProjectActionLinks
                  :live-url="CASE_STUDIES[cell.workSlug].liveUrl"
                  :repo-url="CASE_STUDIES[cell.workSlug].repoUrl"
                  :project-name="CASE_STUDIES[cell.workSlug].name"
                  :locale="locale"
                  variant="icon"
                />
              </div>
              <span class="media-hover-label" aria-hidden="true">
                <span class="media-hover-label-text">
                  <span class="media-hover-label-name">{{ cell.labelName }}</span>
                  <span v-if="cell.labelTags" class="media-hover-label-tags">{{ cell.labelTags }}</span>
                </span>
                <span class="media-hover-label-arrow">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
              </span>
            </div>

            <!-- FOCUS-ONLY MEDIA TILE -->
            <button
              v-else
              type="button"
              class="image-card group has-hover-label"
              :aria-label="locale === 'fr' ? `Agrandir : ${cell.labelName}` : `Focus: ${cell.labelName}`"
              :style="{ '--tile-ratio': cell.ratio || '16 / 10' }"
              @click="openFocus(cell)"
            >
              <img
                class="image-card-img is-visible"
                :src="getArtworkPath(cell.artwork!, cell.ratio)"
                :alt="cell.labelTags ? `${cell.labelName} — ${cell.labelTags}` : cell.labelName"
                :width="parseArtworkDims(cell.ratio).w"
                :height="parseArtworkDims(cell.ratio).h"
                :loading="cell.order >= 3 ? 'lazy' : undefined"
                decoding="async"
              />
              <span class="media-hover-label has-no-arrow" aria-hidden="true">
                <span class="media-hover-label-text">
                  <span class="media-hover-label-name">{{ cell.labelName }}</span>
                </span>
              </span>
            </button>
          </div>
        </div>
      </nav>

      <!-- Case Study Lightbox Modal -->
      <Transition name="nh-lb">
      <div
        v-if="activeStudy"
        class="nh-lb"
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        :aria-label="activeStudy.name"
        @click.self="closeWork"
      >
        <div class="nh-lb-card">
          <div class="nh-lb-head">
            <div>
              <h2 class="nh-lb-title">{{ activeStudy.name }}</h2>
              <div class="nh-lb-meta">
                <span>{{ activeStudy.tags }}</span>
                <span aria-hidden="true">·</span>
                <span>{{ activeStudy.year }}</span>
                <span aria-hidden="true">·</span>
                <span>{{ studyIndexLabel }}</span>
              </div>
            </div>
            <div class="nh-lb-head-actions">
              <NuxtLink
                :to="locale === 'fr' ? `/fr/work/${activeStudy.slug}` : `/work/${activeStudy.slug}`"
                class="nh-lb-visit"
              >
                <span>{{ locale === 'fr' ? 'Étude de cas' : 'Case study' }}</span>
              </NuxtLink>
              <ProjectActionLinks
                :live-url="activeStudy.liveUrl"
                :repo-url="activeStudy.repoUrl"
                :project-name="activeStudy.name"
                :locale="locale"
                variant="pill"
              />
              <button
                type="button"
                class="nh-lb-close"
                :aria-label="locale === 'fr' ? 'Fermer' : 'Close'"
                @click="closeWork"
              >×</button>
            </div>
          </div>

          <div class="nh-lb-preview">
            <img
              :src="getArtworkPath(activeStudy.artwork, '16 / 9')"
              :alt="activeStudy.name"
              width="800"
              height="450"
              decoding="async"
              class="nh-lb-media"
            />
          </div>

          <p class="nh-lb-summary">{{ activeStudy.summary }}</p>

          <div class="nh-lb-cols">
            <div class="nh-lb-col">
              <h3>{{ locale === 'fr' ? 'Livrables' : 'Deliverables' }}</h3>
              <ul>
                <li v-for="d in activeStudy.deliverables" :key="d">{{ d }}</li>
              </ul>
            </div>
            <div class="nh-lb-col">
              <h3>{{ locale === 'fr' ? 'Points clés' : 'Highlights' }}</h3>
              <ul>
                <li v-for="h in activeStudy.highlights" :key="h">{{ h }}</li>
              </ul>
            </div>
          </div>

          <div v-if="prevStudy && nextStudy" class="nh-lb-nav">
            <button
              type="button"
              class="nh-lb-nav-btn"
              @click="openWork(prevStudy.slug)"
            >
              <span class="nh-lb-nav-dir">← {{ locale === 'fr' ? 'Précédent' : 'Previous' }}</span>
              <span class="nh-lb-nav-name">{{ prevStudy.name }}</span>
            </button>
            <button
              type="button"
              class="nh-lb-nav-btn is-next"
              @click="openWork(nextStudy.slug)"
            >
              <span class="nh-lb-nav-dir">{{ locale === 'fr' ? 'Suivant' : 'Next' }} →</span>
              <span class="nh-lb-nav-name">{{ nextStudy.name }}</span>
            </button>
          </div>
        </div>
      </div>
      </Transition>

      <!-- Focus Lightbox Modal -->
      <Transition name="nh-lb">
      <div
        v-if="focusedTile"
        class="nh-lb"
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        :aria-label="focusedTile.labelName"
        @click.self="focusedTile = null"
      >
        <figure class="nh-lb-figure">
          <img
            v-if="focusedTile.artwork"
            :src="getArtworkPath(focusedTile.artwork, focusedTile.ratio)"
            :alt="focusedTile.labelName"
            :width="parseArtworkDims(focusedTile.ratio).w"
            :height="parseArtworkDims(focusedTile.ratio).h"
            decoding="async"
            class="nh-lb-focus-media"
          />
          <figcaption class="nh-lb-legend">
            <span class="nh-lb-legend-title">{{ focusedTile.labelName }}</span>
            <button
              type="button"
              class="nh-lb-close"
              aria-label="Close"
              @click="focusedTile = null"
            >×</button>
          </figcaption>
        </figure>
      </div>
      </Transition>
    </main>

    <SiteDock :locale="locale" active-tab="works" :intro="dockIntro" :inert="dockIntro" />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CASE_STUDIES, CLIENTS, HOME_META, getMosaicCells } from '~/data/home'
import type { Locale, MosaicCell } from '~/data/types'
import { getArtworkPath, getAvatarPath, getTestimonialBgPath, parseArtworkDims } from '~/utils/artworkRef'
import {
  buildScrambleSchedule,
  computeIntroFrame,
  computeMoonStartTransform,
  INTRO_TIMING,
  REVEAL_SELECTORS,
} from '~/utils/introTimeline.mjs'
import { bindPointerSpotlight, pauseSmoothScroll, prefersReducedMotion, resumeSmoothScroll, scrollToTarget } from '~/utils/motion'
import { morphTextScramble, playTextScramble } from '~/utils/textScramble'

const props = defineProps<{
  locale: Locale
}>()

const route = useRoute()
const router = useRouter()

const rootRef = ref<HTMLElement | null>(null)
const langVeilOn = ref(false)

// Fade to the page background before switching locale (reference: .lang-veil).
function onLangClick(event: MouseEvent, to: string, target: Locale) {
  if (target === props.locale || prefersReducedMotion()) return
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
  event.preventDefault()
  langVeilOn.value = true
  setTimeout(async () => {
    await router.push(to)
    setTimeout(() => { langVeilOn.value = false }, 60)
  }, 280)
}
interface DotMoonHandle {
  setIntro: (scale: number, drawProgress?: number) => void
  drawOrbit: () => void
  el: HTMLElement | null
}

let hasPlayedIntro = false
const moonCompRef = ref<DotMoonHandle | null>(null)
const nameRef = ref<HTMLElement | null>(null)
const hasInitialWorkQuery = typeof route.query.work === 'string' && Boolean(CASE_STUDIES[route.query.work])
const isIntro = ref(!hasInitialWorkQuery)
const dockIntro = ref(isIntro.value)
const quotePhase = ref<'in' | 'out' | null>(null)

let introRaf = 0
let unlockIntroScroll: (() => void) | null = null
let stopScramble: (() => void) | null = null
let stopNameMorph: (() => void) | null = null
const introTimers: Array<ReturnType<typeof setTimeout>> = []
const introAnimations: Animation[] = []
let cleanupHomeEffects: (() => void) | null = null

function hasSeenIntro(): boolean {
  return hasPlayedIntro
}

function markIntroSeen() {
  hasPlayedIntro = true
}

function lockIntroScroll() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  const docEl = document.documentElement
  const keepTop = () => window.scrollTo(0, 0)
  const blockTouch = (e: TouchEvent) => e.preventDefault()
  pauseSmoothScroll()
  docEl.style.overflow = 'hidden'
  keepTop()
  window.addEventListener('scroll', keepTop)
  window.addEventListener('touchmove', blockTouch, { passive: false })
  unlockIntroScroll = () => {
    unlockIntroScroll = null
    docEl.style.removeProperty('overflow')
    window.removeEventListener('scroll', keepTop)
    window.removeEventListener('touchmove', blockTouch)
    resumeSmoothScroll()
  }
}

function runIntro() {
  const moonEl = moonCompRef.value?.el ?? rootRef.value?.querySelector<HTMLElement>('.nh-halo') ?? null
  if (!moonEl || prefersReducedMotion() || hasSeenIntro()) {
    isIntro.value = false
    dockIntro.value = false
    quotePhase.value = null
    moonCompRef.value?.setIntro(1, 1)
    if (!activeStudy.value && !prefersReducedMotion()) {
      moonCompRef.value?.drawOrbit()
    }
    return
  }

  markIntroSeen()
  lockIntroScroll()
  quotePhase.value = 'in'
  introTimers.push(
    setTimeout(() => {
      quotePhase.value = 'out'
    }, INTRO_TIMING.quoteHideMs),
    setTimeout(() => {
      quotePhase.value = null
    }, INTRO_TIMING.quoteRemoveMs),
  )

  const rect = moonEl.getBoundingClientRect()
  const { dx, dy, minScale, originYPercent } = computeMoonStartTransform(
    rect,
    window.innerWidth,
    window.innerHeight,
  )
  moonEl.style.transformOrigin = `50% ${originYPercent}%`

  const startAt = performance.now()
  const step = (now: number) => {
    const frame = computeIntroFrame(now - startAt, minScale)
    if (frame.done) {
      introRaf = 0
      moonEl.style.removeProperty('opacity')
      moonEl.style.removeProperty('transform')
      moonEl.style.removeProperty('--nh-moon-sink')
      moonCompRef.value?.setIntro(1, 1)
      unlockIntroScroll?.()
      return
    }
    moonEl.style.opacity = '1'
    moonEl.style.transform = `translateX(-50%) translate(${dx * (1 - frame.zoomProgress)}px, ${dy * (1 - frame.zoomProgress)}px) scale(${frame.scale})`
    moonEl.style.setProperty('--nh-moon-sink', String(frame.sink))
    moonCompRef.value?.setIntro(frame.scale, frame.drawProgress)
    introRaf = requestAnimationFrame(step)
  }
  step(startAt)

  const root = rootRef.value
  if (root && typeof Element !== 'undefined' && Element.prototype.animate) {
    REVEAL_SELECTORS.forEach((selector, idx) => {
      const target = root.querySelector<HTMLElement>(selector)
      if (!target) return
      const anim = target.animate(
        [
          { opacity: 0, transform: 'translateY(12px)', filter: 'blur(6px)' },
          { opacity: 1, transform: 'none', filter: 'blur(0)' },
        ],
        {
          duration: INTRO_TIMING.revealDurationMs,
          delay: INTRO_TIMING.revealStartMs + idx * INTRO_TIMING.revealStaggerMs,
          easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
          fill: 'backwards',
        },
      )
      introAnimations.push(anim)
    })
  }

  introTimers.push(
    setTimeout(() => {
      stopScramble?.()
  stopNameMorph?.()
      stopScramble = playTextScramble(
        rootRef.value,
        buildScrambleSchedule(INTRO_TIMING.scrambleOffsetMs, INTRO_TIMING.revealStaggerMs),
      )
    }, INTRO_TIMING.scrambleStartMs),
    setTimeout(() => {
      dockIntro.value = false
    }, INTRO_TIMING.revealStartMs + REVEAL_SELECTORS.length * INTRO_TIMING.revealStaggerMs),
  )

  isIntro.value = false
}

const meta = computed(() => HOME_META[props.locale])
const cells = computed(() => getMosaicCells(props.locale))
const clients = CLIENTS

const altMode = ref(false)
const displayName = computed(() => (altMode.value ? meta.value.altName : meta.value.designerName))

const ctaLit = ref(false)
const ctaMx = ref(70)
const ctaMy = ref(20)
const secMx = ref(60)
const secMy = ref(18)
const focusedTile = ref<MosaicCell | null>(null)
let modalTrigger: HTMLElement | null = null

const starsX = ref(0)
const starsY = ref(0)
const starsTransformStyle = computed(() => {
  if (starsX.value === 0 && starsY.value === 0) return undefined
  return { transform: `translate3d(${starsX.value.toFixed(2)}px, ${starsY.value.toFixed(2)}px, 0)` }
})

const copyY = ref(0)
const copyOp = ref(1)
const copyDepthStyle = computed(() => {
  if (copyY.value === 0 && copyOp.value === 1) return undefined
  return {
    transform: `translate3d(0, ${copyY.value.toFixed(2)}px, 0)`,
    opacity: copyOp.value.toFixed(3),
  }
})

async function toggleDisplayName() {
  const el = nameRef.value
  const fromText = el?.textContent || displayName.value
  altMode.value = !altMode.value
  const toText = displayName.value
  stopNameMorph?.()
  await nextTick()
  stopNameMorph = morphTextScramble(el, fromText, toText)
}

function onCtaMove(e: PointerEvent) {
  const el = e.currentTarget as HTMLElement | null
  if (!el) return
  const r = el.getBoundingClientRect()
  ctaMx.value = e.clientX - r.left
  ctaMy.value = e.clientY - r.top
}

function onSecondaryMove(e: PointerEvent) {
  const el = e.currentTarget as HTMLElement | null
  if (!el) return
  const r = el.getBoundingClientRect()
  secMx.value = e.clientX - r.left
  secMy.value = e.clientY - r.top
}

function scrollToMosaic() {
  scrollToTarget('#works-mosaic')
}

function cellsByColumn(col: 1 | 2 | 3) {
  return cells.value.filter((c) => c.column === col)
}

const studyList = Object.values(CASE_STUDIES)

const activeStudy = computed(() => {
  const slug = typeof route.query.work === 'string' ? route.query.work : ''
  return slug ? CASE_STUDIES[slug] || null : null
})

const activeStudyIndex = computed(() => {
  if (!activeStudy.value) return -1
  return studyList.findIndex((s) => s.slug === activeStudy.value?.slug)
})

const studyIndexLabel = computed(() => {
  const idx = activeStudyIndex.value
  if (idx < 0) return ''
  return `${String(idx + 1).padStart(2, '0')} / ${String(studyList.length).padStart(2, '0')}`
})

const prevStudy = computed(() => {
  const idx = activeStudyIndex.value
  if (idx < 0 || studyList.length < 2) return null
  return studyList[(idx - 1 + studyList.length) % studyList.length]
})

const nextStudy = computed(() => {
  const idx = activeStudyIndex.value
  if (idx < 0 || studyList.length < 2) return null
  return studyList[(idx + 1) % studyList.length]
})

function openWork(slug: string) {
  if (!activeStudy.value && !focusedTile.value) modalTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
  focusedTile.value = null
  router.replace({ query: { ...route.query, work: slug } })
}

function openFocus(cell: MosaicCell) {
  modalTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
  focusedTile.value = cell
}

function openWorkByClient(slug: string) {
  if (CASE_STUDIES[slug]) {
    openWork(slug)
  } else {
    scrollToMosaic()
  }
}

function closeWork() {
  const q = { ...route.query }
  delete q.work
  router.replace({ query: q })
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Tab' && (activeStudy.value || focusedTile.value)) {
    const dialog = rootRef.value?.querySelector<HTMLElement>('.nh-lb')
    const focusable = dialog ? [...dialog.querySelectorAll<HTMLElement>('a[href], button:not(:disabled)')] : []
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (!first || !last) {
      e.preventDefault()
      dialog?.focus()
    } else if (e.shiftKey && (document.activeElement === first || !dialog?.contains(document.activeElement))) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && (document.activeElement === last || !dialog?.contains(document.activeElement))) {
      e.preventDefault()
      first.focus()
    }
    return
  }
  if (e.key === 'Escape') {
    if (focusedTile.value) focusedTile.value = null
    if (activeStudy.value) closeWork()
  }
}

function setDocumentScrollLock(locked: boolean) {
  if (typeof document === 'undefined') return
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

watch([activeStudy, focusedTile], ([study, tile]) => {
  if (study || tile) {
    pauseSmoothScroll()
    setDocumentScrollLock(true)
    nextTick(() => rootRef.value?.querySelector<HTMLButtonElement>('.nh-lb-close')?.focus())
  } else {
    setDocumentScrollLock(false)
    resumeSmoothScroll()
    nextTick(() => {
      if (modalTrigger?.isConnected) modalTrigger.focus()
      modalTrigger = null
    })
  }
}, { flush: 'post' })

onMounted(() => {
  if (isIntro.value) {
    runIntro()
  } else {
    dockIntro.value = false
    if (!activeStudy.value && !prefersReducedMotion()) {
      moonCompRef.value?.drawOrbit()
    }
  }

  window.addEventListener('keydown', onKey)

  const root = rootRef.value
  if (!root || prefersReducedMotion()) return

  const cleanups: Array<() => void> = []

  // 1. Subtle pointer parallax on starfield container (fine-pointer desktop only)
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let starRaf = 0
    let targetX = 0
    let targetY = 0
    const flushStars = () => {
      starRaf = 0
      starsX.value = targetX
      starsY.value = targetY
    }
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      targetX = -nx * 8
      targetY = -ny * 6
      if (!starRaf) starRaf = requestAnimationFrame(flushStars)
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    cleanups.push(() => {
      window.removeEventListener('pointermove', onPointerMove)
      if (starRaf) cancelAnimationFrame(starRaf)
    })
  }

  // 2. Subtle scroll depth perturbation on hero copy while hero is in viewport
  const heroEl = root.querySelector<HTMLElement>('.nh-hero')
  if (heroEl) {
    let heroVisible = true
    let scrollRaf = 0
    const updateScrollDepth = () => {
      scrollRaf = 0
      if (!heroVisible && window.scrollY > heroEl.offsetHeight) {
        copyY.value = -26
        copyOp.value = 0.35
        return
      }
      const h = heroEl.offsetHeight || 1
      const p = Math.min(1, Math.max(0, window.scrollY / h))
      copyY.value = -26 * p
      copyOp.value = 1 - 0.65 * p
    }
    const onScroll = () => {
      if (heroVisible && !scrollRaf) {
        scrollRaf = requestAnimationFrame(updateScrollDepth)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    cleanups.push(() => {
      window.removeEventListener('scroll', onScroll)
      if (scrollRaf) cancelAnimationFrame(scrollRaf)
    })
    if ('IntersectionObserver' in window) {
      const heroObs = new IntersectionObserver(([entry]) => {
        heroVisible = entry.isIntersecting
        if (heroVisible) onScroll()
      }, { threshold: 0 })
      heroObs.observe(heroEl)
      cleanups.push(() => heroObs.disconnect())
    }
  }

  // 3. Below-the-fold mosaic staggered reveal via native IntersectionObserver
  const revealTimers: number[] = []
  if ('IntersectionObserver' in window) {
    const mosaicCells = Array.from(root.querySelectorAll<HTMLElement>('.nh-mosaic-cell'))
    const thresholdY = window.innerHeight * 0.98
    const pendingCells = new Set(mosaicCells.filter((cell) => cell.getBoundingClientRect().top > thresholdY))
    if (pendingCells.size) {
      const revealCell = (target: HTMLElement, batchIdx = 0) => {
        if (!pendingCells.has(target)) return
        pendingCells.delete(target)
        const colEl = target.parentElement
        const colIdx = colEl?.parentElement ? Array.from(colEl.parentElement.children).indexOf(colEl) : 0
        const delayMs = Math.max(0, colIdx) * 45 + Math.min(batchIdx, 4) * 55
        target.style.transitionDelay = `${delayMs}ms`
        target.classList.remove('is-pending-reveal')
        target.classList.add('is-revealed')
        const clearId = window.setTimeout(() => {
          target.style.transitionDelay = ''
        }, delayMs + 650)
        revealTimers.push(clearId)
        revealObs.unobserve(target)
      }

      for (const cell of pendingCells) {
        cell.classList.add('is-pending-reveal')
      }
      const revealObs = new IntersectionObserver((entries) => {
        let batchIdx = 0
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          revealCell(entry.target as HTMLElement, batchIdx)
          batchIdx += 1
        }
      }, { rootMargin: '0px 0px 80px 0px', threshold: 0 })
      for (const cell of pendingCells) {
        revealObs.observe(cell)
      }

      const onRevealScroll = () => {
        if (!pendingCells.size) {
          window.removeEventListener('scroll', onRevealScroll)
          return
        }
        const cutoff = window.innerHeight + 80
        let batchIdx = 0
        for (const cell of Array.from(pendingCells)) {
          if (cell.getBoundingClientRect().top <= cutoff) {
            revealCell(cell, batchIdx)
            batchIdx += 1
          }
        }
        if (!pendingCells.size) {
          window.removeEventListener('scroll', onRevealScroll)
        }
      }
      window.addEventListener('scroll', onRevealScroll, { passive: true })

      cleanups.push(() => {
        revealObs.disconnect()
        window.removeEventListener('scroll', onRevealScroll)
        for (const id of revealTimers) clearTimeout(id)
      })
    }
  }

  // 4. Subtle phosphor cursor spotlight on project showcase cards
  cleanups.push(
    bindPointerSpotlight(
      root,
      '.nh-mosaic-cell > .image-card, .nh-mosaic-cell > .entry, .nh-mosaic-cell > .site-testimonial',
    ),
  )

  cleanupHomeEffects = () => {
    for (const fn of cleanups) fn()
  }
})

onBeforeUnmount(() => {
  if (introRaf) cancelAnimationFrame(introRaf)
  for (const id of introTimers) clearTimeout(id)
  introTimers.length = 0
  for (const anim of introAnimations) anim.cancel()
  introAnimations.length = 0
  stopScramble?.()
  stopNameMorph?.()
  stopScramble = null
  unlockIntroScroll?.()
  dockIntro.value = false
  quotePhase.value = null
  window.removeEventListener('keydown', onKey)
  setDocumentScrollLock(false)
  resumeSmoothScroll()
  if (cleanupHomeEffects) cleanupHomeEffects()
})

const stars = Array.from(
  [
    { left: '7%', top: '9%', width: '2px', height: '2px', opacity: 0.7 },
    { left: '16%', top: '31%', width: '1.5px', height: '1.5px', opacity: 0.45 },
    { left: '24%', top: '6%', width: '1px', height: '1px', opacity: 0.5 },
    { left: '31%', top: '22%', width: '2px', height: '2px', opacity: 0.35 },
    { left: '41%', top: '3%', width: '1.5px', height: '1.5px', opacity: 0.6 },
    { left: '58%', top: '5%', width: '1px', height: '1px', opacity: 0.45 },
    { left: '69%', top: '18%', width: '2px', height: '2px', opacity: 0.6 },
    { left: '77%', top: '4%', width: '1.5px', height: '1.5px', opacity: 0.4 },
    { left: '86%', top: '27%', width: '1px', height: '1px', opacity: 0.55 },
    { left: '93%', top: '11%', width: '2px', height: '2px', opacity: 0.5 },
  ],
  (base, i) => ({
    ...base,
    '--star-dx': `${(i % 2 === 0 ? 1 : -1) * (3 + (i % 4) * 1.5)}px`,
    '--star-dy': `${(i % 3 === 0 ? -1 : 1) * (2.5 + (i % 3) * 1.5)}px`,
    '--star-scale': `${1 + (i % 3) * 0.22}`,
    '--star-op-to': `${0.22 + ((i * 19) % 55) / 100}`,
    '--star-dur': `${2.8 + (i % 5) * 0.85}s`,
    '--star-delay': `${(i % 4) * 0.35}s`,
  }),
)
</script>

<style scoped>
.nh-page.is-intro .nh-halo,
.nh-page.is-intro .nh-reveal,
.nh-page.is-intro .nh-showcase,
.nh-page.is-intro .nh-mosaic {
  opacity: 0;
}

.nh-page {
  background: var(--color-bg);
  min-height: 100dvh;
  overflow-x: clip;
}

.nh-page > .nh-hero,
.nh-page > .nh-showcase,
.nh-page > .nh-mosaic {
  transition: transform 0.26s var(--ease-smooth-out), opacity 0.26s var(--ease-smooth-out);
}

.nh-page.is-receding > .nh-hero,
.nh-page.is-receding > .nh-showcase,
.nh-page.is-receding > .nh-mosaic {
  opacity: 0.35;
  transform: scale(0.96);
}

.nh-hero {
  --nh-h: clamp(520px, 100svh - 40px, 911px);
  --nh-moon-top: calc(var(--nh-h) * -10 / 911);
  --nh-moon-w: calc(var(--nh-h) * 1467 / 911);
  box-sizing: border-box;
  height: var(--nh-h);
  min-height: fit-content;
  padding: 0 24px calc(var(--nh-h) * 113 / 911);
  justify-content: center;
  align-items: flex-end;
  display: flex;
  position: relative;
}

.nh-stars {
  --nh-moon-r: calc(var(--nh-moon-w) * 375.5 / 1467);
  --nh-moon-cy: calc(var(--nh-moon-top) + var(--nh-moon-w) * 453 / 1467);
  pointer-events: none;
  -webkit-mask-image: radial-gradient(circle calc(6px + var(--nh-moon-r)) at 50% var(--nh-moon-cy), transparent 98%, var(--color-black) 100%);
  mask-image: radial-gradient(circle calc(6px + var(--nh-moon-r)) at 50% var(--nh-moon-cy), transparent 98%, var(--color-black) 100%);
  position: absolute;
  inset: 0;
  transition: transform 1.1s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes nh-star-drift {
  to {
    transform: translate3d(var(--star-dx, 0), var(--star-dy, 0), 0) scale(var(--star-scale, 1));
    opacity: var(--star-op-to, 0.4);
  }
}

.nh-star {
  background: var(--color-star);
  border-radius: 50%;
  position: absolute;
  animation: nh-star-drift var(--star-dur, 4s) ease-in-out var(--star-delay, 0s) infinite alternate;
}

.nh-halo {
  top: var(--nh-moon-top);
  width: var(--nh-moon-w);
  pointer-events: none;
  max-width: none;
  height: auto;
  left: 50%;
  transform: translate(-50%);
  position: absolute;
}

.nh-langs {
  z-index: 2;
  font-family: var(--font-geist-mono);
  letter-spacing: 0.3px;
  color: var(--color-text-placeholder);
  align-items: center;
  font-size: 13px;
  display: flex;
  position: absolute;
  top: 24px;
  right: 24px;
}

.nh-lang {
  color: var(--color-text-dim);
  min-width: 44px;
  min-height: 44px;
  display: inline-grid;
  place-items: center;
  padding: 8px;
  text-decoration: none;
  transition: color 0.15s ease-out;
}

.nh-langs-sep {
  text-align: center;
  width: 8px;
}

.lang-veil {
  z-index: 2147483000;
  background: var(--lang-veil-bg, var(--color-bg));
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s var(--ease-out);
  position: fixed;
  inset: 0;
}

.lang-veil.is-on {
  opacity: 1;
  pointer-events: auto;
  transition: opacity 0.28s var(--ease-out);
}

.nh-lang.is-active {
  color: var(--color-text-primary);
}

@media (hover: hover) {
  .nh-lang:not(.is-active):hover {
    color: var(--color-text-soft);
  }
}

.nh-copy {
  isolation: isolate;
  text-align: center;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  max-width: 783px;
  display: flex;
  position: relative;
}

.nh-identity {
  font-size: 16px;
  line-height: 1.5;
  font-weight: inherit;
  flex-direction: column;
  align-items: center;
  margin: 0;
  display: flex;
}

.nh-name {
  font-family: var(--font-display);
  letter-spacing: -0.03em;
  color: var(--color-text-primary);
  font-size: clamp(30px, 3.4vw, 44px);
  line-height: 1.1;
  font-weight: 600;
  cursor: default;
}

.nh-role {
  margin-top: 6px;
  color: var(--color-text-muted);
  font-size: 15px;
  font-weight: 500;
}

.nh-intro {
  max-width: 620px;
  font-family: var(--font-geist-sans);
  letter-spacing: -0.01em;
  color: var(--color-text-muted);
  text-wrap: pretty;
  white-space: pre-line;
  margin: 0;
  font-size: 16px;
  line-height: 1.55;
}

.nh-actions {
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  display: flex;
}

.nh-cta-wrap {
  display: inline-flex;
  position: relative;
}

.nh-cta {
  isolation: isolate;
  font-family: var(--font-public-sans);
  letter-spacing: -0.01em;
  text-transform: none;
  white-space: nowrap;
  color: #fafafa;
  background: var(--color-bg);
  border: 1px solid var(--color-shadow-strong);
  border-radius: 10px;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 8px 16px;
  font-size: 15px;
  font-weight: 500;
  line-height: 22px;
  text-decoration: none;
  transition: border-color 0.22s ease-out, box-shadow 0.22s ease-out, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
  display: inline-flex;
  position: relative;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), inset 0 0 0 1px rgba(255, 255, 255, 0.04), 0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 12px rgba(0, 0, 0, 0.25);
}

.nh-cta::after {
  content: "";
  z-index: -2;
  border-radius: inherit;
  pointer-events: none;
  background: var(--color-bg);
  transition: filter 0.22s;
  position: absolute;
  inset: 0;
}

.nh-cta.is-lit::after {
  filter: brightness(1.07);
}

.nh-cta-fill {
  z-index: -1;
  pointer-events: none;
  border-radius: 999px;
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
  background: radial-gradient(140px circle at var(--nh-cta-mx, 50%) var(--nh-cta-my, 50%), rgba(255, 255, 255, 0.5), transparent 70%);
  opacity: 0;
  transition: opacity 0.24s ease-out;
}

.nh-cta.is-lit .nh-cta-fill {
  opacity: 1;
}

.nh-cta-icon {
  opacity: 0.85;
  display: grid;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease-out;
}

.nh-cta:active,
.nh-secondary:active {
  transform: scale(0.985);
}

@media (hover: hover) and (pointer: fine) {
  .nh-cta:hover {
    transform: translateY(-1px);
  }
  .nh-cta:hover .nh-cta-icon {
    opacity: 1;
    transform: translateY(-0.5px);
  }
  .nh-secondary:hover {
    transform: translateY(-1px);
  }
}

.nh-secondary-wrap {
  display: inline-flex;
  position: relative;
}

.nh-secondary {
  isolation: isolate;
  overflow: hidden;
  font-family: var(--font-public-sans);
  letter-spacing: -0.01em;
  white-space: nowrap;
  color: var(--color-text-soft);
  background: transparent;
  border: 1px solid var(--color-border-glass-mid);
  border-radius: 999px;
  align-items: center;
  min-height: 44px;
  padding: 8px 20px;
  font-size: 15px;
  font-weight: 500;
  line-height: 22px;
  text-decoration: none;
  transition: color 0.22s ease-out, background-color 0.22s ease-out, border-color 0.22s ease-out, box-shadow 0.22s ease-out, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
  display: inline-flex;
  position: relative;
  box-shadow: inset 0 1px var(--color-border-glass);
}

.nh-secondary::before {
  content: "";
  z-index: -1;
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background: radial-gradient(120px circle at var(--nh-secondary-mx, 50%) var(--nh-secondary-my, 50%), var(--color-phosphor-16), transparent 72%);
  opacity: 0;
  transition: opacity 0.24s ease-out;
}

.nh-secondary:is(:hover, :focus-visible) {
  color: var(--color-accent);
  background-color: var(--color-bg);
  border-color: var(--color-phosphor-70);
  box-shadow: inset 0 0 0 1px var(--color-phosphor-outline);
}

.nh-secondary:is(:hover, :focus-visible)::before {
  opacity: 1;
}

.nh-secondary-halo {
  --halo: 24px;
  z-index: -1;
  inset: calc(var(--halo) * -1);
  pointer-events: none;
  filter: none;
  opacity: 0;
  -webkit-mask: radial-gradient(64px circle at calc(var(--nh-secondary-mx, 60px) + var(--halo)) calc(var(--nh-secondary-my, 18px) + var(--halo)), var(--color-black), transparent);
  mask: radial-gradient(64px circle at calc(var(--nh-secondary-mx, 60px) + var(--halo)) calc(var(--nh-secondary-my, 18px) + var(--halo)), var(--color-black), transparent);
  background: radial-gradient(circle, var(--color-halo-dot-mid) 0 0.8px, transparent 1px) 0 0 / 3px 3px;
  transition: opacity 0.24s ease-out;
  position: absolute;
}

.nh-secondary:is(:hover, :focus-visible) + .nh-secondary-halo {
  opacity: 1;
}

.nh-availability {
  font-family: var(--font-public-sans);
  color: var(--color-text-muted);
  align-items: center;
  gap: 8px;
  margin: -8px 0 0;
  font-size: 12px;
  line-height: 1.5;
  display: inline-flex;
}

.nh-availability-dot {
  background: var(--color-text-primary);
  border-radius: 50%;
  flex: none;
  width: 4px;
  height: 4px;
}

.nh-clients {
  z-index: 2;
  bottom: 24px;
  left: 24px;
  position: absolute;
}

.nh-clients-title {
  color: var(--color-text-primary);
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

.nh-clients ul {
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
}

.nh-client {
  font-family: var(--font-public-sans);
  letter-spacing: -0.01em;
  color: var(--color-text-dim);
  align-items: center;
  gap: 4px;
  font-size: 14px;
  line-height: 20px;
  text-decoration: none;
  transition: color 0.15s ease-out;
  display: inline-flex;
}

.nh-client svg {
  color: var(--color-accent);
  opacity: 0;
  transition: opacity 0.15s ease-out, transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
  transform: translate(-4px, 4px);
}

@media (hover: hover) {
  .nh-client:hover {
    color: var(--color-text-primary);
  }
  .nh-client:hover svg {
    opacity: 1;
    transform: none;
  }
}

@media (width <= 1199px) {
  .nh-clients { display: none; }
}

.nh-mosaic-cell > button.image-card:focus-visible,
.nh-cta:focus-visible,
.nh-client:focus-visible,
.nh-lang:focus-visible,
.nh-lb-close:focus-visible,
.nh-lb-ext:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

@media (width <= 767px) {
  .nh-hero {
    --nh-moon-w: min(195vw, 820px);
    --nh-moon-top: 72px;
    min-height: 0;
    gap: 16px;
    padding: calc(12px + var(--nh-moon-top) + var(--nh-moon-w) * 410 / 1283) 16px 96px;
  }
  .nh-clients ul { row-gap: 2px; column-gap: 14px; }
  .nh-clients-title { font-size: 13px; }
  .nh-client { font-size: 13px; }
  .nh-halo {
    top: var(--nh-moon-top);
    width: var(--nh-moon-w);
  }
  .nh-stars {
    --nh-moon-r: calc(var(--nh-moon-w) * 375.5 / 1283);
    --nh-moon-cy: calc(var(--nh-moon-top) + var(--nh-moon-w) * 376 / 1283);
  }
}


@media (width <= 767px) and (height <= 740px) {
  .nh-hero {
    --nh-moon-w: min(132vw, 440px);
    --nh-moon-top: 28px;
    gap: 14px;
    padding: calc(10px + var(--nh-moon-top) + var(--nh-moon-w) * 335 / 1283) 14px 92px;
  }
  .nh-copy {
    gap: 12px;
  }
  .nh-name {
    font-size: 26px;
  }
  .nh-role {
    font-size: 13px;
  }
  .nh-intro {
    font-size: 14px;
    line-height: 1.48;
  }
  .nh-availability {
    margin-top: -2px;
  }
  .nh-client {
    min-height: 36px;
  }
}

/* MOSAIC GRID */
.nh-mosaic {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  padding: 0 24px 106.67px;
  display: grid;
}

.nh-mosaic-column {
  align-self: start;
  gap: 24px;
  flex-direction: column;
  min-width: 0;
  display: flex;
}

.nh-mosaic-cell {
  flex-direction: column;
  min-width: 0;
  display: flex;
  flex-shrink: 0;
  transition: opacity 0.56s cubic-bezier(0.16, 1, 0.3, 1), transform 0.56s cubic-bezier(0.16, 1, 0.3, 1);
}

.nh-mosaic-cell.is-pending-reveal {
  opacity: 0;
  transform: translate3d(0, 22px, 0) scale(0.985);
}

.nh-mosaic-cell.is-revealed {
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
}

.nh-mosaic-cell > button.image-card {
  appearance: none;
  padding: 0;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.nh-mosaic-cell > * {
  flex: auto;
}

.image-card {
  background-color: var(--color-border-inset);
  border: 1px solid var(--color-border-subtle);
  border-radius: 7.434px;
  position: relative;
  overflow: hidden;
  width: 100%;
  flex-direction: column;
  height: auto;
  display: flex;
  container: media-tile / inline-size;
  text-decoration: none;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), inset 0 0 0 1px rgba(255, 255, 255, 0.03), 0 4px 12px rgba(0, 0, 0, 0.25), 0 1px 2px rgba(0, 0, 0, 0.4);
  transition:
    border-color 0.2s ease-out,
    transform 0.24s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.24s cubic-bezier(0.16, 1, 0.3, 1);
}

.image-card-cover {
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
}

.image-card-cover:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}

.image-card::after,
.site-testimonial::after,
.entry::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  border-radius: inherit;
  opacity: 0;
  background: radial-gradient(
    280px circle at var(--card-mx, 50%) var(--card-my, 50%),
    rgba(207, 234, 255, 0.13),
    transparent 68%
  );
  transition: opacity 0.22s ease-out;
}

.image-card-img {
  width: 100%;
  height: auto;
  aspect-ratio: var(--tile-ratio, 16 / 10);
  object-fit: cover;
  display: block;
  transform: scale(1);
  transition: transform 0.38s cubic-bezier(0.16, 1, 0.3, 1), filter 0.26s ease-out;
}

/* TESTIMONIALS */
.site-testimonial {
  box-sizing: border-box;
  width: 100%;
  font-family: var(--font-geist-sans);
  font-feature-settings: var(--geist-features);
  background-color: var(--color-surface-testimonial);
  border: 1px solid var(--color-border-subtle);
  border-radius: 7.434px;
  flex-direction: column;
  justify-content: flex-start;
  gap: 40px;
  padding: 20px;
  display: flex;
  position: relative;
  overflow: hidden;
  container: media-tile / inline-size;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), inset 0 0 0 1px rgba(255, 255, 255, 0.03), 0 4px 12px rgba(0, 0, 0, 0.25), 0 1px 2px rgba(0, 0, 0, 0.4);
  transition:
    border-color 0.2s ease-out,
    transform 0.24s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.24s cubic-bezier(0.16, 1, 0.3, 1);
}

.site-testimonial.is-light {
  background-color: #ffffff;
  border-color: #0000001a;
}

.site-testimonial-bg {
  object-fit: cover;
  z-index: 0;
  opacity: 0.25;
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
  transform: scale(1);
  transition: transform 0.42s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.24s ease-out;
}

.site-testimonial-cover {
  z-index: 1;
  border-radius: inherit;
  position: absolute;
  inset: 0;
}

.site-testimonial-shade {
  z-index: 1;
  background: linear-gradient(transparent, var(--color-shadow-soft) 45.14%, var(--color-black) 81.42%);
  position: absolute;
  inset: 0;
}

.site-testimonial.is-light .site-testimonial-shade {
  background: linear-gradient(#fff6, #fff 92.045%);
}

.site-testimonial-mark {
  z-index: 2;
  flex-shrink: 0;
  position: relative;
  pointer-events: none;
}

.site-testimonial-body {
  z-index: 2;
  flex-direction: column;
  gap: 20px;
  min-height: 0;
  display: flex;
  position: relative;
  pointer-events: none;
}

.site-testimonial-quote {
  color: var(--neutral-50);
  overflow-wrap: break-word;
  text-wrap: pretty;
  margin: 0;
  font-size: 14px;
  font-weight: 400;
  line-height: 1.6;
}

.site-testimonial.is-light .site-testimonial-quote,
.site-testimonial.is-light .site-testimonial-company,
.site-testimonial.is-light .site-testimonial-name {
  color: var(--color-border-subtle);
}

.site-testimonial-meta {
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px 16px;
  min-height: 20px;
  display: flex;
}

.site-testimonial-company {
  letter-spacing: -0.01em;
  color: var(--neutral-50);
  white-space: nowrap;
  font-size: 14px;
  font-weight: 600;
}

.site-testimonial-author {
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  min-width: 0;
  display: flex;
}

.site-testimonial-avatar {
  object-fit: cover;
  border-radius: 50%;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
}

.site-testimonial-name {
  letter-spacing: 0.5px;
  color: var(--neutral-50);
  white-space: nowrap;
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
}

.site-testimonial-name.is-link {
  pointer-events: auto;
  align-items: center;
  min-height: 48px;
  margin-block: -15px;
  margin-inline: -4px;
  padding-inline: 4px;
  display: inline-flex;
}

.site-testimonial-name.is-link:hover {
  text-underline-offset: 2px;
  text-decoration: underline;
}

.site-testimonial-role {
  color: #a4a5a1;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 13px;
  font-weight: 400;
  overflow: hidden;
}

/* ENTRY CARDS (WRITINGS & EXPERIMENTS as <article class="entry">) */
.entry {
  --phosphor: 207 234 255;
  aspect-ratio: 16 / 10;
  background-color: var(--color-surface);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10'%3E%3Crect x='4' y='4' width='1' height='1' fill='%23cfeaff' fill-opacity='0.14'/%3E%3C/svg%3E");
  background-position: 50%;
  border: 1px solid var(--color-border-subtle);
  border-radius: 7.434px;
  position: relative;
  overflow: hidden;
  container: media-tile / inline-size;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), inset 0 0 0 1px rgba(255, 255, 255, 0.03), 0 4px 12px rgba(0, 0, 0, 0.25), 0 1px 2px rgba(0, 0, 0, 0.4);
  transition:
    border-color 0.26s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.24s cubic-bezier(0.16, 1, 0.3, 1);
}

.entry .image-card {
  border: none;
  border-radius: 0;
  background-color: transparent;
  box-shadow: none;
  position: absolute;
  inset: 0;
}

.entry.is-object .image-card {
  background: transparent;
  width: auto;
  height: auto;
  inset: 9% 10%;
}

.entry.is-object .image-card-img {
  object-fit: contain;
  width: 100%;
  height: 100%;
}

.entry-link {
  z-index: 3;
  border-radius: inherit;
  position: absolute;
  inset: 0;
}

.entry-kind {
  z-index: 2;
  color: var(--neutral-100);
  filter: drop-shadow(0 1px 3px var(--color-shadow-deep));
  pointer-events: none;
  position: absolute;
  top: 16px;
  left: 16px;
  transition: color 0.24s ease-out, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) and (pointer: fine) {
  .nh-mosaic-cell > .image-card:hover,
  .nh-mosaic-cell > .entry:hover,
  .nh-mosaic-cell > .site-testimonial.is-linked:hover {
    border-color: var(--color-phosphor-40);
    transform: translate3d(0, -3px, 0);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(207, 234, 255, 0.12);
  }
  .nh-mosaic-cell > .image-card:hover::after,
  .nh-mosaic-cell > .entry:hover::after,
  .nh-mosaic-cell > .site-testimonial.is-linked:hover::after {
    opacity: 1;
  }
  .nh-mosaic-cell > .image-card:hover .image-card-img,
  .nh-mosaic-cell > .image-card:focus-visible .image-card-img,
  .nh-mosaic-cell > .image-card:focus-within .image-card-img {
    transform: scale(1.032);
    filter: brightness(1.04);
  }
  .nh-mosaic-cell > .entry:hover .image-card-img,
  .nh-mosaic-cell > .entry:focus-within .image-card-img {
    transform: scale(1.038);
  }
  .nh-mosaic-cell > .site-testimonial.is-linked:hover .site-testimonial-bg {
    transform: scale(1.045);
    opacity: 0.34;
  }
  .entry:hover .entry-kind,
  .entry:focus-within .entry-kind {
    color: var(--color-accent);
    transform: scale(1.08);
  }
  .nh-mosaic-cell > .image-card:hover .media-hover-stack,
  .nh-mosaic-cell > .image-card:hover .media-hover-links {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

.media-hover-links {
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 4;
  opacity: 0;
  transform: translate3d(0, -4px, 0);
  transition: opacity 0.2s ease-out, transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}

.media-hover-stack {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 14px;
  z-index: 2;
  pointer-events: none;
  opacity: 0;
  transform: translate3d(0, 6px, 0);
  transition: opacity 0.2s ease-out, transform 0.24s cubic-bezier(0.16, 1, 0.3, 1);
  padding: 6px 8px;
  border-radius: 8px;
  background: rgba(11, 11, 13, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.42);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  width: fit-content;
  max-width: calc(100% - 28px);
}

@media (prefers-reduced-transparency: reduce) {
  .media-hover-stack {
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    background: #0b0b0d;
  }
}

.nh-mosaic-cell > .image-card:focus-within .media-hover-stack,
.nh-mosaic-cell > .image-card:focus-within .media-hover-links {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

@container media-tile (width <= 300px) {
  .media-hover-stack {
    display: none;
  }
}

.nh-mosaic-cell > .image-card:active,
.nh-mosaic-cell > .entry:active,
.nh-mosaic-cell > .site-testimonial.is-linked:active {
  transform: translate3d(0, -1px, 0) scale(0.992);
}

.nh-mosaic-cell > .image-card:focus-visible,
.nh-mosaic-cell > .image-card:focus-within,
.nh-mosaic-cell > .entry:focus-within,
.nh-mosaic-cell > .site-testimonial.is-linked:focus-within {
  border-color: var(--color-accent);
}

@media (prefers-reduced-motion: reduce) {
  .nh-star {
    animation: none !important;
  }
  .nh-lb-enter-from .nh-lb-card,
  .nh-lb-enter-from .nh-lb-figure,
  .nh-lb-leave-to .nh-lb-card,
  .nh-lb-leave-to .nh-lb-figure {
    transform: none;
  }
  .nh-stars,
  .nh-mosaic-cell,
  .nh-cta,
  .nh-cta-icon,
  .nh-secondary,
  .image-card,
  .image-card::after,
  .image-card-img,
  .site-testimonial,
  .site-testimonial::after,
  .site-testimonial-bg,
  .entry,
  .entry::after,
  .entry-kind,
  .media-hover-stack,
  .media-hover-links {
    transition: border-color 0.2s ease-out, color 0.2s ease-out, opacity 0.2s ease-out !important;
    transform: none !important;
  }
  .nh-mosaic-cell.is-pending-reveal {
    opacity: 1 !important;
  }
}

.entry-excerpt {
  font-family: var(--font-public-sans);
  letter-spacing: -0.02em;
  color: rgb(var(--phosphor));
  text-wrap: pretty;
  align-items: center;
  margin: 0;
  padding: 0 clamp(20px, 8%, 40px);
  font-size: clamp(17px, 1.6vw, 23px);
  font-weight: 500;
  line-height: 1.25;
  position: absolute;
  inset: 0;
  display: flex;
}

@media (width <= 767px) {
  .nh-mosaic {
    flex-direction: column;
    gap: 16px;
    padding: 0 16px 124px;
    display: flex;
  }
  .nh-mosaic-column {
    display: contents;
  }
}

/* CASE STUDY MODAL & LIGHTBOX */
.nh-lb {
  z-index: 60;
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  background: var(--color-backdrop-modal);
  place-items: center;
  padding: 4vh 4vw;
  display: grid;
  position: fixed;
  inset: 0;
  overflow-y: auto;
}

@media (prefers-reduced-transparency: reduce) {
  .nh-lb {
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    background: var(--color-bg);
  }
}

/* Enter eases out at 250ms; leave is 150ms so closing feels immediate. */
.nh-lb-enter-active {
  transition: opacity var(--duration-enter) var(--ease-smooth-out);
}

.nh-lb-leave-active {
  transition: opacity var(--duration-exit) var(--ease-out);
}

.nh-lb-enter-from,
.nh-lb-leave-to {
  opacity: 0;
}

.nh-lb-enter-active .nh-lb-card,
.nh-lb-enter-active .nh-lb-figure {
  transition: transform var(--duration-enter) var(--ease-smooth-out);
}

.nh-lb-leave-active .nh-lb-card,
.nh-lb-leave-active .nh-lb-figure {
  transition: transform var(--duration-exit) var(--ease-out);
}

.nh-lb-enter-from .nh-lb-card,
.nh-lb-enter-from .nh-lb-figure {
  transform: translateY(12px) scale(var(--scale-enter));
}

.nh-lb-leave-to .nh-lb-card,
.nh-lb-leave-to .nh-lb-figure {
  transform: translateY(6px) scale(0.98);
}

.nh-lb-card {
  width: min(760px, 100%);
  background: var(--color-surface-modal);
  border: 1px solid var(--color-border-glass-strong);
  border-radius: 18px;
  padding: 26px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  box-shadow: 0 28px 72px var(--color-shadow-modal), inset 0 1px 0 rgba(207, 234, 255, 0.08);
}

.nh-lb-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}

.nh-lb-head-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.nh-lb-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  color: var(--color-phosphor-70);
  margin-top: 6px;
}

.nh-lb-title {
  margin: 0;
  font-size: 25px;
  font-weight: 500;
  color: var(--color-text-primary);
  letter-spacing: -0.025em;
}

.nh-lb-visit {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid var(--color-phosphor-30);
  background: rgba(96, 170, 255, 0.07);
  color: var(--color-accent);
  font-family: var(--font-geist-mono);
  font-size: 11.5px;
  text-decoration: none;
  transition: border-color 0.2s ease-out, background-color 0.2s ease-out, color 0.2s ease-out;
}

.nh-lb-visit:hover {
  border-color: var(--color-phosphor-50);
  background: rgba(96, 170, 255, 0.14);
  color: var(--color-text-primary);
}

.nh-lb-visit:focus-visible,
.nh-lb-close:focus-visible,
.nh-lb-nav-btn:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.nh-lb-close {
  width: 44px;
  height: 44px;
  flex: 0 0 44px;
  border-radius: 50%;
  border: 1px solid var(--color-border-glass-strong);
  background: var(--color-surface-close);
  color: var(--color-text-primary);
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
  transition: border-color 0.2s ease-out, background-color 0.2s ease-out, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) and (pointer: fine) {
  .nh-lb-close:hover {
    border-color: var(--color-phosphor-40);
    background: var(--color-surface-raised-top);
    transform: scale(1.05);
  }
}

.nh-lb-close:active {
  transform: scale(0.95);
}

.nh-lb-preview {
  aspect-ratio: 16 / 9;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--color-border-glass);
  background: #0d0e11;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}

.nh-lb-media {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.nh-lb-figure {
  margin: 0;
  display: grid;
  gap: 12px;
  max-width: 100%;
}

.nh-lb-focus-media {
  max-width: 100%;
  max-height: 80vh;
  border: 1px solid var(--color-border-subtle);
  border-radius: 7.434px;
  box-shadow: 0 28px 72px var(--color-shadow-modal), 0 8px 24px rgba(0, 0, 0, 0.5);
  display: block;
}

.nh-lb-legend {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  font-size: 13px;
  color: var(--color-text-dim);
}

.nh-lb-legend-title {
  color: var(--color-text-primary);
}

.nh-lb-summary {
  margin: 0;
  color: var(--color-text-body);
  font-size: 15px;
  line-height: 1.65;
  text-wrap: pretty;
}

.nh-lb-cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.nh-lb-col {
  padding: 16px;
  border-radius: 12px;
  border: 1px solid var(--color-border-soft);
  background: rgba(255, 255, 255, 0.02);
}

.nh-lb-col h3 {
  margin: 0 0 10px;
  font-size: 14px;
  color: var(--color-phosphor-85);
  font-weight: 600;
}

.nh-lb-col ul {
  margin: 0;
  padding-left: 16px;
  color: var(--color-text-soft);
  font-size: 13.5px;
  line-height: 1.65;
}

.nh-lb-col li + li {
  margin-top: 4px;
}

.nh-lb-nav {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid var(--color-border-soft);
}

.nh-lb-nav-btn {
  appearance: none;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--color-border-subtle);
  border-radius: 10px;
  padding: 11px 14px;
  min-height: 52px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
  cursor: pointer;
  color: inherit;
  text-align: left;
  transition: border-color 0.2s ease-out, background-color 0.2s ease-out;
}

.nh-lb-nav-btn.is-next {
  align-items: flex-end;
  text-align: right;
}

.nh-lb-nav-btn:hover {
  border-color: var(--color-phosphor-30);
  background: rgba(96, 170, 255, 0.05);
}

.nh-lb-nav-dir {
  font-size: 13px;
  color: var(--color-text-dim);
}

.nh-lb-nav-name {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--color-text-primary);
}

@media (width <= 600px) {
  .nh-lb-card {
    padding: 18px;
  }
  .nh-lb-head {
    flex-direction: column;
  }
  .nh-lb-head-actions {
    width: 100%;
    justify-content: space-between;
  }
  .nh-lb-cols,
  .nh-lb-nav {
    grid-template-columns: 1fr;
  }
  .nh-lb-nav-btn.is-next {
    align-items: flex-start;
    text-align: left;
  }
}
</style>
