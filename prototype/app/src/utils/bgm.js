// Procedural ambient BGM with the Web Audio API. No audio files, fully offline.
let ctx = null
let masterGain = null
let filter = null
let timer = null
let step = 0
// Token identifying the latest start; stale deferred starts are discarded
let runToken = 0

const midiToFreq = (midi) => 440 * Math.pow(2, (midi - 69) / 12)

// Each mood holds a chord loop (MIDI notes), seconds per chord and timbre.
const moods = {
  cafe: {
    chords: [[53, 57, 60, 64], [48, 52, 55, 59], [50, 53, 57, 60], [55, 59, 62, 65]],
    every: 3.2, type: "sine", cutoff: 1200, gain: 0.14,
  },
  night: {
    chords: [[57, 60, 64], [52, 55, 59], [55, 59, 62], [53, 57, 60]],
    every: 3.8, type: "triangle", cutoff: 900, gain: 0.12,
  },
  bookstore: {
    chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]],
    every: 3, type: "sine", cutoff: 1400, gain: 0.13,
  },
  amusement: {
    chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [62, 65, 69]],
    every: 2.2, type: "triangle", cutoff: 1800, gain: 0.12,
  },
  cooking: {
    chords: [[55, 59, 62], [50, 53, 57], [52, 55, 59], [57, 60, 64]],
    every: 2.8, type: "sine", cutoff: 1300, gain: 0.13,
  },
  beach: {
    chords: [[53, 57, 60], [48, 52, 55], [50, 53, 57], [45, 48, 52]],
    every: 4.2, type: "sine", cutoff: 1000, gain: 0.11,
  },
}

// Create the shared context and its signal chain
function ensureContext() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)()
    masterGain = ctx.createGain()
    filter = ctx.createBiquadFilter()
    filter.type = "lowpass"
    masterGain.gain.value = 1
    masterGain.connect(filter)
    filter.connect(ctx.destination)
  }
  // Browsers start the context suspended; resume must be called on a user gesture
  if (ctx.state === "suspended") ctx.resume()
  return ctx
}

// Play one soft pad chord with a gentle envelope
function playChord(notes, preset) {
  const now = ctx.currentTime
  notes.forEach((midi) => {
    const osc = ctx.createOscillator()
    const noteGain = ctx.createGain()
    osc.type = preset.type
    osc.frequency.value = midiToFreq(midi)
    noteGain.gain.setValueAtTime(0, now)
    noteGain.gain.linearRampToValueAtTime(preset.gain / notes.length, now + 0.5)
    noteGain.gain.linearRampToValueAtTime(0, now + preset.every + 0.6)
    osc.connect(noteGain).connect(masterGain)
    osc.start(now)
    osc.stop(now + preset.every + 0.8)
  })
}

// Create and unlock the context on an early user tap, so On is reliable later
export function unlockBgm() {
  ensureContext()
}

// Start the loop for a mood. Call this from a click/tap handler.
export function startBgm(mood = "cafe") {
  const preset = moods[mood] || moods.cafe
  ensureContext()
  filter.frequency.value = preset.cutoff
  stopBgm()
  const myToken = ++runToken

  const begin = () => {
    // A newer start or a stop wins; never start a stale loop
    if (myToken !== runToken) return
    playChord(preset.chords[0], preset)
    step = 1
    timer = setInterval(() => {
      if (myToken !== runToken) {
        clearInterval(timer)
        timer = null
        return
      }
      playChord(preset.chords[step % preset.chords.length], preset)
      step += 1
    }, preset.every * 1000)
  }

  if (ctx.state === "running") {
    begin()
  } else {
    // Start the loop as soon as the gesture unlocks the context
    ctx.resume().then(begin).catch(() => {})
  }
  return true
}

// Stop the loop, cancel any pending start, but keep the audio context
export function stopBgm() {
  runToken += 1
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}
