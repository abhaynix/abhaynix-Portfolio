<template>
  <div
    ref="dockRef"
    class="sd is-menu"
    :class="{ 'is-intro': intro }"
  >
    <Transition name="sd-swap" mode="out-in" @enter="onSwapEnter" @after-enter="onSwapAfterEnter">
    <!-- Ask Prompt Panel -->
    <form
      v-if="askOpen"
      key="ask"
      class="sd-shell sd-prompt"
      @submit.prevent="submitQuestion"
    >
      <div ref="chatRef" class="sd-chat" data-lenis-prevent aria-live="polite" :aria-busy="isThinking">
        <div class="sd-chat-tag">{{ meta.assistantLabel }}</div>
        <p class="sd-turn is-assistant">
          {{ meta.askGreeting }}
        </p>

        <div v-if="messages.length === 0" class="sd-suggestions">
          <button
            v-for="q in meta.suggestions"
            :key="q"
            type="button"
            class="sd-suggestion"
            @click="askSuggestion(q)"
          >
            {{ q }}
          </button>
        </div>

        <template v-for="(msg, idx) in messages" :key="idx">
          <div
            class="sd-turn"
            :class="msg.role === 'user' ? 'is-user' : 'is-assistant'"
          >
            <div v-if="msg.role === 'user'">{{ msg.text }}</div>
            <div v-else class="sd-answer">
              <template v-for="(block, blockIndex) in formatAnswer(msg.text)" :key="blockIndex">
                <p v-if="block.type === 'heading'" class="sd-answer-heading">{{ block.parts[0]?.text }}</p>
                <ul v-else-if="block.type === 'list'">
                  <li v-for="(item, itemIndex) in block.items" :key="itemIndex">
                    <template v-for="(part, partIndex) in item" :key="partIndex">
                      <strong v-if="part.strong">{{ part.text }}</strong>
                      <template v-else>{{ part.text }}</template>
                    </template>
                  </li>
                </ul>
                <p v-else>
                  <template v-for="(part, partIndex) in block.parts" :key="partIndex">
                    <strong v-if="part.strong">{{ part.text }}</strong>
                    <template v-else>{{ part.text }}</template>
                  </template>
                </p>
              </template>
            </div>
          </div>
        </template>
        <div v-if="isThinking" class="sd-turn is-assistant sd-thinking" role="status">
          <span class="sd-sr">{{ locale === 'fr' ? 'Réflexion…' : 'Thinking…' }}</span>
          <span class="sd-thinking-lines" aria-hidden="true">
            <span class="t-skel sd-skel-line" />
            <span class="t-skel sd-skel-line is-short" />
          </span>
        </div>
      </div>

      <div class="sd-prompt-bar">
        <button
          type="button"
          class="sd-round"
          aria-label="Close"
          @click="closeAsk"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        </button>

        <input
          ref="inputRef"
          v-model="draft"
          type="text"
          name="ask-question"
          class="sd-input"
          :placeholder="meta.askPlaceholder"
          :aria-label="meta.askPlaceholder"
          autocomplete="off"
          maxlength="1500"
          :disabled="isThinking"
        />

        <button
          type="submit"
          class="sd-round sd-send"
          aria-label="Send"
          :disabled="!draft.trim() || isThinking"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M7 11.5V2.5M7 2.5L3 6.5M7 2.5L11 6.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>
    </form>

    <!-- Main Dock Row -->
    <div v-else key="row" class="sd-row">
      <button
        type="button"
        class="sd-shell sd-ask"
        :aria-label="meta.ask"
        :style="{ '--sd-mx': `${mx}px`, '--sd-my': `${my}px` }"
        @click="openAsk"
        @pointermove="onAskPointerMove"
      >
        <span
          class="sd-ask-halo"
          aria-hidden="true"
        />
        <span class="sd-ask-inner">
          <svg
            class="sd-ask-icon"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 2C4.686 2 2 4.686 2 8V13.2C2 13.75 2.62 14.08 3.08 13.77L4.8 12.6L6.3 13.73C6.71 14.04 7.29 14.04 7.7 13.73L8 13.5L8.3 13.73C8.71 14.04 9.29 14.04 9.7 13.73L11.2 12.6L12.92 13.77C13.38 14.08 14 13.75 14 13.2V8C14 4.686 11.314 2 8 2Z"
              fill="currentColor"
            />
            <rect x="5.5" y="6.5" width="1.6" height="2.4" rx="0.8" fill="#141416" />
            <rect x="8.9" y="6.5" width="1.6" height="2.4" rx="0.8" fill="#141416" />
          </svg>
          {{ meta.ask }}
          <kbd class="sd-kbd" aria-hidden="true">/</kbd>
        </span>
      </button>

      <nav
        class="sd-shell sd-nav"
        :class="{ 'is-open': contactOpen }"
        aria-label="Site"
      >
        <div
          id="sd-contact"
          class="sd-drawer"
          :inert="!contactOpen"
        >
          <div class="sd-drawer-inner">
            <ul class="sd-links">
              <li class="sd-link">
                <span class="sd-link-label">{{ meta.emailLabel }}</span>
                <a :href="`mailto:${meta.emailValue}`" class="sd-link-value">
                  {{ meta.emailValue }}
                </a>
                <div class="sd-copy-wrap">
                  <button
                    type="button"
                    class="sd-copy"
                    :class="{ 'is-done': copied }"
                    @click="copyEmail"
                  >
                    {{ copied ? meta.copied : meta.copy }}
                  </button>
                  <span v-if="copyFailed" class="sd-copy-error" role="status">{{ meta.copyFailed }}</span>
                </div>
              </li>

              <li>
                <a
                  :href="`tel:${meta.phoneValue.replace(/\s+/g, '')}`"
                  class="sd-link"
                  @click="contactOpen = false"
                >
                  <span class="sd-link-label">{{ meta.phoneLabel }}</span>
                  <span class="sd-link-value">{{ meta.phoneValue }}</span>
                  <svg class="sd-link-icon" width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                    <path d="M3.5 9.5L9.5 3.5M9.5 3.5H4.5M9.5 3.5V8.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </a>
              </li>

              <li>
                <a
                  :href="meta.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="sd-link"
                  @click="contactOpen = false"
                >
                  <span class="sd-link-label">{{ meta.githubLabel }}</span>
                  <span class="sd-link-value">{{ meta.githubValue }}</span>
                  <svg class="sd-link-icon" width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                    <path d="M3.5 9.5L9.5 3.5M9.5 3.5H4.5M9.5 3.5V8.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </a>
              </li>

              <li>
                <a
                  :href="meta.linkedinUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="sd-link"
                  @click="contactOpen = false"
                >
                  <span class="sd-link-label">{{ meta.linkedinLabel }}</span>
                  <span class="sd-link-value">{{ meta.linkedinValue }}</span>
                  <svg class="sd-link-icon" width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                    <path d="M3.5 9.5L9.5 3.5M9.5 3.5H4.5M9.5 3.5V8.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </a>
              </li>

              <li>
                <NuxtLink
                  :to="locale === 'fr' ? '/fr/audit' : '/audit'"
                  class="sd-link is-audit"
                  @click="contactOpen = false"
                >
                  <span class="sd-link-label">{{ meta.auditLabel }}</span>
                  <span class="sd-link-value">{{ meta.auditValue }}</span>
                  <svg class="sd-link-icon" width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                    <path d="M2.5 6.5H10.5M10.5 6.5L7 3M10.5 6.5L7 10" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>

        <div
          ref="barRef"
          class="sd-bar"
          :class="{ 'has-pill': pillVisible }"
        >
          <span
            v-if="pillVisible"
            class="sd-pill t-beam"
            :class="{ 'is-animated': pillReady }"
            :style="pillStyle"
            aria-hidden="true"
          />
          <NuxtLink
            :to="locale === 'fr' ? '/fr' : '/'"
            class="sd-item"
            :class="{ 'is-active': activeTab === 'home' }"
          >
            <span class="sd-dot" aria-hidden="true" />
            {{ meta.home }}
          </NuxtLink>

          <NuxtLink
            :to="locale === 'fr' ? '/fr/services' : '/services'"
            class="sd-item"
            :class="{ 'is-active': activeTab === 'services' }"
          >
            <span class="sd-dot" aria-hidden="true" />
            {{ meta.services }}
          </NuxtLink>

          <NuxtLink
            :to="locale === 'fr' ? '/fr/about' : '/about'"
            class="sd-item"
            :class="{ 'is-active': activeTab === 'about' }"
          >
            <span class="sd-dot" aria-hidden="true" />
            {{ meta.about }}
          </NuxtLink>

          <button
            type="button"
            class="sd-item is-plain"
            :class="{ 'is-active': contactOpen || activeTab === 'contact' }"
            :aria-expanded="contactOpen"
            aria-controls="sd-contact"
            @click="contactOpen = !contactOpen"
          >
            {{ meta.contact }}
          </button>
        </div>
      </nav>
    </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { DOCK_META } from '~/data/dock'
