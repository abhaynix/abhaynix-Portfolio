import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type Lenis from 'lenis'

let lenisInstance: Lenis | null = null
let lenisRafId = 0
let lenisPaused = false
let idleInitHandle: number | null = null
let initCanceled = false

/** Shared GSAP timing: snappy ease-out, no overshoot. Durations are in seconds. */
export const MOTION = { ease: 'power3.out', micro: 0.16, overlay: 0.36, hero: 0.32, stagger: 0.04 } as const

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Lenis runs on gsap.ticker so smooth scroll and ScrollTrigger share one clock.
function runLenisRaf(time: number): void {
  lenisInstance?.raf(time * 1000)
}

function startLenisRaf(): void {
  if (!lenisInstance || lenisPaused || lenisRafId) return
  gsap.ticker.add(runLenisRaf)
  lenisRafId = 1
}

function stopLenisRaf(): void {
  if (!lenisRafId) return
  gsap.ticker.remove(runLenisRaf)
  lenisRafId = 0
}

/**
 * Lazily initializes Lenis smooth wheel scrolling on fine-pointer desktop devices
 * after idle so mobile and initial hydration pay zero JS or rAF cost.
 */
export function initSmoothScroll(): null {
  if (typeof window === 'undefined' || prefersReducedMotion()) return null
  if (lenisInstance || idleInitHandle !== null) return null
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return null

  initCanceled = false
  const boot = async () => {
    idleInitHandle = null
    if (initCanceled || lenisInstance || prefersReducedMotion()) return
    try {
      const { default: LenisCtor } = await import('lenis')
      if (initCanceled || lenisInstance) return
      lenisInstance = new LenisCtor({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.4,
      })
      gsap.registerPlugin(ScrollTrigger)
      lenisInstance.on('scroll', ScrollTrigger.update)
      if (lenisPaused) {
        lenisInstance.stop()
        return
      }
      startLenisRaf()
    } catch {
      // Ignore lazy-load failures and fall back to native browser scrolling.
    }
  }

  if ('requestIdleCallback' in window) {
    idleInitHandle = window.requestIdleCallback(() => {
      void boot()
    }, { timeout: 1200 })
  } else {
    idleInitHandle = window.setTimeout(() => {
      void boot()
    }, 250)
  }

  return null
}

export function destroySmoothScroll(): void {
  initCanceled = true
  if (idleInitHandle !== null && typeof window !== 'undefined') {
    if ('cancelIdleCallback' in window) {
      window.cancelIdleCallback(idleInitHandle)
    } else {
      clearTimeout(idleInitHandle)
    }
    idleInitHandle = null
  }
  stopLenisRaf()
  if (lenisInstance) {
    lenisInstance.destroy()
    lenisInstance = null
  }
}

export function pauseSmoothScroll(): void {
  lenisPaused = true
  stopLenisRaf()
  lenisInstance?.stop()
}

export function resumeSmoothScroll(): void {
  lenisPaused = false
  lenisInstance?.start()
  startLenisRaf()
}

/** Drops any in-flight momentum so it cannot override a scroll set by someone else. */
export function resetSmoothScroll(): void {
  pauseSmoothScroll()
  resumeSmoothScroll()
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

  const behavior = options.immediate || prefersReducedMotion() ? 'auto' : 'smooth'
  if (typeof target === 'number') {
    window.scrollTo({ top: target + (options.offset ?? 0), behavior })
  } else {
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
    if (!el) return
    if (options.offset) {
      const top = el.getBoundingClientRect().top + window.scrollY + options.offset
      window.scrollTo({ top, behavior })
    } else {
      el.scrollIntoView({ behavior })
    }
  }
}

