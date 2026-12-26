<template>
  <div ref="rootRef" class="app-root">
    <LunarIntro v-if="showIntro" @revealed="onIntroRevealed" @done="onIntroDone" />
    <span class="sr-only" role="status" aria-live="polite" aria-atomic="false">
      {{ meta.designerName }}, {{ meta.role }}
    </span>

    <SiteHeader :locale="locale" :inert="Boolean(activeStudy || focusedTile)" />

    <main class="page nh-page" :class="{ 'is-receding': Boolean(activeStudy || focusedTile) }">
      <section class="nh-hero" :inert="Boolean(activeStudy || focusedTile)">
        <div class="nh-copy surface" :style="copyDepthStyle">
          <p class="eyebrow nh-role nh-reveal">{{ meta.role }}</p>
          <h1 class="nh-identity">
            <button
              ref="nameRef"
              type="button"
              class="nh-name nh-reveal nh-name-btn"
              :aria-pressed="altMode"
              :aria-label="locale === 'fr' ? `${displayName} — basculer entre le nom et le pseudonyme` : `${displayName} — toggle between name and handle`"
              @click="toggleDisplayName"
            >{{ displayName }}</button>
          </h1>
          <p class="nh-founder nh-reveal">
            {{ locale === 'fr' ? 'Fondateur d’' : 'Founder of ' }}<a href="https://exdevx.in" target="_blank" rel="noopener noreferrer">ExDevX</a>
          </p>
          <p class="nh-intro nh-reveal">{{ meta.intro }}</p>
          <div class="nh-actions nh-reveal">
            <a href="#works" class="btn btn-primary nh-cta" data-magnetic @click.prevent="scrollToMosaic">{{ meta.bookCall }}</a>
            <button type="button" class="btn nh-ask" data-magnetic aria-keyshortcuts="Meta+K Control+K" @click.stop="askAi">{{ locale === 'fr' ? 'Demander à l’IA' : 'Ask AI' }}</button>
            <NuxtLink :to="`${base}/audit`" class="btn btn-ghost nh-audit">{{ meta.auditCta }}</NuxtLink>
          </div>
          <p class="nh-availability nh-reveal mono">{{ meta.availability }}</p>
        </div>
        <div class="nh-globe surface">
          <div class="nh-stage" aria-hidden="true">
            <ClientOnly>
              <ThreeOrbitalGlobe />
            </ClientOnly>
          </div>
          <p class="nh-coords mono">
            <span>18.5204° N, 73.8567° E</span>
            <span>IST {{ istTime }}</span>
          </p>
        </div>
      </section>

      <section id="works" class="nh-section nh-showcase" :inert="Boolean(activeStudy || focusedTile)" aria-labelledby="nh-works">
        <div class="nh-head">
          <h2 id="nh-works">{{ locale === 'fr' ? 'Projets livrés' : 'Shipped work' }} <span class="mono">{{ String(studyList.length).padStart(2, '0') }} {{ locale === 'fr' ? 'PROJETS' : 'PROJECTS' }}</span></h2>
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

      <section class="nh-section nh-showcase nh-row" :inert="Boolean(activeStudy || focusedTile)">
        <div class="nh-tile surface" data-reveal>
          <h2>{{ locale === 'fr' ? 'Stack technique' : 'Core stack' }}</h2>
          <dl class="nh-stack">
            <div v-for="group in stackGroups" :key="group.label">
              <dt class="mono">{{ group.label }}</dt>
              <dd>{{ group.items }}</dd>
            </div>
          </dl>
        </div>
        <div class="nh-tile surface" data-reveal>
          <h2 id="nh-notes">{{ locale === 'fr' ? 'Carnet de terrain' : 'Field notes' }}</h2>
          <WritingsIndex :locale="locale" heading="h3" />
        </div>
        <div class="nh-tile nh-contact surface" data-reveal>
          <h2>Contact</h2>
          <a class="nh-mail" :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>
          <button type="button" class="btn" @click="copyEmail">{{ copyLabel }}</button>
          <span class="sr-only" role="status">{{ copyState === 'idle' ? '' : copyLabel }}</span>
        </div>
      </section>

      <section class="nh-section nh-mosaic" :inert="Boolean(activeStudy || focusedTile)" aria-labelledby="nh-art">
        <div class="nh-head">
          <h2 id="nh-art">{{ locale === 'fr' ? 'Visuels' : 'Artwork' }}</h2>
        </div>
        <ul class="nh-gallery" data-reveal>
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
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
                </svg>
              </button>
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
              :aria-label="locale === 'fr' ? 'Fermer' : 'Close'"
              @click="focusedTile = null"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
              </svg>
            </button>
          </figcaption>
        </figure>
      </div>
      </Transition>
    </main>

    <SiteDock :locale="locale" active-tab="home" :intro="dockIntro" :inert="Boolean(activeStudy || focusedTile)" />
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
  INTRO_STORAGE_KEY,
  INTRO_TIMING,
  REVEAL_SELECTORS,
} from '~/utils/introTimeline.mjs'
import { pauseSmoothScroll, prefersReducedMotion, resumeSmoothScroll, scrollToTarget } from '~/utils/motion'
import { mountReveals } from '~/utils/reveal'
import { morphTextScramble, playTextScramble } from '~/utils/textScramble'
import { copyText } from '~/utils/clipboard.mjs'

