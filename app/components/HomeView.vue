<template>
  <div ref="rootRef" class="app-root">
    <span class="sr-only" role="status" aria-live="polite" aria-atomic="false">
      {{ meta.designerName }}, {{ meta.role }}
    </span>

    <main
      class="nh-page"
      :class="{ 'is-receding': Boolean(activeStudy || focusedTile) }"
    >
      <section class="nh-hero" :inert="Boolean(activeStudy || focusedTile)" :aria-hidden="Boolean(activeStudy || focusedTile)">
        <div class="nh-stars" aria-hidden="true">
          <span
            v-for="(star, i) in stars"
            :key="i"
            class="nh-star"
            :style="star"
          />
        </div>

        <DotMoon />

        <nav class="nh-langs" aria-label="Language">
          <NuxtLink
            to="/"
            class="nh-lang"
            :class="{ 'is-active': locale === 'en' }"
            lang="en"
            :aria-current="locale === 'en' ? 'true' : undefined"
          >EN</NuxtLink>
          <span class="nh-langs-sep" aria-hidden="true">/</span>
          <NuxtLink
            to="/fr"
            class="nh-lang"
            :class="{ 'is-active': locale === 'fr' }"
            lang="fr"
            :aria-current="locale === 'fr' ? 'true' : undefined"
          >FR</NuxtLink>
        </nav>

        <div class="nh-copy">
          <h1 class="nh-identity">
            <span
              class="nh-name"
              @mouseenter="toggleDisplayName"
            >{{ displayName }}</span>
            <span class="nh-role">{{ meta.role }}</span>
          </h1>

          <p class="nh-intro">{{ meta.intro }}</p>

          <div class="nh-actions">
            <span class="nh-cta-wrap">
              <a
                href="#book"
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
                    <rect x="2" y="3" width="10" height="9" rx="1.5" stroke="currentColor" stroke-width="1.25" />
                    <path d="M2 6H12M4.5 1.75V3.5M9.5 1.75V3.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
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

          <p class="nh-availability">
            <span class="nh-availability-dot" aria-hidden="true" />
            {{ meta.availability }}
          </p>
        </div>

        <nav class="nh-clients" aria-labelledby="nh-clients-title">
          <h2 id="nh-clients-title" class="nh-clients-title">{{ meta.clientsTitle }}</h2>
          <ul>
            <li v-for="client in clients" :key="client.name">
              <a
                :href="client.url"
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

      <nav id="works-mosaic" class="nh-mosaic" aria-label="Works" :inert="Boolean(activeStudy || focusedTile)" :aria-hidden="Boolean(activeStudy || focusedTile)">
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
                :src="buildTestimonialBgUri(cell.testimonialAccent || '#60aaff', cell.light)"
                alt=""
                class="site-testimonial-bg"
              />
              <a
                v-if="cell.workSlug"
                :href="`?work=${cell.workSlug}`"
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
                      :src="buildAvatarDataUri(cell.authorName?.slice(0, 1) || 'A', cell.light)"
                      :alt="cell.authorName || ''"
                      class="site-testimonial-avatar"
                      width="20"
                      height="20"
                    />
                    <a
                      href="#profile"
                      class="site-testimonial-name is-link"
                      @click.prevent="cell.workSlug ? openWork(cell.workSlug) : undefined"
                    >
                      {{ cell.authorName }}
                      <span class="sr-only"> ({{ meta.opensNewTab }})</span>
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
                      ? buildArtworkDataUri(cell.artwork, cell.ratio)
                      : buildArtworkDataUri({ variant: 'entry-excerpt', accent: '#cfeaff', title: cell.excerpt || cell.labelName }, cell.ratio)
                  "
                  :alt="cell.excerpt || cell.labelName"
                  class="image-card-img is-visible"
                  loading="lazy"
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
            <a
              v-else-if="cell.workSlug"
              :href="`?work=${cell.workSlug}`"
              class="image-card group has-hover-label"
              :aria-label="cell.labelName"
              :style="{ '--tile-ratio': cell.ratio || '16 / 10' }"
              @click.prevent="openWork(cell.workSlug)"
            >
              <img
                v-if="cell.mediaTag === 'video'"
                class="image-card-img is-visible"
                :src="buildArtworkDataUri(cell.artwork!, cell.ratio)"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
              />
              <img
                v-else
                :src="buildArtworkDataUri(cell.artwork!, cell.ratio)"
                :alt="cell.labelName"
                class="image-card-img is-visible"
                loading="lazy"
                decoding="async"
              />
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
            </a>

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
                v-if="cell.mediaTag === 'video'"
                class="image-card-img is-visible"
                :src="buildArtworkDataUri(cell.artwork!, cell.ratio)"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
              />
              <img
                v-else
                :src="buildArtworkDataUri(cell.artwork!, cell.ratio)"
                :alt="cell.labelName"
                class="image-card-img is-visible"
                loading="lazy"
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

      <section
        class="nh-tech-stack"
        aria-labelledby="nh-tech-stack-title"
        :inert="Boolean(activeStudy || focusedTile)"
        :aria-hidden="Boolean(activeStudy || focusedTile)"
      >
        <h2 id="nh-tech-stack-title">{{ locale === 'fr' ? 'Stack technique' : 'Tech Stack' }}</h2>
        <img
          src="https://skillicons.dev/icons?i=ts,js,python,react,nextjs,nodejs,express,mongodb,postgres,devto,docker,tailwind,linux,git"
          alt="TypeScript, JavaScript, Python, React, Next.js, Node.js, Express, MongoDB, PostgreSQL, Dev.to, Docker, Tailwind CSS, Linux, and Git"
          width="672"
          height="48"
          loading="lazy"
          decoding="async"
        />
      </section>

      <!-- Case Study Lightbox Modal -->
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
              <div class="nh-lb-eyebrow">{{ activeStudy.tags }} · {{ activeStudy.year }}</div>
              <h2 class="nh-lb-title">{{ activeStudy.name }}</h2>
            </div>
            <button
              type="button"
              class="nh-lb-close"
              aria-label="Close"
              @click="closeWork"
            >×</button>
          </div>

          <div class="nh-lb-preview">
            <img
              :src="buildArtworkDataUri(activeStudy.artwork, '16 / 9')"
              :alt="activeStudy.name"
              class="nh-lb-media"
            />
          </div>

          <p class="nh-lb-summary">{{ activeStudy.summary }}</p>

          <a
            v-if="activeStudy.url"
            :href="activeStudy.url"
            target="_blank"
            rel="noopener noreferrer"
            class="nh-lb-ext"
          >
            {{ activeStudy.linkLabel || activeStudy.url }} ↗
          </a>

          <div class="nh-lb-cols">
            <div>
              <h3>Deliverables</h3>
              <ul>
                <li v-for="d in activeStudy.deliverables" :key="d">{{ d }}</li>
              </ul>
            </div>
            <div>
              <h3>Highlights</h3>
              <ul>
                <li v-for="h in activeStudy.highlights" :key="h">{{ h }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Focus Lightbox Modal -->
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
            :src="buildArtworkDataUri(focusedTile.artwork, focusedTile.ratio)"
            :alt="focusedTile.labelName"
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
    </main>

    <SiteDock :locale="locale" active-tab="works" />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CASE_STUDIES, CLIENTS, SITE_META, getMosaicCells, type Locale, type MosaicCell } from '~/data/portfolio'
