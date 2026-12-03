import { getArtworkSvgByFile } from '../../utils/artworkCatalog'

export default defineEventHandler((event) => {
  const file = getRouterParam(event, 'file') || ''
  const svg = getArtworkSvgByFile(file)
  if (!svg) {
    throw createError({ statusCode: 404, statusMessage: 'Artwork not found' })
  }
  setHeader(event, 'Content-Type', 'image/svg+xml; charset=utf-8')
  setHeader(event, 'Cache-Control', 'public, max-age=31536000, immutable')
  return svg
})
