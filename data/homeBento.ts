import type { Locale } from './types'

export const EXDEVX_URL = 'https://exdevx.in'
export const PUNE = { coords: '18.5204° N, 73.8567° E', label: 'PUNE, IN' } as const

/** Home grid order: the hackathon winner leads, then the live products. */
export const WORK_ORDER = ['kisanpool', 'interviewiq', 'ssnlc', 'photostudio', 'vps-infra'] as const

/** Only technologies already listed in the case studies. */
export const STACK = [
  { en: 'Frontend', fr: 'Frontend', items: ['Next.js', 'React', 'React Native', 'Expo'] },
  { en: 'Backend', fr: 'Backend', items: ['Node.js', 'Express.js', 'Socket.io', 'MongoDB'] },
  { en: 'AI', fr: 'IA', items: ['Gemini', 'Groq'] },
  { en: 'Infra', fr: 'Infra', items: ['Docker', 'Traefik', 'Caddy', 'GitHub Actions', 'Cloudflare R2'] },
] as const

const COPY = {
  en: {
    thesis: 'I build full-stack web apps and AI-powered features, and run them on my own Linux VPS. Building at',
    explore: 'Explore work',
    ask: 'Ask AI',
    selected: 'Selected work',
    all: 'View all work',
    stack: 'Stack',
    notes: 'Field notes',
    allNotes: 'All notes',
    contact: 'Contact',
    open: 'Open for freelance projects',
    via: 'Freelance through ExDevX',
    audit: 'Free web / code audit',
    activity: 'GitHub activity',
  },
  fr: {
    thesis: 'Je conçois des applications web full-stack et des fonctionnalités IA, et je les exploite sur mon propre VPS Linux. Je construis chez',
    explore: 'Voir les projets',
    ask: 'Demander à l’IA',
    selected: 'Projets choisis',
    all: 'Tous les projets',
    stack: 'Technologies',
    notes: 'Carnet de terrain',
    allNotes: 'Toutes les notes',
    contact: 'Contact',
    open: 'Disponible pour des projets freelance',
    via: 'En freelance via ExDevX',
    audit: 'Audit web / code gratuit',
    activity: 'Activité GitHub',
  },
} as const

export function bentoCopy(locale: Locale) {
  return COPY[locale]
}