const props = defineProps<{
  locale: Locale
}>()

const route = useRoute()
const router = useRouter()
const base = computed(() => (props.locale === 'fr' ? '/fr' : ''))

const rootRef = ref<HTMLElement | null>(null)
const nameRef = ref<HTMLElement | null>(null)
const hasInitialWorkQuery = typeof route.query.work === 'string' && Boolean(CASE_STUDIES[route.query.work])

// The head script in app.vue adds `lunar-intro` to <html> on a first visit, so the
// SSR markup stays hidden until the overlay hands off. Client-only; never read on the server.
const introPending = import.meta.client && document.documentElement.classList.contains('lunar-intro')
const showIntro = ref(false)
const dockIntro = ref(false)

let unlockIntroScroll: (() => void) | null = null
let stopScramble: (() => void) | null = null
let stopNameMorph: (() => void) | null = null
const introTimers: Array<ReturnType<typeof setTimeout>> = []
const introAnimations: Animation[] = []
let cleanupHomeEffects: (() => void) | null = null

function clearIntroClass() {
  document.documentElement.classList.remove('lunar-intro')
}

function lockIntroScroll() {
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

function startIntro(): boolean {
  if (!introPending || hasInitialWorkQuery || prefersReducedMotion()) {
    clearIntroClass()
    return false
  }
  try {
    sessionStorage.setItem(INTRO_STORAGE_KEY, '1')
  } catch {
    // Storage blocked: the intro simply plays again next visit.
  }
  dockIntro.value = true
  showIntro.value = true
  lockIntroScroll()
  return true
}

// Overlay starts fading: stagger the hero in underneath it.
function onIntroRevealed() {
  const root = rootRef.value
  if (root && Element.prototype.animate) {
    REVEAL_SELECTORS.forEach((selector, idx) => {
      root.querySelectorAll<HTMLElement>(selector).forEach((target) => {
        introAnimations.push(
          target.animate(
            [
              { opacity: 0, transform: 'translate3d(0, 12px, 0)' },
              { opacity: 1, transform: 'none' },
            ],
            {
              duration: INTRO_TIMING.revealDurationMs,
              delay: INTRO_TIMING.revealStartMs + idx * INTRO_TIMING.revealStaggerMs,
              easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
              fill: 'backwards',
            },
          ),
        )
      })
    })
  }
  const stage = root?.querySelector<HTMLElement>('.nh-stage')
  if (stage) {
    introAnimations.push(stage.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: INTRO_TIMING.revealStartMs, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'backwards' }))
  }
  clearIntroClass()
  introTimers.push(
    setTimeout(() => {
      stopScramble?.()
      stopNameMorph?.()
      stopScramble = playTextScramble(
        rootRef.value,
        buildScrambleSchedule(INTRO_TIMING.scrambleOffsetMs, INTRO_TIMING.revealStaggerMs),
      )
    }, INTRO_TIMING.revealStartMs),
    setTimeout(() => {
      dockIntro.value = false
    }, INTRO_TIMING.revealStartMs + REVEAL_SELECTORS.length * INTRO_TIMING.revealStaggerMs),
  )
}

