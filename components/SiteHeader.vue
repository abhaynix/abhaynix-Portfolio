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
      <NuxtLink
        :to="locale === 'fr' ? '/fr/audit' : '/audit'"
        class="hd-status"
        :aria-label="locale === 'fr' ? 'Disponible — demander un audit' : 'Open for work — request an audit'"
      >
        <span class="hd-dot" aria-hidden="true" />
        <span class="hd-status-text">{{ locale === 'fr' ? 'Disponible' : 'Open for work' }}</span>
      </NuxtLink>
      <nav class="hd-langs" :aria-label="locale === 'fr' ? 'Langue' : 'Language'">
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
        @click="toggleMenu"
      >
        <span class="hd-bars" aria-hidden="true" />
      </button>
    </div>
    </div>
    <Transition name="hd-drop">
      <nav
        v-show="menuOpen"
        id="hd-menu"
        ref="menuRef"
        class="hd-menu"
        :aria-label="locale === 'fr' ? 'Toutes les pages' : 'All pages'"
      >
        <NuxtLink
          v-for="link in links"
          :key="link.path"
          :to="link.to"
          class="hd-menu-link"
          :class="{ 'is-current': link.current }"
          :aria-current="link.current ? 'page' : undefined"
          @click="closeMenu()"
        >{{ link.label }}</NuxtLink>
        <NuxtLink
          :to="locale === 'fr' ? '/fr/audit' : '/audit'"
          class="hd-menu-status"
          @click="closeMenu()"
        >
          <span class="hd-dot" aria-hidden="true" />
          <span>{{ locale === 'fr' ? 'Disponible' : 'Open for work' }}</span>
        </NuxtLink>
      </nav>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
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
const menuRef = ref<HTMLElement | null>(null)
const menuOpen = ref(false)

async function toggleMenu() {
  if (menuOpen.value) {
    closeMenu(true)
    return
  }
  menuOpen.value = true
  await nextTick()
  menuRef.value?.querySelector<HTMLElement>('.hd-menu-link')?.focus({ preventScroll: true })
}

function closeMenu(restoreFocus = false) {
  const wasOpen = menuOpen.value
  menuOpen.value = false
  if (restoreFocus && wasOpen) {
    void nextTick(() => {
      toggleRef.value?.focus({ preventScroll: true })
    })
  }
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
  z-index: var(--z-header);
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
  min-height: 60px;
  max-width: var(--page-max);
  margin: 0 auto;
  padding: 0 var(--gutter);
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
  bottom: 0;
  left: 12px;
  height: 2px;
  border-radius: 2px 2px 0 0;
  background: var(--color-accent);
  transform: scaleX(0);
  transform-origin: center;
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
  gap: 10px;
  flex-shrink: 0;
}

.hd-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 34px;
  padding: 0 12px;
  border-radius: 999px;
  border: var(--hairline);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: 12px;
  white-space: nowrap;
  text-decoration: none;
  transition:
    border-color var(--duration-quick) var(--ease-out),
    color var(--duration-quick) var(--ease-out),
    background-color var(--duration-quick) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .hd-status:hover {
    border-color: var(--color-border-hover);
    color: var(--color-text-primary);
  }
}

.hd-dot {
  flex: none;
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
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border: var(--hairline);
  border-radius: 999px;
  background: var(--color-surface);
  font: 12px var(--font-geist-mono);
}

.hd-langs a {
  display: grid;
  place-items: center;
  min-width: 34px;
  min-height: 36px;
  padding: 0 6px;
  border-radius: 999px;
  color: var(--color-text-muted);
  text-decoration: none;
  transition:
    color var(--duration-quick) var(--ease-out),
    background-color var(--duration-quick) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .hd-langs a:not(.is-active):hover {
    color: var(--color-text-secondary);
  }
}

.hd-langs a.is-active {
  background: var(--color-surface-raised-top);
  color: var(--color-text-primary);
  box-shadow: inset 0 1px var(--color-inset-highlight);
}

.hd-icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: var(--hairline);
  border-radius: 8px;
  color: var(--color-text-secondary);
  transition:
    border-color var(--duration-quick) var(--ease-out),
    color var(--duration-quick) var(--ease-out);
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
  transition:
    transform var(--duration-press) var(--ease-out),
    border-color var(--duration-quick) var(--ease-out),
    background-color var(--duration-quick) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .hd-toggle:hover {
    border-color: var(--color-border-hover);
    background: var(--color-border-glass-faint);
  }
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
  min-width: 216px;
  padding: 6px;
  border: var(--hairline);
  border-radius: var(--radius);
  background: var(--color-bg-glass);
  -webkit-backdrop-filter: var(--glass-filter);
  backdrop-filter: var(--glass-filter);
  box-shadow: var(--bevel), 0 18px 48px var(--color-shadow-strong);
  transform-origin: 100% 0;
}

@media (prefers-reduced-transparency: reduce) {
  .hd,
  .hd-menu {
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    background: var(--color-surface);
  }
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
  transition:
    background-color var(--duration-quick) var(--ease-out),
    color var(--duration-quick) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .hd-menu-link:not(.is-current):hover {
    background: var(--color-border-glass-faint);
    color: var(--color-text-primary);
  }
}

.hd-menu-link.is-current { background: var(--color-phosphor-16); color: var(--color-accent); }

.hd-menu-status {
  display: none;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  margin-top: 4px;
  padding: 0 14px;
  border-top: var(--hairline);
  color: var(--color-text-secondary);
  font-size: 13px;
  text-decoration: none;
  transition: color var(--duration-quick) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .hd-menu-status:hover {
    color: var(--color-text-primary);
  }
}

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

@media (max-width: 620px) {
  .hd-handle,
  .hd-icon {
    display: none;
  }
}

@media (max-width: 440px) {
  .hd-right { gap: 8px; }
  .hd-status { padding: 0 9px; font-size: 11px; }
  .hd-brand { font-size: 14px; }
}

@media (max-width: 419px) {
  .hd-right { gap: 6px; }
  .hd-status {
    justify-content: center;
    width: 34px;
    min-height: 34px;
    padding: 0;
  }
  .hd-status-text {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
  .hd-langs a {
    min-width: 30px;
    min-height: 34px;
    padding: 0 6px;
    font-size: 11px;
  }
  .hd-menu-status {
    display: flex;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hd-dot {
    animation: none;
  }
  .hd-bars,
  .hd-bars::before,
  .hd-link::after,
  .hd-toggle { transition: none; }
  .hd-toggle:active,
  .hd-drop-enter-from,
  .hd-drop-leave-to { transform: none; }
}
</style>