import type { Locale } from '~/data/types'
import { copyText } from '~/utils/clipboard.mjs'
import { formatAnswer } from '~/utils/format-answer.mjs'
import { prefersReducedMotion } from '~/utils/motion'

type PillRect = { left: number; width: number }
let lastPillRect: PillRect | null = null

const props = defineProps<{
  locale: Locale
  activeTab?: 'home' | 'works' | 'about' | 'services' | 'notes' | 'contact' | 'none'
  intro?: boolean
}>()

const meta = computed(() => DOCK_META[props.locale])

const dockRef = ref<HTMLElement | null>(null)
const barRef = ref<HTMLElement | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)
const chatRef = ref<HTMLElement | null>(null)
const pillVisible = ref(false)
const pillReady = ref(false)
const pillStyle = ref<Record<string, string>>({})
const contactOpen = ref(false)
const askOpen = ref(false)
const copied = ref(false)
const copyFailed = ref(false)
const draft = ref('')
const isThinking = ref(false)
const mx = ref(40)
const my = ref(22)

const messages = ref<Array<{ role: 'user' | 'assistant'; text: string }>>([])

function onAskPointerMove(e: PointerEvent) {
  const el = e.currentTarget as HTMLElement | null
  if (!el) return
  const rect = el.getBoundingClientRect()
  mx.value = e.clientX - rect.left
  my.value = e.clientY - rect.top
}

