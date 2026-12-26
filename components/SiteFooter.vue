<template>
  <footer class="ft">
    <p class="ft-lead">{{ locale === 'fr' ? 'Un projet en tête ?' : 'Have a project in mind?' }}</p>
    <a class="ft-mail" href="mailto:abhayyy.dev@gmail.com">abhayyy.dev@gmail.com</a>
    <nav class="ft-links" :aria-label="locale === 'fr' ? 'Pied de page' : 'Footer'">
      <NuxtLink :to="`${base}/work`">{{ locale === 'fr' ? 'Projets' : 'Work' }}</NuxtLink>
      <NuxtLink :to="`${base}/writings`">{{ locale === 'fr' ? 'Carnet' : 'Field notes' }}</NuxtLink>
      <NuxtLink :to="`${base}/services`">Services</NuxtLink>
      <NuxtLink :to="`${base}/audit`">Audit</NuxtLink>
      <a href="https://github.com/abhaynix" target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href="https://www.linkedin.com/in/abhay-jadhav-56a623309" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href="/sitemap.xml">{{ locale === 'fr' ? 'Plan du site' : 'Sitemap' }}</a>
      <NuxtLink :to="otherLocalePath" :lang="locale === 'fr' ? 'en' : 'fr'">{{ locale === 'fr' ? 'English' : 'Français' }}</NuxtLink>
    </nav>
    <p class="mono">Pune, IN · 18.52° N, 73.86° E · UTC+5:30</p>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Locale } from '~/data/types'

const props = defineProps<{ locale: Locale }>()
const base = computed(() => (props.locale === 'fr' ? '/fr' : ''))
const route = useRoute()
const otherLocalePath = computed(() => {
  const en = route.path.replace(/^\/fr(?=\/|$)/, '') || '/'
  if (props.locale === 'fr') return en
  return en === '/' ? '/fr' : `/fr${en}`
})
</script>

<style scoped>
.ft {
  margin-top: clamp(56px, 8vw, 88px);
  padding-top: clamp(36px, 6vw, 52px);
  border-top: var(--hairline);
}

.ft-lead {
  margin: 0 0 10px;
  color: var(--color-text-muted);
  font-size: 14px;
}

.ft-mail {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  max-width: 100%;
  overflow-wrap: anywhere;
  color: var(--color-text-primary);
  font-family: var(--font-display);
  font-size: clamp(22px, 4.5vw, 40px);
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -0.02em;
  text-decoration: none;
  transition: color var(--duration-quick) var(--ease-out);
}

.ft-links {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 20px;
  margin: 24px 0 18px;
  font-size: 14px;
}

.ft-links a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--color-text-body);
  text-decoration: none;
  transition: color var(--duration-quick) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .ft-mail:hover {
    color: var(--color-accent);
  }
  .ft-links a:hover {
    color: var(--color-text-primary);
  }
}

.ft :deep(.mono) {
  margin: 0;
  color: var(--color-text-dim);
}
</style>
