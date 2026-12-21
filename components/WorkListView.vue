<template>
  <div class="app-root">
    <SiteHeader :locale="locale" />
    <main class="page">
      <header class="page-head">
        <h1 class="display">{{ locale === 'fr' ? 'Projets et études de cas' : 'Projects and case studies' }}</h1>
        <p class="lede">
          {{ locale === 'fr'
            ? 'Applications web full-stack, intégrations IA et infrastructures Linux VPS conteneurisées conçues par Abhay Jadhav.'
            : 'Production full-stack web applications, AI integrations, and containerized Linux VPS infrastructure engineered by Abhay Jadhav.' }}
        </p>
      </header>
      <ProjectCards :locale="locale" />
      <SiteFooter :locale="locale" />
    </main>
    <SiteDock :locale="locale" active-tab="works" />
  </div>
</template>

<script setup lang="ts">
import type { Locale } from '~/data/types'

defineProps<{ locale: Locale }>()
</script>
