import assert from 'node:assert/strict'
import test from 'node:test'
import { fromGraphql, fromHtml } from '../utils/ghContributions.mjs'

const dates = Array.from({ length: 365 }, (_, i) => new Date(Date.UTC(2025, 11, 25 + i)).toISOString().slice(0, 10))

test('parses the public contributions page in any attribute order', () => {
  const cells = dates.map((d, i) => (i % 2
    ? `<td data-level="${i % 5}" class="ContributionCalendar-day" data-date="${d}"></td>`
    : `<td tabindex="0" data-date="${d}" data-level="${i % 5}"></td>`)).reverse().join('')
  const result = fromHtml(`<h2>\n 1,366\n contributions\n in the last year</h2>${cells}`)
  assert.equal(result.total, 1366)
  assert.equal(result.days.length, 365)
  assert.equal(result.days[0].date, dates[0])
  assert.equal(result.days[3].level, 3)
})

test('parses the GraphQL calendar', () => {
  const result = fromGraphql({ data: { user: { contributionsCollection: { contributionCalendar: {
    totalContributions: 12,
    weeks: [{ contributionDays: dates.map((date) => ({ date, contributionLevel: 'SECOND_QUARTILE' })) }],
  } } } } })
  assert.equal(result.total, 12)
  assert.equal(result.days[0].level, 2)
})

test('returns null for unexpected or partial input, so the tile is dropped', () => {
  assert.equal(fromHtml('<html>rate limited</html>'), null)
  assert.equal(fromHtml('5 contributions in the last year'), null)
  assert.equal(fromGraphql({ errors: [{}] }), null)
})
