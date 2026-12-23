<template>
  <section class="faf-section" aria-labelledby="faf-heading">
    <div class="faf-grid">
      <!-- Left column: copy -->
      <div class="faf-copy">
        <p class="eyebrow">{{ copy.eyebrow }} · {{ locale === 'fr' ? 'Audit gratuit' : 'Free audit' }}</p>
        <h1 id="faf-heading" class="faf-heading">{{ copy.heading }}</h1>
        <p class="faf-subtext">{{ copy.subtext }}</p>
        <p class="faf-badge"><span aria-hidden="true">⚡</span> {{ copy.helper }}</p>
        <h2 class="faf-details-title">{{ locale === 'fr' ? 'Coordonnées' : 'Contact details' }}</h2>
        <ul class="faf-details">
          <li><span>Email</span><a :href="`mailto:${contact.emailValue}`">{{ contact.emailValue }}</a></li>
          <li><span>{{ contact.phoneLabel }}</span><a :href="`tel:${contact.phoneValue.replace(/\s+/g, '')}`">{{ contact.phoneValue }}</a></li>
          <li><span>GitHub</span><a :href="contact.githubUrl" target="_blank" rel="noopener noreferrer">{{ contact.githubValue }}</a></li>
          <li><span>LinkedIn</span><a :href="contact.linkedinUrl" target="_blank" rel="noopener noreferrer">{{ contact.linkedinValue }}</a></li>
          <li><span>{{ locale === 'fr' ? 'Lieu' : 'Location' }}</span>Pune, IN · UTC+5:30</li>
        </ul>
      </div>

      <!-- Right column: compact form card -->
      <div class="faf-card">
        <div v-if="isSubmitted" class="faf-success" role="status" aria-live="polite">
          <div class="faf-success-icon" aria-hidden="true">✓</div>
          <h2 class="faf-success-title">{{ copy.successTitle }}</h2>
          <p class="faf-success-desc">{{ copy.successDesc }}</p>

          <div class="faf-success-actions">
            <a v-if="mailtoFallbackHref" :href="mailtoFallbackHref" class="faf-btn-primary">
              {{ copy.openEmail }}
            </a>
            <button type="button" class="faf-btn-ghost" @click="resetForm">
              {{ copy.reset }}
            </button>
          </div>
        </div>

        <form v-else class="faf-form" novalidate @submit.prevent="handleSubmit">
          <h2 class="faf-card-title">{{ locale === 'fr' ? 'Demander un audit gratuit' : 'Request a free audit' }}</h2>
          <input
            v-model="botcheck"
            type="checkbox"
            name="botcheck"
            class="faf-botcheck"
            tabindex="-1"
            autocomplete="off"
            aria-hidden="true"
          />

          <div class="faf-field">
            <label :for="`${uid}-name`" class="faf-label">
              {{ copy.nameLabel }}
              <span class="faf-req" aria-hidden="true">*</span>
            </label>
            <input
              :id="`${uid}-name`"
              v-model="form.name"
              type="text"
              name="name"
              autocomplete="name"
              class="faf-input"
              :class="{ 'is-invalid': Boolean(visibleErrors.name) }"
              :placeholder="copy.namePlaceholder"
              :aria-invalid="Boolean(visibleErrors.name)"
              :aria-describedby="visibleErrors.name ? `${uid}-name-err` : undefined"
              required
              @blur="onBlur('name')"
            />
            <p v-if="visibleErrors.name" :id="`${uid}-name-err`" class="faf-error" role="alert">
              {{ visibleErrors.name }}
            </p>
          </div>

          <div class="faf-field">
            <label :for="`${uid}-email`" class="faf-label">
              {{ copy.emailLabel }}
              <span class="faf-req" aria-hidden="true">*</span>
            </label>
            <input
              :id="`${uid}-email`"
              v-model="form.email"
              type="email"
              name="email"
              autocomplete="email"
              class="faf-input"
              :class="{ 'is-invalid': Boolean(visibleErrors.email) }"
              :placeholder="copy.emailPlaceholder"
              :aria-invalid="Boolean(visibleErrors.email)"
              :aria-describedby="visibleErrors.email ? `${uid}-email-err` : undefined"
              required
              @blur="onBlur('email')"
            />
            <p v-if="visibleErrors.email" :id="`${uid}-email-err`" class="faf-error" role="alert">
              {{ visibleErrors.email }}
            </p>
          </div>

          <div class="faf-field">
            <label :for="`${uid}-url`" class="faf-label">
              {{ copy.urlLabel }}
            </label>
            <input
              :id="`${uid}-url`"
              v-model="form.url"
              type="url"
              name="url"
              inputmode="url"
              class="faf-input"
              :class="{ 'is-invalid': Boolean(visibleErrors.url) }"
              :placeholder="copy.urlPlaceholder"
              :aria-invalid="Boolean(visibleErrors.url)"
              :aria-describedby="visibleErrors.url ? `${uid}-url-err` : undefined"
              @blur="onUrlBlur"
            />
            <p v-if="visibleErrors.url" :id="`${uid}-url-err`" class="faf-error" role="alert">
              {{ visibleErrors.url }}
            </p>
          </div>

          <div class="faf-field">
            <label :for="`${uid}-message`" class="faf-label">
              {{ copy.messageLabel }}
              <span class="faf-req" aria-hidden="true">*</span>
            </label>
            <textarea
              :id="`${uid}-message`"
              v-model="form.message"
              name="message"
              rows="3"
              maxlength="2000"
              class="faf-input faf-textarea"
              :class="{ 'is-invalid': Boolean(visibleErrors.message) }"
              :placeholder="copy.messagePlaceholder"
              :aria-invalid="Boolean(visibleErrors.message)"
              :aria-describedby="visibleErrors.message ? `${uid}-message-err` : undefined"
              required
              @blur="onBlur('message')"
            />
            <p v-if="visibleErrors.message" :id="`${uid}-message-err`" class="faf-error" role="alert">
              {{ visibleErrors.message }}
            </p>
          </div>

          <p v-if="submitError" class="faf-error faf-submit-error" role="alert">
            {{ submitError }}
            <a :href="errorMailtoHref" class="faf-error-link">{{ props.recipient }}</a>.
          </p>

          <div class="faf-actions">
            <button type="submit" class="faf-btn-primary faf-send" :disabled="isSubmitting">
              {{ isSubmitting ? copy.submitting : copy.submit }} <span aria-hidden="true">→</span>
            </button>
            
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive, ref, useId } from 'vue'
import { AUDIT_RECIPIENT } from '~/data/audit'
import { DOCK_META } from '~/data/dock'
import type { Locale } from '~/data/types'
import { createAuditEmailHref } from '~/utils/auditEmail.mjs'

