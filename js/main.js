import {
 activeCase, canSail, parties, readyParty, shapes, toppings,
 stops, decorSlots, breadLabel
} from './events.js'
import {restore, save, change, restart} from './state.js'
import {names, places, symbols, lines, papers} from './story.js'
import {ping, chimeClue, chimeCelebrate, stop, speak, available, setSound} from './audio.js'
import {burstAt, celebrateStage, pulseDock} from './fx.js'
import {
 button, pic, breadPic, game, comparison, crateTagCloseUp,
 rolling, goal, basketPreview
} from './views.js'

const main = document.querySelector('main')
const dialog = document.querySelector('dialog')
const activity = document.querySelector('#activity')
let state = await restore()
setSound(state)

let title = true
let restarting = false
let focusId
let currentSpeech
let hintLevel = 0
let candidate
let dough
let topping = 'plain'
let baking = false
let cue = ''
let mode
let chosen
let sceneChanged = false

const closeButton = () => button('close', 'とじる', '', 'quiet')
const soundButton = (id, label = 'きく') => available(id) ? button('listen', label, 'speaker', 'quiet') : ''
const nav = controls => '<nav>' + controls + '</nav>'
const route = (...ids) => '<div class="route">' + ids.map(id => pic(id)).join('') + '</div>'

function draw() {
 document.body.classList.toggle('still', state.still)
 const transitioned = sceneChanged
 sceneChanged = false
 main.innerHTML = game(state, title, {dough, topping, baking, cue, mode, chosen, sceneChanged: transitioned})
}

function update(action, value) {
 change(state, action, value)
 save(state)
 draw()
}

function close() {
 if (dialog.open) dialog.close()
 stop()
 if (focusId) main.querySelector('[data-id="' + focusId + '"]')?.focus({preventScroll: true})
}

function show(markup, label, speech) {
 stop()
 currentSpeech = speech
 dialog.setAttribute('aria-label', label)
 dialog.innerHTML = markup
 if (!dialog.open) dialog.showModal()
 dialog.scrollTop = 0
 const firstAction = dialog.querySelector('[data-primary]') || dialog.querySelector('button')
 firstAction?.focus({preventScroll: true})
 if (speech) speak(speech[0], speech[1])
}

function giftControl(who) {
 if (!state.basket.length) return ''
 const next = state.basket[0]
 return button('gift-' + who, breadLabel(next) + 'を あげる', 'basket', 'primary')
}

function say(who, id, extra = '', controls = closeButton(), mood = '', auto = true) {
 const text = lines[id] || id
 const body = '<div class="speech"><div>' + pic(who, mood) + '<b>' + names[who] + '</b></div><div>' + extra + '<p>' + text + '</p></div></div>'
 show(body + nav(controls + soundButton(id, 'もういちど')), names[who], auto ? [id, text] : undefined)
 if (!auto) currentSpeech = [id, text]
}

function clearScene() {
 cue = ''
 currentSpeech = undefined
 if (activity) activity.textContent = ''
}

function setMode(place) {
 mode = place === 'square' && activeCase(state) === 'party' ? 'party' : undefined
 chosen = undefined
}

function visit(place) {
 close()
 clearScene()
 setMode(place)
 baking = false
 dough = undefined
 hintLevel = 0
 sceneChanged = true
 update('visit', place)
 // Proactive curiosity: noticing the plaza or harbor naturally marks discovery on arrival if observing
 main.querySelector('header .goal')?.focus({preventScroll: true})
}

function goalVoice() {
 if (state.phase === 0 && state.hatLifted) return 'mountReady'
 if (state.phase === 4) return activeCase(state) + 'Goal'
 return 'goal' + state.phase
}

function goalArt() {
 if (state.phase === 0 && state.hatLifted) return route('bell', 'way', 'office')
 if (state.phase === 4) {
  return route(...{
   water: ['square', 'flower'],
   cargo: ['crateTag', 'way', 'ship'],
   party: ['teacup', 'bread'],
   free: ['star', 'ship']
  }[activeCase(state)])
 }
 if (state.phase === 3) return route('paper1', 'way', 'bakery', 'popo')
 if (state.phase === 2) return route('popo', 'way', 'paper1')
 return route(symbols[state.phase])
}

const caseTitles = {
 recipe: 'きえた パンの レシピ',
 water: 'しずかな ふんすいの ひみつ',
 cargo: 'みなとの まいごの はこ',
 party: 'ひろばの ひみつの おちゃかい'
}

const evidenceArt = {
 waterDry: ['square'],
 waterWet: ['flower'],
 waterStory: ['pipi', 'flower'],
 waterFlowLink: ['square', 'flower'],
 cargoTag: ['crateTag', 'star', 'feather'],
 cargoPopoClue: ['popo', 'teacup', 'pipi'],
 cargoBlocked: ['driftwood', 'ship'],
 cargoDone: ['pipi', 'box', 'teacup'],
 partyMil: ['mil', 'star', 'heart'],
 partyPipi: ['pipi', 'heart', 'bread'],
 partyLulu: ['lulu', 'star']
}

const clueShortLabel = {
 paper1: 'ほしと おれたかど',
 stand: 'レシピだいが から',
 bag1: 'しましまの かばん',
 pipi: 'ルルに とどけた',
 waterDry: 'ふんすいが かわいている',
 waterWet: 'はなだんが ぬれている',
 waterStory: 'ピピの おはなし',
 waterFlowLink: 'みずみちの つながり',
 cargoTag: 'あおい はねと パンのにおい',
 cargoPopoClue: 'ポポの おちゃかいの はこ',
 cargoBlocked: 'うきぎが ふさいでいる',
 cargoDone: 'ピピの さんばしへ とどいた'
}

