import {activeCase, canSail, parties, readyParty, shapes, stops} from './events.js'
import {restore, save, change, restart} from './state.js'
import {names, places, symbols, lines, papers} from './story.js'
import {ping, stop, speak, available, setSound} from './audio.js'
import {button, pic, game, comparison, rolling, goal} from './views.js'

const main = document.querySelector('main')
const dialog = document.querySelector('dialog')
const activity = document.querySelector('#activity')
let state = await restore()
let title = true
let restarting = false
let focusId
let currentSpeech
let hintLevel = 0
let candidate
let dough
let baking = false
let cue = ''
let mode
let chosen

const closeButton = () => button('close','とじる','', 'quiet')
const soundButton = (id, label = 'きく') => available(id) ? button('listen',label,'speaker','quiet') : ''
const nav = controls => '<nav>'+controls+'</nav>'

function draw() {
 document.body.classList.toggle('still',state.still)
 main.innerHTML = game(state,title,{dough,baking,cue,mode,chosen})
}
function update(action,value) {
 change(state,action,value)
 save(state)
 draw()
}
function close() {
 if (dialog.open) dialog.close()
 stop()
 if (focusId) main.querySelector('[data-id="'+focusId+'"]')?.focus({preventScroll:true})
}
function show(markup, label, speech) {
 stop()
 currentSpeech = speech
 dialog.setAttribute('aria-label',label)
 dialog.innerHTML = markup
 if (!dialog.open) dialog.showModal()
 dialog.scrollTop = 0
 const firstAction = dialog.querySelector('[data-primary]') || dialog.querySelector('button')
 firstAction?.focus({preventScroll:true})
 if (speech) speak(speech[0], speech[1])
}
function say(who, id, extra = '', controls = closeButton(), mood = '', auto = true) {
 const text = lines[id]
 const body = '<div class="speech"><div>'+pic(who,mood)+'<b>'+names[who]+'</b></div><div>'+extra+'<p>'+text+'</p></div></div>'
 show(body + nav(controls + soundButton(id,'もういちど')), names[who], auto ? [id,text] : undefined)
 if (!auto) currentSpeech = [id,text]
}
const route = (...ids) => '<div class="route">'+ids.map(id=>pic(id)).join('')+'</div>'