function openAsk() {
  contactOpen.value = false
  askOpen.value = true
}

// Focus the field as soon as the panel is inserted, and place the pill once the
// row is back (the row is only mounted after the panel has left).
function onSwapEnter() {
  if (!askOpen.value) return
  void nextTick(() => {
    inputRef.value?.focus({ preventScroll: true })
    if (pendingQuestion) {
      draft.value = pendingQuestion
      pendingQuestion = ''
      void submitQuestion()
    }
  })
}

// Other parts of the page can open the chat with a question:
// window.dispatchEvent(new CustomEvent('portfolio:ask', { detail: { question } })).
let pendingQuestion = ''

function onAskRequest(e: Event) {
  const question = (e as CustomEvent<{ question?: string }>).detail?.question?.trim() ?? ''
  if (askOpen.value) {
    if (question) {
      draft.value = question
      void submitQuestion()
    }
    return
  }
  pendingQuestion = question
  openAsk()
}

let restoreAskFocus = false

function onSwapAfterEnter() {
  if (askOpen.value) return
  void syncPill(false)
  if (restoreAskFocus) dockRef.value?.querySelector<HTMLButtonElement>('.sd-ask')?.focus()
  restoreAskFocus = false
}

function closeAsk() {
  askOpen.value = false
}

function askSuggestion(q: string) {
  draft.value = q
  submitQuestion()
}

// Card resize: the chat grows and shrinks as turns arrive. Height is measured
// before and after the DOM update and tweened with transform-free CSS height.
let chatHeightBefore = 0
let chatResizeTimer: ReturnType<typeof setTimeout> | null = null

function endChatResize(el: HTMLElement) {
  el.style.height = ''
  el.classList.remove('is-resizing')
  if (chatResizeTimer) {
    clearTimeout(chatResizeTimer)
    chatResizeTimer = null
  }
  el.scrollTo({ top: el.scrollHeight, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

watch([() => messages.value.length, isThinking], () => {
  chatHeightBefore = chatRef.value?.offsetHeight ?? 0
}, { flush: 'pre' })

watch([() => messages.value.length, isThinking], () => {
  const el = chatRef.value
  if (!el) return
  const from = chatHeightBefore
  el.style.height = 'auto'
  const to = el.offsetHeight
  if (!from || from === to || prefersReducedMotion()) {
    endChatResize(el)
    return
  }
  el.classList.add('is-resizing')
  el.style.height = `${from}px`
  void el.offsetHeight
  el.style.height = `${to}px`
  if (chatResizeTimer) clearTimeout(chatResizeTimer)
  chatResizeTimer = setTimeout(() => endChatResize(el), 260)
}, { flush: 'post' })

async function submitQuestion() {
  const text = draft.value.trim()
  if (!text || isThinking.value) return
  messages.value.push({ role: 'user', text })
  draft.value = ''
  isThinking.value = true
  try {
    const history = messages.value.slice(-10)
    if (history[0]?.role === 'assistant') history.shift()
    const { reply } = await $fetch<{ reply: string }>('/api/chat', {
      method: 'POST',
      body: {
        locale: props.locale,
        messages: history.map(({ role, text: content }) => ({ role, content })),
      },
    })
    messages.value.push({ role: 'assistant', text: reply })
  } catch (error: any) {
    messages.value.push({
      role: 'assistant',
      text: error?.data?.statusMessage || (props.locale === 'fr'
        ? 'Je ne peux pas répondre pour le moment. Réessayez dans un instant.'
        : 'I can’t answer right now. Please try again in a moment.'),
    })
  } finally {
    isThinking.value = false
  }
}

async function copyEmail() {
  copied.value = await copyText(navigator.clipboard, meta.value.emailValue)
  copyFailed.value = !copied.value
  setTimeout(() => {
    copied.value = false
  }, 1800)
}

function onDocClick(e: MouseEvent) {
  if (!dockRef.value) return
  if (!dockRef.value.contains(e.target as Node)) {
    contactOpen.value = false
  }
}

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    const wasAsking = askOpen.value
    contactOpen.value = false
    askOpen.value = false
    if (wasAsking) restoreAskFocus = true
    return
  }
  // "/" opens the assistant, unless the visitor is typing somewhere.
  const target = e.target as HTMLElement | null
  if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || askOpen.value) return
  if (target?.closest('input, textarea, select, [contenteditable="true"], [role="dialog"]')) return
  e.preventDefault()
  openAsk()
}