function isSolved(chapter) {
 return {
  recipe: state.phase === 4,
  water: state.water.restored,
  cargo: state.cargo.delivered,
  party: state.party.served
 }[chapter]
}

function clueGrid(chapter) {
 if (chapter === 'recipe') {
  const slots = ['paper1', 'stand', 'bag1', 'pipi']
  const found = new Set([...(state.phase >= 2 ? ['paper1'] : []), ...state.clues])
  const icons = {paper1: 'paper1', stand: 'stand', bag1: 'bag1', pipi: 'pipi'}
  const cards = slots.map(id => found.has(id)
   ? '<button type="button" class="clue-card found" data-id="read-' + id + '">' + pic(icons[id]) + '<span>' + clueShortLabel[id] + '</span></button>'
   : '<div class="clue-card unknown">' + pic('clueMark') + '<span>まだ なぞ</span></div>'
  ).join('')
  const discoveries = state.seen.length
   ? '<h3>みた かみを くらべる</h3>' + nav(state.seen.map(i => button('seen-' + i, papers[i].bag, papers[i].icon)).join(''))
   : ''
  return '<div class="clue-grid">' + cards + '</div>' + discoveries
 }

 if (chapter === 'water') {
  const slots = ['waterDry', 'waterWet', 'waterStory', 'waterFlowLink']
  const found = new Set(state.water.notes)
  return '<div class="clue-grid">' + slots.map(id => found.has(id)
   ? '<button type="button" class="clue-card found" data-id="evidence-' + id + '">' + pic(evidenceArt[id][0]) + '<span>' + clueShortLabel[id] + '</span></button>'
   : '<div class="clue-card unknown">' + pic('clueMark') + '<span>まだ なぞ</span></div>'
  ).join('') + '</div>'
 }

 if (chapter === 'cargo') {
  const slots = ['cargoTag', 'cargoPopoClue', 'cargoBlocked', 'cargoDone']
  const found = new Set(state.cargo.observations)
  return '<div class="clue-grid">' + slots.map(id => found.has(id)
   ? '<button type="button" class="clue-card found" data-id="evidence-' + id + '">' + pic(evidenceArt[id][0]) + '<span>' + clueShortLabel[id] + '</span></button>'
   : '<div class="clue-card unknown">' + pic('clueMark') + '<span>まだ なぞ</span></div>'
  ).join('') + '</div>'
 }

 if (chapter === 'party') {
  // Visual preference reasoning chart: shows ? until the child actually asks each friend!
  const rows = parties.map(({id, accepts}) => {
   const heard = state.party.heard.includes(id) || state.party.served
   const lineId = {mil: 'partyMil', pipi: 'partyPipi', lulu: 'partyLulu'}[id]
   return heard
    ? '<button type="button" class="party-clue-row found" data-id="evidence-' + lineId + '">' +
      pic(id) + '<b>' + names[id] + '</b><span class="pref-icons">' + accepts.map(sh => pic(sh)).join('') + '</span></button>'
    : '<div class="party-clue-row unknown">' + pic(id, 'curious') + '<b>' + names[id] + '</b><span class="pref-icons">？ まだ きいてないよ</span></div>'
  }).join('')
  return '<div class="party-matrix">' + rows + '</div>'
 }

 return '<p>まちの いろんな ばしょを たんけんしよう！</p>'
}

function note(chapter = activeCase(state)) {
 const current = activeCase(state)
 const viewing = caseTitles[chapter] ? chapter : (isSolved('party') ? 'party' : current)
 const history = Object.keys(caseTitles).filter(key => isSolved(key) && key !== viewing)
 const historyNav = history.length
  ? '<h3>これまでの じけん</h3>' + nav(history.map(key => button('case-' + key, caseTitles[key])).join(''))
  : ''
 const backCurrent = viewing !== current && caseTitles[current]
  ? nav(button('book', 'いまの ふしぎへ', 'book'))
  : ''
 const headerCard = caseTitles[viewing]
  ? '<div class="notebook-head">' + (viewing === current ? goalArt() : '') + '<h3>' + caseTitles[viewing] + (isSolved(viewing) ? '（かいけつ！）' : '') + '</h3></div>'
  : goalArt() + '<p>' + goal(state) + '</p>'

 const id = goalVoice()
 show(
  '<h2>たんてい てちょう</h2>' +
  backCurrent +
  headerCard +
  clueGrid(viewing) +
  nav(closeButton() + soundButton(id, 'めあてを きく')) +
  historyNav,
  'たんてい てちょう'
 )
 currentSpeech = [id, lines[id] || goal(state)]
}

function requests() {
 if (state.phase === 1) return request()
 const current = activeCase(state)
 const itemsHtml = Object.keys(caseTitles)
  .filter(key => key === current || isSolved(key))
  .map(key => '<p class="board-entry">' + caseTitles[key] + (isSolved(key) ? '　★かいけつ！' : '　しらべているよ') + '</p>')
  .join('')
 show(
  '<h2>たんていだんの ボード</h2>' + goalArt() + (itemsHtml || '<p>はじめての たんていさん</p>') +
  nav(button('map', 'ちずを みる', 'map') + closeButton()),
  'おねがい'
 )
}

