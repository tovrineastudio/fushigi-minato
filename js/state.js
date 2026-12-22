import {waterDefaults, waterClueIds, moveWater} from './water.js'
import {
 eventDefaults, cargoClueIds, decorSlots, moveCargo, assignBread, readyParty,
 stops, shapes, toppings
} from './events.js'

const places = ['office', 'bakery', 'square', 'port']
const clueIds = ['stand', 'bag1', 'pipi']
const legacyDecor = ['flower', 'ship', 'star']
const phases = {bell: 0, request: 1, take: 2, give: 3}
const legacyWaterNotes = ['waterStory', 'waterDry', 'waterGarden', 'waterFountain', 'waterTurn', ...waterClueIds]
const legacyCargoObs = ['cargoBrief', 'cargoBlocked', 'cargoLoaded', 'cargoBuoy', 'cargoEmpty', 'cargoDone', ...cargoClueIds]
const seaDiscoveryIds = ['dolphin', 'gulls', 'bottle']
const discoveryIds = ['water', 'cargo', 'party']
const residents = ['mil', 'popo', 'pipi', 'lulu']

export const fresh = () => ({
 version: 5,
 ...eventDefaults(),
 water: waterDefaults(),
 rev: 0,
 place: 'office',
 previous: 'office',
 phase: 0,
 clues: [],
 seen: [],
 decor: 'flower',
 decorSpots: {window: 'flower', desk: 'hat', wall: 'garland'},
 tray: [],
 basket: [],
 gifted: [],
 seaFinds: [],
 discovered: [],
 boat: 0,
 hatLifted: false,
 music: 26,
 fx: 55,
 voice: 70,
 still: false,
 started: false
})

function normalizeBreadItem(item) {
 if (typeof item === 'string' && shapes.includes(item)) return {shape: item, topping: 'plain'}
 if (item && typeof item === 'object' && shapes.includes(item.shape) && toppings.includes(item.topping || 'plain')) {
  return {shape: item.shape, topping: item.topping || 'plain'}
 }
 return null
}

function normalizeBreadList(list) {
 if (!Array.isArray(list)) return null
 const out = []
 for (const item of list) {
  const norm = normalizeBreadItem(item)
  if (!norm) return null
  out.push(norm)
 }
 return out
}