async function syncPill(animateFromPrevious: boolean) {
  const bar = barRef.value
  if (!bar) return
  const activeEl = (
    contactOpen.value
      ? bar.querySelector<HTMLElement>('.sd-item.is-plain.is-active')
      : bar.querySelector<HTMLElement>('.sd-item.is-active')
  )
  if (!activeEl) {
    pillVisible.value = false
    pillReady.value = false
    lastPillRect = null
    return
  }

  const nextRect: PillRect = {
    left: activeEl.offsetLeft,
    width: activeEl.offsetWidth,
  }
  const reduced = prefersReducedMotion()

  if (animateFromPrevious && lastPillRect && !reduced) {
    pillReady.value = false
    pillVisible.value = true
    pillStyle.value = {
      width: `${lastPillRect.width}px`,
      transform: `translate3d(${lastPillRect.left}px, 0, 0)`,
    }
    await nextTick()
    void bar.offsetWidth
    pillReady.value = true
  } else {
    pillVisible.value = true
    pillReady.value = !reduced
  }

  pillStyle.value = {
    width: `${nextRect.width}px`,
    transform: `translate3d(${nextRect.left}px, 0, 0)`,
  }
  lastPillRect = nextRect
}

function onResize() {
  void syncPill(false)
}

watch(
  [() => props.activeTab, () => contactOpen.value, () => props.locale],
  async () => {
    await nextTick()
    void syncPill(true)
  },
)

watch(askOpen, async (open) => {
  if (!open) {
    await nextTick()
    void syncPill(false)
  }
})

onMounted(() => {
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onKeyDown)
  window.addEventListener('portfolio:ask', onAskRequest)
  window.addEventListener('resize', onResize, { passive: true })
  void syncPill(true)
})

onBeforeUnmount(() => {
  if (chatResizeTimer) clearTimeout(chatResizeTimer)
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onKeyDown)
  window.removeEventListener('portfolio:ask', onAskRequest)
  window.removeEventListener('resize', onResize)
})
</script>

<style scoped>
.sd {
  --phosphor: 120 190 255;
  --morph: cubic-bezier(0.32, 0.72, 0, 1);
  z-index: 50;
  pointer-events: none;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  padding: 0 12px;
  transition: transform 0.56s var(--ease-smooth-out), opacity 0.4s ease-out;
  position: fixed;
  bottom: max(16px, env(safe-area-inset-bottom, 0px));
  left: 0;
  right: 0;
}

.sd.is-intro {
  opacity: 0;
  transform: translateY(24px);
  pointer-events: none;
}

@media (prefers-reduced-motion: reduce) {
  .sd.is-intro {
    transform: none;
  }
}

.sd::before {
  content: '';
  position: fixed;
  inset: auto 0 0 0;
  height: calc(96px + env(safe-area-inset-bottom, 0px));
  background: linear-gradient(
    to top,
    rgba(11, 11, 11, 0.88) 0%,
    rgba(11, 11, 11, 0.45) 48%,
    transparent 100%
  );
  pointer-events: none;
  z-index: -1;
}

.sd-prompt,
.sd-row {
  pointer-events: auto;
  position: relative;
  max-width: 100%;
}

.sd-row {
  align-items: flex-end;
  justify-content: center;
  gap: 8px;
  display: flex;
}

.sd-shell {
  --sd-drop: drop-shadow(0 1px 1px var(--color-shadow-soft)) drop-shadow(0 12px 16px var(--color-shadow));
  filter: var(--sd-drop);
  background: linear-gradient(var(--color-surface-dock-top), var(--color-surface-dock-bottom));
  border: 1px solid var(--color-shadow-deep);
  border-radius: 27px;
  padding: 4px;
  box-shadow: inset 0 1px var(--color-border-glass), inset 0 0 0 1px var(--color-border-glass-subtle);
}

@media (prefers-reduced-transparency: reduce) {
  .sd-shell {
    background: #141414;
    border-color: var(--color-border-subtle);
  }
  .sd::before {
    background: linear-gradient(to top, var(--color-bg) 0%, rgba(11, 11, 11, 0.85) 60%, transparent 100%);
  }
}

