<template>
  <ul class="ts-list" :class="{ 'is-compact': compact }" :aria-label="ariaLabel">
    <li
      v-for="tech in stack"
      :key="tech"
      class="ts-badge"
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
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--color-border-glass);
  background: var(--color-surface-card);
  color: var(--color-text-soft);
  font-family: var(--font-geist-mono);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.ts-list.is-compact .ts-badge {
  padding: 3px 8px;
  font-size: 11.5px;
  gap: 5px;
}

.ts-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--color-phosphor-70);
  flex-shrink: 0;
}
</style>
