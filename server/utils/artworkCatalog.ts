import { CASE_STUDIES, getMosaicCells } from '../../data/home'
import type { MosaicArtwork } from '../../data/types'
import { getWritings } from '../../data/writings'
import {
  getArtworkFileName,
  getAvatarFileName,
  getTestimonialBgFileName,
} from '../../utils/artworkRef'
import {
  buildArtworkSvg,
  buildAvatarSvg,
  buildTestimonialBgSvg,
} from '../../utils/svgArtwork'

function buildCatalog(): Map<string, string> {
  const map = new Map<string, string>()

  const registerArt = (art: MosaicArtwork, ratio?: string) => {
    const file = getArtworkFileName(art, ratio)
    if (!map.has(file)) {
      map.set(file, buildArtworkSvg(art, ratio))
    }
  }

  for (const locale of ['en', 'fr'] as const) {
    for (const cell of getMosaicCells(locale)) {
      if (cell.kind === 'testimonial') {
        const bgFile = getTestimonialBgFileName(cell.testimonialAccent || '#60aaff', cell.light)
        if (!map.has(bgFile)) {
          map.set(bgFile, buildTestimonialBgSvg(cell.testimonialAccent || '#60aaff', cell.light))
        }
        const avInitial = cell.authorName?.slice(0, 1) || 'A'
        const avFile = getAvatarFileName(avInitial, cell.light)
        if (!map.has(avFile)) {
          map.set(avFile, buildAvatarSvg(avInitial, cell.light))
        }
      } else if (cell.kind === 'entry') {
        const art = cell.artwork || {
          variant: 'entry-excerpt',
          accent: '#cfeaff',
          title: cell.excerpt || cell.labelName,
        }
        registerArt(art, cell.ratio)
      } else if (cell.artwork) {
        registerArt(cell.artwork, cell.ratio)
      }
    }

    for (const article of Object.values(getWritings(locale))) {
      for (const sec of article.sections) {
        if (sec.media) {
          registerArt(
            { variant: sec.media.variant, accent: sec.media.accent, title: sec.media.caption },
            '16 / 9',
          )
        }
      }
    }
  }

  for (const study of Object.values(CASE_STUDIES)) {
    registerArt(study.artwork, '16 / 9')
  }

  return map
}

let cachedCatalog: Map<string, string> | null = null

function getCatalog(): Map<string, string> {
  if (!cachedCatalog) cachedCatalog = buildCatalog()
  return cachedCatalog
}

export function getArtworkSvgByFile(file: string): string | undefined {
  return getCatalog().get(file)
}

export function getArtworkPrerenderRoutes(): string[] {
  return Array.from(getCatalog().keys(), (file) => `/artwork/${file}`)
}