function album() {
 const icons = {
  recipe: ['popo', 'ribbon', 'star'],
  water: ['square', 'pipi', 'flower'],
  cargo: ['ship', 'box', 'lulu'],
  party: ['mil', 'popo', 'pipi', 'lulu']
 }
 const solved = Object.keys(caseTitles).filter(isSolved).map(key =>
  '<figure>' + route(...icons[key]) + '<figcaption>' + caseTitles[key] + '</figcaption></figure>'
 ).join('')
 const seaBlock = state.seaFinds.length
  ? '<figure>' + route(...state.seaFinds.map(k => ({dolphin: 'dolphin', gulls: 'ship', bottle: 'shell'}[k]))) + '<figcaption>うみの はっけん</figcaption></figure>'
  : ''
 show(
  '<h2>たんていだんの おもいで</h2>' +
  (state.phase ? '<figure>' + route('mil', 'bell') + '<figcaption>はじめての たんていさん</figcaption></figure>' : '<p>ここに おもいでが ふえるよ</p>') +
  solved + seaBlock + nav(closeButton()),
  'おもいで'
 )
}

function finaleCelebration() {
 chimeCelebrate(state)
 celebrateStage()
 show(
  '<h2>ふしぎみなと たんていだん</h2>' +
  '<div class="finale-photo">' + route('mil', 'popo', 'pipi', 'lulu') +
  '<div class="finale-treats">' + route('star', 'teacup', 'heart', 'bread') + '</div></div>' +
  '<p>' + lines.partyFinale + '</p>' +
  '<p class="gentle-end">これからも まちで あそべるよ。きょうは ここまでに しても いいよ。</p>' +
  nav(button('close', 'まちで あそぶ', 'map', 'primary') + button('title', 'タイトルへ', '', 'quiet') + soundButton('partyFinale', 'もういちど')),
  'きねんしゃしん',
  ['partyFinale', lines.partyFinale]
 )
}

function rollIntro(first) {
 say('mil', first ? 'intro' : 'watch', rolling(),
  first ? button('close', 'さがす', 'bell', 'primary') : closeButton(), 'curious')
}

function request() {
 const controls = button('accept', 'さがしに いく', 'map', 'primary') + button('close', 'あとで')
 say('popo', 'request', route('paper1'), controls, 'worried')
}

function startCase() {
 clearScene()
 update('request')
 say('popo', 'paper1', route('paper1'), button('close', 'さがす', 'map', 'primary'))
}

function clue(id, back = closeButton()) {
 const details = {
  paper1: ['popo', route('paper1')],
  bag1: ['popo', route('board', 'way', 'bag1')],
  pipi: ['pipi', route('bag1', 'way', 'port')],
  stand: ['mil', route('stand', 'way', 'board')]
 }
 const [who, visual] = details[id]
 if (back === 'collect') {
  const isNew = !state.clues.includes(id)
  update('clue', id)
  if (isNew) {
   chimeClue(state)
   pulseDock('book')
  }
 }
 say(who, id, visual, back === 'collect' ? closeButton() : back)
}

function partnerObservation() {
 const c = activeCase(state)
 if (state.phase === 0) {
  return state.hatLifted
   ? ['helpBellReady', 'bell', 'happy']
   : ['watch', 'tray', 'curious']
 }
 if (state.phase === 1) return ['helpDoor', 'popo', 'curious']
 if (state.phase === 2) {
  if (state.place === 'bakery') return ['milBakeryCuriosity', 'stand', 'curious']
  if (state.place === 'port') return ['milPortCuriosity', 'bag1', 'curious']
  return ['helpRoute', 'book', 'curious']
 }
 if (state.phase === 3) return ['helpReturn', 'bakery', 'happy']
 if (c === 'water') {
  return state.place === 'square'
   ? ['waterPartner', 'square', 'curious']
   : ['waterAnomaly', 'square', 'curious']
 }
 if (c === 'cargo') {
  if (state.cargo.loaded) return ['cargoLoadedHint', 'ship', 'curious']
  return ['cargoPartner', 'crateTag', 'curious']
 }
 if (c === 'party') {
  return state.party.heard.length < 3
   ? ['partyPartner', 'teacup', 'curious']
   : ['partyHint', 'bread', 'curious']
 }
 return ['milFreeJoy', 'star', 'happy']
}

function findHelp() {
 if (state.phase === 0) {
  if (state.place !== 'office') return ['helpBellOffice', 'office', 'office']
  return state.hatLifted ? ['helpBellReady', 'bell', null] : ['helpHatPeek', 'hat', 'tray']
 }
 if (state.phase === 1) return ['helpDoor', 'popo', 'office']
 if (state.phase === 2) {
  if (state.place === 'port') return ['helpBag', 'bag1', null]
  if (state.clues.includes('pipi')) return ['helpRoute', 'port', 'port']
  return ['helpRoute', state.clues.includes('bag1') ? 'square' : 'popo', state.clues.includes('bag1') ? 'square' : 'bakery']
 }
 if (state.phase === 3) return ['helpReturn', 'bakery', state.place === 'bakery' ? null : 'bakery']
 return {
  water: ['waterValve', 'square', state.place === 'square' ? null : 'square'],
  cargo: [state.cargo.loaded ? 'cargoLoadedHint' : 'cargoHint', 'ship', state.place === 'port' ? null : 'port'],
  party: ['partyHint', 'bread', state.place === 'square' ? null : 'square'],
  free: ['helpFree', 'ship', null]
 }[activeCase(state)]
}

