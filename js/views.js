import {activeCase, breadLabel} from './events.js'
import {art, trayArt, speakerArt, wayArt} from './art.js'
import {scene} from './scene.js'
import {places, goals, papers} from './story.js'
import {renderStage} from './stage.js'
import {officeSceneSpec} from './office-scene.js'
import {bakerySceneSpec, squareSceneSpec, portSceneSpec, mapSceneSpec} from './world-scenes.js'

const stagedScenes = {
 office: officeSceneSpec,
 bakery: bakerySceneSpec,
 square: squareSceneSpec,
 port: portSceneSpec,
 map: mapSceneSpec
}

export function pic(id, mood = '') {
 if (!id) return ''
 const special = {tray: trayArt, speaker: speakerArt, way: wayArt}
 return '<span class="pic ' + id + '" aria-hidden="true">' + (special[id] || art(id, mood)) + '</span>'
}

export function breadPic(item) {
 const shape = typeof item === 'string' ? item : item.shape
 const topping = typeof item === 'string' ? '' : (item.topping === 'plain' ? '' : item.topping)
 return pic(shape, topping)
}

export function button(id, text, icon = '', cls = '') {
 return '<button type="button" class="' + cls + '" data-id="' + id + '">' + pic(icon) + text + '</button>'
}

function headerIcon(state) {
 if (state.phase === 0) return pic('bell')
 if (state.phase === 1) return pic('popo')
 if (state.phase === 2) return pic('paper1')
 if (state.phase === 3) return pic('bakery')
 const c = activeCase(state)
 if (c === 'water') return pic(state.discovered.includes('water') ? 'square' : 'clueMark')
 if (c === 'cargo') return pic(state.discovered.includes('cargo') ? 'crateTag' : 'clueMark')
 if (c === 'party') return pic(state.discovered.includes('party') ? 'teacup' : 'clueMark')
 return pic('star')
}

export function goal(state) {
 if (state.phase === 0 && state.hatLifted) return 'ドアに すずを つけよう'
 if (state.phase === 4) {
  const c = activeCase(state)
  if (c === 'water') return state.discovered.includes('water') ? 'しずかな ふんすいの なぞ' : 'まちの ふしぎを さがそう'
  if (c === 'cargo') return state.discovered.includes('cargo') ? 'まいごの はこの なぞ' : 'まちの ふしぎを さがそう'
  if (c === 'party') return state.discovered.includes('party') ? 'ひみつの おちゃかい' : 'ひろばで おちゃかい？'
  return goals[4]
 }
 return goals[state.phase]
}

function clueProgressBadge(s) {
 const c = activeCase(s)
 let found = 0
 let total = 0
 if (c === 'recipe') {
  found = new Set([...(s.phase >= 2 ? ['paper1'] : []), ...s.clues]).size
  total = 4
 } else if (c === 'water') {
  found = s.water.notes.length
  total = 4
 } else if (c === 'cargo') {
  found = s.cargo.observations.length
  total = 4
 } else if (c === 'party') {
  found = s.party.heard.length
  total = 3
 }
 if (!total) return ''
 return '<span class="dock-badge" aria-hidden="true">' + found + '/' + total + '</span>'
}

// Live Detective Pocket inspired by Freddi Fish 3's integrated bottom inventory:
// shows carried key items directly in the Explorer Dock without interrupting the world.
function pocketControls(s) {
 const slots = []
 if (s.phase === 0 && s.hatLifted) {
  slots.push(
   '<button type="button" class="dock-btn dock-pocket pocket-glow" data-id="pocket-bell" aria-label="もっている すずを ドアに つける">' +
   pic('bell') + '<span>すず</span></button>'
  )
 }
 if (s.phase === 3) {
  slots.push(
   '<button type="button" class="dock-btn dock-pocket pocket-glow" data-id="pocket-recipe" aria-label="もっている レシピを みる">' +
   pic('paper1') + '<span>レシピ</span></button>'
  )
 }
 if (s.basket.length) {
  slots.push(
   '<button type="button" class="dock-btn dock-pocket" data-id="basket-view" aria-label="もっている パン ' + s.basket.length + 'こ">' +
   pic('basket') + '<span>パン</span><em class="dock-count">' + s.basket.length + '</em></button>'
  )
 }
 return slots.join('')
}

