import { AUDIT_META } from './audit'
import { DOCK_META } from './dock'
import { CASE_STUDIES, CLIENTS, HOME_META, getMosaicCells } from './home'
import { getWritings } from './writings'

export type {
  Locale,
  MosaicArtwork,
  MosaicCell,
  WorkCaseStudy,
  WritingArticle,
  WritingSection,
} from './types'

export const SITE_META = {
  en: {
    ...HOME_META.en,
    dock: DOCK_META.en,
    audit: AUDIT_META.en,
  },
  fr: {
    ...HOME_META.fr,
    dock: DOCK_META.fr,
    audit: AUDIT_META.fr,
  },
} as const

export { CASE_STUDIES, CLIENTS, getMosaicCells, getWritings }
