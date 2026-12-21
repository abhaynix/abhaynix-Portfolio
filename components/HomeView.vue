<template>
  <div ref="rootRef" class="app-root">
    <SiteLoaderQuote v-if="quotePhase" :hiding="quotePhase === 'out'" :locale="locale" />
    <span class="sr-only" role="status" aria-live="polite" aria-atomic="false">
      {{ meta.designerName }}, {{ meta.role }}
    </span>

    <SiteHeader :locale="locale" :inert="Boolean(activeStudy || focusedTile)" />

    <main class="page nh-page" :class="{ 'is-receding': Boolean(activeStudy || focusedTile), 'is-intro': isIntro }">
      <section class="nh-hero" :inert="Boolean(activeStudy || focusedTile)">
        <div class="nh-copy" :style="copyDepthStyle">
          <h1 class="nh-identity">
            <span ref="nameRef" class="nh-name nh-reveal" @mouseenter="toggleDisplayName">{{ displayName }}</span>
            <span class="nh-role nh-reveal">{{ meta.role }}</span>
          </h1>
          <p class="nh-intro nh-reveal">{{ meta.intro }}</p>
          <div class="nh-actions nh-reveal">
            <a href="#works" class="btn btn-primary" @click.prevent="scrollToMosaic">{{ meta.bookCall }}</a>
            <NuxtLink :to="`${base}/audit`" class="btn">{{ meta.auditCta }}</NuxtLink>
          </div>
          <p class="nh-availability nh-reveal mono">{{ meta.availability }}</p>
        </div>
        <div class="nh-stage">
          <div class="nh-stars nh-reveal" :style="starsTransformStyle" aria-hidden="true">
            <span v-for="(star, i) in stars" :key="i" class="nh-star" :style="star" />
          </div>
          <DotMoon ref="moonCompRef" />
        </div>
      </section>

      <section id="works" class="nh-section nh-showcase" :inert="Boolean(activeStudy || focusedTile)" aria-labelledby="nh-works">
        <div class="nh-head">
          <h2 id="nh-works">{{ locale === 'fr' ? 'Projets livrés' : 'Shipped work' }}</h2>
          <NuxtLink :to="`${base}/work`" class="nh-more">{{ locale === 'fr' ? 'Toutes les études' : 'All case studies' }}</NuxtLink>
        </div>
        <ProjectCards :locale="locale" heading="h3" />
      </section>

      <section class="nh-section nh-showcase" :inert="Boolean(activeStudy || focusedTile)" aria-labelledby="nh-live">
        <div class="nh-head">
          <h2 id="nh-live">{{ locale === 'fr' ? 'En direct' : 'Live right now' }}</h2>
        </div>
        <ShowcaseTiles :locale="locale" />
      </section>

      <section class="nh-section nh-showcase" :inert="Boolean(activeStudy || focusedTile)" aria-labelledby="nh-notes">
        <div class="nh-head">
          <h2 id="nh-notes">{{ locale === 'fr' ? 'Carnet de terrain' : 'Field notes' }}</h2>
        </div>
        <WritingsIndex :locale="locale" heading="h3" />
      </section>

      <section class="nh-section nh-mosaic" :inert="Boolean(activeStudy || focusedTile)" aria-labelledby="nh-art">
        <div class="nh-head">
          <h2 id="nh-art">{{ locale === 'fr' ? 'Visuels' : 'Artwork' }}</h2>
        </div>
        <ul class="nh-gallery">
          <li v-for="cell in gallery" :key="cell.id" class="nh-mosaic-cell">
            <button
              type="button"
              class="image-card"
              :aria-label="cell.workSlug ? cell.labelName : `${locale === 'fr' ? 'Agrandir' : 'Focus'}: ${cell.labelName}`"
              @click="cell.workSlug ? openWork(cell.workSlug) : openFocus(cell)"
            >
              <img
                :src="getArtworkPath(cell.artwork!, cell.ratio)"
                :alt="cell.labelName"
                :width="parseArtworkDims(cell.ratio).w"
                :height="parseArtworkDims(cell.ratio).h"
                loading="lazy"
                decoding="async"
              />
              <span class="nh-caption">{{ cell.labelName }}</span>
            </button>
          </li>
        </ul>
      </section>

      <SiteFooter :locale="locale" :inert="Boolean(activeStudy || focusedTile)" />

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

    <SiteDock :locale="locale" active-tab="home" :intro="dockIntro" />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CASE_STUDIES, HOME_META, getMosaicCells } from '~/data/home'
