import assert from 'node:assert/strict'
import test from 'node:test'
import { createAuditEmailHref } from '../utils/auditEmail.mjs'
import { copyText } from '../utils/clipboard.mjs'
import { createRadioController, mhzToAudioFrequency } from '../utils/radioAudio.mjs'

function createMockAudioContext({ resumeError = null } = {}) {
  const calls = {
    resumed: 0,
    started: 0,
    stopped: 0,
    closed: 0,
    tunedFrequencies: [],
    connections: [],
  }

  function makeNode(name) {
    return {
      name,
      connect(target) {
        calls.connections.push(`${name}->${target.name || 'destination'}`)
        return target
      },
    }
  }

  const samples = new Float32Array(16)
  const source = {
    ...makeNode('source'),
    buffer: null,
    loop: false,
    start() {
      calls.started += 1
    },
    stop() {
      calls.stopped += 1
    },
  }
  const bandpass = {
    ...makeNode('bandpass'),
    type: '',
    Q: { value: 0 },
    frequency: {
      setTargetAtTime(freq, time, constant) {
        calls.tunedFrequencies.push({ freq, time, constant })
      },
    },
  }
  const gain = {
    ...makeNode('gain'),
    gain: { value: 0 },
  }

  const ctx = {
    sampleRate: 8,
    currentTime: 1.25,
    destination: { name: 'destination' },
    async resume() {
      calls.resumed += 1
      if (resumeError) throw resumeError
    },
    createBuffer() {
      return {
        getChannelData() {
          return samples
        },
      }
    },
    createBufferSource() {
      return source
    },
    createBiquadFilter() {
      return bandpass
    },
    createGain() {
      return gain
    },
    async close() {
      calls.closed += 1
    },
  }

  return { ctx, calls, samples, source, bandpass, gain }
}

test('creates a mail draft for a normal audit request', () => {
  const href = createAuditEmailHref('hello@example.com', 'Site audit', 'URL: https://example.com')

  assert.match(href, /^mailto:hello@example\.com\?subject=/)
  assert.match(href, /body=URL%3A%20https%3A%2F%2Fexample\.com$/)
})

test('uses the copy fallback when an audit mail link is too long', () => {
  assert.equal(createAuditEmailHref('hello@example.com', 'Site audit', 'x'.repeat(2000)), '')
})

test('reports clipboard failure instead of success', async () => {
  const copied = await copyText({ writeText: async () => { throw new Error('permission denied') } }, 'hello@example.com')

  assert.equal(copied, false)
})

test('reports successful clipboard writes', async () => {
  let copiedText = ''
  const copied = await copyText({ writeText: async (text) => { copiedText = text } }, 'hello@example.com')

  assert.equal(copied, true)
  assert.equal(copiedText, 'hello@example.com')
})

test('starts filtered noise playback on play, retunes cleanly, and stops and closes on pause', async () => {
  const mock = createMockAudioContext()
  const states = []
  const radio = createRadioController({
    createAudioContext: () => mock.ctx,
    onStateChange: state => states.push(state),
  })

  await radio.togglePlay(98.4)

  assert.deepEqual(radio.getState(), { playing: true, starting: false, audioError: false })
  assert.equal(mock.calls.resumed, 1)
  assert.equal(mock.calls.started, 1)
  assert.equal(mock.source.loop, true)
  assert.equal(mock.bandpass.type, 'bandpass')
  assert.equal(mock.bandpass.Q.value, 0.8)
  assert.equal(mock.gain.gain.value, 0.035)
  assert.deepEqual(mock.calls.connections, ['source->bandpass', 'bandpass->gain', 'gain->destination'])
  assert.equal(mock.calls.tunedFrequencies[0].freq, mhzToAudioFrequency(98.4))

  radio.tuneFrequency(108)
  assert.equal(mock.calls.tunedFrequencies[1].freq, 5000)

  await radio.togglePlay(108)

  assert.deepEqual(radio.getState(), { playing: false, starting: false, audioError: false })
  assert.equal(mock.calls.stopped, 1)
  assert.equal(mock.calls.closed, 1)
  assert.deepEqual(states.at(-1), { playing: false, starting: false, audioError: false })
})

test('handles AudioContext.resume() failure cleanly and allows subsequent recovery', async () => {
  let failResume = true
  const failingMock = createMockAudioContext({ resumeError: new Error('autoplay blocked') })
  const workingMock = createMockAudioContext()

  const radio = createRadioController({
    createAudioContext: () => (failResume ? failingMock.ctx : workingMock.ctx),
  })

  await radio.togglePlay(98.4)

  assert.deepEqual(radio.getState(), { playing: false, starting: false, audioError: true })
  assert.equal(failingMock.calls.resumed, 1)
  assert.equal(failingMock.calls.started, 0)
  assert.equal(failingMock.calls.closed, 1)

  failResume = false
  await radio.togglePlay(98.4)

  assert.deepEqual(radio.getState(), { playing: true, starting: false, audioError: false })
  assert.equal(workingMock.calls.started, 1)

  radio.dispose()
  assert.equal(workingMock.calls.stopped, 1)
  assert.equal(workingMock.calls.closed, 1)
})
