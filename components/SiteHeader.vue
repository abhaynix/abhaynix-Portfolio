<template>
  <header ref="headerRef" class="hd" @keydown.esc="closeMenu(true)">
    <div class="hd-inner">
    <NuxtLink :to="locale === 'fr' ? '/fr' : '/'" class="hd-brand">
      Abhay Jadhav<span class="hd-handle">@abhaynix</span>
    </NuxtLink>
    <nav class="hd-nav" :aria-label="locale === 'fr' ? 'Navigation principale' : 'Primary'">
      <NuxtLink
        v-for="link in links"
        :key="link.path"
        :to="link.to"
        class="hd-link"
        :class="{ 'is-current': link.current }"
        :aria-current="link.current ? 'page' : undefined"
      >{{ link.label }}</NuxtLink>
    </nav>
    <div class="hd-right">
      <NuxtLink :to="locale === 'fr' ? '/fr/audit' : '/audit'" class="hd-status">
        <span class="hd-dot" aria-hidden="true" />
        {{ locale === 'fr' ? 'Disponible' : 'Open for work' }}
      </NuxtLink>
      <nav class="hd-langs" aria-label="Language">
        <NuxtLink :to="enPath" :class="{ 'is-active': locale === 'en' }" lang="en">EN</NuxtLink>
        <NuxtLink :to="frPath" :class="{ 'is-active': locale === 'fr' }" lang="fr">FR</NuxtLink>
      </nav>
      <a class="hd-icon" href="https://github.com/abhaynix" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.43 2.86 8.16 6.84 9.49.5.09.69-.21.69-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.26-.45-1.28.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10Z" /></svg>
      </a>
      <a class="hd-icon" href="https://www.linkedin.com/in/abhay-jadhav-56a623309" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" /></svg>
      </a>
      <button
        ref="toggleRef"
        type="button"
        class="hd-toggle"
        aria-controls="hd-menu"
        :aria-expanded="menuOpen"
        aria-label="Menu"
        @click="menuOpen = !menuOpen"
      >
        <span class="hd-bars" aria-hidden="true" />
      </button>
    </div>
    </div>
    <Transition name="hd-drop">
      <nav v-show="menuOpen" id="hd-menu" class="hd-menu" :aria-label="locale === 'fr' ? 'Toutes les pages' : 'All pages'">
        <NuxtLink
          v-for="link in links"
          :key="link.path"
          :to="link.to"
          class="hd-menu-link"
          :class="{ 'is-current': link.current }"
          :aria-current="link.current ? 'page' : undefined"
          @click="closeMenu()"
        >{{ link.label }}</NuxtLink>
      </nav>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Locale } from '~/data/types'

const props = defineProps<{ locale: Locale }>()
const route = useRoute()
const enPath = computed(() => route.path.replace(/^\/fr(?=\/|$)/, '') || '/')
const frPath = computed(() => (enPath.value === '/' ? '/fr' : `/fr${enPath.value}`))

const NAV = [
  { path: '/', en: 'Home', fr: 'Accueil' },
  { path: '/work', en: 'Work', fr: 'Projets' },
  { path: '/services', en: 'Services', fr: 'Services' },
  { path: '/about', en: 'About', fr: 'À propos' },
  { path: '/writings', en: 'Writings', fr: 'Carnet' },
  { path: '/audit', en: 'Contact', fr: 'Contact' },
]
const links = computed(() => NAV.map((item) => ({
  path: item.path,
  label: item[props.locale],
  to: props.locale === 'fr' ? (item.path === '/' ? '/fr' : `/fr${item.path}`) : item.path,
  current: item.path === '/' ? enPath.value === '/' : enPath.value === item.path || enPath.value.startsWith(`${item.path}/`),
})))

const headerRef = ref<HTMLElement | null>(null)
const toggleRef = ref<HTMLButtonElement | null>(null)
const menuOpen = ref(false)

function closeMenu(restoreFocus = false) {
  if (restoreFocus && menuOpen.value) toggleRef.value?.focus()
  menuOpen.value = false
}

function onOutsidePress(e: PointerEvent) {
  if (!headerRef.value?.contains(e.target as Node)) closeMenu()
}

watch(() => route.path, () => closeMenu())
onMounted(() => document.addEventListener('pointerdown', onOutsidePress))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onOutsidePress))
</script>

<style scoped>
.hd {
  position: sticky;
  top: 0;
  z-index: 40;
  border-bottom: var(--hairline);
  background: var(--color-bg-glass);
  -webkit-backdrop-filter: var(--glass-filter);
  backdrop-filter: var(--glass-filter);
}

.hd-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  max-width: var(--page-max);
  margin: 0 auto;
  padding: 8px var(--gutter);
}

