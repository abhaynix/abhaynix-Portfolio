import { onBeforeUnmount, onMounted, type Ref } from 'vue'
import { MOTION, prefersReducedMotion } from '~/utils/motion'

/**
 * Loads GSAP + ScrollTrigger on the client. These are the same module singletons a
 * global GSAP plugin registers, and registerPlugin() is safe to call more than once.
 */
export async function loadGsap() {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
  gsap.registerPlugin(ScrollTrigger)
  return { gsap, ScrollTrigger }
}

/**
 * Runs GSAP setup inside a context scoped to `root` and reverts it on unmount.
 * Does nothing when the visitor prefers reduced motion, so SSR markup stays as painted.
 */
export function useGsapContext(
  root: Ref<HTMLElement | null>,
  setup: (api: Awaited<ReturnType<typeof loadGsap>>, el: HTMLElement) => void,
) {
  let revert = () => {}
  let disposed = false
  onMounted(async () => {
    if (prefersReducedMotion()) return
    const api = await loadGsap()
    const el = root.value
    if (disposed || !el) return
    const ctx = api.gsap.context(() => setup(api, el), el)
    revert = () => ctx.revert()
  })
  onBeforeUnmount(() => {
    disposed = true
    revert()
  })
}

function isOwnedByNestedSelf(root: HTMLElement, el: Element): boolean {
  const owner = el.closest('[data-reveal-self]')
  return Boolean(owner && owner !== root && root.contains(owner))
}

/**
 * Reveals [data-reveal] blocks as they scroll into view. Only blocks still below the
 * fold are hidden first, so nothing the visitor already sees flashes out.
 * [data-count="60"] elements count up once from zero.
 */
export function useScrollReveal(root: Ref<HTMLElement | null>) {
  useGsapContext(root, ({ gsap, ScrollTrigger }, el) => {
    const candidates = [
      ...(el.matches('[data-reveal]') ? [el] : []),
      ...Array.from(el.querySelectorAll<HTMLElement>('[data-reveal]')).filter(
        (node) => !isOwnedByNestedSelf(el, node),
      ),
    ]
    const below = candidates.filter(
      (node) => node.getBoundingClientRect().top > window.innerHeight * 0.92,
    )

    if (below.length) {
      gsap.set(below, { opacity: 0, y: 10 })
      ScrollTrigger.batch(below, {
        start: 'top 92%',
        once: true,
        onEnter: (batch) => gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: MOTION.hero,
          ease: MOTION.ease,
          stagger: MOTION.stagger,
          clearProps: 'opacity,transform',
        }),
      })
    }

    el.querySelectorAll<HTMLElement>('[data-count]').forEach((node) => {
      if (isOwnedByNestedSelf(el, node)) return
      const end = Number(node.dataset.count)
      const state = { v: 0 }
      gsap.to(state, {
        v: end,
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: { trigger: node, start: 'top 95%', once: true },
        onStart: () => { node.textContent = '0' },
        onUpdate: () => { node.textContent = String(Math.round(state.v)) },
      })
    })
  })
}
