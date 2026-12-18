// The pump supplies either branch. Restoring the fountain requires actual flow
// along its pipe. Conversations explain what happened without gating operation.
export const waterDefaults = () => ({open:false, branch:'garden', restored:false, watered:false, notes:[]})
export const waterLines = {
 waterGoal:'ひろばの ふんすいに、みずを とどけよう。',
 waterStory:'あめあがり、はなに みずを あげたの。それから ふんすいが しずかなんだ。',
 waterWatch:'ためた みずは、ひらいた みずみちを とおるよ。どこへ つながるかな？',
 waterTurn:'つまみを かえても、タンクが とじていると みずは でないね。',
 waterPaused:'ふんすいは おやすみ。さっき みずが とどいた みちを おぼえているよ。',
 waterPlants:'いまは はなだんの みずやりだね。',
 waterGather:'かわいた ふんすいと、はなだんへ むいた みずみち。つながりを みてみよう。',
 waterDry:'いまは みずが とまっているね。',
 waterGarden:'はなの ほうへ みずが ながれたよ。つぼみが ひらいた！',
 waterFountain:'ふんすいまで みずが とどいた！',
 waterThanks:'ふんすいの おとだ！ おはなも きれいに さくね。',
 waterInspect:'タンクから ふんすいまで、みずみちを ゆびで たどってみよう。',
 waterValve:'みずの むきと、タンクが ひらいているかを たしかめよう。',
 waterReady:'みずを どっちへ ながそう？'
}

export function moveWater(state, action) {
 if (action==='water-toggle') state.open = !state.open
 if (action==='water-garden') state.branch = 'garden'
 if (action==='water-fountain') state.branch = 'fountain'
 if (state.open) {
  if (state.branch==='garden') state.watered = true
  else state.restored = true
 }
}

const pipes = {
 trunk:'M450 49V102',
 garden:'M450 102H216V202',
 fountain:'M450 102H684V202'
}
const pipe = (d,c,w) => '<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'"/>'
const flow = key => '<path class="water-flow" d="'+pipes[key]+'"/>'
const control = (id,label,x,y,pressed,icon) => '<button type="button" class="water-control" data-id="'+id+
 '" style="--x:'+x+'%;--y:'+y+'%" aria-pressed="'+pressed+'">'+icon+'<span>'+label+'</span></button>'
const tapIcon = '<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M20 4v17m-9-17h18M10 24h20" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>'
const gateIcon = '<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M8 15H32m-10-9 10 9-10 9" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>'

export function waterScene(water) {
 const garden = water.watered ? '#ec8b58' : '#88a66b'
 const painting = '<svg viewBox="0 0 900 280" preserveAspectRatio="none" aria-hidden="true">'+
 '<path d="M35 246Q235 220 391 233T859 241L871 266Q500 284 26 267Z" fill="#9c623e45"/>'+
 '<path d="M403 30h94v49h-94z" fill="#ae724e" stroke="#754d36" stroke-width="5"/><ellipse cx="450" cy="31" rx="48" ry="13" fill="#80cccf" stroke="#754d36" stroke-width="5"/>'+
 '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+
 Object.values(pipes).map(d=>pipe(d,'#75573c',23)+pipe(d,'#f5d8a6',14)).join('')+
 (water.open ? flow('trunk')+flow(water.branch) : pipe(pipes[water.branch],'#b08963',5))+'</g>'+
 '<path d="M129 211h176l-24 44H152Z" fill="#ba7b55" stroke="#71472f" stroke-width="4"/>'+
 [165,205,247,276].map((x,i)=>'<path d="M'+x+' 217v-26m0 22-13-12m13 7 12-14" fill="none" stroke="#547b49" stroke-width="6"/><circle cx="'+x+'" cy="'+(188+i%2*7)+'" r="'+(water.watered?11:6)+'" fill="'+garden+'"/>').join('')+
 '<path d="M609 217q0 31 75 31t75-31l-21 23H631Z" fill="#b5b5aa" stroke="#766a5c" stroke-width="5"/>'+
 '<ellipse cx="684" cy="220" rx="75" ry="13" fill="'+(water.open&&water.branch==='fountain'?'#7ed8dc':'#dad2ad')+'" stroke="#766a5c" stroke-width="5"/>'+
 '<path d="M667 218v-25q0-16 17-16t17 16v25z" fill="#bfb7a3" stroke="#766a5c" stroke-width="4"/>'+
 (water.open&&water.branch==='fountain'?'<path class="fountain-spray" d="M684 180q-20-32-41 25m41-25q20-32 41 25m-41-25v-31" fill="none" stroke="#269bac" stroke-width="7" stroke-linecap="round"/>':'')+'</svg>'
 const status = !water.open?'みずは とまっています':water.branch==='garden'?'はなだんへ ながれています':'ふんすいへ ながれています'
 return '<div class="waterworks" role="group" aria-label="ひろばの みずみち">'+painting+
 control('water-toggle',water.open?'タンクを とめる':'タンクを ひらく',50,16,water.open,tapIcon)+
 control('water-garden','はなだんへ',24,50,water.branch==='garden',gateIcon)+
 control('water-fountain','ふんすいへ',76,50,water.branch==='fountain',gateIcon)+
 '<p class="water-status" role="status">'+status+'</p></div>'
}
