<template>
  <div class="app-root">
    <SiteHeader :locale="locale" />
    <main class="page">

      <div class="au-content">
        <div class="au-ambient" aria-hidden="true">
          <ClientOnly>
            <ThreeAmbientGrid />
          </ClientOnly>
        </div>
        <FreeAuditForm :locale="locale" />
      </div>
      <SiteFooter :locale="locale" />
    </main>

    <SiteDock :locale="locale" active-tab="contact" />
  </div>
</template>

<script setup lang="ts">
import type { Locale } from '~/data/types'

defineProps<{
  locale: Locale
}>()
</script>

<style scoped>
.au-content { position: relative; }
.au-content > :not(.au-ambient) { position: relative; }
.au-ambient { position: absolute; inset-block: 0; inset-inline: 0; width: 100%; overflow: hidden; pointer-events: none; }
</style>