.sd-ask {
  box-sizing: border-box;
  height: 54px;
  flex: none;
  overflow: hidden;
  font-family: var(--font-public-sans);
  letter-spacing: -0.01em;
  color: rgb(var(--phosphor));
  cursor: pointer;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0 18px;
  font-size: 13px;
  font-weight: 500;
  transition: color 0.22s ease-out, border-color 0.22s ease-out, transform 0.24s var(--ease-smooth-out);
  display: flex;
  position: relative;
}

.sd-ask::before {
  content: "";
  border-radius: inherit;
  opacity: 0;
  pointer-events: none;
  position: absolute;
  inset: 0;
  background: radial-gradient(88px circle at var(--sd-mx, 50%) var(--sd-my, 50%), var(--color-phosphor-16), transparent 72%);
  transition: opacity 0.24s ease-out;
}

.sd-ask::after {
  content: "";
  border-radius: inherit;
  opacity: 0;
  pointer-events: none;
  border: 1px solid var(--color-phosphor-50);
  transition: opacity 0.22s ease-out;
  position: absolute;
  inset: -1px;
  box-shadow: inset 0 0 0 1px var(--color-phosphor-outline);
}

.sd-ask-inner {
  align-items: center;
  gap: 8px;
  display: flex;
  position: relative;
}

.sd-kbd {
  display: none;
  min-width: 18px;
  padding: 0 4px;
  border: 1px solid var(--color-border-glass-mid);
  border-radius: 5px;
  font: 11px/16px var(--font-geist-mono);
  color: var(--color-text-muted);
  text-align: center;
}

@media (hover: hover) and (pointer: fine) {
  .sd-kbd { display: inline-block; }
}

.sd-ask-icon {
  opacity: 0.85;
  transition: transform 0.24s var(--ease-smooth-out), opacity 0.2s ease-out;
}

.sd-ask-halo {
  --rim: 14px;
  border-radius: inherit;
  filter: none;
  -webkit-mask: linear-gradient(to right, var(--color-black), transparent var(--rim), transparent calc(100% - var(--rim)), var(--color-black)),
    linear-gradient(to bottom, var(--color-black), transparent var(--rim), transparent calc(100% - var(--rim)), var(--color-black));
  mask: linear-gradient(to right, var(--color-black), transparent var(--rim), transparent calc(100% - var(--rim)), var(--color-black)),
    linear-gradient(to bottom, var(--color-black), transparent var(--rim), transparent calc(100% - var(--rim)), var(--color-black));
  opacity: 0;
  background: radial-gradient(circle, var(--color-halo-dot-soft) 0 0.8px, transparent 1px) 0 0 / 3px 3px;
  transition: opacity 0.24s ease-out;
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.sd-ask-halo::after {
  content: "";
  -webkit-mask: radial-gradient(60px circle at var(--sd-mx, 50%) var(--sd-my, 50%), var(--color-black), transparent);
  mask: radial-gradient(60px circle at var(--sd-mx, 50%) var(--sd-my, 50%), var(--color-black), transparent);
  background: radial-gradient(circle, var(--color-halo-dot) 0 0.8px, transparent 1px) 0 0 / 3px 3px;
  position: absolute;
  inset: 0;
}

@media (hover: hover) and (pointer: fine) {
  .sd-ask:hover {
    color: rgb(var(--phosphor));
    transform: translateY(-1px);
  }
  .sd-ask:hover .sd-ask-icon {
    opacity: 1;
    transform: scale(1.05);
  }
  .sd-ask:hover::before,
  .sd-ask:hover .sd-ask-halo,
  .sd-ask:hover::after {
    opacity: 1;
  }
}

.sd-ask:active {
  transform: scale(0.98);
}

.sd-ask:focus-visible {
  color: rgb(var(--phosphor));
}

.sd-ask:focus-visible::before,
.sd-ask:focus-visible .sd-ask-halo,
.sd-ask:focus-visible::after {
  opacity: 1;
}

.sd-nav {
  flex-direction: column;
  display: flex;
  min-width: 0;
}

.sd-nav.is-open {
  border-radius: 24px;
}

.sd-bar {
  position: relative;
  align-items: center;
  justify-content: center;
  gap: 2px;
  display: flex;
}

.sd-pill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 0;
  border-radius: 999px;
  pointer-events: none;
  background: linear-gradient(var(--color-surface-raised-top), var(--color-surface-raised-bottom));
  box-shadow: inset 0 1px var(--color-inset-highlight), 0 0 0 1px var(--color-shadow), 0 1px 2px var(--color-shadow-soft);
}

.sd-pill.t-beam::before {
  opacity: 0.6;
}

.sd-pill.is-animated {
  transition:
    transform 0.26s var(--ease-smooth-out),
    width 0.26s var(--ease-smooth-out);
}

.sd-drawer {
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.26s var(--ease-smooth-out);
  display: grid;
}

