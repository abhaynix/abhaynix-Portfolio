<template>
  <NuxtPage />
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  destroySmoothScroll,
  initSmoothScroll,
  refreshScrollTriggers,
  resumeSmoothScroll,
  scrollToTarget,
} from '~/utils/motion'

const route = useRoute()

onMounted(() => {
  initSmoothScroll()
})

watch(
  () => route.path,
  async () => {
    resumeSmoothScroll()
    await nextTick()
    scrollToTarget(0, { immediate: true })
    setTimeout(() => {
      refreshScrollTriggers()
    }, 60)
  },
)

onBeforeUnmount(() => {
  destroySmoothScroll()
})
</script>
