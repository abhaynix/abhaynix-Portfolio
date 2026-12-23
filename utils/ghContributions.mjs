// Pure helpers for the home page contribution graph. Shared by the server route and tests.

const DATE = /^\d{4}-\d{2}-\d{2}$/
const LEVELS = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE']

function shape(total, days) {
  if (!Number.isInteger(total) || total < 0 || days.length < 300) return null
  days.sort((a, b) => a.date.localeCompare(b.date))
  return { total, days }
}

/** Response of the GraphQL `contributionsCollection.contributionCalendar` query. */
export function fromGraphql(response) {
  const calendar = response?.data?.user?.contributionsCollection?.contributionCalendar
  if (!Array.isArray(calendar?.weeks)) return null
  const days = calendar.weeks
    .flatMap((week) => week?.contributionDays ?? [])
    .filter((day) => DATE.test(day?.date))
    .map((day) => ({ date: day.date, level: Math.max(0, LEVELS.indexOf(day.contributionLevel)) }))
  return shape(calendar.totalContributions, days)
}

/** HTML of https://github.com/users/{user}/contributions. Attribute order is not assumed. */
export function fromHtml(html) {
  const text = String(html ?? '')
  const heading = text.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i)
  if (!heading) return null
  const days = []
  for (const [tag] of text.matchAll(/<(?:td|rect)\b[^>]*\bdata-date="[^"]*"[^>]*>/g)) {
    const date = tag.match(/\bdata-date="([^"]*)"/)?.[1]
    const level = tag.match(/\bdata-level="([0-4])"/)?.[1]
    if (date && DATE.test(date) && level) days.push({ date, level: Number(level) })
  }
  return shape(Number(heading[1].replace(/,/g, '')), days)
}
