import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initSmoothScroll, MOTION } from '~/utils/motion'

export default defineNuxtPlugin((nuxtApp) => {
  gsap.registerPlugin(ScrollTrigger, Flip)
  gsap.defaults({ ease: MOTION.ease, duration: MOTION.overlay })
  nuxtApp.hook('app:mounted', () => {
    initSmoothScroll()
  })
  // Trigger positions are stale after a route change until the new page lays out.
  nuxtApp.hook('page:finish', () => {
    requestAnimationFrame(() => ScrollTrigger.refresh())
  })
})