function hint() {
 if (activeCase(state) === 'free') {
  const extra = giftControl('mil')
  return say('mil', 'milFreeJoy', route('bread', 'ship'), extra + button('bakery', 'パンや', 'bakery') + button('port', 'みなと', 'port') + closeButton(), 'happy')
 }
 // Phase 0 out-of-office guide: tell player the bell is back in the office!
 if (state.phase === 0 && state.place !== 'office') {
  return say('mil', 'helpBellOffice', route('bell', 'way', 'office'), button('office', 'じむしょへ もどる', 'office', 'primary') + closeButton(), 'curious')
 }

 const [obsLine, obsIcon, obsMood] = partnerObservation()
 const [line, icon, where] = findHelp()

 // Step 0: Mil reacts as a curious partner — NOT a dry system prompt!
 if (hintLevel === 0) {
  const controls = giftControl('mil') +
   button('hint-next', 'いっしょに かんがえる', 'book') +
   button('help', 'あそびかた') +
   closeButton()
  const visual = state.phase === 0 && !state.hatLifted ? rolling() : route(obsIcon)
  return say('mil', obsLine, visual, controls, obsMood)
 }

 // Step 1+: Guided Play open question, then optional gentle walk-together offer
 const detailed = hintLevel > 1
 const controls = (detailed && where ? button('guide', 'いっしょに みる', icon) :
  !detailed ? button('hint-next', 'もうすこし', 'mil') : '') + closeButton()
 const firstClue = state.phase === 3 ? 'helpReturn' :
  state.phase === 0 ? (state.hatLifted ? 'helpBellReady' : 'helpRoll') :
  ({water: 'waterInspect', cargo: line, party: 'partyHint'}[activeCase(state)] || 'helpObserve')
 const visual = detailed
  ? (state.phase === 0 && !state.hatLifted ? route('tray', 'way', 'hat') : route(icon))
  : goalArt()
 say('mil', detailed ? line : firstClue, visual, controls, 'curious')
}

function inspect(index, fromBook = false) {
 candidate = index
 if (index === 1 && state.phase >= 3 && !fromBook) return say('lulu', 'empty', route('bag1'))
 const back = fromBook ? button('book', 'てちょうへ', 'book') : button('close', 'ほかを みる')
 if (state.phase < 2) {
  if (!fromBook && !state.seen.includes(index)) update('seen', index)
  return say('lulu', 'seen', route(papers[index].icon), back)
 }
 if (state.phase === 2 && !state.seen.includes(index)) update('seen', index)
 if (state.phase > 2 || fromBook) {
  const next = fromBook && state.phase === 2 ? button('port', 'みなとで たしかめる', 'port') : ''
  return show(comparison(index) + nav(next + back), 'みつけた かみ')
 }
 show(
  comparison(index) +
  nav(button('judge', 'これかな', 'paper1', 'primary') + back + button('compare-help', 'ミルと くらべる', 'mil')),
  'かみを くらべる'
 )
}

function compareHelp() {
 show(
  comparison(candidate) + '<p>' + lines.helpPaper + '</p>' +
  nav(button('judge', 'これかな', 'paper1', 'primary') + button('close', 'ほかを みる') + soundButton('helpPaper')),
  'ミル', ['helpPaper', lines.helpPaper]
 )
}

function judge() {
 const paper = papers[candidate]
 const id = 'judge' + candidate
 const controls = candidate === 1
  ? button('take', 'もっていく', 'paper1', 'primary')
  : button('close', 'ほかの かばんへ', 'port', 'primary')
 show(
  comparison(candidate) + '<p>' + paper.feedback + '</p>' + nav(controls + soundButton(id)),
  'くらべた けっか', [id, paper.feedback]
 )
}

function tellScene(id, action, value, focus) {
 close()
 cue = lines[id] || id
 if (action) update(action, value)
 else draw()
 if (activity) activity.textContent = cue
 if (focus) main.querySelector('[data-id="' + focus + '"]')?.focus({preventScroll: true})
 speak(id, cue)
}

function changeWater(id) {
 if (state.phase !== 4 || state.place !== 'square') return
 if (id === 'water-inspect-garden') {
  change(state, 'water-inspect', 'garden')
  change(state, 'water-note', 'waterWet')
  save(state)
  draw()
  return say('mil', state.water.watered ? 'waterGarden' : 'waterWet', route('flower'), closeButton(), 'curious')
 }
 if (id === 'water-inspect-fountain') {
  change(state, 'water-inspect', 'fountain')
  change(state, 'water-note', state.water.open && state.water.branch === 'fountain' ? 'waterFlowLink' : 'waterDry')
  save(state)
  draw()
  return say('mil', state.water.open && state.water.branch === 'fountain' ? 'waterFountain' : 'waterDry', route('square'), closeButton(), state.water.restored ? 'happy' : 'curious')
 }

 const {restored, watered} = state.water
 change(state, id)
 const w = state.water
 const noteToAdd = w.open ? (w.branch === 'fountain' ? 'waterFlowLink' : 'waterWet') : 'waterDry'
 change(state, 'water-note', noteToAdd)
 save(state)

 if (!restored && w.restored) {
  chimeCelebrate(state)
  celebrateStage()
  draw()
  burstAt(main.querySelector('[data-id="water-inspect-fountain"]'), 'water')
  return say('pipi', 'waterRestoredJoy', route('square', 'flower'), button('close', 'やったね！', 'square', 'primary'), 'happy')
 }
 const fact = !w.open ? (id === 'water-toggle' ? 'waterDry' : 'waterTurn') :
  w.branch === 'fountain' ? 'waterFountain' : !watered && w.watered ? 'waterGarden' : 'waterPlants'
 tellScene(fact, undefined, undefined, id)
 if (w.open) burstAt(main.querySelector('[data-id="' + id + '"]'), 'water')
}

