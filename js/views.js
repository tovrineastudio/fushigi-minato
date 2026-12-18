import {activeCase, parties, shapes, shapeNames, stops, stopNames} from './events.js'
import {waterScene} from './water.js'
import {art, trayArt, speakerArt, wayArt} from './art.js'
import {scene} from './scene.js'
import {places, names, goals, symbols, papers} from './story.js'

const items = {
 clock:'とけい', box:'からの はこ', hat:'ぼうし', drawer:'ひきだし', tray:'かたむいた トレー',
 bell:'すず', ring:'ドアの すず', decor:'かざり', oven:'オーブン', flour:'こむぎこ',
 stand:'レシピだい', bread:'パン', delivery:'にもつの ひかえ', notice:'おしらせ',
 bench:'ベンチ', flower:'はな', ship:'ふね', book:'たんてい てちょう',
 ...Object.fromEntries(papers.map((paper, i) => ['bag' + i, paper.bag]))
}
export function pic(id, mood = '') {
 if (!id) return ''
 const special = {tray: trayArt, speaker: speakerArt, way: wayArt}
 return '<span class="pic ' + id + '" aria-hidden="true">' + (special[id] || art(id, mood)) + '</span>'
}
export function button(id, text, icon = '', cls = '') {
 return '<button type="button" class="' + cls + '" data-id="' + id + '">' + pic(icon) + text + '</button>'
}
function hot(id, icon, x, y, width, label = '', mood = '', classes = '') {
 const name = label || items[id] || names[icon] || places[icon]
 return '<button type="button" data-id="' + id + '" class="hot ' + classes + '" style="--x:' + x + '%;--y:' + y +
  '%;--w:' + width + '" aria-label="' + name + '">' + pic(icon, mood) + (label ? '<b>' + label + '</b>' : '') + '</button>'
}
function waypoints(state, title) {
 if (title) return ''
 if (state.phase === 0) return pic('bell') + (state.hatLifted ? pic('way')+pic('office') : '')
 if (state.phase === 1) return pic('popo')
 if (state.phase === 2) return pic('popo') + pic('way') + pic('paper1')
 if (state.phase === 3) return pic('paper1') + pic('way') + pic('bakery') + pic('popo')
 const icons = {water:'square',cargo:'ship',party:'bread',free:'star'}
 return pic(icons[activeCase(state)])
}
function office(s) {
 const p = s.phase
 const desk = p === 0 && s.hatLifted
  ? '<span class=found-bell aria-hidden=true>'+pic('bell')+'</span>'
  : hot('hat', 'hat', 49, 80, 17)
 return hot('clock','clock',10,24,10) +
  hot('board','board',55,22,16,'おねがい') +
  hot('map','map',76,22,15,'ちず') +
  hot('album','album',86,54,14,'アルバム') +
  hot('decor',s.decor,19,48,11,'かざる') +
  hot('box','box',74,80,16,'','','grounded') +
  hot('drawer','drawer',35,92,13) +
  hot('book','book',88,90,13) +
  desk +
  (p === 0 && s.hatLifted ? hot('mount','bell',86,32,13,'ドアに つける') : '') +
  (p === 0 ? hot('tray','tray',26,78,20,'','','grounded') : hot('ring','bell',89,13,9)) +
  (p === 1 ? hot('request','popo',78,50,20,'ポポ','worried','grounded')
           : hot('companion','mil',49,49,21,'ミル',p?'happy':'','grounded'))
}
function bakery(s,ui) {
 const p = s.phase
 const cook = p===4 && ui.baking
 const trays = !s.tray.length ? '' : '<button type="button" data-id="clear" class="counter-plate" aria-label="おさらを あける">'+s.tray.map(shape=>pic(shape)).join('')+'</button>'
 const choices = !cook ? '' : '<div class="dough-shapes" role="group" aria-label="パンの かたち">'+
  ['star','heart','bread'].map((shape,i)=>'<button type="button" data-id="dough-'+shape+'" aria-pressed="'+(ui.dough===shape)+'">'+
   pic(shape)+['ほし','ハート','まる'][i]+'</button>').join('')+'</div>'
 return hot(cook&&ui.dough?'oven-bake':'oven','oven',22,49,23,cook&&ui.dough?'オーブンで やく':'','','grounded') +
  hot(p===3?'give':'popo','popo',61,54,25,p===3?'ポポに わたす':'ポポ',p>=3?'happy':p===2?'worried':'','grounded') +
  hot('flour','flour',85,58,16,'','','grounded') +
  hot('stand',p===4?'paper1':'stand',15,80,17) +
  (!cook ? hot('bread',p===4?'star':'bread',45,80,21,p===4?'パンを やく':'','','grounded') : '') +
  hot('delivery','board',82,80,16,'にもつの ひかえ') + choices + trays
}
function square(s,ui) {
 if (s.phase===4) {
  if (s.cargo.delivered && ui.mode==='party') return partyScene(s,ui)
  return hot('notice','board',19,25,18,'おしらせ')+
   hot('pipi','pipi',81,37,17,'ピピ',s.water.restored?'happy':'','grounded') +
   hot('bench','bench',42,34,15,'','','grounded') + waterScene(s.water) +
   (s.cargo.delivered ? modeButton('party-view','おちゃかい','bread') : '')
 }
 return hot('notice','board',21,52,21,'','','grounded') +
  hot('pipi','pipi',68,64,24,'ピピ','','grounded') +
  hot('bench','bench',32,82,30,'','','grounded') +
  hot('flower','flower',84,85,13,'','','grounded')
}
function port(s,ui) {
 if (ui.mode==='cargo' && s.water.restored) return cargoScene(s)
 const x = [48,28,68][s.boat]
 return hot('ship','ship',x,42,22,'ふね','','afloat') +
  '<button type="button" class="world-buoy" style="--x:13%" data-id="sail-1" aria-label="ひだりの うき"><span></span></button>'+
  '<button type="button" class="world-buoy alt" style="--x:87%" data-id="sail-2" aria-label="みぎの うき"><span></span></button>'+
  hot('lulu','lulu',78,61,22,'ルル','','grounded') +
  papers.map((_,i) => hot('bag'+i,'bag'+i,18+32*i,85,20,'',i===1&&s.phase>=3?'empty':'','grounded')).join('') +
  (s.water.restored ? modeButton('cargo-view','にもつの さんばし','box') : '')
}
function map(s) {
 const layout = [[26,27],[74,27],[25,67],[76,76]]
 return Object.keys(places).slice(0,4).map((id,i) =>
  hot(id,id,...layout[i],28,places[id],'',s.previous === id ? 'last-place' : '')).join('')
}
export function game(s, title, ui = {}) {
 const where = title ? 'title' : s.place
 const bg = '<div class="back">'+scene(where)+'</div>'
 if (title) {
  return bg + '<div class="cover"><strong>Tovemiru</strong><h1>ふしぎみなと<br><span>たんていだん</span></h1>' +
    pic('mil','happy') + '<div class="title-actions">' +
    button('start', s.started?'つづきから':'はじめる','','primary') +
    (s.started ? button('restart','はじめから','','quiet') : '') + '</div>' +
    '<div>'+button('settings','せってい')+' <a href="./parents/index.html">保護者の方へ</a></div><small>Tovrinea Studio ・ 0.4.0</small></div>'
 }
 const top = '<header><button type="button" class="goal" data-id="book">' + waypoints(s,title) +
  '<span>'+goal(s)+'</span></button>' + button('settings','せってい')+'</header>'
 const bottom = '<footer>'+button(where==='map'?'back':'map',where==='map'?'もどる':'ちず',where==='map'?s.previous:'map')+
  button('book','てちょう','book')+button('hint','ミルに きく','mil')+'</footer>'
 return bg + top + '<section aria-label="' + places[where] + '">' +
  ({office,bakery,square,port,map}[where])(s,ui) +
  (ui.cue ? '<p class="scene-cue">'+ui.cue+'</p>' : '') + '</section>' + bottom
}
export function comparison(index) {
 return '<div class="compare"><div><span class="source">'+pic('popo')+'ポポの みほん</span>'+pic('paper1')+
  '</div><div><span class="source">'+pic('bag'+index)+'かばんの かみ</span>'+pic(papers[index].icon)+'</div></div>'
}
export function rolling() {
 return '<div class="roll-demo" aria-hidden="true"><div class="roll-start">'+pic('bell')+
  '</div>'+pic('tray')+'<div class="roll-bell">'+pic('bell')+'</div><div class="roll-screen"></div></div>'
}

