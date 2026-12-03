import assert from 'node:assert/strict'
import test from 'node:test'
import { formatAnswer } from '../utils/format-answer.mjs'

test('formats escaped inline project lists, bold labels, and the closing paragraph', () => {
  const answer = String.raw`Abhay has worked on several projects: \* \*\*SSNLC.IN\*\* \* \*\*InterviewIQ.AI\*\* \* \*\*KisanPool\*\*, a winner \* \*\*Photo platform\*\* built with Firestore. Would you like to get in touch?`
  const blocks = formatAnswer(answer)

  assert.deepEqual(blocks.map(block => block.type), ['paragraph', 'list', 'paragraph'])
  assert.equal(blocks[1].items.length, 4)
  assert.equal(blocks[1].items[0][0].text, 'SSNLC.IN')
  assert.equal(blocks[1].items[0][0].strong, true)
  assert.match(blocks[2].parts[0].text, /Would you like/)
})
