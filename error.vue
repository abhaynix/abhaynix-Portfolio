<script setup lang="ts">
import { computed } from 'vue'
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const route = useRoute()
const locale = computed(() => route.path === '/fr' || route.path.startsWith('/fr/') ? 'fr' : 'en')
const homePath = computed(() => locale.value === 'fr' ? '/fr' : '/')
const isNotFound = computed(() => props.error.statusCode === 404)
const code = computed(() => isNotFound.value ? '404' : String(props.error.statusCode || 500))

useHead({
  htmlAttrs: { lang: locale },
  title: computed(() => isNotFound.value
    ? (locale.value === 'fr' ? 'Page introuvable — Abhay Jadhav' : 'Page not found — Abhay Jadhav')
    : (locale.value === 'fr' ? 'Erreur — Abhay Jadhav' : 'Something went wrong — Abhay Jadhav')),
  meta: [
    { name: 'robots', content: 'noindex, nofollow' },
  ],
})

function returnHome() {
  clearError({ redirect: homePath.value })
}
</script>

<template>
  <div class="nf-root">
    <main class="nf-page">
      <NuxtLink :to="homePath" class="nf-brand">
        Abhay Jadhav
      </NuxtLink>

      <section class="nf-message" aria-labelledby="nf-title">
        <p class="nf-eyebrow">{{ locale === 'fr' ? 'ERREUR DE NAVIGATION' : 'NAVIGATION ERROR' }}</p>
        <p class="nf-code" aria-hidden="true">{{ code }}</p>
        <h1 id="nf-title">
          {{ isNotFound
            ? (locale === 'fr' ? 'Cette page est introuvable.' : 'This page can’t be found.')
            : (locale === 'fr' ? 'Un problème est survenu.' : 'Something went wrong.') }}
        </h1>
        <p class="nf-description">
          {{ isNotFound
            ? (locale === 'fr' ? 'Cette page semble avoir quitté son orbite.' : 'Looks like this page drifted out of orbit.')
            : (locale === 'fr' ? 'Réessayez ou retournez au portfolio.' : 'Try again or head back to the portfolio.') }}
        </p>
        <button type="button" class="nf-home" @click="returnHome">
          {{ locale === 'fr' ? 'Retour au portfolio' : 'Back to the portfolio' }}
          <span aria-hidden="true">↗</span>
        </button>
      </section>
    </main>

    <SiteDock :locale="locale" active-tab="none" />
  </div>
</template>

<style scoped>
.nf-root {
  min-height: 100dvh;
  background: var(--color-bg);
  color: var(--color-text-primary);
}

.nf-page {
  box-sizing: border-box;
  min-height: 100dvh;
  padding: 28px 24px 132px;
  display: grid;
  grid-template-rows: auto 1fr;
  justify-items: center;
  position: relative;
  overflow: hidden;
}

.nf-brand {
  justify-self: start;
  color: var(--color-text-primary);
  font-family: var(--font-geist-mono);
  font-size: 12px;
  letter-spacing: 0.04em;
  text-decoration: none;
}

.nf-brand:focus-visible,
.nf-home:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 4px;
}

.nf-message {
  align-self: center;
  width: min(100%, 560px);
  margin-top: -28px;
  text-align: center;
}

.nf-eyebrow {
  margin: 0 0 12px;
  color: var(--color-text-muted);
  font-family: var(--font-geist-mono);
  font-size: 11px;
  letter-spacing: 0.12em;
}

.nf-code {
  margin: 0;
  color: var(--color-accent);
  font-family: var(--font-geist-sans);
  font-size: clamp(104px, 24vw, 184px);
  font-weight: 500;
  letter-spacing: -0.1em;
  line-height: 0.95;
  padding-right: 0.1em;
}

.nf-message h1 {
  margin: 18px 0 8px;
  font-family: var(--font-geist-sans);
  font-size: clamp(24px, 5vw, 36px);
  font-weight: 500;
  letter-spacing: -0.045em;
}

.nf-description {
  margin: 0;
  color: var(--color-text-body);
  font-family: var(--font-public-sans);
  font-size: 15px;
  line-height: 1.6;
}

.nf-home {
  min-height: 46px;
  margin-top: 26px;
  padding: 0 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  border: 1px solid var(--color-phosphor-30);
  border-radius: 999px;
  background: var(--color-surface);
  color: var(--color-text-primary);
  font: 500 13px var(--font-public-sans);
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.nf-home:hover {
  border-color: var(--color-accent);
  background: var(--color-surface-raised-bottom);
}

.nf-home span {
  color: var(--color-accent);
}

@media (max-width: 600px) {
  .nf-page {
    padding: 20px 18px 124px;
  }

  .nf-message {
    margin-top: -12px;
  }
}
</style>
