<template>
  <div
    ref="dockRef"
    class="sd is-menu"
  >
    <!-- Ask Prompt Panel -->
    <form
      v-if="askOpen"
      class="sd-shell sd-prompt"
      @submit.prevent="submitQuestion"
    >
      <div class="sd-chat" data-lenis-prevent>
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
              <p>{{ msg.text }}</p>
            </div>
          </div>
        </template>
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
        />

        <button
          type="submit"
          class="sd-round sd-send"
          aria-label="Send"
          :disabled="!draft.trim()"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M7 11.5V2.5M7 2.5L3 6.5M7 2.5L11 6.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>
    </form>

    <!-- Main Dock Row -->
    <div v-else class="sd-row">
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

        <div class="sd-bar">
          <NuxtLink
            :to="locale === 'fr' ? '/fr' : '/'"
            class="sd-item"
            :class="{ 'is-active': activeTab === 'works' }"
          >
            <span class="sd-dot" aria-hidden="true" />
            {{ meta.works }}
          </NuxtLink>

          <NuxtLink
            :to="locale === 'fr' ? '/fr/about' : '/about'"
            class="sd-item"
            :class="{ 'is-active': activeTab === 'about' }"
          >
            <span class="sd-dot" aria-hidden="true" />
            {{ meta.about }}
          </NuxtLink>

          <NuxtLink
            :to="locale === 'fr' ? '/fr/services' : '/services'"
            class="sd-item"
            :class="{ 'is-active': activeTab === 'services' }"
          >
            <span class="sd-dot" aria-hidden="true" />
            {{ meta.services }}
          </NuxtLink>

          <button
            type="button"
            class="sd-item is-plain"
            :class="{ 'is-active': contactOpen }"
            :aria-expanded="contactOpen"
            aria-controls="sd-contact"
            @click="contactOpen = !contactOpen"
          >
            {{ meta.contact }}
          </button>
        </div>
      </nav>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { SITE_META, type Locale } from '~/data/portfolio'
import { copyText } from '~/utils/clipboard.mjs'
import { getGsap, prefersReducedMotion } from '~/utils/motion'

let revertDockGsap: (() => void) | null = null

const props = defineProps<{
  locale: Locale
  activeTab?: 'works' | 'about' | 'services' | 'none'
}>()

const meta = computed(() => SITE_META[props.locale].dock)

const dockRef = ref<HTMLElement | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)
const contactOpen = ref(false)
const askOpen = ref(false)
const copied = ref(false)
const copyFailed = ref(false)
const draft = ref('')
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

async function openAsk() {
  contactOpen.value = false
  askOpen.value = true
  await nextTick()
  if (!prefersReducedMotion() && dockRef.value) {
    const panel = dockRef.value.querySelector('.sd-prompt')
    if (panel) {
      const { gsap } = getGsap()
      gsap.fromTo(
        panel,
        { autoAlpha: 0, y: 12, scale: 0.96 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.28, ease: 'power3.out', clearProps: 'transform,opacity,visibility' },
      )
    }
  }
  inputRef.value?.focus()
}

function closeAsk() {
  askOpen.value = false
}

function buildReply(question: string): string {
  const q = question.toLowerCase()
  const isFr = props.locale === 'fr'
  if (q.includes('stack') || q.includes('skill') || q.includes('tech') || q.includes('use') || q.includes('utilise')) {
    return isFr
      ? 'Abhay travaille avec React, Next.js, TypeScript, Tailwind CSS, React Native (Expo), Node.js, Express, Python (FastAPI), MongoDB, PostgreSQL, Prisma, Cloud Firestore, Docker, Traefik et les API Gemini & Groq.'
      : 'Abhay builds with React, Next.js, TypeScript, Tailwind CSS, React Native (Expo), Node.js, Express, Python (FastAPI), MongoDB, PostgreSQL, Prisma, Cloud Firestore, Docker, Traefik, and the Gemini & Groq APIs.'
  }
  if (q.includes('project') || q.includes('projet') || q.includes('ssnlc') || q.includes('kisanpool') || q.includes('interview')) {
    return isFr
      ? 'Ses projets clés incluent ssnlc.in (portail du SSNLC Law College), InterviewIQ.AI (entretiens IA via Gemini/Groq & Docker), KisanPool (lauréat du Smart Kopargaon Hackathon 2026) et une plateforme photo avec Firestore & Cloudflare R2.'
      : 'Key projects include ssnlc.in (live portal for SSNLC Law College), InterviewIQ.AI (AI mock interviews with Gemini/Groq & Alpine Docker), KisanPool (Best Solution winner at Smart Kopargaon Hackathon 2026), and a commercial photo platform on Firestore & Cloudflare R2.'
  }
  if (q.includes('devops') || q.includes('vps') || q.includes('docker') || q.includes('infra') || q.includes('deploy')) {
    return isFr
      ? 'Abhay auto-héberge des apps sur VPS Linux avec Docker, Docker Compose, le reverse proxy Traefik, Caddy, certificats SSL/TLS Let’s Encrypt automatisés et pipelines GitHub Actions CI/CD.'
      : 'Abhay self-hosts production apps on Linux VPS environments with Docker, Docker Compose, Traefik reverse proxy, Caddy, automated Let’s Encrypt SSL/TLS, and GitHub Actions CI/CD pipelines.'
  }
  if (q.includes('educat') || q.includes('college') || q.includes('degree') || q.includes('diploma') || q.includes('formation')) {
    return isFr
      ? 'Abhay prépare un B.E. en Computer Engineering (affilié SPPU, Pune) après un Diploma in Computer Engineering (MSBTE, 83.20%).'
      : 'Abhay is pursuing a B.E. in Computer Engineering (Savitribai Phule Pune University affiliated institute) and holds a MSBTE Diploma in Computer Engineering with 83.20%.'
  }
  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('availab') || q.includes('disponib')) {
    return isFr
      ? 'Vous pouvez joindre Abhay à abhayyy.dev@gmail.com, au +91 7020401094 ou sur github.com/abhaynix.'
      : 'You can reach Abhay at abhayyy.dev@gmail.com, +91 7020401094, or via github.com/abhaynix.'
  }
  return isFr
    ? 'Abhay Jadhav est développeur Full-Stack à Pune, Inde (freelance depuis 2024). Écrivez à abhayyy.dev@gmail.com ou parcourez ses projets ci-dessous.'
    : 'Abhay Jadhav is a Full-Stack Developer based in Pune, India (freelancing since 2024). Browse the projects in the grid or reach out at abhayyy.dev@gmail.com.'
}