function waterWitness() {
 const w = state.water
 change(state, 'discover', 'water')
 if (!w.notes.includes('waterStory')) change(state, 'water-note', 'waterStory')
 save(state)
 draw()

 if (activeCase(state) === 'cargo') {
  return say('pipi', 'cargoPipiClue', route('box', 'ship'), giftControl('pipi') + closeButton(), 'curious')
 }
 const fact = !w.open ? (w.restored ? 'waterPaused' : 'waterStory') :
  w.branch === 'garden' ? 'waterPlants' : 'waterFountain'
 say('pipi', fact, route('flower', 'way', 'square'), giftControl('pipi') + closeButton(), w.restored ? 'happy' : 'worried')
}

function inspectMysteryCrate() {
 change(state, 'cargo-inspect')
 save(state)
 draw()

 const c = state.cargo
 const guessControls = c.recipientGuessed
  ? (c.at === 'dock' ? button('cargo-load', 'ふねに のせる', 'ship', 'primary') : '') + closeButton()
  : '<p class="guess-label">' + lines.cargoGuessPrompt + '</p>' +
    nav(
     button('cargo-guess-popo', 'ポポ', 'popo') +
     button('cargo-guess-pipi', 'ピピ', 'pipi') +
     button('cargo-guess-lulu', 'ルル', 'lulu')
    ) +
    nav((c.at === 'dock' ? button('cargo-load', 'そのまま ふねに のせる', 'ship', 'quiet') : '') + closeButton())

 show(
  '<h2>はこの ふだを しらべる</h2>' +
  crateTagCloseUp() +
  '<p>' + lines.cargoTag + '</p>' +
  (c.recipientGuessed ? nav(guessControls + soundButton('cargoTag', 'もういちど')) : guessControls + nav(soundButton('cargoTag', 'もういちど'))),
  'はこの てがかり',
  ['cargoTag', lines.cargoTag]
 )
}

function cargoAction(id) {
 if (state.place !== 'port' || !state.water.restored || state.cargo.delivered) return
 const c = state.cargo

 if (id === 'cargo-crate-inspect') return inspectMysteryCrate()
 if (id === 'cargo-driftwood') {
  change(state, 'cargo-note', 'cargoBlocked')
  save(state)
  return say('mil', 'cargoBlocked', route('driftwood', 'way', 'map'), closeButton(), 'curious')
 }
 if (id === 'cargo-guess-pipi') {
  chimeCelebrate(state)
  celebrateStage()
  change(state, 'cargo-deduce')
  save(state)
  draw()
  return say('mil', 'cargoGuessRight', route('feather', 'way', 'pipi'),
   (c.at === 'dock' ? button('cargo-load', 'ふねに のせる', 'ship', 'primary') : '') + closeButton(), 'happy')
 }
 if (id === 'cargo-guess-popo') {
  return say('mil', 'cargoGuessPopo', route('star', 'feather'), button('cargo-crate-inspect', 'もういちど みる', 'crateTag') + closeButton(), 'curious')
 }
 if (id === 'cargo-guess-lulu') {
  return say('lulu', 'cargoGuessLulu', route('shell', 'feather'), button('cargo-crate-inspect', 'もういちど みる', 'crateTag') + closeButton(), 'curious')
 }

 if (id === 'cargo-load') {
  close()
  if (c.at === 'dock') {
   update('cargo-load')
   burstAt(main.querySelector('[data-id="cargo-move-dock"]'), 'sparkle')
   return tellScene('cargoLoaded', undefined, undefined, 'cargo-move-buoy')
  }
  return tellScene('cargoCrate', undefined, undefined, 'cargo-move-dock')
 }

 const stop = id.slice('cargo-move-'.length)
 if (!stops.includes(stop)) return
 if (stop === c.at) {
  return tellScene(c.at === 'dock' ? 'cargoCrate' : c.at === 'pier' ? 'cargoEmpty' : 'cargoBuoy', undefined, undefined, id)
 }
 if (!canSail(c.at, stop)) {
  change(state, 'cargo-note', 'cargoBlocked')
  save(state)
  return tellScene('cargoBlocked', undefined, undefined, 'cargo-move-buoy')
 }

 change(state, 'cargo-move', stop)
 if (c.delivered) {
  change(state, 'cargo-note', 'cargoDone')
  save(state)
  chimeCelebrate(state)
  celebrateStage()
  draw()
  return say('pipi', 'cargoSolvedJoy', route('box', 'way', 'teacup', 'square'),
   button('square', 'ひろばの おちゃかいへ', 'square', 'primary') + closeButton(), 'happy')
 }
 save(state)
 tellScene(stop === 'buoy' ? 'cargoBuoy' : stop === 'pier' ? 'cargoEmpty' : 'cargoBrief', undefined, undefined, id)
}

const guests = ['partyMil', 'partyPipi', 'partyLulu']

function partyAction(id) {
 if (state.place !== 'square' || !state.cargo.delivered) return
 if (id === 'party-celebrate') return finaleCelebration()
 if (id === 'party-replay') {
  chosen = undefined
  clearScene()
  return update(id)
 }
 if (id.startsWith('party-pick-')) {
  const shape = id.slice('party-pick-'.length)
  if (!shapes.includes(shape)) return
  chosen = shape
  return tellScene('partyChoose', undefined, undefined, id)
 }
 if (id.startsWith('party-guest-')) {
  const index = Number(id.at(-1))
  const guest = parties[index]
  if (!guest) return
  if (!chosen || state.party.celebrating) {
   change(state, 'party-hear', guest.id)
   save(state)
   draw()
   return say(guest.id, state.party.celebrating ? 'partyReceived' : guests[index], route(...guest.accepts), closeButton(), state.party.celebrating ? 'happy' : '')
  }
  const shape = chosen
  chosen = undefined
  change(state, 'party-hear', guest.id)
  return tellScene(guests[index], 'party-place', {index, shape}, id)
 }
 if (id === 'party-serve') {
  if (!readyParty(state.party)) {
   return tellScene(state.party.plates.includes(null) ? 'partyMissing' : 'partyMismatch', undefined, undefined, id)
  }
  update('party-serve')
  return finaleCelebration()
 }
}

