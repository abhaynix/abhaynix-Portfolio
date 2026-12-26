<script setup lang="ts">
import { computed } from 'vue'
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const route = useRoute()
const locale = computed(() => route.path === '/fr' || route.path.startsWith('/fr/') ? 'fr' : 'en')
const homePath = computed(() => locale.value === 'fr' ? '/fr' : '/')
const workPath = computed(() => locale.value === 'fr' ? '/fr/work' : '/work')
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

      <section class="nf-message t-reveal" aria-labelledby="nf-title">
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
        <div class="nf-actions">
          <button type="button" class="nf-home" @click="returnHome">
            {{ locale === 'fr' ? 'Retour au portfolio' : 'Back to the portfolio' }}
            <span aria-hidden="true">↗</span>
          </button>
          <NuxtLink :to="workPath" class="btn btn-ghost">
            {{ locale === 'fr' ? 'Voir les projets' : 'Explore work' }}
          </NuxtLink>
        </div>
      </section>
    </main>

    <SiteDock :locale="locale" active-tab="none" />
  </div>
</template>

<style scoped>
.nf-page {
  min-height: 100dvh;
  max-width: var(--page-max);
  margin: 0 auto;
  padding: 24px var(--gutter) var(--dock-clearance);
  display: flex;
  flex-direction: column;
}

.nf-brand {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--color-text-primary);
  font-family: var(--font-display);
  font-weight: 600;
  text-decoration: none;
}

.nf-message {
  margin: auto 0;
  max-width: 60ch;
}

.nf-eyebrow {
  margin: 0 0 8px;
  font: 12px var(--font-geist-mono);
  letter-spacing: 0.16em;
  color: var(--color-accent);
}

.nf-code {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(96px, 24vw, 220px);
  font-weight: 600;
  line-height: 0.96;
  letter-spacing: -0.06em;
  color: var(--color-border-glass-mid);
  user-select: none;
}

.nf-message h1 {
  margin: 10px 0 0;
  font-family: var(--font-display);
  font-size: clamp(28px, 5vw, 48px);
  line-height: 1.08;
  letter-spacing: -0.025em;
}

.nf-description {
  margin: 14px 0 28px;
  max-width: 46ch;
  color: var(--color-text-body);
  font-size: 16px;
  line-height: 1.6;
}

.nf-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.nf-home {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 20px;
  border: 0;
  border-radius: 999px;
  background: var(--color-text-primary);
  color: var(--color-bg);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition:
    transform var(--duration-press) var(--ease-out),
    background-color var(--duration-quick) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .nf-home:hover {
    background: var(--color-accent);
  }
}

.nf-home:active {
  transform: scale(var(--scale-press));
}

@media (prefers-reduced-motion: reduce) {
  .nf-home {
    transition: background-color var(--duration-quick) var(--ease-out);
  }
  .nf-home:active {
    transform: none;
  }
}
</style>
