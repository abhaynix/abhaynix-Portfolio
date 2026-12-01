import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

let pluginRegistered = false
let lenisInstance: Lenis | null = null
let tickerCallback: ((time: number) => void) | null = null

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function getGsap() {
  if (typeof window !== 'undefined' && !pluginRegistered) {
    gsap.registerPlugin(ScrollTrigger)
    pluginRegistered = true
  }
  return { gsap, ScrollTrigger }
}

/**
 * Initializes Lenis smooth scrolling and binds it to GSAP's ticker and ScrollTrigger.
 */
export function initSmoothScroll(): Lenis | null {
  if (typeof window === 'undefined' || prefersReducedMotion()) return null
  if (lenisInstance) return lenisInstance

  const { gsap: g, ScrollTrigger: st } = getGsap()
  const lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
  })

  lenis.on('scroll', st.update)

  tickerCallback = (time: number) => {
    lenis.raf(time * 1000)
  }
  g.ticker.add(tickerCallback)
  g.ticker.lagSmoothing(0)

  lenisInstance = lenis
  return lenis
}

export function destroySmoothScroll(): void {
  if (tickerCallback) {
    const { gsap: g } = getGsap()
    g.ticker.remove(tickerCallback)
    tickerCallback = null
  }
  if (lenisInstance) {
    lenisInstance.destroy()
    lenisInstance = null
  }
}

export function pauseSmoothScroll(): void {
  lenisInstance?.stop()
}

export function resumeSmoothScroll(): void {
  lenisInstance?.start()
}

export function scrollToTarget(
  target: string | number | HTMLElement,
  options: { immediate?: boolean; offset?: number; duration?: number } = {},
): void {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      duration: options.immediate ? 0 : options.duration ?? 1.15,
      immediate: options.immediate ?? false,
      offset: options.offset ?? 0,
    })
    return
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: options.immediate ? 'auto' : 'smooth' })
  } else if (typeof target === 'string') {
    document.querySelector(target)?.scrollIntoView({ behavior: options.immediate ? 'auto' : 'smooth' })
  } else {
    target.scrollIntoView({ behavior: options.immediate ? 'auto' : 'smooth' })
  }
}

export function refreshScrollTriggers(): void {
  if (typeof window === 'undefined') return
  const { ScrollTrigger: st } = getGsap()
  st.refresh()
}

/**
 * Runs a staggered GSAP entrance animation on matching elements inside `root`,
 * returning a cleanup function for `onBeforeUnmount`.
 */
export function createEntranceContext(
  root: HTMLElement | null,
  targets: string,
  options: { y?: number; duration?: number; stagger?: number; delay?: number } = {},
): () => void {
  if (!root || prefersReducedMotion()) return () => {}
  const { gsap: g } = getGsap()
  const { y = 18, duration = 0.65, stagger = 0.06, delay = 0.04 } = options

  const ctx = g.context(() => {
    const els = root.querySelectorAll(targets)
    if (!els.length) return
    g.fromTo(
      els,
      { autoAlpha: 0, y },
      {
        autoAlpha: 1,
        y: 0,
        duration,
        stagger,
        delay,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
      },
    )
  }, root)

  return () => ctx.revert()
}
