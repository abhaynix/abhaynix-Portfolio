<template>
  <div class="app-root">
    <main class="au-page">
      <nav class="au-top" aria-label="Breadcrumb">
        <NuxtLink :to="locale === 'fr' ? '/fr' : '/'" class="au-link">
          {{ locale === 'fr' ? '← Retour' : '← Back' }}
        </NuxtLink>

        <div class="au-langs">
          <NuxtLink
            to="/audit"
            class="au-link"
            :class="{ 'is-active': locale === 'en' }"
            lang="en"
          >EN</NuxtLink>
          <span class="au-sep" aria-hidden="true">/</span>
          <NuxtLink
            to="/fr/audit"
            class="au-link"
            :class="{ 'is-active': locale === 'fr' }"
            lang="fr"
          >FR</NuxtLink>
        </div>
      </nav>

      <div class="au-content">
        <FreeAuditForm :locale="locale" />
      </div>
    </main>

    <SiteDock :locale="locale" active-tab="none" />
  </div>
</template>

<script setup lang="ts">
import type { Locale } from '~/data/types'

defineProps<{
  locale: Locale
}>()
</script>

<style scoped>
.au-page {
  background: var(--color-bg);
  color: var(--color-text-secondary);
  min-height: 100dvh;
  padding: 88px 20px 128px;
  position: relative;
  font-family: var(--font-public-sans);
  display: flex;
  flex-direction: column;
}

.au-top {
  position: absolute;
  top: 20px;
  left: 24px;
  right: 24px;
  height: 36px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: var(--color-text-dim);
}

.au-langs {
  display: flex;
  align-items: center;
  gap: 6px;
}

.au-sep {
  color: var(--color-text-placeholder);
}

.au-link {
  color: var(--color-text-dim);
  text-decoration: none;
  min-width: 44px;
  min-height: 44px;
  display: inline-grid;
  place-items: center;
  padding: 6px 8px;
  transition: color 0.15s ease-out;
}

.au-link.is-active,
.au-link:hover {
  color: var(--color-text-primary);
}

.au-link:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
  border-radius: 6px;
}

.au-content {
  width: 100%;
  margin: auto 0;
  padding: 16px 0;
}

@media (min-width: 820px) {
  .au-page {
    padding: 96px 32px 140px;
  }
}
</style>
