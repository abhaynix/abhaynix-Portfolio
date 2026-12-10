import assert from 'node:assert/strict'
import test from 'node:test'
import { cleanMessage, formatAgo, pickRepo, shapeStatus } from '../utils/ghStatus.mjs'

const NOW = Date.parse('2026-12-10T12:00:00Z')
const ago = (ms) => new Date(NOW - ms).toISOString()
const MIN = 60_000
const HOUR = 60 * MIN
const DAY = 24 * HOUR

test('cleanMessage keeps the first line, strips control chars, truncates', () => {
  assert.equal(cleanMessage('fix: thing\n\nlong body'), 'fix: thing')
  assert.equal(cleanMessage('a\u0000b\u001b[31mc'), 'a b [31mc')
  assert.equal(cleanMessage('   spaced    out   '), 'spaced out')
  assert.equal(cleanMessage(''), '')
  assert.equal(cleanMessage(null), '')
  const long = cleanMessage('x'.repeat(200))
  assert.equal(long.length, 72)
  assert.ok(long.endsWith('…'))
})

test('pickRepo returns the first public, non-fork, non-archived repo', () => {
  const repos = [
    { name: 'private-one', private: true },
    { name: 'a-fork', fork: true },
    { name: 'old', archived: true },
    { name: 'bad name!' },
    { name: 'abhaynix-Portfolio', html_url: 'https://github.com/abhaynix/abhaynix-Portfolio' },
    { name: 'later' },
  ]
  assert.equal(pickRepo(repos)?.name, 'abhaynix-Portfolio')
  assert.equal(pickRepo([]), null)
  assert.equal(pickRepo(null), null)
})

test('shapeStatus builds the payload and falls back safely', () => {
  const repo = { name: 'site', html_url: 'https://github.com/abhaynix/site' }
  const commit = {
    html_url: 'https://github.com/abhaynix/site/commit/abc',
    commit: { message: 'feat: add strip\n\nbody', committer: { date: '2026-12-10T10:00:00Z' } },
  }
  assert.deepEqual(shapeStatus(repo, commit), {
    repo: 'site',
    message: 'feat: add strip',
    at: '2026-12-10T10:00:00.000Z',
    url: 'https://github.com/abhaynix/site/commit/abc',
  })

  // a non GitHub URL is never passed through to the page
  const evil = { ...commit, html_url: 'javascript:alert(1)' }
  assert.equal(shapeStatus({ name: 'site' }, evil)?.url, 'https://github.com/abhaynix')

  assert.equal(shapeStatus(null, commit), null)
  assert.equal(shapeStatus(repo, null), null)
  assert.equal(shapeStatus(repo, { commit: { message: 'x', committer: { date: 'nope' } } }), null)
  assert.equal(shapeStatus(repo, { commit: { message: '', committer: { date: '2026-12-10T10:00:00Z' } } }), null)
})

test('formatAgo (en) steps through minutes, hours, days, then a date', () => {
  assert.equal(formatAgo(ago(10_000), NOW), 'just now')
  assert.equal(formatAgo(ago(5 * MIN), NOW), '5m ago')
  assert.equal(formatAgo(ago(2 * HOUR + 10 * MIN), NOW), '2h ago')
  assert.equal(formatAgo(ago(3 * DAY), NOW), '3d ago')
  assert.equal(formatAgo(ago(29 * DAY), NOW), '29d ago')
  assert.equal(formatAgo('2026-10-01T10:00:00Z', NOW), 'on 1 Oct 2026')
  assert.equal(formatAgo(ago(-HOUR), NOW), 'just now')
})

test('formatAgo (fr) uses French wording', () => {
  assert.equal(formatAgo(ago(10_000), NOW, 'fr'), 'à l’instant')
  assert.equal(formatAgo(ago(5 * MIN), NOW, 'fr'), 'il y a 5 min')
  assert.equal(formatAgo(ago(2 * HOUR), NOW, 'fr'), 'il y a 2 h')
  assert.equal(formatAgo(ago(3 * DAY), NOW, 'fr'), 'il y a 3 j')
  assert.match(formatAgo('2026-10-01T10:00:00Z', NOW, 'fr'), /^le 1 oct\.? 2026$/)
})
