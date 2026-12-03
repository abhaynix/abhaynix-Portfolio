export function formatAnswer(text) {
  const source = text
    .replace(/\\([*_#])/g, '$1')
    .replace(/\s+\*\s+(?=\*\*)/g, '\n* ')
    .replace(/\s+(?=Would you like|You can reach him|Vous souhaitez|Vous pouvez)/g, '\n\n')
  const blocks = []
  let paragraph = []
  let list = []
  const inline = (value) => value.split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((match) => {
      const strong = match.startsWith('**') && match.endsWith('**')
      return { text: strong ? match.slice(2, -2) : match, strong }
    })
  const flushParagraph = () => {
    if (!paragraph.length) return
    const value = paragraph.join(' ').trim()
    if (value) {
      const heading = value.match(/^#{1,3}\s+(.+)$/)
      blocks.push({ type: heading ? 'heading' : 'paragraph', parts: inline(heading?.[1] || value) })
    }
    paragraph = []
  }
  const flushList = () => {
    if (list.length) blocks.push({ type: 'list', items: list.map(inline) })
    list = []
  }

  for (const line of source.split(/\r?\n/)) {
    const item = line.trim().match(/^(?:[-+*•]|\d+[.)])\s+(.+)$/)
    if (item) {
      flushParagraph()
      list.push(item[1])
    } else if (!line.trim()) {
      flushParagraph()
      flushList()
    } else {
      flushList()
      paragraph.push(line.trim())
    }
  }
  flushParagraph()
  flushList()
  return blocks
}
