<template>
  <NuxtPage />
</template>

<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import { destroySmoothScroll, resetSmoothScroll } from '~/utils/motion'

const route = useRoute()
const runtimeConfig = useRuntimeConfig()

const verificationMeta: Array<{ name: string; content: string }> = []
if (runtimeConfig.public.googleSiteVerification) {
  verificationMeta.push({
    name: 'google-site-verification',
    content: String(runtimeConfig.public.googleSiteVerification),
  })
}
if (runtimeConfig.public.bingSiteVerification) {
  verificationMeta.push({
    name: 'msvalidate.01',
    content: String(runtimeConfig.public.bingSiteVerification),
  })
}
if (verificationMeta.length > 0) {
  useHead({ meta: verificationMeta })
}

// First visit of the session: hide the hero until the pixel-fill intro hands off.
// Runs before paint; skipped for reduced motion, returning navigation and storage errors.
useHead({
  script: [
    {
      key: 'lunar-intro-gate',
      innerHTML:
        "try{if(!sessionStorage.getItem('lunar-intro-seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&location.pathname.replace(/\\/$/,'').replace(/^\\/fr$/,'')==='')document.documentElement.classList.add('lunar-intro')}catch(e){}",
      tagPosition: 'head',
    },
  ],
})

// Scroll position is left to the router, which moves only after the old page has faded out.
// Momentum is cleared on leaving and again just before the router scrolls.
watch(() => route.path, resetSmoothScroll)
useNuxtApp().hook('page:transition:finish', resetSmoothScroll)

onBeforeUnmount(() => {
  destroySmoothScroll()
})
</script>