.sd-nav.is-open .sd-drawer {
  grid-template-rows: 1fr;
}

.sd-drawer-inner {
  min-height: 0;
  overflow: hidden;
}

.sd-links {
  opacity: 0;
  border-bottom: 1px solid var(--color-border-faint);
  gap: 2px;
  margin: 0 0 4px;
  padding: 4px 0 8px;
  list-style: none;
  transition: opacity 0.18s var(--ease-out), transform 0.24s var(--ease-smooth-out);
  display: grid;
  transform: translateY(6px);
}

.sd-nav.is-open .sd-links {
  opacity: 1;
  transition-delay: 0.06s;
  transform: none;
}

.sd-link {
  color: var(--color-text-secondary);
  border-radius: 17px;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 2px 6px 2px 14px;
  text-decoration: none;
  transition: background 0.15s ease-out;
  display: flex;
}

@media (hover: hover) {
  a.sd-link:hover {
    background: var(--color-border-glass-faint);
  }
  a.sd-link:hover .sd-link-icon {
    color: var(--color-accent);
    transform: translate(2px, -2px);
  }
}

.sd-chat-tag,
.sd-link-label {
  font-family: var(--font-geist-mono);
  letter-spacing: 0.01em;
  color: rgb(var(--phosphor) / 0.62);
  font-size: 11px;
}

.sd-link-label {
  flex: none;
  width: 72px;
}

.sd-link-value {
  min-width: 0;
  font-family: var(--font-public-sans);
  letter-spacing: -0.01em;
  color: inherit;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  overflow: hidden;
}

.sd-link-icon {
  color: var(--color-text-dim);
  flex: none;
  margin-right: 4px;
  transition: color 0.15s ease-out, transform 0.24s var(--ease-smooth-out);
}

.sd-link.is-audit {
  margin-top: 4px;
}

.sd-link.is-audit .sd-link-value {
  color: rgb(var(--phosphor));
}

.sd-link.is-audit:focus-visible {
  outline: 1px solid rgb(var(--phosphor) / 0.6);
  outline-offset: -1px;
}

.sd-copy,
.sd-item.is-active,
.sd-suggestion,
.sd-turn.is-user {
  background: linear-gradient(var(--color-surface-raised-top), var(--color-surface-raised-bottom));
  box-shadow: inset 0 1px var(--color-inset-highlight), 0 0 0 1px var(--color-shadow), 0 1px 2px var(--color-shadow-soft);
}

.sd-copy {
  min-height: 44px;
  font-family: var(--font-geist-mono);
  letter-spacing: 0.01em;
  color: var(--color-text-muted);
  cursor: pointer;
  border: 0;
  border-radius: 11px;
  flex: none;
  justify-content: center;
  align-items: center;
  padding: 0 8px;
  font-size: 11px;
  line-height: 1;
  transition: color 0.15s ease-out;
  display: inline-flex;
}

.sd-copy-wrap {
  flex: none;
  display: grid;
  justify-items: end;
  gap: 4px;
}

.sd-copy-error {
  color: var(--color-status-error);
  font-size: 11px;
  line-height: 1.3;
}

@media (hover: hover) {
  a.sd-link-value:hover {
    text-underline-offset: 3px;
    text-decoration: underline var(--color-highlight-muted);
  }
  .sd-copy:hover {
    color: var(--color-text-primary);
    border-color: var(--color-phosphor-40);
    transform: translateY(-1px);
  }
}

.sd-copy:active,
.sd-suggestion:active,
.sd-round:not(:disabled):active {
  transform: scale(0.97);
}

.sd-copy.is-done {
  color: rgb(var(--phosphor));
  filter: none;
}

.sd-item {
  position: relative;
  z-index: 1;
  min-height: 44px;
  font-family: var(--font-public-sans);
  letter-spacing: -0.01em;
  color: var(--color-text-muted);
  white-space: nowrap;
  cursor: pointer;
  background: transparent;
  border: 0;
  border-radius: 999px;
  align-items: center;
  gap: 8px;
  padding: 0 16px 0 12px;
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s ease-out, background 0.15s ease-out, transform 0.18s var(--ease-smooth-out);
  display: flex;
}

.sd-item:active {
  transform: scale(0.97);
}

.sd-bar.has-pill .sd-item.is-active {
  background: transparent;
  box-shadow: none;
}

.sd-item.is-plain {
  padding: 0 16px;
}

@media (hover: hover) {
  .sd-item:not(.is-active):hover {
    color: var(--color-text-secondary);
    background: var(--color-border-glass-faint);
  }
  .sd-item:not(.is-active):hover .sd-dot {
    background: var(--color-phosphor-70);
    transform: scale(1.25);
  }
}

.sd-item.is-active {
  color: var(--color-text-primary);
}