.hd-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  min-height: 44px;
  color: var(--color-text-primary);
  font-family: var(--font-display);
  font-weight: 600;
  white-space: nowrap;
  text-decoration: none;
}

.hd-handle {
  color: var(--color-text-muted);
  font: 400 12px var(--font-geist-mono);
}

.hd-nav {
  display: flex;
  align-self: stretch;
  gap: 4px;
}

.hd-link {
  position: relative;
  display: flex;
  align-items: center;
  padding: 0 12px;
  color: var(--color-text-muted);
  font-size: 14px;
  text-decoration: none;
  transition: color var(--duration-quick) var(--ease-out);
}

.hd-link::after {
  content: "";
  position: absolute;
  right: 12px;
  bottom: -9px;
  left: 12px;
  height: 2px;
  background: var(--color-accent);
  transform: scaleX(0);
  transition: transform var(--duration-fast) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .hd-link:hover { color: var(--color-text-primary); }
}
.hd-link.is-current { color: var(--color-accent); }
.hd-link.is-current::after { transform: scaleX(1); }

/* The dock carries navigation on narrow screens. */
@media (max-width: 1040px) {
  .hd-nav { display: none; }
}

.hd-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.hd-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  border: var(--hairline);
  color: var(--color-text-secondary);
  font-size: 12px;
  white-space: nowrap;
  text-decoration: none;
}

.hd-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-status-success);
  animation: hd-pulse 2.4s var(--ease-out) infinite;
}

@keyframes hd-pulse {
  50% { opacity: 0.35; }
}

.hd-langs {
  display: flex;
  font: 12px var(--font-geist-mono);
}

.hd-langs a {
  display: grid;
  place-items: center;
  min-width: 36px;
  min-height: 44px;
  color: var(--color-text-muted);
  text-decoration: none;
}

.hd-langs a.is-active {
  color: var(--color-text-primary);
}

.hd-icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: var(--hairline);
  border-radius: 8px;
  color: var(--color-text-secondary);
}

@media (hover: hover) and (pointer: fine) {
  .hd-icon:hover {
    border-color: var(--color-phosphor-50);
    color: var(--color-accent);
  }
}

.hd-toggle {
  display: none;
  place-items: center;
  width: 44px;
  height: 44px;
  border: var(--hairline);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-text-primary);
  cursor: pointer;
  transition: transform var(--duration-press) var(--ease-out);
}

.hd-toggle:active { transform: scale(var(--scale-press)); }

.hd-bars,
.hd-bars::before {
  width: 16px;
  height: 2px;
  border-radius: 2px;
  background: currentColor;
}

.hd-bars { position: relative; transform: translateY(-3px); transition: transform var(--duration-quick) var(--ease-out); }
.hd-bars::before { content: ""; position: absolute; left: 0; top: 0; transform: translateY(6px); transition: transform var(--duration-quick) var(--ease-out); }
.hd-toggle[aria-expanded="true"] .hd-bars { transform: rotate(45deg); }
.hd-toggle[aria-expanded="true"] .hd-bars::before { transform: rotate(-90deg); }

.hd-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: var(--gutter);
  display: grid;
  min-width: 208px;
  padding: 6px;
  border: var(--hairline);
  border-radius: var(--radius);
  background: var(--color-surface);
  box-shadow: 0 18px 48px var(--color-shadow-strong);
  transform-origin: 100% 0;
}

.hd-menu-link {
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 0 14px;
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
  font-size: 15px;
  text-decoration: none;
}

.hd-menu-link.is-current { background: var(--color-phosphor-16); color: var(--color-accent); }

/* Grows from the toggle; leaves faster than it arrives. */
.hd-drop-enter-active { transition: opacity var(--duration-fast) var(--ease-smooth-out), transform var(--duration-fast) var(--ease-smooth-out); }
.hd-drop-leave-active { transition: opacity var(--duration-exit) var(--ease-out), transform var(--duration-exit) var(--ease-out); }
.hd-drop-enter-from,
.hd-drop-leave-to { opacity: 0; transform: scale(0.97); }

/* After the base rules so it wins the cascade. */
@media (max-width: 1040px) {
  .hd-toggle { display: grid; }
}

@media (min-width: 1041px) {
  .hd-menu { display: none; }
}

@media (max-width: 440px) {
  .hd-right { gap: 8px; }
  .hd-status { padding: 0 9px; font-size: 11px; }
  .hd-brand { font-size: 14px; }
}

@media (prefers-reduced-motion: reduce) {
  .hd-bars,
  .hd-bars::before,
  .hd-toggle { transition: none; }
  .hd-toggle:active,
  .hd-drop-enter-from,
  .hd-drop-leave-to { transform: none; }
}

@media (max-width: 620px) {
  .hd-handle,
  .hd-icon {
    display: none;
  }
}
</style>
