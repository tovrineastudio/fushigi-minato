// Audio engine: bundled Open JTalk Mei MP3 clips (verified registry, zero 404s),
// offline-safe local Japanese speech synthesis fallback for new Ver.0.5.0 dialogue,
// and gentle Web Audio API sound effects + lullaby harbor melody.

const recordedIds = new Set([
 'bag1', 'bake', 'baked', 'bell', 'bench', 'board', 'boatMoved', 'box',
 'cargoBlocked', 'cargoBrief', 'cargoBuoy', 'cargoCrate', 'cargoDone', 'cargoEmpty',
 'cargoGoal', 'cargoHint', 'cargoLoaded', 'cargoLoadedHint', 'carry', 'clock', 'done',
 'doughReady', 'drawer', 'empty', 'freeGoal', 'goal0', 'goal1', 'goal2', 'goal3',
 'hat', 'help', 'helpBag', 'helpBellReady', 'helpDoor', 'helpFree', 'helpObserve',
 'helpPaper', 'helpReturn', 'helpRoll', 'helpRoute', 'intro', 'judge0', 'judge1', 'judge2',
 'lulu', 'luluFree', 'luluIdle', 'mountReady', 'oven', 'paper1',
 'partyBrief', 'partyChoose', 'partyDone', 'partyGoal', 'partyHint', 'partyLulu',
 'partyMil', 'partyMismatch', 'partyMissing', 'partyPipi', 'partyReceived',
 'pipi', 'pipiIdle', 'popoFree', 'popoIdle', 'request', 'sail', 'seen', 'stand', 'watch',
 'waterDry', 'waterFountain', 'waterGarden', 'waterGoal', 'waterInspect', 'waterPaused',
 'waterPlants', 'waterStory', 'waterThanks', 'waterTurn', 'waterValve'
])

export const voices = recordedIds

const localSpeech = typeof window !== 'undefined' ? window.speechSynthesis : undefined
let playing
let context
let timer
let settings
let note = 0
const melody = [262, 330, 392, 494, 440, 392, 330, 294, 220, 330, 392, 523, 494, 392, 330, 294]

// Use only on-device local Japanese voices to honor privacy & offline guarantees.
const localVoice = () => localSpeech?.getVoices?.().find(v => v.localService && v.lang.startsWith('ja'))

export const available = id => recordedIds.has(id) || !!localVoice()

export function setSound(state) {
 settings = state
 if (playing) playing.volume = Math.max(0, Math.min(1, state.voice / 100))
 if (!state.voice) stop()
}

export function stop() {
 localSpeech?.cancel?.()
 if (playing) {
  playing.pause()
  playing = undefined
 }
}

export function speak(id, text, manual = false) {
 stop()
 if (!settings?.voice || document.hidden) return
 if (recordedIds.has(id) && typeof Audio === 'function') {
  const clip = new Audio(new URL('../voice/' + id + '.mp3', import.meta.url))
  playing = clip
  clip.volume = Math.max(0, Math.min(1, settings.voice / 100))
  const fallback = error => {
   if (playing !== clip || error?.name === 'NotAllowedError') return
   playing = undefined
   speakLocal(text)
  }
  clip.addEventListener('error', fallback, {once: true})
  clip.play().catch(fallback)
  return
 }
 // For new Ver.0.5.0 dialogue without a bundled MP3, speak with on-device Japanese voice if available.
 if (text && (manual || !!localVoice())) speakLocal(text)
}

function speakLocal(text) {
 const voice = localVoice()
 if (!voice || !text || typeof SpeechSynthesisUtterance !== 'function') return
 const speech = new SpeechSynthesisUtterance(text)
 Object.assign(speech, {voice, lang: 'ja-JP', rate: 0.9, volume: Math.max(0, Math.min(1, settings.voice / 100))})
 localSpeech.speak(speech)
}

function tone(freq, gain, duration, delay = 0, type = 'sine') {
 if (!context || !gain || document.hidden) return
 const osc = context.createOscillator()
 const envelope = context.createGain()
 const at = context.currentTime + delay
 osc.type = type
 osc.frequency.value = freq
 envelope.gain.setValueAtTime(0.0001, at)
 envelope.gain.linearRampToValueAtTime(gain, at + 0.012)
 envelope.gain.exponentialRampToValueAtTime(0.0001, at + duration)
 osc.connect(envelope).connect(context.destination)
 osc.start(at)
 osc.stop(at + duration)
}

function music() {
 if (timer || !context) return
 timer = setInterval(() => {
  if (!settings?.music || document.hidden) return
  const speaking = (playing && !playing.paused && !playing.ended) || localSpeech?.speaking
  const volume = settings.music * (speaking ? 0.00012 : 0.00032)
  if (note % 4 === 0) tone(melody[note] / 2, volume, 1.7)
  tone(melody[note], volume, 1.3, 0, 'triangle')
  note = (note + 1) % melody.length
 }, 570)
}