function clearScene() {
 cue = ''
 currentSpeech = undefined
 if (activity) activity.textContent = ''
}
function setMode(place) {
 mode = place==='port' && activeCase(state)==='cargo' ? 'cargo' :
  place==='square' && activeCase(state)==='party' ? 'party' : undefined
 chosen = undefined
}
function visit(place) {
 close()
 clearScene()
 setMode(place)
 baking = false
 dough = undefined
 hintLevel = 0
 update('visit',place)
 main.querySelector('header .goal')?.focus({preventScroll:true})
}
function goalVoice() {
 if (state.phase===0 && state.hatLifted) return 'mountReady'
 if (state.phase===4) return activeCase(state)+'Goal'
 return 'goal'+state.phase
}
function goalArt() {
 if (state.phase===0 && state.hatLifted) return route('bell','way','office')
 if (state.phase===4) return route(...{
  water:['square','pipi'],cargo:['box','way','ship','pipi'],party:['bread','way','pipi'],free:['star']
 }[activeCase(state)])
 if (state.phase === 3) return route('paper1','way','bakery','popo')
 if (state.phase === 2) return route('popo','way','paper1')
 return route(symbols[state.phase])
}
const caseTitles = {recipe:'きえた パンの レシピ',water:'ひろばの ふんすい',cargo:'みなとの まいごの にもつ',party:'ひろばの おちゃかい'}
const evidenceArt = {
 waterStory:['pipi','flower','square'],waterDry:['square'],waterTurn:['square','map'],
 waterGarden:['flower'],waterFountain:['square'],cargoBrief:['lulu','box','ship'],
 cargoBlocked:['ship','map'],cargoLoaded:['box','ship'],cargoBuoy:['ship','map'],
 cargoEmpty:['box','port'],cargoDone:['pipi','box'],partyMil:['mil','star','heart'],
 partyPipi:['pipi','heart','bread'],partyLulu:['lulu','star']
}
function learned(chapter) {
 switch(chapter) {
  case 'recipe': return [...(state.phase>=2?['paper1']:[]),...state.clues]
  case 'water': return state.water.notes
  case 'cargo': return state.cargo.observations
  case 'party': return ['partyMil','partyPipi','partyLulu']
  default: return []
 }
}
function note(chapter = activeCase(state)) {
 const current = activeCase(state)
 const icons = {paper1:'paper1',stand:'stand',bag1:'bag1',pipi:'pipi'}
 const rows = learned(chapter).map(id=> button(icons[id]?'read-'+id:'evidence-'+id,lines[id],icons[id]||evidenceArt[id][0],'row')).join('')
 const discoveries = chapter==='recipe' && state.seen.length ? '<h3>みた かみ</h3>'+nav(state.seen.map(i=>button('seen-'+i,papers[i].bag,papers[i].icon)).join('')) : ''
 const id = goalVoice()
 const history = Object.keys(caseTitles).filter(key=>isSolved(key)&&key!==current)
 const historyNav = history.length ? '<h3>これまでの じけん</h3>'+nav(history.map(key=>button('case-'+key,caseTitles[key])).join('')) : ''
 const alert = chapter!==current ? nav(button('book','いまの めあて','book')) : goalArt()+'<p>'+goal(state)+'</p>'+nav(soundButton(id,'めあてを きく'))
 show('<h2>たんてい てちょう</h2>'+alert+(caseTitles[chapter]?'<h3>'+caseTitles[chapter]+'</h3>':'')+
  rows+discoveries+nav(closeButton())+historyNav,'たんてい てちょう')
 currentSpeech = [id,lines[id]||goal(state)]
}
function isSolved(chapter) {
 return {recipe:state.phase===4,water:state.water.restored,cargo:state.cargo.delivered,party:state.party.served}[chapter]
}
function requests() {
 if (state.phase===1) return request()
 const current = activeCase(state)
 const items = Object.keys(caseTitles).filter(key=>key===current||isSolved(key)).map(key=>
  '<p>'+caseTitles[key]+(isSolved(key)?'　かいけつ！':'')+'</p>').join('')
 const destination = {water:'square',cargo:'port',party:'square'}[current]
 show('<h2>おねがい</h2>'+goalArt()+(items||'<p>はじめての たんていさん</p>')+
  nav((destination?button(destination,places[destination]+'へ',destination):'')+closeButton()),'おねがい')
}
function album() {
 const icons = {recipe:['popo','star'],water:['square','pipi'],cargo:['ship','box'],party:['bread','mil']}
 const solved = Object.keys(caseTitles).filter(isSolved).map(key=>'<figure>'+route(...icons[key])+'<figcaption>'+caseTitles[key]+'</figcaption></figure>').join('')
 show('<h2>おもいで</h2>' + (state.phase ? '<figure>'+route('mil','bell')+'<figcaption>はじめての たんていさん</figcaption></figure>' : '<p>ここに おもいでが ふえるよ</p>')+
  solved+nav(closeButton()), 'おもいで')
}
function rollIntro(first) {
 say('mil', first?'intro':'watch', rolling(),
     first ? button('close','さがす','bell','primary') : closeButton())
}
function request() {
 const controls = button('accept','さがしに いく','map','primary') + button('close','あとで')
 say('popo','request',route('paper1'),controls,'worried')
}
function startCase() {
 clearScene()
 update('request')
 say('popo','paper1',route('paper1'),button('close','さがす','map','primary'))
}
function clue(id, back = closeButton()) {
 const details = {
  paper1:['popo',route('paper1')],
  bag1:['popo',route('board','way','bag1')],
  pipi:['pipi',route('bag1','way','port')],
  stand:['mil',route('stand','way','board')]
 }
 const [who, visual] = details[id]
 if (back === 'collect') update('clue',id)
 say(who,id,visual,back==='collect'?closeButton():back)
}
function findHelp() {
 if (state.phase === 0) return state.hatLifted ? ['helpBellReady','office',state.place==='office'?null:'office'] : ['helpRoll','tray','tray']
 if (state.phase === 1) return ['helpDoor', 'popo', 'office']
 if (state.phase === 2) {
  if (state.place==='port') return ['helpBag', 'bag1', null]
  if (state.clues.includes('pipi')) return ['helpRoute','port','port']
  return ['helpRoute',state.clues.includes('bag1')?'square':'popo',state.clues.includes('bag1')?'square':'bakery']
 }
 if (state.phase === 3) return ['helpReturn','bakery',state.place==='bakery'?null:'bakery']
 return {
  water:['waterValve','square',state.place==='square'?null:'square'],
  cargo:[state.cargo.loaded?'cargoLoadedHint':'cargoHint','ship',state.place==='port'?null:'port'],
  party:['partyHint','bread',state.place==='square'?null:'square'],
  free:['helpFree','ship',null]
 }[activeCase(state)]
}
function hint() {
 if (activeCase(state)==='free') return say('mil','helpFree',route('bread','ship'),navFree())
 const [line, icon, where] = findHelp()
 if (hintLevel === 0) {
  const id = goalVoice()
  show('<h2>ミル</h2>'+goalArt()+'<p>'+goal(state)+'</p>'+
   nav(button('hint-next','もうすこし','mil')+button('help','あそびかた')+soundButton(id)+closeButton()),
   'ミル', [id,goal(state)])
  return
 }
 const detailed = hintLevel > 1
 const controls = (detailed && where ? button('guide','いっしょに みる',icon) :
  !detailed ? button('hint-next','もうすこし','mil') : '') + closeButton()
 const firstClue = state.phase===3 ? 'helpReturn' :
  state.phase===0 && state.hatLifted ? 'helpBellReady' :
  ({water:'waterInspect',cargo:line,party:'partyBrief'}[activeCase(state)] || 'helpObserve')
 say('mil',detailed ? line : firstClue, detailed ? route(icon) : goalArt(), controls)
}
function navFree() {
 return button('bakery','パンや','bakery')+button('port','みなと','port')+closeButton()
}
function inspect(index, fromBook = false) {
 candidate = index
 if (index === 1 && state.phase >= 3 && !fromBook) return say('lulu','empty',route('bag1'))
 const back = fromBook ? button('book','てちょうへ','book') : button('close','ほかを みる')
 if (state.phase < 2) {
  if (!fromBook && !state.seen.includes(index)) update('seen',index)
  return say('lulu','seen',route(papers[index].icon),back)
 }
 if (state.phase === 2 && !state.seen.includes(index)) update('seen',index)
 if (state.phase > 2 || fromBook) {
  const next = fromBook && state.phase===2 ? button('port','みなとで たしかめる','port') : ''
  return show(comparison(index)+nav(next+back),'みつけた かみ')
 }
 show(comparison(index) + nav(button('judge','これかな','paper1','primary')+back+
   button('compare-help','ミルに きく','mil')), 'かみを くらべる')
}
function compareHelp() {
 show(comparison(candidate)+'<p>'+lines.helpPaper+'</p>'+
  nav(button('judge','これかな','paper1','primary')+button('close','ほかを みる')+soundButton('helpPaper')),
  'ミル', ['helpPaper',lines.helpPaper])
}
function judge() {
 const paper = papers[candidate]
 const id = 'judge'+candidate
 const controls = candidate===1 ? button('take','もっていく','paper1','primary') : button('close','ほかの かばんへ','port','primary')
 show(comparison(candidate)+'<p>'+paper.feedback+'</p>'+nav(controls+soundButton(id)), 'くらべた けっか',[id,paper.feedback])
}
function tellScene(id, action, value, focus) {
 close()
 cue = lines[id]
 if (action) update(action,value)
 else draw()
 if (activity) activity.textContent = cue
 if (focus) main.querySelector('[data-id="'+focus+'"]')?.focus({preventScroll:true})
 speak(id,cue)
}
function changeWater(id) {
 if (state.phase!==4 || state.place!=='square') return
 const {restored,watered} = state.water
 change(state,id)
 const w = state.water
 const fact = !w.open ? (id==='water-toggle'?'waterDry':'waterTurn') :
  w.branch==='fountain' ? 'waterFountain' : !watered && w.watered ? 'waterGarden' : 'waterPlants'
 mode = 'water'
 tellScene(!restored && w.restored?'waterThanks':fact,'water-note',fact==='waterPlants'?'waterGarden':fact,id)
}
function waterWitness() {
 const w = state.water
 if (!w.notes.includes('waterStory')) update('water-note','waterStory')
 const fact = !w.open ? (w.restored?'waterPaused':'waterStory') :
  w.branch==='garden'?'waterPlants':'waterFountain'
 say('pipi',fact,route('flower','way','square'),button('evidence-waterStory','さいしょの おはなし','pipi')+closeButton(),w.restored?'happy':'')
}
function switchMode(next) {
 close()
 clearScene()
 mode = next
 chosen = undefined
 draw()
 main.querySelector('header .goal')?.focus({preventScroll:true})
}
function cargoAction(id) {
 if (state.place!=='port' || !state.water.restored || state.cargo.delivered) return
 const c = state.cargo
 const stop = id.slice('cargo-move-'.length)
 let line = 'cargoBrief'
 if (id==='cargo-load') {
  if (c.at==='dock') {change(state,'cargo-load');line='cargoLoaded'}
  else line='cargoCrate'
 } else if (stops.includes(stop)) {
  if (stop===c.at) line=c.at==='dock'?'cargoCrate':c.at==='pier'?'cargoEmpty':'cargoBuoy'
  else if (!canSail(c.at,stop)) line='cargoBlocked'
  else {
   change(state,'cargo-move',stop)
   line=c.delivered?'cargoDone':stop==='buoy'?'cargoBuoy':stop==='pier'?'cargoEmpty':'cargoBrief'
  }
 }
 const fact = line==='cargoCrate'?'cargoBrief':line
 tellScene(line,'cargo-note',fact,id)
}
const guests = ['partyMil','partyPipi','partyLulu']
function partyAction(id) {
 if (state.place!=='square' || !state.cargo.delivered) return
 if (id==='party-replay') { chosen=undefined;clearScene();return update(id) }
 if (id.startsWith('party-pick-')) {
  const shape=id.slice('party-pick-'.length)
  if (!shapes.includes(shape)) return
  chosen=shape
  return tellScene('partyChoose',undefined,undefined,id)
 }
 if (id.startsWith('party-guest-')) {
  const index=Number(id.at(-1))
  if (!parties[index]) return
  if (!chosen || state.party.celebrating) {
   return say(parties[index].id,state.party.celebrating?'partyReceived':guests[index],route(...parties[index].accepts))
  }
  const shape=chosen
  chosen=undefined
  return tellScene(guests[index],'party-place',{index,shape},id)
 }
 if (id==='party-serve') {
  if (!readyParty(state.party)) return tellScene(state.party.plates.includes(null)?'partyMissing':'partyMismatch',undefined,undefined,id)
  return tellScene('partyDone','party-serve',undefined,'party-replay')
 }
}
function moveBoat(destination) {
 if (state.place!=='port') return
 const old = main.querySelector('[data-id="ship"]')?.getBoundingClientRect()
 tellScene('boatMoved','sail',destination,'sail-'+destination)
 const ship = main.querySelector('[data-id="ship"]')
 const next = ship?.getBoundingClientRect()
 if (old && next && !state.still && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  ship.animate([{translate:(old.x-next.x)+'px 0'},{translate:'0 0'}],{duration:650,easing:'ease-out'})
 }
}
function settings() {
 const names = {music:'おんがく',fx:'こうかおん',voice:'にほんごの こえ'}
 const sliders = Object.keys(names).map(key=>'<label>'+names[key]+
   '<input type="range" min="0" max="100" data-key="'+key+'" value="'+state[key]+'"></label>').join('')
 show('<h2>せってい</h2>'+sliders+'<label>うごきを へらす<input type="checkbox" data-key="still" '+(state.still?'checked':'')+'></label>'+
  nav(button('voice-test','こえを ためす','speaker')+(!title?button('title','タイトルへ'): '')+closeButton()), 'せってい')
}
function animateProp(element, id) {
 const messages = {flour:'こむぎこが ふわっと まった',flower:'はなから しずくが おちた',bread:'パンが ぽんっと もどった',ring:'すずが なった'}
 element.classList.remove('react')
 void element.offsetWidth
 element.classList.add('react')
 if (activity) activity.textContent = messages[id] || lines[id]
}