.sd-dot {
  background: var(--color-phosphor-22);
  border-radius: 50%;
  flex: none;
  width: 5px;
  height: 5px;
  transition: background 0.2s ease-out, transform 0.24s var(--ease-smooth-out);
}

.sd-item.is-active .sd-dot {
  background: var(--color-accent);
  filter: none;
}

/* Thinking: two skeleton lines with reserved height, so the answer replaces
   them without moving the composer. */
.sd-thinking {
  min-height: 44px;
}

.sd-thinking-lines {
  display: grid;
  gap: 8px;
  padding-top: 4px;
}

.sd-skel-line {
  height: 10px;
  width: 86%;
}

.sd-skel-line.is-short {
  width: 54%;
}

.sd-sr {
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  position: absolute;
  overflow: hidden;
}

/* Panel and dock row swap. The panel eases out on enter; both leave faster
   than they arrive. */
.sd-swap-enter-active {
  transition: opacity var(--duration-enter) var(--ease-smooth-out), transform var(--duration-enter) var(--ease-smooth-out);
}

.sd-swap-leave-active {
  transition: opacity var(--duration-exit) var(--ease-out), transform var(--duration-exit) var(--ease-out);
}

.sd-swap-enter-from {
  opacity: 0;
  transform: translateY(12px) scale(var(--scale-enter));
}

.sd-swap-leave-to {
  opacity: 0;
  transform: translateY(6px) scale(0.98);
}

@keyframes sd-turn-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.sd-prompt {
  box-sizing: border-box;
  width: min(520px, 100%);
  border-radius: 24px;
  flex-direction: column;
  display: flex;
  transform-origin: 50% 100%;
}

.sd-chat {
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--color-highlight-soft) transparent;
  border-bottom: 1px solid var(--color-border-faint);
  gap: 16px;
  max-height: min(52dvh, 440px);
  margin-bottom: 4px;
  padding: 16px;
  overflow-y: auto;
  overflow-x: hidden;
  transition: height var(--duration-fast) var(--ease-smooth-out);
  flex-direction: column;
  display: flex;
}

.sd-chat-tag {
  color: rgb(var(--phosphor) / 0.75);
  filter: none;
}

.sd-chat.is-resizing {
  overflow-y: hidden;
}

.sd-suggestions {
  flex-wrap: wrap;
  gap: 8px;
  display: flex;
}

.sd-suggestion {
  min-height: 40px;
  font-family: var(--font-public-sans);
  color: var(--color-text-muted);
  cursor: pointer;
  border: 1px solid transparent;
  border-radius: 14px;
  padding: 0 12px;
  font-size: 12.5px;
  font-weight: 500;
  transition: color 0.18s ease-out, border-color 0.2s ease-out, transform 0.22s var(--ease-smooth-out);
}

@media (hover: hover) {
  .sd-suggestion:hover {
    color: var(--color-text-primary);
    border-color: var(--color-phosphor-30);
    transform: translateY(-1px);
  }
}

.sd-turn {
  font-family: var(--font-public-sans);
  letter-spacing: -0.005em;
  margin: 0;
  font-size: 13.5px;
  line-height: 1.55;
  min-width: 0;
  overflow-wrap: anywhere;
  animation: sd-turn-in 0.24s ease-out;
}

.sd-turn.is-user {
  color: var(--color-text-primary);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  border-radius: 14px;
  align-self: flex-end;
  max-width: 85%;
  padding: 8px 12px;
}

.sd-turn.is-assistant {
  color: var(--color-text-assistant);
}

.sd-answer p {
  margin: 4px 0 0;
}

.sd-answer .sd-answer-heading {
  margin: 8px 0 2px;
  font-size: inherit;
  font-weight: 600;
}

.sd-answer ul {
  margin: 5px 0;
  padding-left: 18px;
}

.sd-answer li + li {
  margin-top: 2px;
}

.sd-prompt-bar {
  align-items: center;
  gap: 8px;
  min-height: 44px;
  display: flex;
}

.sd-input {
  min-width: 0;
  min-height: 44px;
  font-family: var(--font-public-sans);
  letter-spacing: -0.01em;
  color: var(--color-text-primary);
  background: transparent;
  border: 0;
  outline: none;
  flex: 1;
  padding: 0 8px;
  font-size: 14px;
  font-weight: 500;
}

.sd-input:focus-visible {
  outline: 2px solid rgb(var(--phosphor) / 0.7);
  outline-offset: 2px;
  border-radius: 8px;
}

.sd-input::placeholder {
  color: var(--color-text-dim);
}

.sd-round {
  color: var(--color-text-muted);
  cursor: pointer;
  background: transparent;
  border: 0;
  border-radius: 50%;
  flex: none;
  justify-content: center;
  align-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  transition: color 0.15s ease-out, background 0.15s ease-out, opacity 0.15s ease-out, transform var(--duration-press) var(--ease-out);
  display: flex;
}