export function decode(raw) {
 if (raw == null) return fresh()
 const validList = (list, choices) => Array.isArray(list) && list.every(id => choices.includes(id))
 if (
  ![1, 2, 3, 4, 5].includes(raw.version) ||
  !Number.isSafeInteger(raw.rev) || raw.rev < 0 ||
  ![...places, 'map'].includes(raw.place) || ![0, 1, 2, 3, 4].includes(raw.phase) ||
  !validList(raw.clues, clueIds) ||
  !legacyDecor.includes(raw.decor) ||
  !['music', 'fx', 'voice'].every(id => Number.isFinite(raw[id]) && raw[id] >= 0 && raw[id] <= 100)
 ) {
  throw new Error('Unsupported save')
 }

 const tray = normalizeBreadList(raw.tray)
 if (!tray) throw new Error('Invalid tray')

 const defaults = fresh()
 const state = {...defaults, ...raw, version: 5, tray}
 if (raw.version === 1) state.previous = places.includes(raw.place) ? raw.place : 'office'

 if (
  !places.includes(state.previous) ||
  !validList(state.seen, [0, 1, 2]) ||
  ![0, 1, 2].includes(state.boat) ||
  typeof state.hatLifted !== 'boolean'
 ) {
  throw new Error('Invalid save')
 }

 // Water state validation & Ver.0.3/0.4 -> Ver.0.5 migration
 if (
  !state.water ||
  !['garden', 'fountain'].includes(state.water.branch) ||
  !['open', 'restored', 'watered'].every(key => typeof state.water[key] === 'boolean')
 ) {
  throw new Error('Invalid water state')
 }
 state.water = {...waterDefaults(), ...state.water}
 if (!Array.isArray(state.water.notes) || !state.water.notes.every(id => legacyWaterNotes.includes(id))) {
  throw new Error('Invalid water notes')
 }
 if (!Array.isArray(state.water.inspected) || !state.water.inspected.every(id => ['garden', 'fountain', 'tank'].includes(id))) {
  throw new Error('Invalid water inspected')
 }
 // Keep only meaningful clues in notebook notes on upgrade
 state.water.notes = [...new Set(state.water.notes.map(id => {
  if (id === 'waterGarden') return 'waterWet'
  if (id === 'waterFountain' || id === 'waterTurn') return 'waterFlowLink'
  return id
 }).filter(id => waterClueIds.includes(id)))]

 // Cargo state validation & Ver.0.4 -> Ver.0.5 migration
 if (
  !state.cargo ||
  !stops.includes(state.cargo.at) ||
  typeof state.cargo.loaded !== 'boolean' ||
  typeof state.cargo.delivered !== 'boolean' ||
  !Array.isArray(state.cargo.observations) ||
  !state.cargo.observations.every(id => legacyCargoObs.includes(id))
 ) {
  throw new Error('Invalid cargo state')
 }
 state.cargo = {
  ...defaults.cargo,
  ...state.cargo,
  inspected: typeof state.cargo.inspected === 'boolean' ? state.cargo.inspected : state.cargo.delivered,
  recipientGuessed: typeof state.cargo.recipientGuessed === 'boolean' ? state.cargo.recipientGuessed : state.cargo.delivered
 }
 state.cargo.observations = [...new Set(state.cargo.observations.map(id => {
  if (id === 'cargoBrief') return 'cargoTag'
  return id
 }).filter(id => cargoClueIds.includes(id)))]

 // Party state validation & Ver.0.4 -> Ver.0.5 migration
 const plates = state.party?.plates
 if (
  !Array.isArray(plates) || plates.length !== 3 || !validList(plates, [null, ...shapes]) ||
  typeof state.party.served !== 'boolean' || typeof state.party.celebrating !== 'boolean'
 ) {
  throw new Error('Invalid party state')
 }
 state.party = {
  ...defaults.party,
  ...state.party,
  heard: Array.isArray(state.party.heard)
   ? state.party.heard.filter(id => ['mil', 'pipi', 'lulu'].includes(id))
   : (state.party.served ? ['mil', 'pipi', 'lulu'] : [])
 }

 // Decor spots validation & migration from single `decor`
 const spots = raw.decorSpots && typeof raw.decorSpots === 'object' ? raw.decorSpots : {}
 state.decorSpots = {
  window: decorSlots.window.choices.includes(spots.window) ? spots.window : state.decor,
  desk: decorSlots.desk.choices.includes(spots.desk) ? spots.desk : defaults.decorSpots.desk,
  wall: decorSlots.wall.choices.includes(spots.wall) ? spots.wall : defaults.decorSpots.wall
 }

 // Basket, gifted, seaFinds, discovered
 const basket = normalizeBreadList(raw.basket ?? [])
 if (!basket) throw new Error('Invalid basket')
 state.basket = basket.slice(-3)

 if (!validList(state.gifted, residents)) throw new Error('Invalid gifted')
 if (!validList(state.seaFinds, seaDiscoveryIds)) throw new Error('Invalid seaFinds')
 if (!validList(state.discovered, discoveryIds)) throw new Error('Invalid discovered')

 return state
}