function moveBoat(destination) {
 if (state.place !== 'port') return
 const old = main.querySelector('[data-id="ship"]')?.getBoundingClientRect()
 change(state, 'sail', destination)
 // Delightful sea discoveries during free sailing after Case 3!
 let lineId = 'boatMoved'
 let foundSea = false
 if (state.cargo.delivered) {
  const mapFind = {0: ['bottle', 'seaBottle'], 1: ['dolphin', 'seaDolphin'], 2: ['gulls', 'seaGulls']}
  const [findKey, findLine] = mapFind[destination] || []
  if (findKey) {
   change(state, 'sea-find', findKey)
   lineId = findLine
   foundSea = true
  }
 }
 save(state)
 tellScene(lineId, undefined, undefined, 'sail-' + destination)
 const ship = main.querySelector('[data-id="ship"]')
 const next = ship?.getBoundingClientRect()
 if (foundSea) burstAt(ship, 'water')
 if (old && next && !state.still && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  ship.animate([{translate: (old.x - next.x) + 'px 0'}, {translate: '0 0'}], {duration: 650, easing: 'ease-out'})
 }
}

function giftBreadTo(who) {
 if (!state.basket.length) return close()
 const item = state.basket[0]
 update('gift-bread', who)
 chimeCelebrate(state)
 celebrateStage()
 // Personality-rich response based on WHO + SHAPE + TOPPING!
 let lineId = {mil: 'giftMil', popo: 'giftPopo', pipi: 'giftPipi', lulu: 'giftLulu'}[who]
 if (who === 'lulu' && item.shape === 'star') lineId = 'giftStarLulu'
 else if (who === 'pipi' && item.topping === 'berry') lineId = 'giftBerryPipi'
 else if (who === 'popo' && item.topping === 'honey') lineId = 'giftHoneyPopo'
 say(who, lineId, '<div class="route">' + breadPic(item) + '</div>', closeButton(), 'happy')
}

function openDecorPicker(slot) {
 const meta = decorSlots[slot]
 if (!meta) return
 const labels = {
  flower: 'おはな', ship: 'ふね', star: 'ほしのパン', shell: 'かいがら',
  hat: 'ぼうし', bell: 'すず', bread: 'まるパン',
  garland: 'はた', wreath: 'リース', ribbon: 'リボン'
 }
 const availableChoices = meta.choices.filter(c => c !== 'star' || state.phase === 4)
 show(
  '<h2>' + meta.label + 'に なにを かざる？</h2>' +
  nav(availableChoices.map(item =>
   button('put-' + slot + '-' + item, labels[item] || item, item, state.decorSpots[slot] === item ? 'primary' : '')
  ).join('') + closeButton()),
  'じむしょの かざり'
 )
}

function switchMode(next) {
 close()
 clearScene()
 mode = next
 chosen = undefined
 draw()
 main.querySelector('header .goal')?.focus({preventScroll: true})
}

function settings() {
 const labels = {music: 'おんがく', fx: 'こうかおん', voice: 'にほんごの こえ'}
 const sliders = Object.keys(labels).map(key =>
  '<label>' + labels[key] + '<input type="range" min="0" max="100" data-key="' + key + '" value="' + state[key] + '"></label>'
 ).join('')
 show(
  '<h2>せってい</h2>' + sliders +
  '<label>うごきを へらす<input type="checkbox" data-key="still" ' + (state.still ? 'checked' : '') + '></label>' +
  nav(button('voice-test', 'こえを ためす', 'speaker') + (!title ? button('title', 'タイトルへ') : '') + closeButton()),
  'せってい'
 )
}

function animateProp(element, id) {
 const messages = {
  flour: 'こむぎこが ふわっと まった',
  flower: 'はなから しずくが おちた',
  bread: 'パンが ぽんっと もどった',
  ring: 'すずが なった'
 }
 const fxKind = {flour: 'flour', flower: 'water', ring: 'bell', bread: 'warm'}[id] || 'sparkle'
 element.classList.remove('react')
 void element.offsetWidth
 element.classList.add('react')
 burstAt(element, fxKind)
 if (activity) activity.textContent = messages[id] || lines[id]
}

function confirmRestart() {
 show(
  '<h2>はじめから</h2><p class="guardian">保護者の方へ</p>' +
  '<p>現在の進行状況、思い出、飾り付けが消えます。この操作は取り消せません。音量と動きの軽減設定は残ります。</p>' +
  '<label class="restart-check"><input type="checkbox" id="restart-consent">今の進行データを消すことを確認しました</label>' +
  '<nav><button type="button" data-id="close" data-primary>やめる</button>' +
  '<button type="button" data-id="restart-confirm" class="restart-confirm" disabled>データを消してはじめる</button></nav>' +
  '<p class="restart-status" role="status"></p>',
  '保護者の方へ　はじめから遊ぶ確認'
 )
}

