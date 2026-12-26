<template>
  <div class="app-root home">
    <SiteHeader :locale="locale" />

    <main ref="mainRef" class="page">
      <HeroBento :locale="locale" />
      <WorkBento :locale="locale" />
      <DetailBento :locale="locale" />
      <SiteFooter :locale="locale" />
    </main>

    <SiteDock :locale="locale" active-tab="home" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DetailBento from '~/components/home/DetailBento.vue'
import HeroBento from '~/components/home/HeroBento.vue'
import WorkBento from '~/components/home/WorkBento.vue'
import { useGsapContext } from '~/composables/useScrollReveal'
import { CASE_STUDIES } from '~/data/home'
import type { Locale } from '~/data/types'
import '~/assets/css/home.css'

const props = defineProps<{ locale: Locale }>()
const route = useRoute()
const router = useRouter()
const mainRef = ref<HTMLElement | null>(null)

// Older shared links open a case study as /?work=slug. Send them to its page.
onMounted(() => {
  const slug = typeof route.query.work === 'string' ? route.query.work : ''
  if (slug && CASE_STUDIES[slug]) {
    void router.replace(`${props.locale === 'fr' ? '/fr' : ''}/work/${slug}`)
  }
})

// Only tiles still below the fold are hidden first, so painted content never flashes.
useGsapContext(mainRef, ({ gsap, ScrollTrigger }, el) => {
  const below = Array.from(el.querySelectorAll<HTMLElement>('[data-bento]'))
    .filter((node) => node.getBoundingClientRect().top > window.innerHeight * 0.86)
  if (!below.length) return
  gsap.set(below, { autoAlpha: 0, y: 16 })
  ScrollTrigger.batch(below, {
    start: 'top 86%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.07, clearProps: 'transform,opacity,visibility' }),
  })
})
</script>