function askSuggestion(q: string) {
  draft.value = q
  submitQuestion()
}

async function submitQuestion() {
  const text = draft.value.trim()
  if (!text) return
  messages.value.push({ role: 'user', text })
  draft.value = ''
  const reply = buildReply(text)
  messages.value.push({ role: 'assistant', text: reply })
  await nextTick()
  if (!prefersReducedMotion() && dockRef.value) {
    const turns = dockRef.value.querySelectorAll('.sd-turn')
    const lastTwo = Array.from(turns).slice(-2)
    if (lastTwo.length) {
      const { gsap } = getGsap()
      gsap.fromTo(
        lastTwo,
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.28, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
      )
    }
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
    contactOpen.value = false
    askOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onKeyDown)

  if (dockRef.value && !prefersReducedMotion()) {
    const { gsap } = getGsap()
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.sd-row',
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.65, delay: 0.25, ease: 'power3.out', clearProps: 'transform,opacity,visibility' },
      )
    }, dockRef.value)
    revertDockGsap = () => ctx.revert()
  }
})

onBeforeUnmount(() => {
  if (revertDockGsap) revertDockGsap()
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onKeyDown)
})
</script>

<style scoped>
.sd {
  --phosphor: 207 234 255;
  --morph: cubic-bezier(0.32, 0.72, 0, 1);
  z-index: 50;
  pointer-events: none;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  padding: 0 12px;
  transition: transform 0.56s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease-out;
  position: fixed;
  bottom: 20px;
  left: 0;
  right: 0;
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

.sd-ask {
  box-sizing: border-box;
  height: 54px;
  flex: none;
  overflow: hidden;
  font-family: var(--font-public-sans);
  letter-spacing: -0.01em;
  color: var(--color-text-secondary);
  cursor: pointer;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0 18px;
  font-size: 13px;
  font-weight: 500;
  transition: color 0.22s ease-out, border-color 0.22s ease-out, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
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

.sd-ask-icon {
  opacity: 0.85;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease-out;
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
  align-items: center;
  justify-content: center;
  gap: 2px;
  display: flex;
}

.sd-drawer {
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.36s cubic-bezier(0.22, 1, 0.36, 1);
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
  transition: opacity 0.2s ease-out, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  display: grid;
  transform: translateY(6px);
}

.sd-nav.is-open .sd-links {
  opacity: 1;
  transition-delay: 0.12s;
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
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgb(var(--phosphor) / 0.5);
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
  transition: color 0.15s ease-out, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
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
  letter-spacing: 0.08em;
  text-transform: uppercase;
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
  font-size: 10px;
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
  transition: color 0.15s ease-out, background 0.15s ease-out;
  display: flex;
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
  transition: background 0.2s ease-out, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.sd-item.is-active .sd-dot {
  background: rgb(var(--phosphor));
  filter: none;
}

.sd-prompt {
  box-sizing: border-box;
  width: min(520px, 100%);
  border-radius: 24px;
  flex-direction: column;
  display: flex;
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
  flex-direction: column;
  display: flex;
}

.sd-chat-tag {
  color: rgb(var(--phosphor) / 0.75);
  filter: none;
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
  transition: color 0.18s ease-out, border-color 0.2s ease-out, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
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
  transition: color 0.15s ease-out, background 0.15s ease-out, opacity 0.15s ease-out;
  display: flex;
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
  outline: 1px solid rgb(var(--phosphor));
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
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
    bottom: 16px;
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
</style>
