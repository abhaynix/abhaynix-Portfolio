<template>
  <div v-if="liveUrl || repoUrl" class="pal-wrap" :class="`is-${variant}`">
    <a
      v-if="liveUrl"
      :href="liveUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="pal-link is-live"
      :aria-label="liveAriaLabel"
      :title="liveLabel"
      @click.stop
    >
      <svg class="pal-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.25" stroke="currentColor" stroke-width="1.65" />
        <path d="M3.2 12h17.6M12 2.75a13.5 13.5 0 0 1 3.6 9.25A13.5 13.5 0 0 1 12 21.25a13.5 13.5 0 0 1-3.6-9.25A13.5 13.5 0 0 1 12 2.75Z" stroke="currentColor" stroke-width="1.5" />
      </svg>
      <span v-if="variant !== 'icon'" class="pal-text">{{ liveLabel }}</span>
      <svg v-if="variant !== 'icon'" class="pal-ext" width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M3.5 8.5L8.5 3.5M8.5 3.5H4.25M8.5 3.5V7.75" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </a>

    <a
      v-if="repoUrl"
      :href="repoUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="pal-link is-repo"
      :aria-label="repoAriaLabel"
      :title="repoLabel"
      @click.stop
    >
      <svg class="pal-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.475 2 2 6.475 2 12c0 4.425 2.8625 8.1625 6.8375 9.4875.5.0875.6875-.2125.6875-.475 0-.2375-.0125-1.025-.0125-1.8625-2.5125.4625-3.1625-.6125-3.3625-1.175-.1125-.2875-.6-1.175-1.025-1.4125-.35-.1875-.85-.65-.0125-.6625.7875-.0125 1.35.725 1.5375 1.025.9 1.5125 2.3375 1.0875 2.9125.825.0875-.65.35-1.0875.6375-1.3375-2.225-.25-4.55-1.1125-4.55-4.9375 0-1.0875.3875-1.9875 1.025-2.6875-.1-.25-.45-1.275.1-2.65 0 0 .8375-.2625 2.75 1.025.8-.225 1.65-.3375 2.5-.3375.85 0 1.7.1125 2.5.3375 1.9125-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.6375.7 1.025 1.5875 1.025 2.6875 0 3.8375-2.3375 4.6875-4.5625 4.9375.3625.3125.675.9125.675 1.85 0 1.3375-.0125 2.4125-.0125 2.75 0 .2625.1875.575.6875.475A10.013 10.013 0 0 0 22 12c0-5.525-4.475-10-10-10Z" />
      </svg>
      <span v-if="variant !== 'icon'" class="pal-text">{{ repoLabel }}</span>
      <svg v-if="variant !== 'icon'" class="pal-ext" width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M3.5 8.5L8.5 3.5M8.5 3.5H4.25M8.5 3.5V7.75" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </a>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Locale } from '~/data/types'

const props = withDefaults(
  defineProps<{
    liveUrl?: string
    repoUrl?: string
    projectName: string
    locale: Locale
    variant?: 'pill' | 'icon'
  }>(),
  {
    liveUrl: undefined,
    repoUrl: undefined,
    variant: 'pill',
  },
)

const liveLabel = computed(() => (props.locale === 'fr' ? 'Site en ligne' : 'Live'))
const repoLabel = computed(() => 'GitHub')

const liveAriaLabel = computed(() =>
  props.locale === 'fr'
    ? `Voir le déploiement en ligne de ${props.projectName} (s’ouvre dans un nouvel onglet)`
    : `Visit live deployment for ${props.projectName} (opens in a new tab)`,
)

const repoAriaLabel = computed(() =>
  props.locale === 'fr'
    ? `Voir le dépôt GitHub de ${props.projectName} (s’ouvre dans un nouvel onglet)`
    : `View ${props.projectName} repository on GitHub (opens in a new tab)`,
)
</script>

<style scoped>
.pal-wrap {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.pal-wrap.is-icon {
  gap: 6px;
}

.pal-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 34px;
  padding: 0 11px;
  border-radius: 8px;
  border: 1px solid var(--color-border-glass-mid);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  transition:
    border-color var(--duration-quick) var(--ease-out),
    background-color var(--duration-quick) var(--ease-out),
    color var(--duration-quick) var(--ease-out),
    transform var(--duration-press) var(--ease-out);
}

.pal-wrap.is-icon .pal-link {
  width: 36px;
  height: 36px;
  min-height: 36px;
  padding: 0;
  border-radius: 8px;
  background: var(--color-surface-card);
}

@media (hover: hover) and (pointer: fine) {
  .pal-link:hover {
    border-color: var(--color-phosphor-50);
    background: var(--color-phosphor-16);
    color: var(--color-accent);
    transform: translateY(-1px);
  }
}

.pal-link:active {
  transform: scale(var(--scale-press));
}

.pal-link:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.pal-icon {
  flex-shrink: 0;
}

.pal-ext {
  opacity: 0.7;
  transition: transform 0.2s var(--ease-smooth-out), opacity 0.18s ease-out;
}

@media (hover: hover) and (pointer: fine) {
  .pal-link:hover .pal-ext {
    opacity: 1;
    transform: translate3d(1px, -1px, 0);
  }
}

@media (width <= 720px) {
  .pal-link,
  .pal-wrap.is-icon .pal-link {
    min-height: 44px;
  }
  .pal-wrap.is-icon .pal-link {
    width: 44px;
    height: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pal-link,
  .pal-ext {
    transition: border-color 0.18s ease-out, background-color 0.18s ease-out, color 0.18s ease-out !important;
    transform: none !important;
  }
}
</style>