export interface ConnectFormPayload {
  name: string
  email: string
  message: string
  url: string
}

const props = withDefaults(
  defineProps<{
    locale?: Locale
    recipient?: string
    onSubmit?: (payload: ConnectFormPayload) => Promise<void> | void
  }>(),
  {
    locale: 'en',
    recipient: AUDIT_RECIPIENT,
    onSubmit: undefined,
  },
)

const uid = useId()
const contact = computed(() => DOCK_META[props.locale])

const copy = computed(() => {
  if (props.locale === 'fr') {
    return {
      eyebrow: 'Contact',
      heading: 'Travaillons ensemble.',
      subtext:
        'Besoin d’une application web full-stack, d’une intégration IA ou d’aide en infrastructure ? Envoyez-moi un message et je vous répondrai rapidement.',
      nameLabel: 'Nom',
      namePlaceholder: 'Votre nom',
      emailLabel: 'Email',
      emailPlaceholder: 'vous@exemple.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Décrivez brièvement votre projet, vos délais ou votre besoin.',
      urlLabel: 'Site web ou URL du projet',
      urlPlaceholder: 'https://yourapp.com (optionnel)',
      submit: 'Envoyer le message',
      submitting: 'Envoi en cours...',
      helper: 'Réponse directe sous 24 heures. Aucun spam.',
      successTitle: 'Message envoyé',
      successDesc: 'Message envoyé. Je vous répondrai très bientôt.',
      openEmail: 'Ouvrir dans la messagerie',
      reset: 'Envoyer un autre message',
      errName: 'Veuillez indiquer votre nom.',
      errEmailRequired: 'Veuillez indiquer votre adresse email.',
      errEmailInvalid: 'Veuillez saisir une adresse email valide.',
      errMessage: 'Veuillez saisir un court message.',
      errUrlInvalid: 'Veuillez saisir une URL valide (ex. https://yourapp.com).',
      errSubmit: 'Une erreur est survenue lors de l’envoi. Veuillez réessayer ou écrire à ',
    }
  }

  return {
    eyebrow: 'Connect',
    heading: 'Let’s work together.',
    subtext:
      'Need a full-stack web app, AI integration, or infrastructure help? Send a quick message and I’ll get back to you.',
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email',
    emailPlaceholder: 'you@example.com',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell me briefly about your project, timeline, or what you need help with.',
    urlLabel: 'Website or Project URL',
    urlPlaceholder: 'https://yourapp.com (optional)',
    submit: 'Send Message',
    submitting: 'Sending...',
    helper: 'Direct reply within 24 hours. No spam.',
    successTitle: 'Message sent',
    successDesc: 'Message sent. I’ll get back to you soon.',
    openEmail: 'Open in email app',
    reset: 'Send another message',
    errName: 'Please enter your name.',
    errEmailRequired: 'Please enter your email address.',
    errEmailInvalid: 'Please enter a valid email address.',
    errMessage: 'Please enter a short message.',
    errUrlInvalid: 'Please enter a valid URL (e.g. https://yourapp.com).',
    errSubmit: 'Something went wrong while submitting. Please try again or email ',
  }
})

