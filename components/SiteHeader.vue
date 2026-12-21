<template>
  <header class="hd">
    <NuxtLink :to="locale === 'fr' ? '/fr' : '/'" class="hd-brand">
      Abhay Jadhav<span class="hd-handle">@abhaynix</span>
    </NuxtLink>
    <div class="hd-right">
      <NuxtLink :to="locale === 'fr' ? '/fr/audit' : '/audit'" class="hd-status t-beam">
        <span class="hd-dot" aria-hidden="true" />
        {{ locale === 'fr' ? 'Disponible' : 'Open for work' }}
      </NuxtLink>
      <nav class="hd-langs" aria-label="Language">
        <NuxtLink :to="enPath" :class="{ 'is-active': locale === 'en' }" lang="en">EN</NuxtLink>
        <NuxtLink :to="frPath" :class="{ 'is-active': locale === 'fr' }" lang="fr">FR</NuxtLink>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Locale } from '~/data/types'

defineProps<{ locale: Locale }>()
const route = useRoute()
const enPath = computed(() => route.path.replace(/^\/fr(?=\/|$)/, '') || '/')
const frPath = computed(() => (enPath.value === '/' ? '/fr' : `/fr${enPath.value}`))
</script>

<style scoped>
.hd {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  max-width: var(--page-max);
  margin: 0 auto;
  padding: 12px var(--gutter);
  border-bottom: var(--hairline);
}

.hd-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  min-height: 44px;
  color: var(--color-text-primary);
  font-family: var(--font-display);
  font-weight: 600;
  white-space: nowrap;
  text-decoration: none;
}

.hd-handle {
  color: var(--color-text-muted);
  font: 400 12px var(--font-geist-mono);
}

.hd-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.hd-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  border: var(--hairline);
  color: var(--color-text-secondary);
  font-size: 12px;
  white-space: nowrap;
  text-decoration: none;
}

.hd-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-status-success);
}

.hd-langs {
  display: flex;
  font: 12px var(--font-geist-mono);
}

.hd-langs a {
  display: grid;
  place-items: center;
  min-width: 36px;
  min-height: 44px;
  color: var(--color-text-muted);
  text-decoration: none;
}

.hd-langs a.is-active {
  color: var(--color-text-primary);
}

@media (max-width: 440px) {
  .hd-handle {
    display: none;
  }
}
</style>