export function game(s, title, ui = {}) {
 const where = title ? 'title' : s.place
 if (title) {
  const bg = '<div class="back">' + scene('title') + '</div>'
  return bg + '<div class="cover"><strong>Tovemiru</strong><h1>ふしぎみなと<br><span>たんていだん</span></h1>' +
   pic('mil', 'happy') + '<div class="title-actions">' +
   button('start', s.started ? 'つづきから' : 'はじめる', '', 'primary') +
   (s.started ? button('restart', 'はじめから', '', 'quiet') : '') + '</div>' +
   '<div class="title-links">' + button('settings', 'せってい') + ' <a href="./parents/index.html">保護者の方へ</a></div>' +
   '<small>Tovrinea Studio ・ 0.5.0</small></div>'
 }

 const top = '<header class="top-bar">' +
  '<button type="button" class="goal" data-id="book">' + headerIcon(s) +
  '<span>' + goal(s) + '</span></button>' +
  '<div class="header-right">' +
  '<span class="place-crumb" aria-hidden="true">' + places[where] + '</span>' +
  button('settings', 'せってい', '', 'quiet-ctl') +
  '</div></header>'

 const mapBtn = '<button type="button" class="dock-btn" data-id="' + (where === 'map' ? 'back' : 'map') + '">' +
  pic(where === 'map' ? s.previous : 'map') + '<span>' + (where === 'map' ? 'もどる' : 'ちず') + '</span></button>'
 const bookBtn = '<button type="button" class="dock-btn" data-id="book">' +
  pic('book') + '<span>てちょう</span>' + clueProgressBadge(s) + '</button>'
 const milBtn = '<button type="button" class="dock-btn" data-id="hint">' +
  pic('mil', s.phase >= 4 ? 'happy' : '') + '<span>ミル</span></button>'
 const pocket = pocketControls(s)

 const bottom = '<footer class="explorer-dock" aria-label="たんけんツール">' +
  '<div class="dock-tray">' + mapBtn + bookBtn + milBtn +
  (pocket ? '<span class="dock-sep" aria-hidden="true"></span>' + pocket : '') +
  '</div></footer>'

 return top + renderStage(stagedScenes[where] || officeSceneSpec, s, ui) + bottom
}

export function comparison(index) {
 return '<div class="compare"><div><span class="source">' + pic('popo') + 'ポポの みほん</span>' + pic('paper1') +
  '</div><div><span class="source">' + pic('bag' + index) + 'かばんの かみ</span>' + pic(papers[index].icon) + '</div></div>'
}

export function crateTagCloseUp() {
 return '<div class="crate-clue-card">' +
  '<div class="tag-visual">' + pic('crateTag') + '</div>' +
  '<div class="tag-details">' +
  '<span>' + pic('star') + 'ほしの パンの におい</span>' +
  '<span>' + pic('feather') + 'あおい はねの しるし</span>' +
  '<span>' + pic('teacup') + 'おちゃかいの カップ</span>' +
  '</div></div>'
}

export function rolling() {
 return '<div class="roll-demo" aria-hidden="true"><div class="roll-start">' + pic('bell') +
  '</div>' + pic('tray') + '<div class="roll-bell">' + pic('bell') + '</div><div class="roll-screen"></div></div>'
}

export function basketPreview(basket) {
 return '<div class="basket-list">' +
  basket.map(item => '<div class="basket-item">' + breadPic(item) + '<span>' + breadLabel(item) + '</span></div>').join('') +
  '</div>'
}
