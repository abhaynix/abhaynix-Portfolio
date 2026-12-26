<!-- Featured-first project grid, shared by Home and /work. -->
<template>
  <div ref="gridRef" data-reveal-self data-reveal-stagger class="pc-grid" :class="{ 'is-filtered': filter !== 'all' }">
    <article
      v-for="(p, i) in projects"
      v-show="matches(p.slug)"
      :key="p.slug"
      class="pc glass"
      :class="{ 'is-featured': i < 2 }"
      :data-flip-id="p.slug"
      @pointermove="tilt"
      @pointerleave="untilt"
    >
      <div class="pc-body">
        <p class="mono pc-meta">{{ p.year }} · {{ p.tags }}</p>
        <component :is="heading" class="pc-title">
          <NuxtLink :to="`${base}/work/${p.slug}`" class="pc-link">{{ p.name }}</NuxtLink>
        </component>
        <p class="pc-summary">{{ p.summary }}</p>
        <TechStackBadges :stack="p.techStack" compact />
        <div v-if="p.liveUrl || p.repoUrl" class="pc-actions">
          <ProjectActionLinks
            :live-url="p.liveUrl"
            :repo-url="p.repoUrl"
            :project-name="p.name"
            :locale="locale"
            variant="pill"
          />
        </div>
      </div>
      <div class="pc-media">
        <ProjectPreview :slug="p.slug" :locale="locale" />
      </div>
    </article>

    <div v-if="!hasVisible" class="pc-empty surface" role="status">
      <p class="mono pc-empty-eyebrow">{{ locale === 'fr' ? 'Aucun résultat' : 'No matches' }}</p>
      <p class="pc-empty-copy">
        {{ locale === 'fr'
          ? 'Aucun projet ne correspond à ce filtre pour le moment.'
          : 'No projects match the selected filter right now.' }}
      </p>
      <button v-if="filter !== 'all'" type="button" class="btn btn-sm btn-ghost" @click="emit('reset')">
        {{ locale === 'fr' ? 'Afficher tous les projets' : 'Show all projects' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Locale } from '~/data/types'
import { getAllLocalizedProjects } from '~/data/work'
import { PROJECT_CATEGORIES, type WorkFilter } from '~/data/workFilters'
import { prefersReducedMotion } from '~/utils/motion'
import { mountReveals } from '~/utils/reveal'

if (import.meta.client) {
  gsap.registerPlugin(Flip)
}

const props = withDefaults(
  defineProps<{ locale: Locale; heading?: 'h2' | 'h3'; filter?: WorkFilter }>(),
  { heading: 'h2', filter: 'all' },
)
const emit = defineEmits<{ reset: [] }>()

const projects = computed(() => getAllLocalizedProjects(props.locale))
const base = computed(() => (props.locale === 'fr' ? '/fr' : ''))
const gridRef = ref<HTMLElement | null>(null)

function matches(slug: string) {
  return props.filter === 'all' || Boolean(PROJECT_CATEGORIES[slug]?.includes(props.filter))
}

const hasVisible = computed(() => projects.value.some((p) => matches(p.slug)))

let activeFlip: gsap.core.Timeline | null = null
let flipToken = 0

// FLIP: record positions synchronously before Vue patches the DOM, animate after.
watch(() => props.filter, () => {
  cleanup()
  cleanup = () => {}
  const token = ++flipToken
  if (!gridRef.value || prefersReducedMotion()) return
  const grid = gridRef.value
  const cards = grid.querySelectorAll<HTMLElement>('.pc')
  Flip.killFlipsOf(cards)
  activeFlip = null
  grid.style.minHeight = ''
  gsap.killTweensOf(cards)
  gsap.set(cards, { clearProps: 'opacity,transform' })

  const state = Flip.getState(cards)
  // Cards go absolute while they move; holding the height keeps the footer still.
  grid.style.minHeight = `${grid.offsetHeight}px`

  void nextTick(() => {
    if (!gridRef.value || token !== flipToken) return
    activeFlip = Flip.from(state, {
      duration: 0.36,
      ease: 'power3.out',
      absolute: true,
      onEnter: (entering) => gsap.fromTo(
        entering,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.28, ease: 'power3.out', clearProps: 'opacity,transform' },
      ),
      onLeave: (leaving) => gsap.fromTo(
        leaving,
        { opacity: 1, scale: 1 },
        { opacity: 0, scale: 0.96, duration: 0.15, ease: 'power2.out', clearProps: 'opacity,transform' },
      ),
      onComplete: () => {
        grid.style.minHeight = ''
        activeFlip = null
      },
      onInterrupt: () => {
        grid.style.minHeight = ''
        gsap.set(cards, { clearProps: 'opacity,transform' })
        activeFlip = null
      },
    })
  })
}, { flush: 'pre' })

