export type Locale = 'en' | 'fr'

export interface MosaicArtwork {
  variant:
    | 'hero-ui'
    | 'glass-cards'
    | 'workflow'
    | 'dark-synth'
    | 'light-manifesto'
    | 'command-bar'
    | 'prompt-glow'
    | 'amber-mark'
    | 'light-community'
    | 'type-specimen'
    | 'metrics-dark'
    | 'orbit-pulse'
    | 'pro-card'
    | 'icon-tile'
    | 'framework-green'
    | 'feature-grid'
    | 'collage-tiles'
    | 'teal-banner'
    | 'red-poster'
    | 'pricing-cols'
    | 'split-screen'
    | 'node-graph'
    | 'sphere-amber'
    | 'blue-layers'
    | 'light-editorial'
    | 'violet-emblem'
    | 'audio-wave'
    | 'monochrome-grid'
    | 'headline-glow'
    | 'device-mockup'
    | 'plugin-cube'
    | 'stacked-titles'
    | 'radial-radar'
    | 'entry-excerpt'
    | 'os-desktop'
    | 'agent-sheet'
  accent: string
  secondary?: string
  title?: string
  subtitle?: string
  badge?: string
}

export interface MosaicCell {
  id: string
  column: 1 | 2 | 3
  order: number
  kind: 'media' | 'testimonial' | 'entry'
  mediaTag?: 'img' | 'video'
  roleButton?: boolean
  ratio?: string
  href?: string
  workSlug?: string
  labelName: string
  labelTags?: string
  light?: boolean
  artwork?: MosaicArtwork
  entryKind?: 'writing' | 'experiment'
  excerpt?: string
  quote?: string
  authorName?: string
  authorRole?: string
  companyName?: string
  companyMark?: string
  testimonialAccent?: string
}

export interface WorkCaseStudy {
  slug: string
  name: string
  tags: string
  year: string
  techStack: string[]
  summary: string
  deliverables: string[]
  highlights: string[]
  accent: string
  url?: string
  liveUrl?: string
  repoUrl?: string
  linkLabel?: string
  artwork: MosaicArtwork
  /** Verifiable at-a-glance facts shown on the case study page. Only add facts that can be checked. */
  facts?: Array<{ label: string; value: string }>
  /** Longer explanatory paragraphs (context, approach) shown above the deliverables. */
  overview?: string[]
}

export interface WritingSection {
  id: string
  label: string
  heading: string
  paragraphs: string[]
  afterParagraphs?: string[]
  inlineLinks?: Array<{ text: string; url: string }>
  quote?: {
    lines: string[]
    author: string
  }
  media?: {
    tag: 'video' | 'img'
    caption: string
    variant: 'hero-ui' | 'light-manifesto' | 'glass-cards' | 'feature-grid' | 'monochrome-grid'
    accent: string
  }
  linkLine?: {
    prefix: string
    label: string
    href: string
  }
}

export interface WritingReference {
  title: string
  url: string
}

export interface WritingArticle {
  slug: string
  /** Display year, kept for existing UI. */
  date: string
  /** ISO 8601 dates used for schema.org datePublished / dateModified and shown on the page. */
  published: string
  modified: string
  title: string
  intro: string[]
  sections: WritingSection[]
  /** One-sentence plain-language definition or answer shown under the title (good for answer engines). */
  summary?: string
  /** Outside sources the article relies on. */
  references?: WritingReference[]
  prev?: { slug: string; title: string }
  next?: { slug: string; title: string }
}
