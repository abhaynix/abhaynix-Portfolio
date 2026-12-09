<template>
  <NuxtPage />
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  destroySmoothScroll,
  initSmoothScroll,
  resumeSmoothScroll,
  scrollToTarget,
} from '~/utils/motion'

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

onMounted(() => {
  initSmoothScroll()
})

watch(
  () => route.path,
  async () => {
    resumeSmoothScroll()
    await nextTick()
    scrollToTarget(0, { immediate: true })
  },
)

onBeforeUnmount(() => {
  destroySmoothScroll()
})
</script>
