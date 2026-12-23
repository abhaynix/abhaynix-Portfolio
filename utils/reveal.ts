import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MOTION, prefersReducedMotion } from './motion'

/**
 * Scroll reveals and magnetic buttons for one view.
 * - [data-reveal]: fades up when it enters.
 * - [data-reveal-stagger]: its direct children enter in sequence.
 * - [data-magnetic]: leans slightly toward a fine pointer.
 * Content already on screen is never hidden, so SSR paint does not flash.
 */
export function mountReveals(root: HTMLElement | null): () => void {
  if (!root || prefersReducedMotion()) return () => {}
  gsap.registerPlugin(ScrollTrigger)
  const offscreen = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92

  const ctx = gsap.context(() => {
    const groups: Element[][] = [
      ...Array.from(root.querySelectorAll('[data-reveal]'), (el) => [el]),
      ...Array.from(root.querySelectorAll('[data-reveal-stagger]'), (el) => Array.from(el.children)),
    ]
    for (const group of groups) {
      const targets = group.filter(offscreen)
      if (!targets.length) continue
      gsap.from(targets, {
        autoAlpha: 0,
        y: 12,
        duration: MOTION.hero,
        stagger: MOTION.stagger,
        ease: MOTION.ease,
        clearProps: 'opacity,visibility,transform',
        scrollTrigger: { trigger: targets[0], start: 'top 92%', once: true },
      })
    }
  }, root)

  const cleanups: Array<() => void> = [() => ctx.revert()]
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    for (const el of root.querySelectorAll<HTMLElement>('[data-magnetic]')) {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.14, y: (e.clientY - r.top - r.height / 2) * 0.22, duration: 0.3 })
      }
      const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.4, ease: 'power3.out' })
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      cleanups.push(() => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', leave)
        gsap.killTweensOf(el)
      })
    }
  }
  return () => cleanups.forEach((fn) => fn())
}
