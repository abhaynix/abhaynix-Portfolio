<template>
  <div class="app-root">
    <SiteHeader :locale="locale" />
    <main class="page">
      <header class="page-head wl-head">
        <p class="eyebrow">{{ locale === 'fr' ? 'Projets' : 'Work' }} · {{ count }}</p>
        <h1 class="display">{{ locale === 'fr' ? 'Projets et études de cas' : 'Projects and case studies' }}</h1>
        <p class="lede">
          {{ locale === 'fr'
            ? 'Applications web full-stack, intégrations IA et infrastructures Linux VPS conteneurisées conçues par Abhay Jadhav.'
            : 'Production full-stack web applications, AI integrations, and containerized Linux VPS infrastructure engineered by Abhay Jadhav.' }}
        </p>
        <div class="wl-pills" role="group" :aria-label="locale === 'fr' ? 'Filtrer les projets' : 'Filter projects'">
          <button
            v-for="f in WORK_FILTERS"
            :key="f.id"
            type="button"
            class="wl-pill"
            :class="{ 'is-active': filter === f.id }"
            :aria-pressed="filter === f.id"
            @click="filter = f.id"
          >{{ f[locale] }}</button>
        </div>
      </header>
      <ProjectCards :locale="locale" :filter="filter" />
      <SiteFooter :locale="locale" />
    </main>
    <SiteDock :locale="locale" active-tab="works" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CASE_STUDIES } from '~/data/home'
import type { Locale } from '~/data/types'
import { WORK_FILTERS, type WorkFilter } from '~/data/workFilters'

defineProps<{ locale: Locale }>()
const filter = ref<WorkFilter>('all')
const count = String(Object.keys(CASE_STUDIES).length).padStart(2, '0')
</script>

<style scoped>
.wl-head { padding-bottom: 32px; }
.wl-pills { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 28px; }
.wl-pill { min-height: 40px; padding: 0 18px; border: var(--hairline); border-radius: 999px; background: transparent; color: var(--color-text-body); font-size: 14px; cursor: pointer; transition: border-color var(--duration-quick) ease, color var(--duration-quick) ease; }
.wl-pill:hover { color: var(--color-text-primary); }
.wl-pill.is-active { border-color: var(--color-accent); background: var(--color-phosphor-16); color: var(--color-text-primary); }
</style>
