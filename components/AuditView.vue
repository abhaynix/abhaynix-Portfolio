<template>
  <div class="app-root">
    <SiteHeader :locale="locale" />
    <main class="page">

      <div class="au-content">
        <FreeAuditForm :locale="locale" />
      </div>
      <SiteFooter :locale="locale" />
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
