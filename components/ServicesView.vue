<template>
  <div ref="rootRef" class="app-root">
    <main class="srv-page">
      <nav class="srv-top">
        <NuxtLink :to="locale === 'fr' ? '/fr' : '/'" class="srv-link">
          {{ locale === 'fr' ? '← RETOUR' : '← BACK' }}
        </NuxtLink>
        <div class="srv-langs">
          <NuxtLink to="/services" class="srv-link" :class="{ 'is-active': locale === 'en' }">EN</NuxtLink>
          <span>/</span>
          <NuxtLink to="/fr/services" class="srv-link" :class="{ 'is-active': locale === 'fr' }">FR</NuxtLink>
        </div>
      </nav>

      <div class="srv-col">
        <h1 class="srv-title">
          {{ locale === 'fr' ? 'Ce que nous construisons ensemble.' : 'What we can build together.' }}
        </h1>

        <div class="srv-grid">
          <article class="srv-card">
            <h2>{{ locale === 'fr' ? 'Applications Full-Stack & API' : 'Full-Stack Web & REST APIs' }}</h2>
            <p>
              {{
                locale === 'fr'
                  ? 'Applications end-to-end avec React, Next.js, TypeScript, Node.js/Express, Python (FastAPI), MongoDB, PostgreSQL et Prisma.'
                  : 'End-to-end web apps built with React, Next.js, TypeScript, Node.js, Express, Python (FastAPI), MongoDB, PostgreSQL, and Prisma ORM.'
              }}
            </p>
          </article>
          <article class="srv-card">
            <h2>{{ locale === 'fr' ? 'Intégrations IA & Workflows' : 'AI Integrations & Workflows' }}</h2>
            <p>
              {{
                locale === 'fr'
                  ? 'Workflows intelligents avec les API Google Gemini et Groq LLM, analyse de PDF et automatisation fiable en production.'
                  : 'Intelligent product features powered by Google Gemini and Groq LLM APIs, document/PDF parsing, and structured automation pipelines.'
              }}
            </p>
          </article>
          <article class="srv-card">
            <h2>{{ locale === 'fr' ? 'DevOps, VPS Linux & Sécurité' : 'DevOps, VPS & Security Hardening' }}</h2>
            <p>
              {{
                locale === 'fr'
                  ? 'Conteneurisation Docker, Traefik, Caddy, certificats SSL/TLS Let’s Encrypt, CI/CD GitHub Actions, Cloudflare R2 et durcissement CORS/CSP.'
                  : 'Multi-stage Docker builds, Linux VPS hosting with Traefik & Caddy, automated Let’s Encrypt SSL/TLS, GitHub Actions CI/CD, and CORS/CSP hardening.'
              }}
            </p>
          </article>
        </div>
      </div>
    </main>

    <SiteDock :locale="locale" active-tab="services" />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { Locale } from '~/data/types'
import { createEntranceContext } from '~/utils/motion'

defineProps<{ locale: Locale }>()

const rootRef = ref<HTMLElement | null>(null)
let cleanup = () => {}

onMounted(() => {
  cleanup = createEntranceContext(rootRef.value, '.srv-title, .srv-card')
})

onBeforeUnmount(() => {
  cleanup()
})
</script>

<style scoped>
.srv-page {
  background: var(--color-bg);
  color: var(--color-text-secondary);
  min-height: 100dvh;
  padding: 96px 16px 140px;
  position: relative;
}

.srv-top {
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

.srv-langs {
  display: flex;
  align-items: center;
  gap: 6px;
}

.srv-link {
  min-width: 44px;
  min-height: 44px;
  display: inline-grid;
  place-items: center;
  color: var(--color-text-dim);
  text-decoration: none;
}

.srv-link.is-active,
.srv-link:hover {
  color: var(--color-text-primary);
}

.srv-link:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 3px; }

.srv-col {
  max-width: 640px;
  margin: 0 auto;
}

.srv-title {
  margin: 0 0 32px;
  font-size: 32px;
  font-weight: 500;
  color: var(--color-text-primary);
  letter-spacing: -0.025em;
}

.srv-grid {
  display: grid;
  gap: 16px;
}

.srv-card {
  padding: 20px;
  border-radius: 12px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-surface);
  transition: border-color 0.24s ease-out, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) and (pointer: fine) {
  .srv-card:hover {
    border-color: var(--color-phosphor-30);
    transform: translateY(-2px);
  }
}

.srv-card h2 {
  margin: 0 0 8px;
  font-size: 17px;
  font-weight: 500;
  color: var(--color-text-primary);
}

.srv-card p {
  margin: 0;
  font-size: 14px;
  color: var(--color-text-muted);
  line-height: 1.6;
  text-wrap: pretty;
}
</style>
