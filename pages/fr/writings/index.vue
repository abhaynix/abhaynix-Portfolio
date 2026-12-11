<template>
  <div ref="rootRef" class="app-root">
  <main class="sub-page">
    <nav class="sub-top">
      <NuxtLink to="/fr" class="sub-link">← Retour</NuxtLink>
      <div class="sub-langs">
        <NuxtLink to="/writings" class="sub-link">EN</NuxtLink>
        <span>/</span>
        <NuxtLink to="/fr/writings" class="sub-link is-active">FR</NuxtLink>
      </div>
    </nav>

    <div class="sub-col">
      <h1 class="sub-title">Notes sur l’ingénierie, l’IA et la production.</h1>
      <div class="sub-list">
        <NuxtLink
          v-for="item in list"
          :key="item.slug"
          :to="`/fr/writings/${item.slug}`"
          class="sub-card"
        >
          <span class="sub-card-date">{{ item.date }}</span>
          <h2>{{ item.title }}</h2>
          <p>{{ item.intro[0] }}</p>
        </NuxtLink>
      </div>
    </div>
    </main>

    <SiteDock locale="fr" active-tab="none" />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { getWritings } from '~/data/writings'
import { createEntranceContext } from '~/utils/motion'
import { buildBreadcrumbSchema, buildCollectionSchema, buildSeoHead } from '~/utils/seo'

const list = Object.values(getWritings('fr'))
const rootRef = ref<HTMLElement | null>(null)
let cleanup = () => {}

onMounted(() => {
  cleanup = createEntranceContext(rootRef.value, '.sub-title, .sub-card')
})

onBeforeUnmount(() => {
  cleanup()
})

const title = 'Notes d’ingénierie — IA, Full-Stack & DevOps'
const description =
  'Notes d’ingénierie d’Abhay Jadhav sur les backends Gemini et Groq, les apps Next.js et Express et l’hébergement Docker sur VPS. Lire les notes.'

useHead(
  buildSeoHead({
    locale: 'fr',
    path: '/fr/writings',
    alternateEnPath: '/writings',
    alternateFrPath: '/fr/writings',
    title,
    description,
    schemas: [
      buildCollectionSchema(
        'fr',
        '/fr/writings',
        title,
        description,
        list.map((item) => ({ name: item.title, path: `/fr/writings/${item.slug}` })),
      ),
      buildBreadcrumbSchema('/fr/writings', [
        { name: 'Accueil', path: '/fr' },
        { name: 'Notes', path: '/fr/writings' },
      ]),
    ],
  }),
)
</script>

<style scoped>
.sub-page {
  background: var(--color-bg);
  min-height: 100dvh;
  padding: 96px 16px 140px;
  color: var(--color-text-secondary);
  position: relative;
}

.sub-top {
  position: absolute;
  top: 20px;
  left: 24px;
  right: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-geist-mono);
  font-size: 12px;
  color: var(--color-text-placeholder);
}

.sub-langs {
  display: flex;
  align-items: center;
  gap: 6px;
}

.sub-link {
  min-width: 44px;
  min-height: 44px;
  display: inline-grid;
  place-items: center;
  color: var(--color-text-dim);
  text-decoration: none;
}

.sub-link:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

.sub-link.is-active,
.sub-link:hover {
  color: var(--color-text-primary);
}

.sub-col {
  max-width: 600px;
  margin: 0 auto;
}

.sub-title {
  margin: 0 0 36px;
  font-size: 32px;
  font-weight: 500;
  color: var(--color-text-primary);
  letter-spacing: -0.025em;
}

.sub-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sub-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-surface);
  text-decoration: none;
  transition: border-color 0.22s ease-out, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) and (pointer: fine) {
  .sub-card:hover {
    border-color: var(--color-phosphor-40);
    transform: translateY(-2px);
  }
  .sub-card:hover h2 {
    color: var(--color-accent);
  }
}

.sub-card-date {
  font-family: var(--font-geist-mono);
  font-size: 12px;
  color: var(--color-text-dim);
}

.sub-card h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 500;
  color: var(--color-text-primary);
}

.sub-card p {
  margin: 0;
  font-size: 14px;
  color: var(--color-text-muted);
  line-height: 1.55;
}
</style>