import type { Locale, MosaicCell } from '~/data/types'
import { getArtworkPath, parseArtworkDims } from '~/utils/artworkRef'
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
const base = computed(() => (props.locale === 'fr' ? '/fr' : ''))

const rootRef = ref<HTMLElement | null>(null)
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
const gallery = computed(() => getMosaicCells(props.locale).filter((cell) => cell.artwork))

const altMode = ref(false)
const displayName = computed(() => (altMode.value ? meta.value.altName : meta.value.designerName))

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
  const fromText = displayName.value
  altMode.value = !altMode.value
  const toText = displayName.value
  stopNameMorph?.()
  await nextTick()
  stopNameMorph = morphTextScramble(el, fromText, toText)
}

function scrollToMosaic() {
  scrollToTarget('#works')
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
        const delayMs = Math.min(batchIdx, 4) * 40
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
      '.nh-mosaic-cell > .image-card',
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
.nh-page.is-intro .nh-mosaic { opacity: 0; }
.app-root { overflow-x: clip; }
.nh-hero { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 32px; align-items: center; min-height: min(640px, calc(100svh - 120px)); padding: 32px 0; }
.nh-identity { margin: 0; font-weight: inherit; }
.nh-name { display: block; min-height: 1.04em; font-family: var(--font-display); font-size: clamp(44px, 7vw, 80px); font-weight: 600; line-height: 1.04; letter-spacing: -0.04em; color: var(--color-text-primary); white-space: nowrap; }
.nh-role { display: block; margin-top: 12px; font-size: 18px; color: var(--color-accent); }
.nh-intro { max-width: 46ch; margin: 20px 0 0; font-size: 17px; line-height: 1.65; }
.nh-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
.nh-availability { margin: 20px 0 0; }
.nh-stage { position: relative; aspect-ratio: 1; min-width: 0; }
.nh-halo { position: absolute; top: 12%; left: 50%; width: 140%; max-width: none; transform: translate(-50%); pointer-events: none; }
.nh-stars { position: absolute; inset: 0; pointer-events: none; }
.nh-star { position: absolute; border-radius: 50%; background: var(--color-star); }
.nh-section { padding: 48px 0; border-top: var(--hairline); scroll-margin-top: 16px; }
.nh-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 24px; }
.nh-head h2 { margin: 0; font-family: var(--font-display); font-size: clamp(24px, 3vw, 32px); letter-spacing: -0.02em; }
.nh-more { display: inline-flex; align-items: center; min-height: 40px; font-size: 14px; text-underline-offset: 4px; }
.nh-gallery { columns: 2 360px; column-gap: 16px; margin: 0; padding: 0; list-style: none; }
.nh-mosaic-cell { break-inside: avoid; margin-bottom: 16px; }
.nh-mosaic-cell.is-pending-reveal { opacity: 0; transform: translateY(12px); }
.nh-mosaic-cell.is-revealed { transition: opacity var(--duration-enter) var(--ease-out), transform var(--duration-enter) var(--ease-out); }
.image-card { position: relative; display: block; width: 100%; padding: 0; overflow: hidden; border: var(--hairline); border-radius: var(--radius-sm); background: var(--color-surface-card); cursor: zoom-in; transition: transform var(--duration-press) var(--ease-out); }
.image-card:active { transform: scale(var(--scale-press)); }
.image-card img { display: block; width: 100%; height: auto; }
.nh-caption { display: block; padding: 12px 14px; overflow: hidden; color: var(--color-text-muted); font-size: 14px; text-align: left; white-space: nowrap; text-overflow: ellipsis; }
@media (max-width: 860px) {
  .nh-hero { grid-template-columns: minmax(0, 1fr); gap: 0; min-height: 0; }
  .nh-stage { order: -1; aspect-ratio: 16 / 11; overflow: hidden; }
  .nh-halo { top: 6%; width: 130%; }
}
@media (max-width: 480px) {
  .nh-gallery { columns: 1; }
}
.nh-mosaic-cell > button.image-card:focus-visible,
.nh-cta:focus-visible,
.nh-client:focus-visible,
.nh-lb-close:focus-visible,
.nh-lb-ext:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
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
@media (max-width: 480px) {
  .nh-lb-head { flex-direction: column-reverse; align-items: stretch; }
  .nh-lb-head-actions { justify-content: flex-end; flex-wrap: wrap; }
}
</style>
