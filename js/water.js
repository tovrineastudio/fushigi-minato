// Plaza waterworks integrated directly into the square cobblestones.
// Players discover the dry fountain and wet flowerbed, investigate why,
// and freely operate the tank valve and wooden gate with immediate visual feedback.

export const waterDefaults = () => ({
 open: false,
 branch: 'garden',
 restored: false,
 watered: false,
 inspected: [],
 notes: []
})

export const waterClueIds = ['waterDry', 'waterWet', 'waterStory', 'waterFlowLink']

export const waterLines = {
 waterGoal: 'ひろばの ふんすいに、みずを とどけよう。',
 waterAnomaly: 'あれ？ はなだんは ぬれているのに、ふんすいが しずかだね。',
 waterDry: 'いまは みずが とまっているね。',
 waterWet: 'はなだんは しっとり ぬれているよ。さっきまで みずが きていたのかな？',
 waterStory: 'あめあがり、はなに みずを あげたの。それから ふんすいが しずかなんだ。',
 waterFlowLink: 'タンクから 二つの みずみちが でているよ。むきを かえられるね！',
 waterTurn: 'つまみを かえても、タンクが とじていると みずは でないね。',
 waterPaused: 'ふんすいは おやすみ。さっき みずが とどいた みちを おぼえているよ。',
 waterPlants: 'いまは はなだんの みずやりだね。',
 waterGarden: 'はなの ほうへ みずが ながれたよ。つぼみが ひらいた！',
 waterFountain: 'ふんすいまで みずが とどいた！',
 waterThanks: 'ふんすいの おとだ！ おはなも きれいに さくね。',
 waterRestoredJoy: 'わあ、ふんすいに ちいさな にじが でたよ！ ミルと きみの おかげだね！',
 waterInspect: 'タンクから ふんすいまで、みずみちを ゆびで たどってみよう。',
 waterValve: 'みずの むきと、タンクが ひらいているかを たしかめよう。',
 waterPartner: 'はなだんと ふんすい、どこが ちがうかな？ タンクの そばも みてみようよ！'
}

export function moveWater(state, action) {
 if (action === 'water-toggle') state.open = !state.open
 if (action === 'water-garden') state.branch = 'garden'
 if (action === 'water-fountain') state.branch = 'fountain'
 if (state.open) {
  if (state.branch === 'garden') state.watered = true
  else state.restored = true
 }
}

const pipes = {
 trunk: 'M450 58V118',
 garden: 'M450 118H210V208',
 fountain: 'M450 118H690V208'
}
const pipe = (d, c, w) => '<path d="' + d + '" stroke="' + c + '" stroke-width="' + w + '"/>'
const flow = key => '<path class="water-flow" d="' + pipes[key] + '"/>'
const control = (id, label, x, y, pressed, icon, extra = '') =>
 '<button type="button" class="water-control ' + extra + '" data-id="' + id +
 '" style="--x:' + x + '%;--y:' + y + '%" aria-pressed="' + pressed + '">' +
 icon + '<span>' + label + '</span></button>'

const tapIcon = '<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M20 4v17m-9-17h18M10 24h20" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/></svg>'
const gateLeftIcon = '<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M32 15H8m10-9-10 9 10 9" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
const gateRightIcon = '<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M8 15H32m-10-9 10 9-10 9" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'