export function goal(state) {
 if (state.phase===0 && state.hatLifted) return 'ドアに すずを つけよう'
 if (state.phase===4) return {
  water:'ひろばの ふんすいを しらべよう',cargo:'みなとの にもつを はこぼう',
  party:'ひろばで みんなに パンを わけよう',free:goals[4]
 }[activeCase(state)]
 return goals[state.phase]
}

function modeButton(id,text,icon) {
 return '<div class="mode-action">'+button(id,text,icon)+'</div>'
}

function cargoScene(state) {
 const c = state.cargo
 const route = '<svg class="cargo-route" viewBox="0 0 900 330" preserveAspectRatio="none" aria-hidden="true">'+
  '<path d="M150 230Q270 75 450 95Q645 80 750 230" fill="none" stroke="#eff9d5" stroke-width="13" stroke-dasharray="10 13"/>'+
  '<path d="M350 239Q450 217 555 243" fill="none" stroke="#6d4b36" stroke-width="18" stroke-linecap="round"/>'+
  '<path d="M355 234Q455 221 546 237" fill="none" stroke="#c4824f" stroke-width="5"/>'+
  '<path d="M6 245h220v51H6zM672 245h224v51H672z" fill="#bc8358" stroke="#794c33" stroke-width="4"/></svg>'
 const targets = stops.map((id,i)=>{
  const item = c.at===id ? 'ship' : ['box','map','pipi'][i]
  return hot('cargo-move-'+id,item,[17,50,83][i],[65,29,65][i],19,stopNames[id],'',c.at===id?'afloat':'')
 }).join('')
 const cargo = (c.delivered||c.loaded) ? pic('box') : button('cargo-load',c.at==='dock'?'ふねに のせる':'にもつを みる','box')
 const x = c.loaded ? [17,50,83][stops.indexOf(c.at)] : 17
 const y = c.loaded && c.at==='buoy' ? 44 : 83
 return '<div class="cargo-board" role="group" aria-label="ふねの にもつはこび">'+route+targets+
  '<div class="cargo-load" style="--x:'+x+'%;--y:'+y+'%">'+cargo+'</div></div>'+modeButton('harbor-view','ふねで あそぶ','ship')
}
function partyScene(state,ui) {
 const p = state.party
 const guests = parties.map(({id,accepts},i)=>{
  const choice = accepts.map(shape=>pic(shape)).join('')
  const portion = p.plates[i] ? pic(p.plates[i]) : '<span class="empty-plate" aria-hidden="true"></span>'
  const text = names[id]+'。すきな かたち '+accepts.map(shape=>shapeNames[shape]).join(' または ')+
   '。おさら '+(p.plates[i]?shapeNames[p.plates[i]]:'から')
  return '<button type="button" class="guest" data-id="party-guest-'+i+'" aria-label="'+text+'">'+pic(id,p.celebrating?'happy':'')+
   '<span>'+names[id]+'</span><span class="guest-wish">'+choice+'</span><span class="guest-plate">'+portion+'</span></button>'
 }).join('')
 const basket = p.celebrating?'':shapes.map(shape=>'<button type="button" data-id="party-pick-'+shape+'" aria-pressed="'+(ui.chosen===shape)+'">'+pic(shape)+shapeNames[shape]+'</button>').join('')
 return '<div class="party-table" role="group" aria-label="おちゃかいの テーブル"><div class="guests">'+guests+'</div>'+
  '<div class="party-basket">'+basket+(p.celebrating?button('party-replay','もういちど わける','bread'):button('party-serve','みんなで たべる','bread'))+'</div></div>'+
  modeButton('water-view','みずみち','square')
}
