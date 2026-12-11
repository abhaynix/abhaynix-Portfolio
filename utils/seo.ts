import type { Locale, WorkCaseStudy, WritingArticle } from '../data/types'

export const SITE_URL = 'https://abhay.runs-on.dev'
export const SITE_NAME = 'Abhay Jadhav'
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`
export const PERSON_ID = `${SITE_URL}/#person`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const GITHUB_URL = 'https://github.com/abhaynix'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/abhay-jadhav-56a623309'

export const PROJECT_SLUGS = [
  'ssnlc',
  'interviewiq',
  'kisanpool',
  'photostudio',
  'vps-infra',
] as const

export const WRITING_SLUGS = [
  'words-about-ai',
  'portfolio-update',
] as const

export function normalizeCanonicalPath(path: string): string {
  const clean = path.split('?')[0].split('#')[0] || '/'
  if (clean === '/') return '/'
  return clean.replace(/\/+$/, '') || '/'
}

export function toAbsoluteUrl(path: string): string {
  const normalized = normalizeCanonicalPath(path)
  return normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized}`
}

export function buildPersonSchema(locale: Locale = 'en') {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Abhay Jadhav',
    alternateName: 'abhaynix',
    url: `${SITE_URL}/`,
    image: OG_IMAGE_URL,
    jobTitle: locale === 'fr' ? 'Développeur Full-Stack' : 'Full-Stack Developer',
    description:
      locale === 'fr'
        ? 'Développeur Full-Stack et étudiant en B.E. Computer Engineering à Pune, Maharashtra, Inde, spécialisé en React, Next.js, Node.js, Python FastAPI, intégrations IA et infrastructure Docker.'
        : 'Full-Stack Developer and B.E. Computer Engineering student in Pune, Maharashtra, India, building web applications, REST APIs, AI integrations, and Docker-based Linux VPS infrastructure.',
    email: 'mailto:abhayyy.dev@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Pune',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    affiliation: {
      '@type': 'EducationalOrganization',
      name: 'Savitribai Phule Pune University (SPPU)',
    },
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'Maharashtra State Board of Technical Education (MSBTE)',
    },
    knowsAbout: [
      'Full-Stack Web Development',
      'React',
      'Next.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'MongoDB',
      'Docker',
      'Traefik',
      'Linux VPS',
      'AI Integration',
    ],
    sameAs: [GITHUB_URL, LINKEDIN_URL],
  }
}

export function buildWebsiteSchema(locale: Locale = 'en') {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'Abhay Jadhav — Developer Portfolio',
    url: `${SITE_URL}/`,
    inLanguage: locale === 'fr' ? 'fr-FR' : 'en-US',
    description:
      locale === 'fr'
        ? 'Portfolio de Abhay Jadhav, développeur Full-Stack dans le Maharashtra, en Inde.'
        : 'Portfolio of Abhay Jadhav, a Full-Stack Developer from Maharashtra, India, showcasing web applications, AI integrations, and Linux VPS infrastructure.',
    author: { '@id': PERSON_ID },
  }
}

export function buildProfilePageSchema(locale: Locale = 'en') {
  const url = toAbsoluteUrl(locale === 'fr' ? '/fr/about' : '/about')
  return {
    '@type': 'ProfilePage',
    '@id': `${url}#profile`,
    url,
    name: locale === 'fr' ? 'À propos de Abhay Jadhav' : 'About Abhay Jadhav',
    inLanguage: locale === 'fr' ? 'fr-FR' : 'en-US',
    mainEntity: { '@id': PERSON_ID },
  }
}

export function buildProfessionalServiceSchema(locale: Locale = 'en') {
  const url = toAbsoluteUrl(locale === 'fr' ? '/fr/services' : '/services')
  return {
    '@type': 'ProfessionalService',
    '@id': `${url}#service`,
    name:
      locale === 'fr'
        ? 'Abhay Jadhav — Développement Full-Stack, IA & DevOps'
        : 'Abhay Jadhav — Full-Stack Web, AI & DevOps Engineering',
    url,
    image: OG_IMAGE_URL,
    description:
      locale === 'fr'
        ? 'Développement web full-stack (React, Next.js, Node.js, FastAPI), intégrations IA (Gemini, Groq) et déploiement Docker sur VPS Linux.'
        : 'Full-stack web application development (React, Next.js, Node.js, Python FastAPI), practical AI integrations, and containerized Linux VPS deployment.',
    provider: { '@id': PERSON_ID },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Pune',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    serviceType: [
      'Full-Stack Web Development',
      'REST API Engineering',
      'AI Integration & Automation',
      'Docker & Linux VPS Deployment',
    ],
  }
}

export function buildProjectSchema(
  study: WorkCaseStudy,
  locale: Locale,
  canonicalPath: string,
) {
  const url = toAbsoluteUrl(canonicalPath)
  const isVps = study.slug === 'vps-infra'
  const base: Record<string, unknown> = {
    '@type': isVps ? 'CreativeWork' : 'SoftwareApplication',
    '@id': `${url}#work`,
    name: study.name,
    url,
    description: study.summary,
    inLanguage: locale === 'fr' ? 'fr-FR' : 'en-US',
    author: { '@id': PERSON_ID },
    creator: { '@id': PERSON_ID },
    keywords: study.tags,
  }
  if (!isVps) {
    base.applicationCategory = 'WebApplication'
    base.operatingSystem = 'Web'
  }
  const sameAsUrls = Array.from(new Set([study.liveUrl, study.repoUrl, study.url].filter(Boolean)))
  if (sameAsUrls.length === 1) {
    base.sameAs = sameAsUrls[0]
  } else if (sameAsUrls.length > 1) {
    base.sameAs = sameAsUrls
  }
  return base
}