.sd-round:not(:disabled):active,
.sd-suggestion:active {
  transform: scale(var(--scale-press));
}

@media (hover: hover) {
  .sd-round:not(:disabled):hover {
    color: var(--color-text-primary);
    background: var(--color-border-inset);
  }
}

.sd-send {
  color: rgb(var(--phosphor));
  background: linear-gradient(var(--color-surface-raised-top), var(--color-surface-raised-bottom));
  box-shadow: inset 0 1px var(--color-inset-highlight), 0 0 0 1px var(--color-shadow);
}

.sd-send:disabled {
  color: var(--color-text-placeholder);
  cursor: default;
}

.sd-ask:focus-visible,
.sd-copy:focus-visible,
.sd-item:focus-visible,
.sd-link-value:focus-visible,
.sd-link:focus-visible,
.sd-round:focus-visible,
.sd-suggestion:focus-visible {
  outline: 1.5px solid rgb(var(--phosphor));
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgb(var(--phosphor) / 0.14);
}

@media (prefers-reduced-motion: reduce) {
  .sd-pill {
    transition: none !important;
  }
  .sd-prompt,
  .sd-turn {
    animation: none;
  }
  .sd-chat {
    transition: none;
  }
  .sd-swap-enter-from,
  .sd-swap-leave-to {
    transform: none;
  }
  .sd-drawer,
  .sd-links,
  .sd-ask,
  .sd-ask-icon,
  .sd-link-icon,
  .sd-dot,
  .sd-suggestion {
    transition: none;
    transform: none !important;
  }
}

@media (width <= 480px) {
  .sd {
    bottom: calc(16px + env(safe-area-inset-bottom, 0px));
    padding: 0 8px;
  }
  .sd-row {
    gap: 6px;
  }
  .sd-ask {
    justify-content: center;
    width: 54px;
    height: 54px;
    padding: 0;
    font-size: 0;
  }
  .sd-ask-inner {
    gap: 0;
  }
  .sd-bar {
    gap: 0;
  }
  .sd-item {
    gap: 5px;
    font-size: 12.5px;
    padding: 0 11px 0 9px;
  }
  .sd-item.is-plain {
    padding: 0 12px;
  }
  .sd-link {
    gap: 8px;
    padding: 2px 6px 2px 10px;
  }
  .sd-link-label {
    width: 70px;
  }
  .sd-link-value {
    font-size: 12.5px;
  }
  .sd-input {
    font-size: 16px;
  }
}

@media (width <= 375px) {
  .sd-dot {
    display: none;
  }
  .sd-item,
  .sd-item.is-plain {
    padding: 0 10px;
  }
}

@media (width <= 360px) {
  .sd {
    padding: 0 6px;
  }
  .sd-row {
    gap: 4px;
  }
  .sd-shell {
    padding: 3px;
  }
  .sd-ask {
    width: 46px;
    height: 48px;
  }
  .sd-item,
  .sd-item.is-plain {
    font-size: 11.5px;
    padding: 0 8px;
  }
}
</style>

<style scoped>
/* Flat console surfaces: one hairline, no gloss, no halo. */
.sd-shell {
  background: color-mix(in srgb, var(--color-surface) 92%, transparent);
  border: var(--hairline);
  box-shadow: 0 12px 32px var(--color-shadow);
  filter: none;
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
}

.sd-ask-halo {
  display: none;
}

.sd-send {
  background: var(--color-text-primary);
  color: var(--color-bg);
  box-shadow: none;
}

.sd-send:disabled {
  background: var(--color-border-glass);
  color: var(--color-text-muted);
}

.sd-turn.is-user {
  background: var(--color-border-glass);
}

.sd-input {
  font-size: 16px;
}

@media (width <= 480px) {
  .sd-item {
    gap: 0;
    padding: 0 8px;
    font-size: 12px;
  }
  .sd-item .sd-dot {
    display: none;
  }
  .sd-ask {
    width: 46px;
  }
}

@media (prefers-reduced-transparency: reduce) {
  .sd-shell {
    background: var(--color-surface);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}
</style>

<style scoped>
/* Glass shell, phosphor active state. */
.sd-shell {
  background: rgba(17, 17, 17, 0.92);
  border-color: var(--color-border-glass);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  filter: none;
  box-shadow: 0 12px 32px var(--color-shadow);
}
.sd-pill { background: linear-gradient(var(--color-surface-raised-top), var(--color-surface-raised-bottom)); }
.sd-item.is-active .sd-dot { background: var(--color-accent); box-shadow: 0 0 8px var(--color-accent); }
.sd-ask:focus-visible { color: var(--color-accent); box-shadow: 0 0 0 3px var(--color-phosphor-22); }
</style>
