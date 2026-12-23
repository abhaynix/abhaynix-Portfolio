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
.au-ambient { position: absolute; top: 0; bottom: 0; left: calc(50% - 50vw); width: 100vw; pointer-events: none; }
</style>