function onIntroDone() {
  showIntro.value = false
  unlockIntroScroll?.()
}

const meta = computed(() => HOME_META[props.locale])
const gallery = computed(() => getMosaicCells(props.locale).filter((cell) => cell.artwork))

const altMode = ref(false)
const displayName = computed(() => (altMode.value ? meta.value.altName : meta.value.designerName))

const focusedTile = ref<MosaicCell | null>(null)
let modalTrigger: HTMLElement | null = null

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

const EMAIL = 'abhayyy.dev@gmail.com'
const stackGroups = computed(() => [
  { label: 'Frontend', items: 'React, Next.js, TypeScript, React Native (Expo)' },
  { label: 'Backend', items: 'Node.js, Express, FastAPI, REST APIs' },
  { label: props.locale === 'fr' ? 'Données' : 'Data', items: 'PostgreSQL, MongoDB, Cloud Firestore' },
  { label: 'DevOps', items: 'Docker, Linux, Traefik, Caddy, GitHub Actions' },
])

const copyState = ref<'idle' | 'copied' | 'failed'>('idle')
const copyLabel = computed(() => {
  const fr = props.locale === 'fr'
  if (copyState.value === 'copied') return fr ? 'Copié' : 'Copied'
  if (copyState.value === 'failed') return fr ? 'Échec de la copie' : 'Copy failed'
  return fr ? 'Copier l’e-mail' : 'Copy email'
})
let copyTimer: ReturnType<typeof setTimeout> | undefined
async function copyEmail() {
  const ok = await copyText(navigator.clipboard, EMAIL)
  copyState.value = ok ? 'copied' : 'failed'
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => { copyState.value = 'idle' }, 1800)
}

function askAi() {
  window.dispatchEvent(new CustomEvent('portfolio:ask', { detail: {} }))
}