export function buildArticleSchema(
  article: WritingArticle,
  locale: Locale,
  canonicalPath: string,
  description: string,
) {
  const url = toAbsoluteUrl(canonicalPath)
  return {
    '@type': 'TechArticle',
    '@id': `${url}#article`,
    headline: article.title,
    description,
    url,
    mainEntityOfPage: url,
    inLanguage: locale === 'fr' ? 'fr-FR' : 'en-US',
    datePublished: article.published,
    dateModified: article.modified,
    image: OG_IMAGE_URL,
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
  }
}

export function buildCollectionSchema(
  locale: Locale,
  canonicalPath: string,
  name: string,
  description: string,
  items: Array<{ name: string; path: string }>,
) {
  const url = toAbsoluteUrl(canonicalPath)
  return {
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    url,
    name,
    description,
    inLanguage: locale === 'fr' ? 'fr-FR' : 'en-US',
    author: { '@id': PERSON_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: toAbsoluteUrl(item.path),
      })),
    },
  }
}

export interface BreadcrumbItem {
  name: string
  path: string
}

export function buildBreadcrumbSchema(canonicalPath: string, items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${toAbsoluteUrl(canonicalPath)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  }
}

export interface FaqItem {
  question: string
  answer: string
}

export function buildFaqSchema(locale: Locale, canonicalPath: string, faqs: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${toAbsoluteUrl(canonicalPath)}#faq`,
    inLanguage: locale === 'fr' ? 'fr-FR' : 'en-US',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

export interface HowToStepInput {
  title: string
  description: string
}

export function buildHowToSchema(
  locale: Locale,
  canonicalPath: string,
  name: string,
  description: string,
  steps: HowToStepInput[],
) {
  const url = toAbsoluteUrl(canonicalPath)
  return {
    '@type': 'HowTo',
    '@id': `${url}#process`,
    name,
    description,
    inLanguage: locale === 'fr' ? 'fr-FR' : 'en-US',
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.description,
      url: `${url}#process`,
    })),
  }
}

export interface SeoHeadInput {
  locale: Locale
  path: string
  title: string
  description: string
  ogType?: 'website' | 'article' | 'profile'
  alternateEnPath?: string
  alternateFrPath?: string
  robots?: string
  schemas?: Array<Record<string, unknown>>
}

export function buildSeoHead(input: SeoHeadInput) {
  const canonicalUrl = toAbsoluteUrl(input.path)
  const ogLocale = input.locale === 'fr' ? 'fr_FR' : 'en_US'
  const ogAlternateLocale = input.locale === 'fr' ? 'en_US' : 'fr_FR'
  const robots = input.robots || 'index, follow, max-image-preview:large'

  const meta: Array<Record<string, string>> = [
    { name: 'description', content: input.description },
    { name: 'robots', content: robots },
    { name: 'author', content: 'Abhay Jadhav' },
    { property: 'og:type', content: input.ogType || 'website' },
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:title', content: input.title },
    { property: 'og:description', content: input.description },
    { property: 'og:url', content: canonicalUrl },
    { property: 'og:locale', content: ogLocale },
    { property: 'og:locale:alternate', content: ogAlternateLocale },
    { property: 'og:image', content: OG_IMAGE_URL },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:type', content: 'image/png' },
    {
      property: 'og:image:alt',
      content: 'Abhay Jadhav — Full-Stack Developer & Computer Engineering Student',
    },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: input.title },
    { name: 'twitter:description', content: input.description },
    { name: 'twitter:image', content: OG_IMAGE_URL },
    {
      name: 'twitter:image:alt',
      content: 'Abhay Jadhav — Full-Stack Developer & Computer Engineering Student',
    },
  ]

  const link: Array<Record<string, string>> = [
    { key: 'canonical', rel: 'canonical', href: canonicalUrl },
  ]

  if (input.alternateEnPath && input.alternateFrPath) {
    const enUrl = toAbsoluteUrl(input.alternateEnPath)
    const frUrl = toAbsoluteUrl(input.alternateFrPath)
    link.push(
      { key: 'hreflang-en', rel: 'alternate', hreflang: 'en', href: enUrl },
      { key: 'hreflang-fr', rel: 'alternate', hreflang: 'fr', href: frUrl },
      { key: 'hreflang-x-default', rel: 'alternate', hreflang: 'x-default', href: enUrl },
    )
  }

  const script: Array<Record<string, string>> = []
  if (input.schemas && input.schemas.length > 0) {
    script.push({
      key: 'ld-json',
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': input.schemas,
      }),
    })
  }

  return {
    htmlAttrs: { lang: input.locale },
    title: input.title,
    meta,
    link,
    script,
  }
}