import { buildArtworkDataUri, buildAvatarDataUri, buildTestimonialBgUri } from '~/utils/svgArtwork'
import { getGsap, pauseSmoothScroll, prefersReducedMotion, resumeSmoothScroll, scrollToTarget } from '~/utils/motion'

const props = defineProps<{
  locale: Locale
}>()

const route = useRoute()
const router = useRouter()

const rootRef = ref<HTMLElement | null>(null)
let revertGsap: (() => void) | null = null
let removeStarPointer: (() => void) | null = null

const meta = computed(() => SITE_META[props.locale])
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

function toggleDisplayName() {
  altMode.value = !altMode.value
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

const activeStudy = computed(() => {
  const slug = typeof route.query.work === 'string' ? route.query.work : ''
  return slug ? CASE_STUDIES[slug] || null : null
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

function animateLightbox() {
  if (prefersReducedMotion()) return
  nextTick(() => {
    const root = rootRef.value
    if (!root) return
    const card = root.querySelector('.nh-lb-card, .nh-lb-figure')
    if (!card) return
    const { gsap } = getGsap()
    gsap.fromTo(
      card,
      { autoAlpha: 0, y: 18, scale: 0.96 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.36, ease: 'power3.out', clearProps: 'transform,opacity,visibility' },
    )
  })
}

watch([activeStudy, focusedTile], ([study, tile]) => {
  if (study || tile) {
    pauseSmoothScroll()
    animateLightbox()
    nextTick(() => rootRef.value?.querySelector<HTMLButtonElement>('.nh-lb-close')?.focus())
  } else {
    resumeSmoothScroll()
    nextTick(() => {
      if (modalTrigger?.isConnected) modalTrigger.focus()
      modalTrigger = null
    })
  }
}, { flush: 'post' })

onMounted(() => {
  window.addEventListener('keydown', onKey)

  const root = rootRef.value
  if (!root || prefersReducedMotion()) return

  const { gsap, ScrollTrigger } = getGsap()
  const ctx = gsap.context(() => {
    // 1. Staggered hero entrance
    const heroTargets = ['.nh-identity', '.nh-intro', '.nh-actions', '.nh-availability']
    gsap.fromTo(
      heroTargets,
      { autoAlpha: 0, y: 20 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.08,
        delay: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
      },
    )

    gsap.fromTo(
      '.nh-clients li',
      { autoAlpha: 0, x: -12 },
      {
        autoAlpha: 1,
        x: 0,
        duration: 0.6,
        stagger: 0.05,
        delay: 0.25,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
      },
    )

    // 2. Ambient starfield perturbations (subtle organic drift + twinkle)
    const starEls = gsap.utils.toArray<HTMLElement>('.nh-star')
    starEls.forEach((star, i) => {
      const dx = ((i % 2 === 0 ? 1 : -1) * (3 + (i % 4) * 1.5))
      const dy = ((i % 3 === 0 ? -1 : 1) * (2.5 + (i % 3) * 1.5))
      gsap.to(star, {
        x: dx,
        y: dy,
        scale: 1 + (i % 3) * 0.22,
        opacity: 0.22 + ((i * 19) % 55) / 100,
        duration: 2.8 + (i % 5) * 0.85,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: (i % 4) * 0.35,
      })
    })

    // Subtle pointer parallax perturbation on starfield container
    const starsWrap = root.querySelector<HTMLElement>('.nh-stars')
    if (starsWrap) {
      const sx = gsap.quickTo(starsWrap, 'x', { duration: 1.1, ease: 'power3.out' })
      const sy = gsap.quickTo(starsWrap, 'y', { duration: 1.1, ease: 'power3.out' })
      const onPointerMove = (e: PointerEvent) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2
        const ny = (e.clientY / window.innerHeight - 0.5) * 2
        sx(-nx * 8)
        sy(-ny * 6)
      }
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      removeStarPointer = () => window.removeEventListener('pointermove', onPointerMove)
    }

    // 3. Subtle scroll depth perturbation on hero copy
    gsap.to('.nh-copy', {
      y: -26,
      opacity: 0.35,
      ease: 'none',
      scrollTrigger: {
        trigger: '.nh-hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      },
    })

    // 4. Mosaic grid ScrollTrigger.batch staggered reveal
    const mosaicCells = gsap.utils.toArray<HTMLElement>('.nh-mosaic-cell')
    if (mosaicCells.length) {
      gsap.set(mosaicCells, { autoAlpha: 0, y: 26, scale: 0.985 })
      ScrollTrigger.batch(mosaicCells, {
        start: 'top 92%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            stagger: 0.055,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
          })
        },
      })
    }
  }, root)

  revertGsap = () => ctx.revert()
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  resumeSmoothScroll()
  if (removeStarPointer) removeStarPointer()
  if (revertGsap) revertGsap()
})

