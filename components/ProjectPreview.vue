<!-- A small faux product surface per project: a few real strings, one motion. -->
<template>
  <div class="pv" aria-hidden="true">
    <div class="pv-bar">
      <span class="pv-dots"><i /><i /><i /></span>
      <span class="pv-title">{{ view.title }}</span>
      <span class="pv-status" :class="`is-${view.tone}`">
        <span class="pv-status-dot" />
        {{ view.status }}
      </span>
    </div>
    <ul class="pv-rows">
      <li v-for="row in view.rows" :key="row.label" :class="{ 'is-focal': row.focal }">
        <span class="pv-mark" />
        <span class="pv-label">{{ row.label }}</span>
        <span class="pv-val">{{ row.value }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Locale } from '~/data/types'

const props = withDefaults(defineProps<{ slug: string; locale?: Locale }>(), { locale: 'en' })

interface PreviewRow {
  label: string
  value: string
  focal?: boolean
}

interface PreviewSpec {
  title: string
  status: string
  tone: 'live' | 'accent'
  rows: PreviewRow[]
}

const VIEWS_EN: Record<string, PreviewSpec> = {
  ssnlc: {
    title: 'ssnlc.in/admin',
    status: 'LIVE',
    tone: 'live',
    rows: [
      { label: 'Admissions inquiry', value: 'Active', focal: true },
      { label: 'Announcements', value: 'JWT' },
      { label: 'API proxy', value: '/api' },
    ],
  },
  interviewiq: {
    title: 'InterviewIQ.AI',
    status: 'AI',
    tone: 'accent',
    rows: [
      { label: 'resume.pdf', value: 'Parsed', focal: true },
      { label: 'Job spec', value: 'Matched' },
      { label: 'Pipeline', value: 'Groq · Gemini' },
    ],
  },
  kisanpool: {
    title: 'KisanPool',
    status: 'RT',
    tone: 'live',
    rows: [
      { label: 'Produce pickup', value: '60 / 40', focal: true },
      { label: 'Vehicle', value: 'KYC' },
      { label: 'Live trip', value: 'Socket.io' },
    ],
  },
  photostudio: {
    title: 'Photo Studio',
    status: 'CDN',
    tone: 'accent',
    rows: [
      { label: 'Object store', value: 'R2' },
      { label: 'Index', value: 'Firestore', focal: true },
      { label: 'Delivery', value: 'Cached' },
    ],
  },
  'vps-infra': {
    title: '~/vps',
    status: 'TLS',
    tone: 'live',
    rows: [
      { label: 'docker compose', value: 'up -d' },
      { label: 'traefik', value: 'routes', focal: true },
      { label: 'Let’s Encrypt', value: 'Auto' },
    ],
  },
}

const VIEWS_FR: Record<string, PreviewSpec> = {
  ssnlc: {
    title: 'ssnlc.in/admin',
    status: 'EN LIGNE',
    tone: 'live',
    rows: [
      { label: 'Admissions', value: 'Actif', focal: true },
      { label: 'Annonces', value: 'JWT' },
      { label: 'Proxy API', value: '/api' },
    ],
  },
  interviewiq: {
    title: 'InterviewIQ.AI',
    status: 'IA',
    tone: 'accent',
    rows: [
      { label: 'resume.pdf', value: 'Analysé', focal: true },
      { label: 'Poste', value: 'Ciblé' },
      { label: 'Pipeline', value: 'Groq · Gemini' },
    ],
  },
  kisanpool: {
    title: 'KisanPool',
    status: 'TR',
    tone: 'live',
    rows: [
      { label: 'Collecte agricole', value: '60 / 40', focal: true },
      { label: 'Véhicule', value: 'KYC' },
      { label: 'Trajet live', value: 'Socket.io' },
    ],
  },
  photostudio: {
    title: 'Photo Studio',
    status: 'CDN',
    tone: 'accent',
    rows: [
      { label: 'Stockage objet', value: 'R2' },
      { label: 'Index', value: 'Firestore', focal: true },
      { label: 'Diffusion', value: 'Cache' },
    ],
  },
  'vps-infra': {
    title: '~/vps',
    status: 'TLS',
    tone: 'live',
    rows: [
      { label: 'docker compose', value: 'up -d' },
      { label: 'traefik', value: 'routes', focal: true },
      { label: 'Let’s Encrypt', value: 'Auto' },
    ],
  },
}

const view = computed<PreviewSpec>(() => {
  const dict = props.locale === 'fr' ? VIEWS_FR : VIEWS_EN
  return dict[props.slug] ?? { title: props.slug, status: 'OK', tone: 'accent', rows: [] }
})
</script>

<style scoped>
.pv {
  width: 100%;
  overflow: hidden;
  border: var(--hairline);
  border-radius: 10px 10px 0 0;
  border-bottom: 0;
  background: var(--color-surface-elevated);
  box-shadow: var(--bevel);
  font: 12px var(--font-geist-mono);
}

.pv-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 10px 12px;
  border-bottom: var(--hairline);
  background: var(--color-surface);
  color: var(--color-text-muted);
}

.pv-dots {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
}

.pv-dots i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-border-glass-mid);
}

.pv-title {
  min-width: 0;
  flex: 1;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: var(--color-text-soft);
}

.pv-status {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid var(--color-border-glass);
  background: var(--color-border-glass-faint);
  font-size: 10px;
  letter-spacing: 0.06em;
  color: var(--color-text-soft);
}

.pv-status.is-live {
  border-color: var(--color-status-success-border);
  background: var(--color-status-success-bg);
  color: var(--color-status-success);
}

.pv-status.is-accent {
  border-color: var(--color-border-accent);
  background: var(--color-accent-glow);
  color: var(--color-accent);
}

.pv-status-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
}

.pv-rows {
  margin: 0;
  padding: 8px 12px 14px;
  list-style: none;
}

.pv-rows li {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  padding: 7px 6px;
  border-radius: 6px;
  color: var(--color-text-body);
}

.pv-rows li.is-focal {
  background: var(--color-border-glass-faint);
  color: var(--color-text-primary);
}

.pv-mark {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 2px;
  background: var(--color-border-glass-mid);
}

.pv-rows li.is-focal .pv-mark {
  background: var(--color-accent);
  animation: pv-beat 3.6s var(--ease-in-out) infinite;
}

.pv-label {
  min-width: 0;
  flex: 1;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.pv-val {
  flex: none;
  font-size: 11px;
  color: var(--color-text-dim);
}

.pv-rows li.is-focal .pv-val {
  color: var(--color-accent);
}

@keyframes pv-beat {
  0%, 100% { opacity: 0.45; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.2); }
}

@media (prefers-reduced-motion: reduce) {
  .pv-rows li.is-focal .pv-mark {
    animation: none;
    opacity: 1;
    transform: none;
  }
}
</style>