const form = reactive<ConnectFormPayload>({
  name: '',
  email: '',
  message: '',
  url: '',
})

const touched = reactive({
  name: false,
  email: false,
  message: false,
  url: false,
})

const botcheck = ref(false)
const submitAttempted = ref(false)
const isSubmitting = ref(false)
const isSubmitted = ref(false)
const submitError = ref('')
const errorMailtoHref = ref(`mailto:${AUDIT_RECIPIENT}`)
const mailtoFallbackHref = ref('')

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim()
  if (!trimmed) return ''
  if (/^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(trimmed)) {
    return trimmed
  }
  return `https://${trimmed}`
}

function isValidUrl(raw: string): boolean {
  const normalized = normalizeUrl(raw)
  if (!normalized) return true
  try {
    const parsed = new URL(normalized)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false
    return parsed.hostname.includes('.')
  } catch {
    return false
  }
}

const errors = computed(() => {
  const name = form.name.trim() ? '' : copy.value.errName

  const emailTrimmed = form.email.trim()
  let email = ''
  if (!emailTrimmed) {
    email = copy.value.errEmailRequired
  } else if (!EMAIL_RE.test(emailTrimmed)) {
    email = copy.value.errEmailInvalid
  }

  const message = form.message.trim() ? '' : copy.value.errMessage

  const urlTrimmed = form.url.trim()
  const url = urlTrimmed && !isValidUrl(urlTrimmed) ? copy.value.errUrlInvalid : ''

  return { name, email, message, url }
})

const visibleErrors = computed(() => ({
  name: touched.name || submitAttempted.value ? errors.value.name : '',
  email: touched.email || submitAttempted.value ? errors.value.email : '',
  message: touched.message || submitAttempted.value ? errors.value.message : '',
  url: touched.url || submitAttempted.value ? errors.value.url : '',
}))

function onBlur(field: 'name' | 'email' | 'message') {
  touched[field] = true
}

function onUrlBlur() {
  touched.url = true
  if (form.url.trim()) {
    form.url = normalizeUrl(form.url)
  }
}

function clearFormFields() {
  form.name = ''
  form.email = ''
  form.message = ''
  form.url = ''
  botcheck.value = false
  touched.name = false
  touched.email = false
  touched.message = false
  touched.url = false
  submitAttempted.value = false
}

async function handleSubmit() {
  submitAttempted.value = true
  submitError.value = ''

  if (form.url.trim()) {
    form.url = normalizeUrl(form.url)
  }

  if (errors.value.name || errors.value.email || errors.value.message || errors.value.url) {
    return
  }

  const payload: ConnectFormPayload = {
    name: form.name.trim(),
    email: form.email.trim(),
    message: form.message.trim(),
    url: form.url.trim(),
  }

  const subject = `New Portfolio Inquiry from ${payload.name}`
  const fallbackBody = [
    `${copy.value.nameLabel}: ${payload.name}`,
    `${copy.value.emailLabel}: ${payload.email}`,
    payload.url ? `${copy.value.urlLabel}: ${payload.url}` : '',
    `${copy.value.messageLabel}:\n${payload.message}`,
  ]
    .filter(Boolean)
    .join('\n')

  isSubmitting.value = true
  try {
    if (props.onSubmit) {
      await props.onSubmit(payload)
      mailtoFallbackHref.value = ''
    } else {
      const accessKey = import.meta.env.VITE_WEB3FORMS_KEY
      if (!accessKey) {
        throw new Error('Missing VITE_WEB3FORMS_KEY')
      }

      const requestBody: Record<string, unknown> = {
        access_key: accessKey,
        subject,
        from_name: 'Portfolio Contact Form',
        replyto: payload.email,
        name: payload.name,
        email: payload.email,
        message: payload.message,
        botcheck: botcheck.value,
      }
      if (payload.url) {
        requestBody.url = payload.url
      }

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(requestBody),
      })

      const data = await response.json().catch(() => null)
      if (!response.ok || data?.success !== true) {
        throw new Error(data?.message || 'Web3Forms submission failed')
      }

      mailtoFallbackHref.value = ''
    }

    clearFormFields()
    isSubmitted.value = true
  } catch {
    errorMailtoHref.value =
      createAuditEmailHref(props.recipient, subject, fallbackBody) || `mailto:${props.recipient}`
    submitError.value = copy.value.errSubmit
  } finally {
    isSubmitting.value = false
  }
}

