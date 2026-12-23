import type { Locale, WritingArticle } from '~/data/types'

export const ARTICLE_TAGS: Record<string, string[]> = {
  'words-about-ai': ['Gemini API', 'Validation', 'Docker'],
  'portfolio-update': ['Next.js', 'Traefik', 'VPS', 'CI/CD'],
}

export function formatDate(iso: string, locale: Locale): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-GB', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/** Reading time at roughly 200 words per minute. */
export function readingMinutes(article: WritingArticle): number {
  const text = [
    ...article.intro,
    ...article.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.afterParagraphs ?? [])]),
  ].join(' ')
  return Math.max(1, Math.round(text.split(/\s+/).length / 200))
}