export function change(state, action, value) {
 if (Object.hasOwn(phases, action) && state.phase === phases[action]) state.phase++
 switch (action) {
  case 'visit':
   if (value === 'map' && state.place !== 'map') state.previous = state.place
   if ([...places, 'map'].includes(value)) state.place = value
   break
  case 'start':
   state.started = true
   break
  case 'discover':
   if (discoveryIds.includes(value) && !state.discovered.includes(value)) state.discovered.push(value)
   break
  case 'clue':
   if (state.phase === 2 && clueIds.includes(value) && !state.clues.includes(value)) state.clues.push(value)
   break
  case 'seen':
   if (state.phase < 3 && [0, 1, 2].includes(value) && !state.seen.includes(value)) state.seen.push(value)
   break
  case 'lift':
   state.hatLifted = true
   break
  case 'decor':
   if (legacyDecor.includes(value) && (value !== 'star' || state.phase === 4)) {
    state.decor = value
    state.decorSpots.window = value
   }
   break
  case 'decor-spot': {
   const {slot, item} = value || {}
   if (slot && decorSlots[slot] && decorSlots[slot].choices.includes(item)) {
    if (item === 'star' && state.phase < 4) break
    state.decorSpots[slot] = item
    if (slot === 'window' && legacyDecor.includes(item)) state.decor = item
   }
   break
  }
  case 'bake': {
   const item = normalizeBreadItem(value)
   if (state.phase === 4 && item) state.tray = [...state.tray.slice(-2), item]
   break
  }
  case 'pack-basket':
   if (state.phase === 4 && state.tray.length) {
    state.basket = [...state.basket, ...state.tray].slice(-3)
    state.tray = []
   }
   break
  case 'gift-bread':
   if (residents.includes(value) && state.basket.length) {
    state.basket = state.basket.slice(1)
    if (!state.gifted.includes(value)) state.gifted.push(value)
   }
   break
  case 'clear':
   state.tray = []
   break
  case 'water-inspect':
   if (['garden', 'fountain', 'tank'].includes(value) && !state.water.inspected.includes(value)) {
    state.water.inspected.push(value)
   }
   if (!state.discovered.includes('water')) state.discovered.push('water')
   break
  case 'water-toggle':
  case 'water-garden':
  case 'water-fountain':
   if (state.phase === 4 && state.place === 'square') {
    moveWater(state.water, action)
    if (!state.discovered.includes('water')) state.discovered.push('water')
   }
   break
  case 'water-note':
   if (waterClueIds.includes(value) && !state.water.notes.includes(value)) state.water.notes.push(value)
   break
  case 'cargo-inspect':
   state.cargo.inspected = true
   if (!state.discovered.includes('cargo')) state.discovered.push('cargo')
   if (!state.cargo.observations.includes('cargoTag')) state.cargo.observations.push('cargoTag')
   break
  case 'cargo-deduce':
   state.cargo.inspected = true
   state.cargo.recipientGuessed = true
   if (!state.discovered.includes('cargo')) state.discovered.push('cargo')
   if (!state.cargo.observations.includes('cargoTag')) state.cargo.observations.push('cargoTag')
   break
  case 'cargo-note':
   if (cargoClueIds.includes(value) && !state.cargo.observations.includes(value)) state.cargo.observations.push(value)
   break
  case 'cargo-load':
  case 'cargo-move':
   if (state.water.restored && state.place === 'port' && !state.cargo.delivered) {
    moveCargo(state.cargo, action, value)
    if (!state.discovered.includes('cargo')) state.discovered.push('cargo')
   }
   break
  case 'party-hear':
   if (['mil', 'pipi', 'lulu'].includes(value) && !state.party.heard.includes(value)) {
    state.party.heard.push(value)
   }
   if (!state.discovered.includes('party')) state.discovered.push('party')
   break
  case 'party-place':
   if (
    state.cargo.delivered && !state.party.celebrating && state.place === 'square' &&
    shapes.includes(value.shape) && [0, 1, 2].includes(value.index)
   ) {
    assignBread(state.party, value.index, value.shape)
    if (!state.discovered.includes('party')) state.discovered.push('party')
   }
   break
  case 'party-serve':
   if (state.cargo.delivered && state.place === 'square' && readyParty(state.party)) {
    state.party.served = true
    state.party.celebrating = true
    state.party.heard = ['mil', 'pipi', 'lulu']
   }
   break
  case 'party-replay':
   if (state.party.served && state.place === 'square') {
    state.party.plates = [null, null, null]
    state.party.celebrating = false
   }
   break
  case 'sail':
   if ([0, 1, 2].includes(value)) state.boat = value
   break
  case 'sea-find':
   if (seaDiscoveryIds.includes(value) && !state.seaFinds.includes(value)) state.seaFinds.push(value)
   break
  case 'music':
  case 'fx':
  case 'voice':
  case 'still':
   state[action] = value
   break
 }
}

let db
let disabled = false
function fail(conflict = false) {
 disabled = true
 const warning = document.querySelector('aside')
 if (!warning) return
 warning.textContent = conflict
  ? 'べつのタブで ほぞんされました。つづきは よみなおしてね。'
  : 'ほぞんできません。いまは このまま あそべます。'
 if (conflict && typeof document.createElement === 'function') {
  const latest = document.createElement('button')
  latest.type = 'button'
  latest.textContent = 'さいしんの つづきへ'
  latest.addEventListener('click', () => location.reload())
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
    db.onversionchange = () => { db.close(); fail() }
    const read = db.transaction('game').objectStore('game').get('slot')
    read.onsuccess = () => { clearTimeout(timer); resolve(read.result) }
    read.onerror = () => { clearTimeout(timer); reject() }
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
 const freshRun = {...fresh(), rev: state.rev + 1, started: true, music, fx, voice, still}
 return await writeSlot(freshRun) ? freshRun : null
}
