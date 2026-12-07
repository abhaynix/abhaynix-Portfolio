/**
 * Converts an FM band value (88–108 MHz) into a bandpass filter frequency in Hz.
 */
export function mhzToAudioFrequency(mhz) {
  return 300 + ((mhz - 88) / 20) * 4700
}

/**
 * Manages Web Audio white-noise synthesis, frequency tuning, and teardown for Ambient Radio.
 */
export function createRadioController({
  createAudioContext = () => new AudioContext(),
  onStateChange = () => {},
} = {}) {
  let playing = false
  let starting = false
  let audioError = false
  let audioContext = null
  let noiseSource = null
  let bandpass = null
  let gainNode = null
  let currentVolume = 0.5
  let currentTone = 0.5

  function emit() {
    onStateChange({ playing, starting, audioError })
  }

  function tuneFrequency(mhz) {
    if (audioContext && bandpass) {
      bandpass.frequency.setTargetAtTime(mhzToAudioFrequency(mhz), audioContext.currentTime, 0.04)
    }
  }

  function setVolume(level) {
    const clamped = Math.min(1, Math.max(0, Number(level) || 0))
    currentVolume = clamped
    if (audioContext && gainNode) {
      const targetGain = clamped * 0.07
      if (typeof gainNode.gain?.setTargetAtTime === 'function') {
        gainNode.gain.setTargetAtTime(targetGain, audioContext.currentTime, 0.03)
      } else {
        gainNode.gain.value = targetGain
      }
    }
  }

  function setTone(level) {
    const clamped = Math.min(1, Math.max(0, Number(level) || 0))
    currentTone = clamped
    if (audioContext && bandpass) {
      const qValue = 0.4 + clamped * 2.4
      if (typeof bandpass.Q?.setTargetAtTime === 'function') {
        bandpass.Q.setTargetAtTime(qValue, audioContext.currentTime, 0.04)
      } else {
        bandpass.Q.value = qValue
      }
    }
  }

  function stopNodes() {
    if (noiseSource) {
      try {
        noiseSource.stop()
      } catch {
        // Ignore stop errors if the source has not started or already stopped.
      }
      noiseSource = null
    }
    bandpass = null
    gainNode = null
    if (audioContext) {
      void audioContext.close()
      audioContext = null
    }
  }

  async function togglePlay(mhz) {
    if (starting) return getState()

    if (playing) {
      stopNodes()
      playing = false
      emit()
      return getState()
    }

    starting = true
    emit()
    try {
      audioContext = createAudioContext()
      await audioContext.resume()

      const buffer = audioContext.createBuffer(1, audioContext.sampleRate * 2, audioContext.sampleRate)
      const samples = buffer.getChannelData(0)
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1

      noiseSource = audioContext.createBufferSource()
      noiseSource.buffer = buffer
      noiseSource.loop = true

      bandpass = audioContext.createBiquadFilter()
      bandpass.type = 'bandpass'
      bandpass.Q.value = currentTone === 0.5 ? 0.8 : 0.4 + currentTone * 2.4

      gainNode = audioContext.createGain()
      gainNode.gain.value = currentVolume === 0.5 ? 0.035 : currentVolume * 0.07

      noiseSource.connect(bandpass).connect(gainNode).connect(audioContext.destination)
      tuneFrequency(mhz)
      noiseSource.start()

      audioError = false
      playing = true
    } catch {
      audioError = true
      playing = false
      stopNodes()
    } finally {
      starting = false
      emit()
    }

    return getState()
  }

  function dispose() {
    stopNodes()
    playing = false
    starting = false
  }

  function getState() {
    return { playing, starting, audioError }
  }

  return {
    togglePlay,
    tuneFrequency,
    setVolume,
    setTone,
    dispose,
    getState,
  }
}