function isFinePointer(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

function tilt(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || prefersReducedMotion() || !isFinePointer()) return
  const el = e.currentTarget as HTMLElement
  const r = el.getBoundingClientRect()
  gsap.killTweensOf(el, '--rx,--ry')
  el.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 4}deg`)
  el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 4}deg`)
}

function untilt(e: PointerEvent) {
  const el = e.currentTarget as HTMLElement
  if (prefersReducedMotion() || !isFinePointer()) {
    el.style.removeProperty('--rx')
    el.style.removeProperty('--ry')
    return
  }
  gsap.to(el, {
    '--rx': '0deg',
    '--ry': '0deg',
    duration: 0.28,
    ease: 'power3.out',
    onComplete: () => {
      el.style.removeProperty('--rx')
      el.style.removeProperty('--ry')
    },
  })
}

let cleanup = () => {}
onMounted(() => { cleanup = mountReveals(gridRef.value) })
onBeforeUnmount(() => {
  ++flipToken
  cleanup()
  if (gridRef.value) {
    const cards = gridRef.value.querySelectorAll<HTMLElement>('.pc')
    Flip.killFlipsOf(cards)
    gsap.killTweensOf(cards)
    gridRef.value.style.minHeight = ''
  } else {
    activeFlip?.kill()
  }
  activeFlip = null
})
</script>

<style scoped>
/* 2 + 3 bento on a 6-column track. */
.pc-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 16px;
}

.pc {
  position: relative;
  grid-column: span 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
  overflow: hidden;
  transition: border-color var(--duration-quick) var(--ease-out), box-shadow var(--duration-fast) var(--ease-out);
}

.pc.is-featured,
.is-filtered .pc {
  grid-column: span 3;
}

.pc-body { padding: 24px 24px 16px; }
.pc-meta { margin: 0 0 12px; }

.pc-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 600;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}

.is-featured .pc-title { font-size: clamp(22px, 2.4vw, 28px); }
.pc-link { color: inherit; text-decoration: none; }

/* The title link covers the whole card; action links sit above it. */
.pc-link::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
}

.pc-summary { margin: 12px 0 16px; font-size: 14px; line-height: 1.6; }
.pc-actions { position: relative; z-index: 1; width: fit-content; margin-top: 16px; }
.pc-media { display: flex; align-items: flex-end; padding: 0 24px; }

.pc-empty {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding: 28px;
}

.pc-empty-eyebrow {
  margin: 0;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-accent);
}

.pc-empty-copy {
  margin: 0;
  color: var(--color-text-secondary);
  font-size: 15px;
}

@media (hover: hover) and (pointer: fine) {
  .pc {
    transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  }
  .pc:hover {
    border-color: var(--color-phosphor-50);
    box-shadow: 0 0 28px var(--color-phosphor-16);
  }
}

/* Featured cards read across: copy left, product surface right. */
@media (min-width: 1001px) {
  .pc.is-featured,
  .is-filtered .pc {
    flex-direction: row;
    align-items: stretch;
  }
  .pc.is-featured .pc-body,
  .is-filtered .pc-body { flex: 1 1 58%; min-width: 0; padding-bottom: 24px; }
  .pc.is-featured .pc-media,
  .is-filtered .pc-media { flex: 1 1 42%; min-width: 0; padding: 40px 0 0; }
  .pc.is-featured .pc-media :deep(.pv),
  .is-filtered .pc-media :deep(.pv) { border-right: 0; border-radius: 10px 0 0 0; }
}

@media (max-width: 1000px) {
  .pc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .pc, .is-filtered .pc { grid-column: span 1; }
  .pc.is-featured { grid-column: 1 / -1; }
}

@media (max-width: 640px) {
  .pc-grid { grid-template-columns: minmax(0, 1fr); }
  .pc, .is-filtered .pc { grid-column: auto; }
}

@media (prefers-reduced-motion: reduce) {
  .pc { transform: none; }
}
</style>