async function resetProgress() {
 if (!title || !dialog.open || !dialog.querySelector('#restart-consent')?.checked || restarting) return
 restarting = true
 const status = dialog.querySelector('.restart-status')
 for (const control of dialog.querySelectorAll('button, input')) control.disabled = true
 status.textContent = '新しい進行データを保存しています。'
 const freshRun = await restart(state)
 restarting = false
 if (!freshRun) {
  status.textContent = '初期化できませんでした。タイトルに戻り、このページを読み直してください。'
  dialog.querySelector('[data-id="close"]').disabled = false
  dialog.querySelector('[data-id="close"]').focus()
  return
 }
 close()
 state = freshRun
 setSound(state)
 hintLevel = 0
 candidate = dough = currentSpeech = focusId = mode = chosen = undefined
 topping = 'plain'
 baking = false
 cue = ''
 if (activity) activity.textContent = ''
 title = false
 draw()
 rollIntro(true)
}

function act(id, element) {
 if (restarting) return
 ping(state, id)
 if (id === 'listen' && currentSpeech) return speak(...currentSpeech, true)
 if (id === 'voice-test') return speak('intro', lines.intro, true)
 if (id === 'close') return close()
 if (id === 'restart') { if (title && state.started) confirmRestart(); return }
 if (id === 'restart-confirm') return resetProgress()
 if (id === 'start') {
  const first = !state.started
  title = false
  clearScene()
  setMode(state.place)
  sceneChanged = true
  update('start')
  if (first || (state.phase === 0 && !state.hatLifted)) rollIntro(true)
  return
 }
 if (id === 'title') { close(); clearScene(); title = true; draw(); return }
 if (id === 'back') return visit(state.previous)
 if (Object.hasOwn(places, id)) return visit(id)
 if (id === 'pocket-bell') {
  if (state.phase === 0 && state.hatLifted) {
   if (state.place === 'office') return act('mount', main.querySelector('[data-id="mount"]'))
   return say('mil', 'helpBellOffice', route('bell', 'way', 'office'), button('office', 'じむしょへ もどる', 'office', 'primary') + closeButton(), 'curious')
  }
  return
 }
 if (id === 'pocket-recipe') {
  if (state.phase === 3) {
   return say('mil', 'carry', route('paper1', 'way', 'bakery', 'popo'),
    (state.place !== 'bakery' ? button('bakery', 'パンやへ いく', 'bakery', 'primary') : '') + closeButton(), 'happy')
  }
  return
 }
 if (id === 'basket-view') {
  return show(
   '<h2>パンの かご</h2>' + basketPreview(state.basket) +
   '<p>まちの みんなに おはなしして、パンを あげてみよう！</p>' + nav(closeButton()),
   'パンの かご'
  )
 }
 if (id.startsWith('gift-')) return giftBreadTo(id.slice(5))
 if (id.startsWith('case-') && Object.hasOwn(caseTitles, id.slice(5))) return note(id.slice(5))
 if (id.startsWith('evidence-')) {
  const key = id.slice(9)
  if (evidenceArt[key]) return say('mil', key, route(...evidenceArt[key]), button('book', 'てちょうへ', 'book') + closeButton())
 }
 if (id.startsWith('read-')) return clue(id.slice(5), button('book', 'てちょうへ', 'book'))
 if (/^seen-[012]$/.test(id)) return inspect(Number(id.at(-1)), true)
 if (/^bag[012]$/.test(id)) return inspect(Number(id.at(-1)))
 if (id.startsWith('decor-spot-')) return openDecorPicker(id.slice('decor-spot-'.length))
 if (id.startsWith('put-')) {
  const [, slot, item] = id.split('-')
  close()
  update('decor-spot', {slot, item})
  burstAt(main.querySelector('[data-id="decor-spot-' + slot + '"]'), 'sparkle')
  return tellScene('decorChanged')
 }
 if (id.startsWith('dough-')) {
  dough = id.slice(6)
  return tellScene('doughReady', undefined, undefined, 'oven-bake')
 }
 if (id.startsWith('topping-')) {
  const t = id.slice(8)
  if (toppings.includes(t)) {
   topping = t
   draw()
  }
  return
 }
 if (id === 'pack-basket') {
  update('pack-basket')
  pulseDock('basket-view')
  burstAt(main.querySelector('[data-id="bread"]') || main.querySelector('[data-id="bake-bench"]'), 'sparkle')
  return tellScene('breadPacked')
 }
 if (/^sail-[012]$/.test(id)) return moveBoat(Number(id.at(-1)))
 if (id === 'party-view') return switchMode('party')
 if (id === 'water-view') return switchMode('water')
 if (id.startsWith('water-')) return changeWater(id)
 if (id.startsWith('cargo-')) return cargoAction(id)
 if (id.startsWith('party-')) return partyAction(id)

 switch (id) {
  case 'settings': return settings()
  case 'book': return note()
  case 'board': return requests()
  case 'album': return album()
  case 'request': return request()
  case 'accept': return startCase()
  case 'tray': return rollIntro(false)
  case 'hat':
   if (state.phase) return say('mil', 'hat', route('hat'))
   chimeCelebrate(state)
   celebrateStage()
   update('lift')
   burstAt(main.querySelector('[data-id="mount"]'), 'bell')
   pulseDock('pocket-bell')
   return say('mil', 'under', route('hat', 'way', 'bell'), button('mount', 'ドアに つける', 'bell', 'primary') + closeButton(), 'happy')
  case 'box':
   if (state.phase === 0 && !state.hatLifted) return say('mil', 'boxBellHint', route('tray', 'way', 'hat'), closeButton(), 'curious')
   return say('mil', 'box', route('box'))
  case 'mount':
   if (state.phase !== 0 || !state.hatLifted) return
   clearScene()
   update('bell')
   chimeCelebrate(state)
   celebrateStage()
   burstAt(main.querySelector('[data-id="ring"]'), 'bell')
   return say('mil', 'welcomePartner', route('bell', 'way', 'popo'), button('request', 'ドアを あける', 'popo', 'primary') + closeButton(), 'happy')
  case 'hint':
  case 'companion':
   hintLevel = 0
   return hint()
  case 'hint-next':
   hintLevel++
   return hint()
  case 'help':
   return say('mil', 'help', route('map'), button('hint', 'ミルと はなす', 'mil') + closeButton())
  case 'guide': {
   const where = findHelp()[2]
   return where === 'tray' ? rollIntro(false) : where ? visit(where) : close()
  }
  case 'compare-help': return compareHelp()
  case 'judge': if (state.phase === 2 && Number.isInteger(candidate)) return judge(); return
  case 'take':
   if (state.phase !== 2 || state.place !== 'port' || candidate !== 1) return
   chimeCelebrate(state)
   celebrateStage()
   tellScene('carry', 'take', undefined, 'map')
   pulseDock('pocket-recipe')
   return
  case 'give':
   if (state.phase !== 3 || state.place !== 'bakery') return
   clearScene()
   update('give')
   chimeCelebrate(state)
   celebrateStage()
   pulseDock('book')
   return say('popo', 'recipeAfter', route('star', 'ribbon'), button('close', 'やったね！', 'star', 'primary'), 'happy')
  case 'popo': {
   if (state.phase === 2) return clue('bag1', 'collect')
   if (activeCase(state) === 'cargo') {
    change(state, 'cargo-note', 'cargoPopoClue')
    save(state)
    chimeClue(state)
    pulseDock('book')
    return say('popo', 'cargoPopoClue', route('box', 'way', 'pipi'), giftControl('popo') + button('bread', 'パンを やく', 'bread') + closeButton(), 'curious')
   }
   if (state.place === 'square' && mode === 'party') {
    return say('popo', state.party.celebrating ? 'partyDone' : 'partyMystery', route('teacup', 'bread'), giftControl('popo') + closeButton(), 'happy')
   }
   return state.phase === 4
    ? say('popo', 'popoFree', route('bread'), giftControl('popo') + button('bread', 'パンを やく', 'bread') + closeButton(), 'happy')
    : say('popo', 'popoIdle', route('bread'))
  }
  case 'delivery':
   if (state.phase === 2) return clue('bag1', 'collect')
   return clue('bag1')
  case 'stand':
   if (state.phase === 2) return clue('stand', 'collect')
   if (state.phase === 4) return say('popo', 'paper1', route('paper1'))
   return animateProp(element, id)
  case 'pipi':
   if (state.phase === 2) return clue('pipi', 'collect')
   if (state.phase === 4) return waterWitness()
   return say('pipi', 'pipiIdle', route('board'))
  case 'lulu':
   if (activeCase(state) === 'cargo') {
    change(state, 'discover', 'cargo')
    change(state, 'cargo-note', 'cargoBlocked')
    save(state)
    draw()
    chimeClue(state)
    pulseDock('book')
    return say('lulu', 'cargoLuluClue', route('driftwood', 'way', 'ship'), giftControl('lulu') + closeButton(), 'curious')
   }
   if (state.phase === 2) return say('lulu', 'lulu', route('bag0', 'bag1', 'bag2'))
   return say('lulu', state.phase === 4 ? 'luluFree' : 'luluIdle', route('ship'), giftControl('lulu') + button('ship', 'ふねで あそぶ', 'ship') + closeButton(), state.cargo.delivered ? 'happy' : '')
  case 'ship': return tellScene('sail', undefined, undefined, 'sail-1')
  case 'oven-bake':
   if (dough && state.phase === 4 && state.place === 'bakery') {
    const item = {shape: dough, topping}
    dough = undefined
    tellScene('baked', 'bake', item, 'dough-' + item.shape)
    burstAt(main.querySelector('[data-id="oven"]'), 'warm')
    return
   }
   return
  case 'clear':
   if (state.phase === 4 && state.place === 'bakery') {
    update('clear')
    main.querySelector('[data-id="' + (baking ? 'dough-star' : 'bread') + '"]')?.focus({preventScroll: true})
   }
   return
  case 'bread':
   if (state.phase !== 4) return animateProp(element, id)
   close()
   baking = true
   return tellScene('bake', undefined, undefined, 'dough-star')
  case 'flour':
  case 'flower':
  case 'ring':
   return animateProp(element, id)
  case 'notice':
   return say('mil', 'board', route('ship'))
  default:
   if (lines[id]) return say('mil', id, route(id))
 }
}

document.addEventListener('click', event => {
 const target = event.target.closest('button[data-id]')
 if (!target?.isConnected) return
 if (!dialog.open) focusId = target.dataset.id
 act(target.dataset.id, target)
})

dialog.oncancel = event => {
 if (restarting) { event.preventDefault(); return }
 if (dialog.querySelector('#restart-consent')) {
  event.preventDefault()
  close()
 } else stop()
}

// Live audio slider feedback without spamming IndexedDB writes
dialog.oninput = event => {
 const field = event.target
 if (!field.dataset.key || field.type !== 'range') return
 change(state, field.dataset.key, Number(field.value))
 setSound(state)
}

dialog.onchange = event => {
 const field = event.target
 if (field.id === 'restart-consent') {
  dialog.querySelector('[data-id="restart-confirm"]').disabled = !field.checked
  return
 }
 if (!field.dataset.key) return
 change(state, field.dataset.key, field.type === 'checkbox' ? field.checked : Number(field.value))
 setSound(state)
 save(state)
 document.body.classList.toggle('still', state.still)
}

draw()
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {})
