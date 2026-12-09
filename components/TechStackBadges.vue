<template>
  <ul class="ts-list" :class="{ 'is-compact': compact }" :aria-label="ariaLabel">
    <li
      v-for="tech in stack"
      :key="tech"
      class="ts-badge"
      :class="getToneClass(tech)"
    >
      <span class="ts-dot" aria-hidden="true" />
      <span>{{ tech }}</span>
    </li>
  </ul>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    stack: string[]
    compact?: boolean
    ariaLabel?: string
  }>(),
  {
    compact: false,
    ariaLabel: 'Technology stack',
  },
)

const TONE_MAP: Record<string, string> = {
  'next.js': 'ts-tone-next',
  react: 'ts-tone-react',
  'react.js': 'ts-tone-react',
  'node.js': 'ts-tone-node',
  'express.js': 'ts-tone-express',
  express: 'ts-tone-express',
  fastapi: 'ts-tone-fastapi',
  python: 'ts-tone-fastapi',
  mongodb: 'ts-tone-mongo',
  'mongodb atlas': 'ts-tone-mongo',
  'cloud firestore': 'ts-tone-firestore',
  firestore: 'ts-tone-firestore',
  'cloudflare r2': 'ts-tone-cloudflare',
  cdn: 'ts-tone-cloudflare',
  gemini: 'ts-tone-gemini',
  groq: 'ts-tone-groq',
  docker: 'ts-tone-docker',
  traefik: 'ts-tone-proxy',
  caddy: 'ts-tone-proxy',
  'linux vps': 'ts-tone-devops',
  'github actions': 'ts-tone-devops',
}

function getToneClass(tech: string): string {
  return TONE_MAP[tech.trim().toLowerCase()] || 'ts-tone-default'
}
</script>

<style scoped>
.ts-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ts-list.is-compact {
  gap: 5px;
}

.ts-badge {
  --ts-bg: rgba(207, 234, 255, 0.08);
  --ts-border: rgba(207, 234, 255, 0.24);
  --ts-fg: #e5e5e5;
  --ts-dot: #cfeaff;

  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border-radius: 6px;
  border: 1px solid var(--ts-border);
  background: var(--ts-bg);
  color: var(--ts-fg);
  font-family: var(--font-geist-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.ts-list.is-compact .ts-badge {
  padding: 2px 7px;
  font-size: 10.5px;
  gap: 5px;
}

.ts-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--ts-dot);
  flex-shrink: 0;
}

.ts-tone-next {
  --ts-bg: rgba(250, 250, 250, 0.08);
  --ts-border: rgba(250, 250, 250, 0.22);
  --ts-fg: #f4f5f4;
  --ts-dot: #fafafa;
}

.ts-tone-react {
  --ts-bg: rgba(56, 189, 248, 0.11);
  --ts-border: rgba(56, 189, 248, 0.30);
  --ts-fg: #bae6fd;
  --ts-dot: #38bdf8;
}

.ts-tone-node {
  --ts-bg: rgba(52, 211, 153, 0.11);
  --ts-border: rgba(52, 211, 153, 0.28);
  --ts-fg: #a7f3d0;
  --ts-dot: #34d399;
}

.ts-tone-express {
  --ts-bg: rgba(148, 163, 184, 0.12);
  --ts-border: rgba(148, 163, 184, 0.28);
  --ts-fg: #e2e8f0;
  --ts-dot: #cbd5e1;
}

.ts-tone-fastapi {
  --ts-bg: rgba(45, 212, 191, 0.11);
  --ts-border: rgba(45, 212, 191, 0.30);
  --ts-fg: #99f6e4;
  --ts-dot: #2dd4bf;
}

.ts-tone-mongo {
  --ts-bg: rgba(34, 197, 94, 0.11);
  --ts-border: rgba(34, 197, 94, 0.28);
  --ts-fg: #bbf7d0;
  --ts-dot: #4ade80;
}

.ts-tone-firestore {
  --ts-bg: rgba(245, 158, 11, 0.12);
  --ts-border: rgba(245, 158, 11, 0.30);
  --ts-fg: #fde68a;
  --ts-dot: #fbbf24;
}

.ts-tone-cloudflare {
  --ts-bg: rgba(249, 115, 22, 0.12);
  --ts-border: rgba(249, 115, 22, 0.30);
  --ts-fg: #fed7aa;
  --ts-dot: #fb923c;
}

.ts-tone-gemini {
  --ts-bg: rgba(129, 140, 248, 0.13);
  --ts-border: rgba(129, 140, 248, 0.32);
  --ts-fg: #c7d2fe;
  --ts-dot: #818cf8;
}

.ts-tone-groq {
  --ts-bg: rgba(244, 114, 182, 0.11);
  --ts-border: rgba(244, 114, 182, 0.28);
  --ts-fg: #fbcfe8;
  --ts-dot: #f472b6;
}

.ts-tone-docker {
  --ts-bg: rgba(96, 165, 250, 0.13);
  --ts-border: rgba(96, 165, 250, 0.32);
  --ts-fg: #cfeaff;
  --ts-dot: #60a5fa;
}

.ts-tone-proxy {
  --ts-bg: rgba(34, 211, 238, 0.11);
  --ts-border: rgba(34, 211, 238, 0.28);
  --ts-fg: #a5f3fc;
  --ts-dot: #22d3ee;
}

.ts-tone-devops {
  --ts-bg: rgba(167, 139, 250, 0.12);
  --ts-border: rgba(167, 139, 250, 0.30);
  --ts-fg: #ddd6fe;
  --ts-dot: #a78bfa;
}

.ts-tone-default {
  --ts-bg: rgba(207, 234, 255, 0.08);
  --ts-border: rgba(207, 234, 255, 0.24);
  --ts-fg: #e5e5e5;
  --ts-dot: #cfeaff;
}
</style>
