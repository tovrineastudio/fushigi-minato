import {lines, goals, papers} from './story.js'

const voices = {
 ...lines,
 ...Object.fromEntries(goals.map((text, index) => ['goal'+index,text])),
 ...Object.fromEntries(papers.map(({feedback},index) => ['judge'+index,feedback]))
}
// Omit voice clips with no playback path in this build.
for (const id of ["bread", "compare", "flour", "flower", "give", "goal4", "pipiFree", "return", "ring", "take", "under", "waterGather", "waterReady", "waterWatch"]) delete voices[id]
export {voices}
const localSpeech = window.speechSynthesis
let playing
let context
let timer
let settings
let note = 0
const melody = [262,330,392,494,440,392,330,294,220,330,392,523,494,392,330,294]
const localVoice = () => localSpeech?.getVoices().find(voice=>voice.localService && voice.lang.startsWith('ja'))

export const available = id => Object.hasOwn(voices,id) || !!localVoice()
export function setSound(state) {
 settings = state
 if (playing) playing.volume = state.voice / 100
 if (!state.voice) stop()
}
export function stop() {
 localSpeech?.cancel()
 if (playing) {
  playing.pause()
  playing = undefined
 }
}
export function speak(id,text,manual = false) {
 stop()
 if (!settings?.voice || document.hidden || typeof Audio !== 'function') return
 if (Object.hasOwn(voices,id)) {
  const clip = new Audio(new URL('../voice/'+id+'.mp3',import.meta.url))
  playing = clip
  clip.volume = settings.voice / 100
  const fallback = error => {
   if (playing !== clip || error?.name === 'NotAllowedError') return
   playing = undefined
   speakLocal(text)
  }
  clip.addEventListener('error',fallback,{once:true})
  clip.play().catch(fallback)
  return
 }
 if (manual) speakLocal(text)
}
function speakLocal(text) {
 const voice = localVoice()
 if (!voice || typeof SpeechSynthesisUtterance !== 'function') return
 const speech = new SpeechSynthesisUtterance(text)
 Object.assign(speech,{voice,lang:'ja-JP',rate:.88,volume:settings.voice/100})
 localSpeech.speak(speech)
}
function tone(freq, gain, duration, delay = 0, type = 'sine') {
 if (!context || !gain || document.hidden) return
 const osc = context.createOscillator()
 const envelope = context.createGain()
 const at = context.currentTime + delay
 osc.type = type
 osc.frequency.value = freq
 envelope.gain.setValueAtTime(.0001,at)
 envelope.gain.linearRampToValueAtTime(gain,at+.012)
 envelope.gain.exponentialRampToValueAtTime(.0001,at+duration)
 osc.connect(envelope).connect(context.destination)
 osc.start(at)
 osc.stop(at+duration)
}
function music() {
 if (timer || !context) return
 timer = setInterval(()=>{
  if (!settings?.music || document.hidden) return
  const speaking = (playing && !playing.paused && !playing.ended) || localSpeech?.speaking
  const volume = settings.music * (speaking ? .00012 : .00032)
  if (note%4===0) tone(melody[note]/2,volume,1.7)
  tone(melody[note],volume,1.3,0,'triangle')
  note = (note+1)%melody.length
 },570)
}

export function ping(state,id) {
 setSound(state)
 if (!window.AudioContext) return
 context ??= new AudioContext()
 context.resume().catch(()=>{})
 music()
 const volume = state.fx * .0008
 if (['ring','mount','done','oven-bake'].includes(id)) {
  tone(988,volume,1.1)
  tone(1480,volume*.55,.8,.08)
 } else if (id.startsWith('sail-')) {
  tone(220,volume,.36,0,'triangle')
  tone(330,volume*.42,.48,.18)
 } else {
  tone(id.startsWith('bag')?330:520,volume*.32,.11)
 }
}
document.addEventListener('visibilitychange',()=>{
 if (document.hidden) {
  stop()
  if (timer) clearInterval(timer)
  timer = undefined
  context?.suspend().catch(()=>{})
 } else if (context) {
  context.resume().catch(()=>{})
  music()
 }
})