export function waterScene(water, interactive = true) {
 const spraying = water.open && water.branch === 'fountain'
 const bloomed = water.watered || water.restored
 const wetSoil = water.watered || (water.open && water.branch === 'garden')
 const flowerColors = bloomed ? ['#f38368', '#ffcf58', '#f59eb3', '#ffa45b'] : ['#9ec07b', '#88a86b', '#a4c47d', '#90b072']

 const painting = '<svg class="plaza-water-svg" viewBox="0 0 900 300" preserveAspectRatio="none" aria-hidden="true">' +
  // Grounded stone channel bed carved into the cobblestones (no box/card frame!)
  '<ellipse cx="450" cy="75" rx="64" ry="18" fill="#6d482f30"/>' +
  '<ellipse cx="210" cy="248" rx="108" ry="26" fill="#6d482f2e"/>' +
  '<ellipse cx="690" cy="252" rx="96" ry="26" fill="#52463a30"/>' +
  // Stone channel grooves
  '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' +
  Object.values(pipes).map(d => pipe(d, '#8a6b4e', 26) + pipe(d, '#dfc296', 16)).join('') +
  (water.open ? flow('trunk') + flow(water.branch) : pipe(pipes[water.branch], '#b48d63', 5)) +
  '</g>' +
  // Wooden water gate paddle at junction
  '<g transform="translate(450 118)">' +
  '<circle r="16" fill="#9a643d" stroke="#5b3b28" stroke-width="4"/>' +
  (water.branch === 'garden'
   ? '<path d="M2 -11L15 0L2 11Z" fill="#ffd26d" stroke="#5b3b28" stroke-width="2.5"/>'
   : '<path d="M-2 -11L-15 0L-2 11Z" fill="#ffd26d" stroke="#5b3b28" stroke-width="2.5"/>') +
  '</g>' +
  // Wooden rainwater tank
  '<path d="M402 26h96v50c0 8-22 14-48 14s-48-6-48-14z" fill="#b4754d" stroke="#66402b" stroke-width="4.5"/>' +
  '<path d="M404 52c22 6 70 6 92 0" fill="none" stroke="#66402b" stroke-width="4"/>' +
  '<ellipse cx="450" cy="27" rx="48" ry="13" fill="' + (water.open ? '#6ecfd6' : '#85c4c7') + '" stroke="#66402b" stroke-width="4.5"/>' +
  // Flowerbed (left)
  '<path d="M122 212h176l-20 46H142Z" fill="#ba7b55" stroke="#6d432c" stroke-width="4.5"/>' +
  '<ellipse cx="210" cy="212" rx="88" ry="11" fill="' + (wetSoil ? '#6e4c36' : '#966c49') + '" stroke="#6d432c" stroke-width="3.5"/>' +
  [158, 192, 228, 260].map((x, i) =>
   '<path d="M' + x + ' 212v-30m0 22-12-10m12 6 12-12" fill="none" stroke="#4f7c46" stroke-width="5.5" stroke-linecap="round"/>' +
   '<circle cx="' + x + '" cy="' + (179 + (i % 2) * 7) + '" r="' + (bloomed ? 12 : 6.5) + '" fill="' + flowerColors[i] + '" stroke="#5d3b2d" stroke-width="2"/>' +
   (bloomed ? '<circle cx="' + x + '" cy="' + (179 + (i % 2) * 7) + '" r="4.5" fill="#fff3b5"/>' : '')
  ).join('') +
  // Wet droplets shimmer on flowerbed (visual clue!)
  (!water.restored
   ? '<circle cx="176" cy="222" r="4" fill="#7ad8de"/><circle cx="238" cy="219" r="3.5" fill="#7ad8de"/><circle cx="208" cy="225" r="3" fill="#b4eef2"/>'
   : '') +
  // Butterfly when flowers are blooming
  (bloomed
   ? '<g transform="translate(245 154)"><g class="plaza-butterfly"><ellipse cx="-6" cy="-3" rx="6" ry="4.5" transform="rotate(-18 -6 -3)" fill="#ff9eb8" stroke="#5b3b28" stroke-width="1.5"/><ellipse cx="6" cy="-3" rx="6" ry="4.5" transform="rotate(18 6 -3)" fill="#ff9eb8" stroke="#5b3b28" stroke-width="1.5"/><ellipse cx="-5" cy="3" rx="4.5" ry="3.5" fill="#ffe282" stroke="#5b3b28" stroke-width="1.4"/><ellipse cx="5" cy="3" rx="4.5" ry="3.5" fill="#ffe282" stroke="#5b3b28" stroke-width="1.4"/><rect x="-1.5" y="-5" width="3" height="10" rx="1.5" fill="#5b3b28"/></g></g>'
   : '') +
  // Stone Fountain (right)
  '<path d="M610 218q0 34 80 34t80-34l-20 26H630Z" fill="#b7b6ab" stroke="#6c6255" stroke-width="4.5"/>' +
  '<ellipse cx="690" cy="220" rx="80" ry="14" fill="' + (spraying ? '#7ad8de' : '#dcd3b3') + '" stroke="#6c6255" stroke-width="4.5"/>' +
  '<path d="M672 218v-28q0-18 18-18t18 18v28z" fill="#c6beaa" stroke="#6c6255" stroke-width="4"/>' +
  '<circle cx="690" cy="176" r="7" fill="#ffd06b" stroke="#6c6255" stroke-width="2.5"/>' +
  // Fountain spray + subtle rainbow mist when restored & flowing!
  (spraying
   ? '<path class="fountain-rainbow" d="M636 178q54-56 108 0" fill="none" stroke="#f5a67780" stroke-width="8"/>' +
     '<path class="fountain-rainbow" d="M643 181q47-46 94 0" fill="none" stroke="#ffe17c88" stroke-width="6"/>' +
     '<path class="fountain-spray" d="M690 174q-22-36-46 28m46-28q22-36 46 28m-46-28v-36" fill="none" stroke="#2ca0b4" stroke-width="7" stroke-linecap="round"/>'
   : '') +
  '</svg>'

 // Interactive ground targets for direct inspection of the flowerbed & fountain
 const inspectTargets =
  '<button type="button" class="plaza-spot" data-id="water-inspect-garden" style="--x:23%;--y:77%" aria-label="はなだんを しらべる">' +
  '<span class="spot-tag">' + (bloomed ? 'はなだん' : 'ぬれた はなだん') + '</span></button>' +
  '<button type="button" class="plaza-spot" data-id="water-inspect-fountain" style="--x:77%;--y:75%" aria-label="ふんすいを しらべる">' +
  '<span class="spot-tag">' + (spraying ? 'ふんすい' : 'しずかな ふんすい') + '</span></button>'

 const controls = !interactive ? '' :
  control('water-toggle', water.open ? 'とめる' : 'ひらく', 50, 17, water.open, tapIcon, 'valve-btn') +
  control('water-garden', 'はなだんへ', 33, 41, water.branch === 'garden', gateLeftIcon) +
  control('water-fountain', 'ふんすいへ', 67, 41, water.branch === 'fountain', gateRightIcon)

 return '<div class="waterworks" role="group" aria-label="ひろばの みずみち">' +
  painting + inspectTargets + controls + '</div>'
}