const stars = [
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
]
</script>

<style scoped>
.nh-page {
  background: var(--color-bg);
  min-height: 100dvh;
  overflow-x: clip;
}

.nh-page > .nh-hero,
.nh-page > .nh-mosaic,
.nh-page > .nh-tech-stack {
  transition: transform 0.52s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.52s cubic-bezier(0.22, 1, 0.36, 1);
}

.nh-page.is-receding > .nh-hero,
.nh-page.is-receding > .nh-mosaic,
.nh-page.is-receding > .nh-tech-stack {
  opacity: 0.35;
  transform: scale(0.96);
}

.nh-hero {
  --nh-h: clamp(520px, 100svh - 40px, 911px);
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
  --nh-moon-r: calc(var(--nh-h) * 375.5 / 911);
  --nh-moon-cy: calc(var(--nh-h) * 443 / 911);
  pointer-events: none;
  -webkit-mask-image: radial-gradient(circle calc(6px + var(--nh-moon-r)) at 50% var(--nh-moon-cy), transparent 98%, var(--color-black) 100%);
  mask-image: radial-gradient(circle calc(6px + var(--nh-moon-r)) at 50% var(--nh-moon-cy), transparent 98%, var(--color-black) 100%);
  position: absolute;
  inset: 0;
}

.nh-star {
  background: var(--color-star);
  border-radius: 50%;
  position: absolute;
}

