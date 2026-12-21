<template>
  <ul class="wi">
    <li v-for="item in list" :key="item.slug">
      <NuxtLink :to="`${locale === 'fr' ? '/fr' : ''}/writings/${item.slug}`" class="wi-row">
        <span class="mono">{{ item.date }}</span>
        <span class="wi-body">
          <component :is="heading" class="wi-title">{{ item.title }}</component>
          <span class="wi-text">{{ item.intro[0] }}</span>
        </span>
      </NuxtLink>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getWritings } from '~/data/writings'
import type { Locale } from '~/data/types'

const props = withDefaults(defineProps<{ locale: Locale; heading?: 'h2' | 'h3' }>(), { heading: 'h2' })
const list = computed(() => Object.values(getWritings(props.locale)))
</script>

<style scoped>
.wi {
  margin: 0;
  padding: 0;
  list-style: none;
}

.wi li + li {
  border-top: var(--hairline);
}

.wi-row {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr);
  gap: 16px;
  padding: 24px 0;
  color: inherit;
  text-decoration: none;
}

.wi-body {
  display: block;
  min-width: 0;
}

.wi-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.02em;
  transition: color var(--duration-quick) ease;
}

.wi-text {
  display: -webkit-box;
  margin-top: 8px;
  overflow: hidden;
  font-size: 14px;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.wi-row:hover .wi-title {
  color: var(--color-accent);
}
</style>