function puffNoise(gain, duration, freq = 1400) {
 if (!context || !gain || document.hidden) return
 const length = Math.max(1, Math.floor(context.sampleRate * duration))
 const buffer = context.createBuffer(1, length, context.sampleRate)
 const data = buffer.getChannelData(0)
 for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length)
 const src = context.createBufferSource()
 src.buffer = buffer
 const filter = context.createBiquadFilter()
 filter.type = 'bandpass'
 filter.frequency.value = freq
 const env = context.createGain()
 const at = context.currentTime
 env.gain.setValueAtTime(gain, at)
 env.gain.exponentialRampToValueAtTime(0.0001, at + duration)
 src.connect(filter).connect(env).connect(context.destination)
 src.start(at)
}

export function chimeClue(state) {
 setSound(state)
 if (!window.AudioContext || !state?.fx) return
 context ??= new AudioContext()
 context.resume().catch(() => {})
 const v = state.fx * 0.00062
 ;[587, 740, 880].forEach((f, i) => tone(f, v, 0.34, i * 0.08, 'sine'))
}

export function chimeCelebrate(state) {
 setSound(state)
 if (!window.AudioContext || !state?.fx) return
 context ??= new AudioContext()
 context.resume().catch(() => {})
 const v = state.fx * 0.00072
 ;[523, 659, 784, 1046, 1318].forEach((f, i) => {
  tone(f, v * (i === 4 ? 0.8 : 1), 0.52, i * 0.095, 'triangle')
  tone(f * 2, v * 0.22, 0.35, i * 0.095 + 0.02, 'sine')
 })
}

export function ping(state, id) {
 setSound(state)
 if (!window.AudioContext) return
 context ??= new AudioContext()
 context.resume().catch(() => {})
 music()
 const volume = state.fx * 0.0008
 if (['ring', 'mount'].includes(id)) {
  // Crisp brass shop bell with shimmering harmonic overtone
  tone(1046, volume * 0.95, 1.05, 0, 'sine')
  tone(2093, volume * 0.42, 0.72, 0.02, 'sine')
  tone(1568, volume * 0.35, 0.85, 0.06, 'triangle')
 } else if (['done', 'oven-bake', 'party-serve', 'cargo-guess-pipi'].includes(id)) {
  tone(880, volume * 0.85, 0.75, 0, 'triangle')
  tone(1318, volume * 0.65, 0.85, 0.08, 'sine')
 } else if (id === 'flour') {
  puffNoise(volume * 0.55, 0.22, 1800)
  tone(420, volume * 0.22, 0.14, 0, 'sine')
 } else if (id.startsWith('water-') || id === 'flower') {
  // Playful water droplet plink
  tone(520, volume * 0.48, 0.16, 0, 'sine')
  tone(784, volume * 0.42, 0.24, 0.07, 'sine')
  puffNoise(volume * 0.24, 0.14, 2400)
 } else if (id.startsWith('sail-') || id.startsWith('cargo-move-') || id === 'ship') {
  // Friendly harbor boat toot + wave splash
  tone(246, volume * 0.85, 0.34, 0, 'triangle')
  tone(330, volume * 0.52, 0.42, 0.16, 'triangle')
  puffNoise(volume * 0.2, 0.24, 900)
 } else if (['drawer', 'box', 'bench', 'board', 'stand', 'clock', 'tray', 'cargo-driftwood'].includes(id)) {
  // Tactile warm wooden knock
  tone(260, volume * 0.55, 0.09, 0, 'triangle')
  tone(390, volume * 0.35, 0.08, 0.04, 'sine')
 } else if (id.startsWith('bag') || id === 'book' || id === 'delivery' || id === 'map' || id === 'album' || id === 'cargo-crate-inspect') {
  // Crisp paper/book flip rustle
  puffNoise(volume * 0.35, 0.11, 2200)
  tone(494, volume * 0.32, 0.12, 0.02, 'sine')
 } else if (id.startsWith('gift-') || id === 'pack-basket' || id.startsWith('put-')) {
  tone(587, volume * 0.5, 0.24, 0, 'triangle')
  tone(880, volume * 0.48, 0.34, 0.08, 'sine')
 } else if (['mil', 'popo', 'pipi', 'lulu', 'companion', 'request', 'hint'].includes(id) || id.startsWith('party-guest-')) {
  // Warm cheerful greeting chirp
  tone(523, volume * 0.38, 0.12, 0, 'sine')
  tone(659, volume * 0.38, 0.16, 0.07, 'sine')
 } else {
  tone(520, volume * 0.32, 0.11)
 }
}

if (typeof document !== 'undefined') {
 document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
   stop()
   if (timer) clearInterval(timer)
   timer = undefined
   context?.suspend().catch(() => {})
  } else if (context) {
   context.resume().catch(() => {})
   music()
  }
 })
}