.nh-halo {
  top: calc(var(--nh-h) * 67 / 911);
  width: calc(var(--nh-h) * 1283 / 911);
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
  font-family: var(--font-public-sans);
  letter-spacing: -0.76px;
  color: var(--color-text-primary);
  font-size: 25.333px;
  font-weight: 600;
  cursor: default;
}

.nh-role {
  font-family: var(--font-geist-mono);
  letter-spacing: -0.42px;
  text-transform: uppercase;
  color: var(--color-text-soft);
  font-size: 14px;
}

.nh-intro {
  max-width: 620px;
  font-family: var(--font-public-sans);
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
  color: var(--color-text-primary);
  background: var(--color-bg);
  border: 1px solid var(--color-shadow-strong);
  border-radius: 10px;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  font-size: 15px;
  font-weight: 500;
  line-height: 22px;
  text-decoration: none;
  transition: border-color 0.22s ease-out, box-shadow 0.22s ease-out, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
  display: inline-flex;
  position: relative;
  box-shadow: inset 0 1px var(--color-border-hover), inset 0 0 0 1px var(--color-border-glass-faint), 0 1px 2px var(--color-shadow-soft), 0 4px 12px var(--color-shadow-light);
}

.nh-cta::after {
  content: "";
  z-index: -2;
  border-radius: inherit;
  pointer-events: none;
  background: linear-gradient(var(--color-button-top), var(--color-button-bottom));
  transition: opacity 0.22s;
  position: absolute;
  inset: 0;
  box-shadow: inset 0 1px var(--color-border-hover), inset 0 0 0 1px var(--color-border-glass-faint);
}

.nh-cta.is-lit {
  border-color: var(--color-phosphor-90);
}

.nh-cta.is-lit::after {
  opacity: 0;
}