function confirmRestart() {
 show('<h2>はじめから</h2><p class="guardian">保護者の方へ</p>'+
  '<p>現在の進行状況、思い出、飾り付けが消えます。この操作は取り消せません。音量と動きの軽減設定は残ります。</p>'+
  '<label class="restart-check"><input type="checkbox" id="restart-consent">今の進行データを消すことを確認しました</label>'+
  '<nav><button type="button" data-id="close" data-primary>やめる</button>'+
  '<button type="button" data-id="restart-confirm" class="restart-confirm" disabled>データを消してはじめる</button></nav>'+
  '<p class="restart-status" role="status"></p>', '保護者の方へ　はじめから遊ぶ確認')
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
 baking = false
 cue = ''
 if (activity) activity.textContent = ''
 title = false
 draw()
 rollIntro(true)
}

function act(id, element) {
 if (restarting) return
 ping(state,id)
 if (id==='listen' && currentSpeech) return speak(...currentSpeech, true)
 if (id==='voice-test') return speak('intro',lines.intro,true)
 if (id==='close') return close()
 if (id==='restart') { if (title && state.started) confirmRestart(); return }
 if (id==='restart-confirm') return resetProgress()
 if (id==='start') {
  const first = !state.started
  title = false
  clearScene()
  setMode(state.place)
  update('start')
  if (first || (state.phase === 0 && !state.hatLifted)) rollIntro(true)
  return
 }
 if (id==='title') { close(); clearScene(); title = true; draw(); return }
 if (id==='back') return visit(state.previous)
 if (Object.hasOwn(places,id)) return visit(id)
 if (id.startsWith('case-') && Object.hasOwn(caseTitles,id.slice(5))) return note(id.slice(5))
 if (id.startsWith('evidence-')) {
  const key=id.slice(9)
  if (evidenceArt[key]) return say('mil',key,route(...evidenceArt[key]),button('book','てちょうへ','book')+closeButton())
 }
 if (id.startsWith('read-')) return clue(id.slice(5),button('book','てちょうへ','book'))
 if (/^seen-[012]$/.test(id)) return inspect(Number(id.at(-1)),true)
 if (/^bag[012]$/.test(id)) return inspect(Number(id.at(-1)))
 if (id.startsWith('put-')) {close(); return update('decor',id.slice(4))}
 if (id.startsWith('dough-')) {
  dough = id.slice(6)
  return tellScene('doughReady',undefined,undefined,'oven-bake')
 }
 if (/^sail-[12]$/.test(id)) return moveBoat(Number(id.at(-1)))
 if (id==='cargo-view') return switchMode('cargo')
 if (id==='harbor-view') return switchMode('harbor')
 if (id==='party-view') return switchMode('party')
 if (id==='water-view') return switchMode('water')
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
   if (state.phase) return say('mil','hat',route('hat'))
   return tellScene('mountReady','lift',undefined,'mount')
  case 'mount':
   if (state.phase !== 0 || !state.hatLifted) return
   clearScene()
   update('bell')
   return say('mil','bell',route('bell','way','popo'),button('request','ドアを あける','popo','primary')+closeButton(),'happy')
  case 'hint': case 'companion': hintLevel = 0; return hint()
  case 'hint-next': hintLevel++; return hint()
  case 'help': return say('mil','help',route('map'),button('hint','ヒントへ','mil')+closeButton())
  case 'guide': {
   const where = findHelp()[2]
   return where==='tray'?rollIntro(false):where?visit(where):close()
  }
  case 'compare-help': return compareHelp()
  case 'judge': if (state.phase===2 && Number.isInteger(candidate)) return judge(); return
  case 'take':
   if (state.phase!==2 || state.place!=='port' || candidate!==1) return
   return tellScene('carry','take',undefined,'map')
  case 'give':
   if (state.phase!==3 || state.place!=='bakery') return
   return tellScene('done','give',undefined,'bread')
  case 'popo':
   if (state.phase===2) return clue('bag1','collect')
   return state.phase===4 ? say('popo','popoFree',route('bread'),button('bread','パンを やく','bread')+closeButton(),'happy') : say('popo','popoIdle',route('bread'))
  case 'delivery':
   if (state.phase===2) return clue('bag1','collect')
   return clue('bag1')
  case 'stand':
   if (state.phase===2) return clue('stand','collect')
   if (state.phase===4) return say('popo','paper1',route('paper1'))
   return animateProp(element,id)
  case 'pipi':
   if (state.phase===2) return clue('pipi','collect')
   if (state.phase===4) return waterWitness()
   return say('pipi','pipiIdle',route('board'))
  case 'lulu':
   if (activeCase(state)==='cargo') {
    update('cargo-note','cargoBrief')
    return say('lulu','cargoBrief',route('box','ship'),button('cargo-view','さんばしへ','box')+closeButton())
   }
   if (state.phase===2) return say('lulu','lulu',route('bag0','bag1','bag2'))
   return say('lulu',state.phase===4?'luluFree':'luluIdle',route('ship'),button('ship','ふねで あそぶ','ship')+closeButton())
  case 'ship': return tellScene('sail',undefined,undefined,'sail-1')
  case 'oven-bake':
   if (dough && state.phase===4 && state.place==='bakery') {
    const shape = dough
    dough = undefined
    return tellScene('baked','bake',shape,'dough-'+shape)
   }
   return
  case 'clear':
   if (state.phase===4 && state.place==='bakery') {
    update('clear')
    main.querySelector('[data-id="'+(baking?'dough-star':'bread')+'"]')?.focus({preventScroll:true})
   }
   return
  case 'bread':
   if (state.phase!==4) return animateProp(element,id)
   baking = true
   return tellScene('bake',undefined,undefined,'dough-star')
  case 'decor':
   return show('<h2>なにを かざる？</h2>'+nav(
     ['flower','ship',...(state.phase===4?['star']:[])].map((shape,i)=>button('put-'+shape,['はな','ふね','ほしの パン'][i],shape)).join('')+
     closeButton()), 'じむしょの かざり')
  case 'flour': case 'flower': case 'ring': return animateProp(element,id)
  case 'notice': return say('mil','board',route('ship'))
  default: if (lines[id]) return say('mil',id,route(id))
 }
}
document.addEventListener('click',event=>{
 const target = event.target.closest('button[data-id]')
 if (!target?.isConnected) return
 if (!dialog.open) focusId = target.dataset.id
 act(target.dataset.id,target)
})
dialog.oncancel = event=>{
 if (restarting) { event.preventDefault(); return }
 if (dialog.querySelector('#restart-consent')) {
  event.preventDefault()
  close()
 } else stop()
}
dialog.onchange = event=>{
 const field = event.target
 if (field.id === 'restart-consent') {
  dialog.querySelector('[data-id="restart-confirm"]').disabled = !field.checked
  return
 }
 if (!field.dataset.key) return
 change(state,field.dataset.key,field.type==='checkbox'?field.checked:Number(field.value))
 setSound(state)
 save(state)
 document.body.classList.toggle('still',state.still)
}
draw()
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{})
