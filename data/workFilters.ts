export const WORK_FILTERS = [
  { id: 'all', en: 'All', fr: 'Tous' },
  { id: 'fullstack', en: 'Full-Stack', fr: 'Full-Stack' },
  { id: 'ai', en: 'AI', fr: 'IA' },
  { id: 'devops', en: 'DevOps', fr: 'DevOps' },
  { id: 'client', en: 'Client', fr: 'Client' },
] as const

export type WorkFilter = (typeof WORK_FILTERS)[number]['id']

export const PROJECT_CATEGORIES: Record<string, WorkFilter[]> = {
  ssnlc: ['fullstack', 'client'],
  interviewiq: ['fullstack', 'ai'],
  kisanpool: ['fullstack', 'ai'],
  photostudio: ['fullstack', 'client'],
  'vps-infra': ['devops'],
}
