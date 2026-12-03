export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:html', (html) => {
    const joinedHead = html.head.join('\n')
    const hasInlineStyles = joinedHead.includes('<style>') || joinedHead.includes('<style ')

    if (hasInlineStyles) {
      html.head = html.head.map((chunk) =>
        chunk.replace(/<link\s+rel="stylesheet"\s+href="\/_nuxt\/[^"]+\.css"[^>]*>\s*/g, ''),
      )
    }

    const preloadFonts: string[] = []
    const publicSansMatch = joinedHead.match(/\/_nuxt\/public-sans-latin-wght-normal\.[A-Za-z0-9_-]+\.woff2/)
    if (publicSansMatch) {
      preloadFonts.push(`<link rel="preload" as="font" type="font/woff2" crossorigin href="${publicSansMatch[0]}">`)
    }
    const geistMonoMatch = joinedHead.match(/\/_nuxt\/geist-mono-latin-wght-normal\.[A-Za-z0-9_-]+\.woff2/)
    if (geistMonoMatch) {
      preloadFonts.push(`<link rel="preload" as="font" type="font/woff2" crossorigin href="${geistMonoMatch[0]}">`)
    }

    if (preloadFonts.length) {
      const preloadMarkup = preloadFonts.join('\n')
      const titleChunkIdx = html.head.findIndex((chunk) => chunk.includes('</title>'))
      if (titleChunkIdx !== -1) {
        html.head[titleChunkIdx] = html.head[titleChunkIdx].replace('</title>', `</title>\n${preloadMarkup}`)
      } else {
        html.head.unshift(preloadMarkup)
      }
    }
  })
})
