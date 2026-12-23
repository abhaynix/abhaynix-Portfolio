<template>
  <header class="hd">
    <div class="hd-inner">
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
      <a class="hd-icon" href="https://github.com/abhaynix" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.43 2.86 8.16 6.84 9.49.5.09.69-.21.69-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.26-.45-1.28.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10Z" /></svg>
      </a>
      <a class="hd-icon" href="https://www.linkedin.com/in/abhay-jadhav-56a623309" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" /></svg>
      </a>
    </div>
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
  position: sticky;
  top: 0;
  z-index: 40;
  border-bottom: var(--hairline);
  background: rgba(11, 11, 11, 0.78);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
}

.hd-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  max-width: var(--page-max);
  margin: 0 auto;
  padding: 8px var(--gutter);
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

.hd-icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: var(--hairline);
  border-radius: 8px;
  color: var(--color-text-secondary);
}

.hd-icon:hover {
  border-color: var(--color-phosphor-50);
  color: var(--color-accent);
}

@media (max-width: 620px) {
  .hd-handle,
  .hd-icon {
    display: none;
  }
}
</style>