function resetForm() {
  clearFormFields()
  isSubmitted.value = false
  submitError.value = ''
  errorMailtoHref.value = `mailto:${props.recipient}`
  mailtoFallbackHref.value = ''
}
</script>

<style scoped>
.faf-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 48px; padding-top: clamp(40px, 8vw, 88px); align-items: start; }
.faf-heading { margin: 0; font-family: var(--font-display); font-size: clamp(34px, 5vw, 56px); line-height: 1.05; letter-spacing: -0.03em; }
.faf-subtext { margin: 20px 0 0; font-size: 17px; line-height: 1.65; }
.faf-card { min-width: 0; padding: clamp(20px, 4vw, 32px); border: var(--hairline); border-top: 2px solid var(--color-accent); border-radius: var(--radius); background: var(--color-surface-card); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); box-shadow: 0 -8px 32px var(--color-phosphor-16); }
.faf-form { display: flex; flex-direction: column; gap: 16px; }
.faf-botcheck { position: absolute; left: -9999px; }
.faf-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.faf-label { display: flex; justify-content: space-between; gap: 8px; color: var(--color-text-secondary); font-size: 13px; }
.faf-req { color: var(--color-accent); margin-right: auto; }
.faf-optional { color: var(--color-text-muted); }
.faf-input, .faf-textarea, .faf-select { width: 100%; min-height: 44px; padding: 10px 14px; border: var(--hairline); border-radius: var(--radius-sm); background: var(--color-surface-input); color: var(--color-text-primary); font: inherit; font-size: 16px; }
.faf-textarea { min-height: 112px; resize: vertical; }
.faf-input:focus-visible, .faf-textarea:focus-visible, .faf-select:focus-visible { outline-offset: 0; }
.is-invalid { border-color: var(--color-status-error); }
.faf-error { margin: 0; color: var(--color-status-error); font-size: 13px; }
.faf-submit, .faf-btn-primary, .faf-btn-ghost { display: inline-flex; align-items: center; justify-content: center; min-height: 46px; padding: 0 20px; border: var(--hairline); border-radius: 999px; font-weight: 500; cursor: pointer; text-decoration: none; transition: transform var(--duration-press) var(--ease-out); }
.faf-submit, .faf-btn-primary { background: linear-gradient(#fafafa, #d9ecff); border-color: var(--color-phosphor-55); box-shadow: var(--glow-shadow); color: var(--color-bg); }
.faf-send { width: 100%; gap: 8px; }
.faf-card-title { margin: 0; font-size: 20px; }
.faf-badge { display: inline-flex; gap: 8px; margin: 24px 0 0; padding: 8px 16px; border: 1px solid var(--color-phosphor-50); border-radius: 999px; background: var(--color-phosphor-16); color: var(--color-text-primary); font-size: 13px; }
.faf-details-title { margin: 32px 0 8px; font: 12px var(--font-geist-mono); letter-spacing: 0.12em; text-transform: uppercase; color: var(--color-text-muted); }
.faf-details { margin: 0; padding: 0; list-style: none; font-size: 14px; }
.faf-details li { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; min-height: 32px; color: var(--color-text-primary); }
.faf-details span { color: var(--color-text-muted); }
.faf-details a { text-underline-offset: 3px; }
.faf-btn-ghost { background: none; color: var(--color-text-primary); }
.faf-actions { display: flex; flex-direction: column; gap: 10px; }
.faf-helper { margin: 0; color: var(--color-text-muted); font-size: 13px; }
.faf-error-link { color: inherit; }
.faf-submit:active, .faf-btn-primary:active, .faf-btn-ghost:active { transform: scale(var(--scale-press)); }
.faf-submit:disabled { opacity: 0.6; cursor: default; }
.faf-success { text-align: center; }
.faf-success-icon { font-size: 28px; color: var(--color-status-success); }
.faf-success-desc { overflow-wrap: anywhere; }
.faf-success-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
@media (max-width: 860px) {
  .faf-grid { grid-template-columns: minmax(0, 1fr); gap: 28px; }
}
</style>
