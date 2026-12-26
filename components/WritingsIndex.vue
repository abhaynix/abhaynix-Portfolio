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
  grid-template-columns: 76px minmax(0, 1fr);
  gap: 16px;
  padding: 20px 0;
  border-radius: var(--radius-sm);
  color: inherit;
  text-decoration: none;
  transition: transform var(--duration-press) var(--ease-out);
}

.wi-row:active {
  transform: scale(0.99);
}

.wi-row:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 4px;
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
  color: var(--color-text-primary);
  transition: color var(--duration-quick) var(--ease-out);
}

.wi-text {
  display: -webkit-box;
  margin-top: 8px;
  overflow: hidden;
  font-size: 14px;
  line-height: 1.55;
  color: var(--color-text-body);
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
}

@media (hover: hover) and (pointer: fine) {
  .wi-row:hover .wi-title {
    color: var(--color-accent);
  }
}

@media (max-width: 480px) {
  .wi-row {
    grid-template-columns: minmax(0, 1fr);
    gap: 6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wi-row {
    transition: none;
  }
  .wi-row:active {
    transform: none;
  }
}
</style>