// Filled after mount, so server and client markup match.
const istTime = ref('--:--:--')
let clockTimer: ReturnType<typeof setInterval> | undefined
function tickClock() {
  istTime.value = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).format(new Date())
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
  if (activeStudy.value && (e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !e.metaKey && !e.ctrlKey && !e.altKey) {
    const target = e.target as HTMLElement | null
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return
    const neighbor = e.key === 'ArrowLeft' ? prevStudy.value : nextStudy.value
    if (neighbor) {
      e.preventDefault()
      openWork(neighbor.slug)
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
  startIntro()
  tickClock()
  clockTimer = setInterval(tickClock, 1000)

  window.addEventListener('keydown', onKey)

  const root = rootRef.value
  if (!root || prefersReducedMotion()) return

  const cleanups: Array<() => void> = [mountReveals(root)]

  // 2. Subtle scroll depth perturbation on hero copy while hero is in viewport
  const heroEl = root.querySelector<HTMLElement>('.nh-hero')
  if (heroEl) {
    let heroVisible = true
    let scrollRaf = 0
    const updateScrollDepth = () => {
      scrollRaf = 0
      if (!heroVisible && window.scrollY > heroEl.offsetHeight) {
        copyY.value = -14
        copyOp.value = 0.72
        return
      }
      const h = heroEl.offsetHeight || 1
      const p = Math.min(1, Math.max(0, window.scrollY / h))
      copyY.value = -14 * p
      copyOp.value = 1 - 0.28 * p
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

  cleanupHomeEffects = () => {
    for (const fn of cleanups) fn()
  }
})

onBeforeUnmount(() => {
  clearInterval(clockTimer)
  clearTimeout(copyTimer)
  for (const id of introTimers) clearTimeout(id)
  introTimers.length = 0
  for (const anim of introAnimations) anim.cancel()
  introAnimations.length = 0
  stopScramble?.()
  stopNameMorph?.()
  stopScramble = null
  unlockIntroScroll?.()
  dockIntro.value = false
  clearIntroClass()
  window.removeEventListener('keydown', onKey)
  setDocumentScrollLock(false)
  resumeSmoothScroll()
  if (cleanupHomeEffects) cleanupHomeEffects()
})
</script>

<style scoped>
.app-root { overflow-x: clip; }
.nh-hero { display: grid; grid-template-columns: minmax(0, 8fr) minmax(0, 4fr); gap: 16px; padding: 24px 0 48px; }
.nh-copy { display: flex; flex-direction: column; justify-content: center; align-items: flex-start; min-width: 0; padding: clamp(24px, 5vw, 64px); }
.nh-globe { position: relative; min-height: 420px; overflow: hidden; }
.nh-stage { position: absolute; inset: 0; pointer-events: none; }
.nh-coords { position: absolute; right: 16px; bottom: 12px; left: 16px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 12px; margin: 0; font-size: 11px; letter-spacing: 0.08em; }
.nh-identity { margin: 0; font-weight: inherit; }
.nh-name { display: block; min-height: 1.04em; font-family: var(--font-display); font-size: clamp(34px, 6.5vw, 76px); font-weight: 600; line-height: 1.04; letter-spacing: -0.03em; color: var(--color-text-primary); }
.nh-name-btn { appearance: none; padding: 0; border: 0; border-radius: 6px; background: transparent; text-align: left; cursor: pointer; }
.nh-founder { margin: 12px 0 0; color: var(--color-text-primary); }
.nh-founder a { color: var(--color-accent); text-underline-offset: 4px; }
.nh-intro { max-width: 52ch; margin: 16px 0 0; font-size: 16px; line-height: 1.6; text-wrap: pretty; }
.nh-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 28px; }
.nh-availability { margin: 24px 0 0; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; }
.nh-row { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 16px; }
.nh-tile { grid-column: span 4; min-width: 0; padding: 24px; }
.nh-tile h2 { margin: 0 0 16px; font-family: var(--font-display); font-size: 22px; letter-spacing: -0.02em; }
.nh-stack { display: grid; gap: 14px; margin: 0; font-size: 14px; }
.nh-stack dd { margin: 4px 0 0; }
.nh-contact { display: flex; flex-direction: column; align-items: flex-start; }
.nh-mail { margin-bottom: 16px; color: var(--color-text-primary); overflow-wrap: anywhere; }
@media (max-width: 900px) {
  .nh-hero { grid-template-columns: minmax(0, 1fr); }
  .nh-globe { min-height: 300px; }
  .nh-tile { grid-column: 1 / -1; }
}
.nh-head h2 .mono { margin-left: 10px; font-weight: 400; letter-spacing: 0.08em; }
.nh-section { padding: 48px 0; border-top: var(--hairline); scroll-margin-top: 16px; }
.nh-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 24px; }
.nh-head h2 { margin: 0; font-family: var(--font-display); font-size: clamp(24px, 3vw, 32px); letter-spacing: -0.02em; }
.nh-more { display: inline-flex; align-items: center; min-height: 40px; font-size: 14px; text-underline-offset: 4px; }
.nh-gallery { columns: 2 360px; column-gap: 16px; margin: 0; padding: 0; list-style: none; }
.nh-mosaic-cell { break-inside: avoid; margin-bottom: 16px; }
.nh-mosaic-cell.is-pending-reveal { opacity: 0; transform: translateY(12px); }
.nh-mosaic-cell.is-revealed { transition: opacity var(--duration-enter) var(--ease-out), transform var(--duration-enter) var(--ease-out); }
.image-card { position: relative; display: block; width: 100%; padding: 0; overflow: hidden; border: var(--hairline); border-radius: var(--radius); background: var(--color-surface-card); cursor: zoom-in; transition: border-color var(--duration-fast) var(--ease-out), box-shadow var(--duration-fast) var(--ease-out), transform var(--duration-press) var(--ease-out); }
@media (hover: hover) and (pointer: fine) {
  .image-card:hover { border-color: var(--color-phosphor-50); box-shadow: 0 0 28px var(--color-phosphor-16); }
}
.image-card:active { transform: scale(var(--scale-press)); }
.image-card img { display: block; width: 100%; height: auto; background: var(--color-border-glass-faint); }
.nh-caption { display: block; padding: 12px 14px; overflow: hidden; color: var(--color-text-muted); font-size: 14px; text-align: left; white-space: nowrap; text-overflow: ellipsis; }
@media (max-width: 480px) {
  .nh-gallery { columns: 1; }
}
.nh-mosaic-cell > button.image-card:focus-visible,
.nh-name-btn:focus-visible,
.nh-cta:focus-visible,
.nh-ask:focus-visible,
.nh-lb-close:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .nh-lb-enter-from .nh-lb-card,
  .nh-lb-enter-from .nh-lb-figure,
  .nh-lb-leave-to .nh-lb-card,
  .nh-lb-leave-to .nh-lb-figure {
    transform: none;
  }
  .nh-mosaic-cell,
  .nh-cta,
  .image-card {
    transition: border-color 0.2s var(--ease-out), color 0.2s var(--ease-out), opacity 0.2s var(--ease-out);
    transform: none;
  }
  .image-card:active,
  .nh-lb-close:active,
  .nh-lb-visit:active,
  .nh-lb-nav-btn:active {
    transform: none;
  }
  .nh-mosaic-cell.is-pending-reveal {
    opacity: 1;
  }
}
/* CASE STUDY MODAL & LIGHTBOX */
.nh-lb {
  z-index: var(--z-modal);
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
  box-shadow: 0 28px 72px var(--color-shadow-modal), inset 0 1px 0 rgb(var(--phosphor) / 0.08);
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
  background: rgb(var(--phosphor) / 0.08);
  color: var(--color-accent);
  font-family: var(--font-geist-mono);
  font-size: 11.5px;
  text-decoration: none;
  transition: border-color var(--duration-quick) var(--ease-out), background-color var(--duration-quick) var(--ease-out), color var(--duration-quick) var(--ease-out), transform var(--duration-press) var(--ease-out);
}
@media (hover: hover) and (pointer: fine) {
  .nh-lb-visit:hover {
    border-color: var(--color-phosphor-50);
    background: var(--color-phosphor-16);
    color: var(--color-text-primary);
  }
}
.nh-lb-visit:active {
  transform: scale(var(--scale-press));
}
.nh-lb-visit:focus-visible,
.nh-lb-close:focus-visible,
.nh-lb-nav-btn:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}
.nh-lb-close {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex: 0 0 44px;
  padding: 0;
  border-radius: 50%;
  border: 1px solid var(--color-border-glass-strong);
  background: var(--color-surface-close);
  color: var(--color-text-primary);
  cursor: pointer;
  transition: border-color var(--duration-quick) var(--ease-out), background-color var(--duration-quick) var(--ease-out), transform var(--duration-press) var(--ease-out);
}
@media (hover: hover) and (pointer: fine) {
  .nh-lb-close:hover {
    border-color: var(--color-phosphor-40);
    background: var(--color-surface-raised-top);
    transform: scale(1.05);
  }
}
.nh-lb-close:active {
  transform: scale(var(--scale-press));
}
.nh-lb-preview {
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-sm);
  overflow: hidden;
  border: 1px solid var(--color-border-glass);
  background: var(--color-surface);
  box-shadow: 0 8px 24px var(--color-shadow-panel);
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
  border-radius: var(--radius-sm);
  box-shadow: 0 28px 72px var(--color-shadow-modal), 0 8px 24px var(--color-shadow-panel);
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
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border-soft);
  background: var(--color-border-glass-subtle);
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
  background: var(--color-border-glass-subtle);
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
  transition: border-color var(--duration-quick) var(--ease-out), background-color var(--duration-quick) var(--ease-out), transform var(--duration-press) var(--ease-out);
}
.nh-lb-nav-btn.is-next {
  align-items: flex-end;
  text-align: right;
}
@media (hover: hover) and (pointer: fine) {
  .nh-lb-nav-btn:hover {
    border-color: var(--color-phosphor-30);
    background: rgb(var(--phosphor) / 0.06);
  }
}
.nh-lb-nav-btn:active {
  transform: scale(var(--scale-press));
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
/* Field notes (shared component) inside its tile. */
.nh-tile :deep(.wi-row) { grid-template-columns: minmax(0, 1fr); gap: 4px; padding: 14px 0; }
.nh-tile :deep(.wi-title) { font-size: 17px; }
</style>
