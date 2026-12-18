import {waterDefaults, moveWater} from './water.js'
import {eventDefaults, moveCargo, assignBread, readyParty, stops, shapes} from './events.js'

const places = ['office', 'bakery', 'square', 'port']
const clueIds = ['stand', 'bag1', 'pipi']
const breadIds = ['star', 'heart', 'bread']
const decorations = ['flower', 'ship', 'star']
const phases = {bell: 0, request: 1, take: 2, give: 3}

export const fresh = () => ({
 version: 4, ...eventDefaults(), water: waterDefaults(), rev: 0, place: 'office', previous: 'office', phase: 0,
 clues: [], seen: [], decor: 'flower', tray: [], boat: 0, hatLifted: false,
 music: 26, fx: 55, voice: 70, still: false, started: false
})

export function decode(raw) {
 if (raw == null) return fresh()
 const validList = (list, choices) => Array.isArray(list) && list.every(id => choices.includes(id))
 if (![1, 2, 3, 4].includes(raw.version) ||
     !Number.isSafeInteger(raw.rev) || raw.rev < 0 ||
     ![...places, 'map'].includes(raw.place) || ![0, 1, 2, 3, 4].includes(raw.phase) ||
     !validList(raw.clues, clueIds) || !validList(raw.tray, breadIds) ||
     !decorations.includes(raw.decor) || !['music', 'fx', 'voice'].every(id => Number.isFinite(raw[id]) && raw[id] >= 0 && raw[id] <= 100)) {
  throw new Error('Unsupported save')
 }
 const state = {...fresh(), ...raw, version: 4}
 if (raw.version === 1) state.previous = places.includes(raw.place) ? raw.place : 'office'
 if (!places.includes(state.previous) || !validList(state.seen, [0, 1, 2]) ||
     ![0, 1, 2].includes(state.boat) || typeof state.hatLifted !== 'boolean') throw new Error('Invalid save')
 if (!state.water || !['garden','fountain'].includes(state.water.branch) ||
     !['open','restored','watered'].every(key=>typeof state.water[key]==='boolean')) throw new Error('Invalid water state')
 state.water = {...waterDefaults(),...state.water}
 if (!Array.isArray(state.water.notes) || !state.water.notes.every(id=>['waterStory','waterDry','waterGarden','waterFountain','waterTurn'].includes(id))) throw new Error('Invalid water notes')
 if (!state.cargo || !stops.includes(state.cargo.at) || typeof state.cargo.loaded!=='boolean' ||
     typeof state.cargo.delivered!=='boolean' || !Array.isArray(state.cargo.observations) ||
     !state.cargo.observations.every(id=>['cargoBrief','cargoBlocked','cargoLoaded','cargoBuoy','cargoEmpty','cargoDone'].includes(id))) throw new Error('Invalid cargo state')
 const plates = state.party?.plates
 if (!Array.isArray(plates) || plates.length!==3 || !validList(plates,[null,...shapes]) ||
     typeof state.party.served!=='boolean' || typeof state.party.celebrating!=='boolean') throw new Error('Invalid party state')
 return state
}

export function change(state, action, value) {
 if (Object.hasOwn(phases, action) && state.phase === phases[action]) state.phase++
 switch (action) {
  case 'visit':
   if (value === 'map' && state.place !== 'map') state.previous = state.place
   if ([...places, 'map'].includes(value)) state.place = value
   break
  case 'start': state.started = true; break
  case 'clue':
   if (state.phase === 2 && clueIds.includes(value) && !state.clues.includes(value)) state.clues.push(value)
   break
  case 'seen':
   if (state.phase < 3 && [0, 1, 2].includes(value) && !state.seen.includes(value)) state.seen.push(value)
   break
  case 'lift': state.hatLifted = true; break
  case 'decor':
   if (decorations.includes(value) && (value !== 'star' || state.phase === 4)) state.decor = value
   break
  case 'bake':
   if (state.phase === 4 && breadIds.includes(value)) state.tray = [...state.tray.slice(-2), value]
   break
  case 'clear': state.tray = []; break
  case 'water-toggle': case 'water-garden': case 'water-fountain':
   if (state.phase===4 && state.place==='square') moveWater(state.water,action)
   break
  case 'water-note':
   if (!state.water.notes.includes(value)) state.water.notes.push(value)
   break
  case 'cargo-note':
   if (!state.cargo.observations.includes(value)) state.cargo.observations.push(value)
   break
  case 'cargo-load': case 'cargo-move':
   if (state.water.restored && state.place==='port' && !state.cargo.delivered) moveCargo(state.cargo,action,value)
   break
  case 'party-place':
   if (state.cargo.delivered && !state.party.celebrating && state.place==='square' && shapes.includes(value.shape) && [0,1,2].includes(value.index)) assignBread(state.party,value.index,value.shape)
   break
  case 'party-serve':
   if (state.cargo.delivered && state.place==='square' && readyParty(state.party)) {
    state.party.served = true
    state.party.celebrating = true
   }
   break
  case 'party-replay':
   if (state.party.served && state.place==='square') {
    state.party.plates = [null,null,null]
    state.party.celebrating = false
   }
   break
  case 'sail': if ([0, 1, 2].includes(value)) state.boat = value; break
  case 'music': case 'fx': case 'voice': case 'still': state[action] = value; break
 }
}

let db
let disabled = false
function fail(conflict = false) {
 disabled = true
 const warning = document.querySelector('aside')
 warning.textContent = conflict
  ? 'べつのタブで ほぞんされました。つづきは よみなおしてね。'
  : 'ほぞんできません。いまは このまま あそべます。'
 if (conflict && typeof document.createElement==='function') {
  const latest = document.createElement('button')
  latest.type = 'button'
  latest.textContent = 'さいしんの つづきへ'
  latest.addEventListener('click',()=>location.reload())
  warning.append(latest)
 }
}

export async function restore() {
 try {
  const data = await new Promise((resolve, reject) => {
   const request = indexedDB.open('tovemiru_02_save', 1)
   const timer = setTimeout(reject, 4000)
   request.onupgradeneeded = () => request.result.createObjectStore('game')
   request.onerror = request.onblocked = () => { clearTimeout(timer); reject() }
   request.onsuccess = () => {
    db = request.result
    db.onversionchange = () => {db.close(); fail()}
    const read = db.transaction('game').objectStore('game').get('slot')
    read.onsuccess = () => {clearTimeout(timer); resolve(read.result)}
    read.onerror = () => {clearTimeout(timer); reject()}
   }
  })
  return decode(data)
 } catch {
  fail()
  return fresh()
 }
}

export function save(state) {
 if (disabled) return
 state.rev++
 void writeSlot(structuredClone(state))
}

function writeSlot(snapshot) {
 return new Promise(resolve => {
  try {
   const transaction = db.transaction('game', 'readwrite')
   const store = transaction.objectStore('game')
   const read = store.get('slot')
   let conflict = false
   transaction.oncomplete = () => resolve(true)
   transaction.onabort = () => { fail(conflict); resolve(false) }
   read.onsuccess = () => {
    conflict = (read.result?.rev ?? 0) !== snapshot.rev - 1
    if (conflict) transaction.abort()
    else store.put(snapshot, 'slot')
   }
  } catch { fail(); resolve(false) }
 })
}

export async function restart(state) {
 if (disabled || !state.started) return null
 const {music, fx, voice, still} = state
 const freshRun = {...fresh(), rev:state.rev + 1, started:true, music, fx, voice, still}
 return await writeSlot(freshRun) ? freshRun : null
}