.nh-cta-fill {
  z-index: -1;
  pointer-events: none;
  border-radius: 9px;
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
  background: radial-gradient(140px circle at var(--nh-cta-mx, 50%) var(--nh-cta-my, 50%), var(--color-phosphor-16), transparent 70%);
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
  border-radius: 10px;
  align-items: center;
  padding: 8px 16px;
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
  background: radial-gradient(circle, var(--color-halo-dot-mid) 0 0.8px, transparent 1px) 0 0 / 3px 3px fixed;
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
  font-family: var(--font-geist-mono);
  letter-spacing: 0.3px;
  text-transform: uppercase;
  color: var(--color-text-primary);
  margin: 0 0 8px;
  font-size: 12px;
  font-weight: 400;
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
  .nh-hero {
    height: auto;
    min-height: var(--nh-h);
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
    gap: 28px;
    padding: 120px 24px 36px;
  }
  .nh-clients {
    position: static;
    width: 100%;
    text-align: center;
  }
  .nh-clients ul {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    column-gap: 18px;
    row-gap: 6px;
  }
  .nh-clients-title { margin-bottom: 4px; }
  .nh-client { min-height: 40px; }
  .nh-client svg { opacity: 1; transform: none; }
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
  .nh-clients-title { font-size: 11px; }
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

@media (width <= 1199px) and (height <= 740px) {
  .nh-hero {
    gap: 16px;
    padding-top: 84px;
    padding-bottom: 92px;
  }
  .nh-copy {
    gap: 14px;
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
    font-size: 22px;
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
  padding: 0 16px 16px;
  display: grid;
}

.nh-tech-stack {
  padding: clamp(48px, 8vw, 88px) 24px clamp(64px, 10vw, 112px);
  text-align: center;
}

.nh-tech-stack h2 {
  margin: 0 0 24px;
  color: var(--color-text-primary);
  font-family: var(--font-geist-mono);
  font-size: clamp(18px, 2vw, 24px);
  font-weight: 500;
  letter-spacing: -0.04em;
}

.nh-tech-stack img {
  display: block;
  width: min(672px, 100%);
  height: auto;
  margin-inline: auto;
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
  transition: border-color 0.26s cubic-bezier(0.22, 1, 0.36, 1), transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.image-card-img {
  width: 100%;
  height: auto;
  aspect-ratio: var(--tile-ratio, 16 / 10);
  object-fit: cover;
  display: block;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), filter 0.32s ease-out;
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
  transition: border-color 0.26s cubic-bezier(0.22, 1, 0.36, 1), transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.entry .image-card {
  border: none;
  border-radius: 0;
  background-color: transparent;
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
  .nh-mosaic-cell:hover > .image-card,
  .nh-mosaic-cell:hover > .entry {
    border-color: var(--color-phosphor-30);
    transform: translateY(-2px);
  }
  .image-card:hover .image-card-img,
  .entry:hover .image-card-img {
    transform: scale(1.028);
    filter: brightness(1.04);
  }
  .entry:hover .entry-kind {
    color: var(--color-accent);
    transform: scale(1.08);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nh-cta,
  .nh-cta-icon,
  .nh-secondary,
  .image-card,
  .image-card-img,
  .entry,
  .entry-kind {
    transition: border-color 0.2s ease-out, color 0.2s ease-out, opacity 0.2s ease-out !important;
    transform: none !important;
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

.nh-lb-card {
  width: min(680px, 100%);
  background: var(--color-surface-modal);
  border: 1px solid var(--color-border-glass-strong);
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  box-shadow: 0 24px 64px var(--color-shadow-modal);
}

.nh-lb-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}

.nh-lb-eyebrow {
  font-family: var(--font-geist-mono);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-phosphor-70);
  margin-bottom: 6px;
}

.nh-lb-title {
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  color: var(--color-text-primary);
  letter-spacing: -0.02em;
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
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--color-border-glass);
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
  display: block;
}

.nh-lb-legend {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  font-family: var(--font-geist-mono);
  font-size: 12px;
  text-transform: uppercase;
  color: var(--color-text-dim);
}

.nh-lb-legend-title {
  color: var(--color-text-primary);
}

.nh-lb-summary {
  margin: 0;
  color: var(--color-text-body);
  font-size: 15px;
  line-height: 1.6;
}

.nh-lb-ext {
  align-self: flex-start;
  font-family: var(--font-geist-mono);
  font-size: 12px;
  color: var(--color-accent);
  text-decoration: none;
  border-bottom: 1px solid var(--color-phosphor-30);
  padding-bottom: 2px;
  transition: color 0.15s ease-out, border-color 0.15s ease-out;
}

.nh-lb-ext:hover {
  color: var(--color-text-primary);
  border-color: var(--color-text-primary);
}

.nh-lb-cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.nh-lb-cols h3 {
  margin: 0 0 8px;
  font-family: var(--font-geist-mono);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-dim);
}

.nh-lb-cols ul {
  margin: 0;
  padding-left: 16px;
  color: var(--color-text-soft);
  font-size: 13.5px;
  line-height: 1.6;
}

@media (width <= 600px) {
  .nh-lb-cols {
    grid-template-columns: 1fr;
  }
}
</style>
