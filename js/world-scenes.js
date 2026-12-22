// Unified 1200x800 core + full-bleed scenic overscan (-320..-120..1520..920)
// for Bakery, Square (Town Center / Waterworks / Tea Party), Port (Waterfront / Case 3), and Illustrated Map.
// Distinct architectural identity, closer camera, bigger expressive characters, and vibrant storybook life.
import {STAGE_WIDTH, STAGE_HEIGHT, registerAssets} from './stage.js'
import {art} from './art.js'
import {
 activeCase, parties, shapes, shapeNames, toppings, toppingNames,
 stops, stopNames
} from './events.js'
import {places, names, papers} from './story.js'

const INK = '#4d2f24'
const WOOD_DARK = '#7c482e'
const WOOD_MID = '#b26f43'
const WOOD_LIGHT = '#e3ae70'
const WOOD_TOP = '#f2ca8f'
const CREAM = '#fff7e0'
const GOLD = '#ffc84d'
const TEAL = '#26857f'
const CORAL = '#e06b4f'

function esc(v) {
 return String(v ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
}

function picSpan(id, mood = '') {
 return '<span class="pic ' + id + '" aria-hidden="true">' + art(id, mood) + '</span>'
}

function breadVisual(item) {
 const shape = typeof item === 'string' ? item : item.shape
 const topping = typeof item === 'string' ? '' : (item.topping === 'plain' ? '' : item.topping)
 return picSpan(shape, topping)
}

/* =========================================================================
   1. BAKERY BOUTIQUE ASSETS (Asymmetric Warm Hearth + Pastry Showcase + Shopfront)
   ========================================================================= */

function bakeryBackdropSvg() {
 // Bright harbor street visible through right-side arched bakery shopfront window (x:844..1100, y:142..332)
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-320 -120 1840 1040" width="1840" height="1040" aria-hidden="true">
  <defs>
   <linearGradient id="bk-sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#6ccbe3"/>
    <stop offset="100%" stop-color="#fff4ca"/>
   </linearGradient>
   <clipPath id="bk-shop-win">
    <path d="M848 332V210C848 134 1094 134 1094 210V332Z"/>
   </clipPath>
  </defs>
  <g clip-path="url(#bk-shop-win)">
   <rect x="840" y="130" width="262" height="206" fill="url(#bk-sky)"/>
   <circle cx="1042" cy="186" r="24" fill="#fff9cf" opacity="0.92"/>
   <g class="of-cloud" fill="#fffdf6" opacity="0.94">
    <path d="M876 204q8-14 24-12c6-16 28-14 32 0q12-4 16 12z"/>
   </g>
   <path d="M840 282Q920 246 1004 268T1106 258V336H840Z" fill="#7fc396"/>
   <!-- Sunny harbor village roofs outside bakery window -->
   <rect x="880" y="264" width="38" height="44" rx="3" fill="#fff2ce" stroke="#7d4a31" stroke-width="2"/>
   <polygon points="874,266 899,244 924,266" fill="#df6a4e" stroke="#7d4a31" stroke-width="2"/>
   <rect x="968" y="256" width="44" height="52" rx="3" fill="#ffe19e" stroke="#7d4a31" stroke-width="2"/>
   <polygon points="962,258 990,234 1018,258" fill="#3a929b" stroke="#7d4a31" stroke-width="2"/>
   <!-- Sunlit cobblestone street & flower box outside -->
   <rect x="840" y="302" width="262" height="34" fill="#e8cfa0"/>
  </g>
 </svg>`
}

function bakeryRoomShellSvg() {
 // Distinct L-shaped warm bakery boutique (NOT a copy of Office!):
 // Left: Domed brick hearth + firewood alcove + rising warm steam.
 // Center: Tiered glass pastry display + coral/cream scalloped bakery awning + hanging copper pans.
 // Right: Arched sunlit shopfront window + café flower box + extended bread-sack shelves in bleed!
 const floorCols = [
  'M-180 444 L-320 620', 'M-10 444 L-200 920', 'M140 444 L-40 920',
  'M280 444 L144 920', 'M420 444 L340 920', 'M560 444 L540 920',
  'M700 444 L740 920', 'M840 444 L944 920', 'M980 444 L1150 920',
  'M1120 444 L1360 920', 'M1260 444 L1520 790'
 ].map(d => `<path d="${d}"/>`).join('')
 const floorRows = [480, 524, 576, 638, 712, 800, 896]
  .map(y => `<line x1="-320" y1="${y}" x2="1520" y2="${y}"/>`).join('')

 // Colorful pastries & jars inside the center bakery wall showcase
 const pastryTop = [
  [412, 224, '#e59a4a'], [458, 224, '#d97856'], [504, 224, '#f0ba58'],
  [550, 224, '#e59a4a'], [596, 224, '#e88b9c'], [642, 224, '#f0ba58'], [688, 224, '#d97856']
 ].map(([x, y, c]) =>
  `<ellipse cx="${x}" cy="${y}" rx="18" ry="11" fill="${c}" stroke="#6c3f28" stroke-width="1.8"/>` +
  `<path d="M${x - 7} ${y - 4}l6 6M${x + 2} ${y - 5}l5 6" stroke="#fff4d2" stroke-width="2" opacity="0.75"/>`
 ).join('')

 const jamMid = ['#f2b857', '#e06c53', '#6cc0a8', '#f28fa3', '#f2b857', '#e06c53', '#6cc0a8'].map((c, i) => {
  const x = 400 + i * 47
  return `<rect x="${x}" y="274" width="28" height="36" rx="8" fill="${c}" stroke="#6c3f28" stroke-width="1.8"/>` +
   `<rect x="${x + 2}" y="268" width="24" height="8" rx="4" fill="#d99a58" stroke="#6c3f28" stroke-width="1.5"/>` +
   `<rect x="${x + 5}" y="286" width="18" height="12" rx="3" fill="#fff9e6" opacity="0.92"/>`
 }).join('')

 // Striped coral-and-cream bakery awning scallops across center-back display
 const awningScallops = Array.from({length: 10}, (_, i) => {
  const x = 382 + i * 36
  const fill = i % 2 === 0 ? '#e36b4f' : '#fff6de'
  return `<path d="M${x} 136h36v30q-18 16-36 0z" fill="${fill}" stroke="#7a3a28" stroke-width="2"/>`
 }).join('')

 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-320 -120 1840 1040" width="1840" height="1040" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
  <defs>
   <linearGradient id="bk-wall" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#fde4b8"/>
    <stop offset="100%" stop-color="#f2cc92"/>
   </linearGradient>
   <linearGradient id="bk-floor" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#f2d6a6"/>
    <stop offset="100%" stop-color="#dcaf78"/>
   </linearGradient>
   <pattern id="bk-pat" width="36" height="36" patternUnits="userSpaceOnUse">
    <circle cx="18" cy="18" r="3" fill="#fff9e6" opacity="0.45"/>
   </pattern>
   <clipPath id="bk-floor-clip">
    <polygon points="-320,620 84,444 1140,444 1520,620 1520,920 -320,920"/>
   </clipPath>
  </defs>

  <!-- Warm Timber Beam Ceiling & Bleed -->
  <rect x="-320" y="-120" width="1840" height="184" fill="#8b4d31"/>
  <path d="M-100 -120L-40 62M220 -120L270 62M560 -120L572 62M900 -120L876 62M1240 -120L1180 62" stroke="#663722" stroke-width="8" opacity="0.48"/>

  <!-- Extended Left Brick Bakery Wall (-320..84) -->
  <polygon points="-320,0 84,62 84,444 -320,620" fill="#d9946c"/>
  <polygon points="-320,468 84,334 84,444 -320,620" fill="#a8593a"/>
  <path d="M-320 468L84 334" stroke="#7d4029" stroke-width="9"/>
  <!-- Left Wing Hanging Wooden Bread Peel & Stacked Firewood (fills widescreen left!) -->
  <g transform="translate(-110 150)" stroke="${INK}" stroke-width="2.6">
   <rect x="34" y="14" width="12" height="156" rx="5" fill="${WOOD_LIGHT}"/>
   <path d="M12 162q28-14 56 0l-6 58q-22 10-44 0z" fill="${WOOD_TOP}"/>
   <!-- Cozy stacked logs below -->
   <circle cx="24" cy="306" r="18" fill="${WOOD_MID}"/><circle cx="24" cy="306" r="10" fill="${WOOD_TOP}" stroke="none"/>
   <circle cx="56" cy="306" r="18" fill="${WOOD_MID}"/><circle cx="56" cy="306" r="10" fill="${WOOD_TOP}" stroke="none"/>
   <circle cx="40" cy="278" r="18" fill="${WOOD_MID}"/><circle cx="40" cy="278" r="10" fill="${WOOD_TOP}" stroke="none"/>
  </g>

  <!-- Extended Right Bakery Wall (1140..1520) -->
  <polygon points="1140,62 1520,0 1520,620 1140,444" fill="#e6be86"/>
  <polygon points="1140,334 1520,468 1520,620 1140,444" fill="#b46342"/>
  <path d="M1140 334L1520 468" stroke="#7d4029" stroke-width="9"/>
  <!-- Right Wing Wicker Bread Basket Stack (fills widescreen right!) -->
  <g transform="translate(1182 320)" stroke="${INK}" stroke-width="2.5">
   <path d="M12 96h98l-14 64H26z" fill="#d99a54"/>
   <path d="M22 118h78M26 138h70" stroke="#8f582a" stroke-width="3"/>
   <ellipse cx="44" cy="88" rx="18" ry="26" transform="rotate(-14 44 88)" fill="#e8a44d"/>
   <ellipse cx="76" cy="86" rx="18" ry="28" transform="rotate(12 76 86)" fill="#df9342"/>
  </g>

  <!-- Main Back Wall with Arched Shopfront Window Cutout -->
  <path fill-rule="evenodd" d="M84 62H1140V444H84ZM848 332V210C848 134 1094 134 1094 210V332Z" fill="url(#bk-wall)"/>
  <path fill-rule="evenodd" d="M84 62H1140V336H84ZM848 332V210C848 134 1094 134 1094 210V332Z" fill="url(#bk-pat)"/>
  <!-- Terracotta Tile Wainscoting -->
  <rect x="84" y="336" width="1056" height="108" fill="#c06c47"/>
  <g stroke="#a05535" stroke-width="2" opacity="0.45">
   ${Array.from({length: 26}, (_, i) => `<line x1="${108 + i * 40}" y1="340" x2="${108 + i * 40}" y2="436"/>`).join('')}
  </g>
  <rect x="84" y="332" width="1056" height="9" fill="#8f5032"/>
  <rect x="84" y="434" width="1056" height="12" fill="#734029"/>
  <rect x="84" y="56" width="1056" height="12" fill="#8f5032"/>

  <!-- Full-Bleed Warm Terracotta-Cream Tile Floor -->
  <polygon points="-320,620 84,444 1140,444 1520,620 1520,920 -320,920" fill="url(#bk-floor)"/>
  <g clip-path="url(#bk-floor-clip)" stroke="#bf8b59" stroke-width="2.2" opacity="0.36" fill="none">
   ${floorCols}
   ${floorRows}
  </g>
  <polygon points="84,444 1140,444 1156,464 68,464" fill="#4f2d1b" opacity="0.16"/>

  <!-- Cheerful Woven Oval Bakery Mat -->
  <g transform="translate(598 712)">
   <ellipse cx="0" cy="4" rx="330" ry="48" fill="#5e371f" opacity="0.15"/>
   <ellipse cx="0" cy="0" rx="324" ry="44" fill="#fff5d8" stroke="#a6623d" stroke-width="3"/>
   <ellipse cx="0" cy="0" rx="298" ry="34" fill="none" stroke="${CORAL}" stroke-width="7" stroke-dasharray="16 10" opacity="0.78"/>
  </g>

  <!-- LEFT HERO STRUCTURE: Rounded Brick Wood-Fired Hearth Bay (x:74..352) -->
  <g>
   <path d="M88 450V204C88 94 340 94 340 204V450Z" fill="#b46346" stroke="${WOOD_DARK}" stroke-width="3.2"/>
   <!-- Chimney Crown -->
   <rect x="164" y="58" width="100" height="58" rx="6" fill="#9c5138" stroke="${WOOD_DARK}" stroke-width="2.6"/>
   <path d="M108 450V214C108 128 320 128 320 214V450Z" fill="#e6c89d" stroke="#854c35" stroke-width="2.6"/>
   <g stroke="#c29c70" stroke-width="2.2" opacity="0.58">
    <line x1="114" y1="214" x2="314" y2="214"/><line x1="110" y1="256" x2="318" y2="256"/>
    <line x1="110" y1="298" x2="318" y2="298"/><line x1="110" y1="340" x2="318" y2="340"/>
    <line x1="110" y1="382" x2="318" y2="382"/>
   </g>
   <!-- Animated Rising Warm Baking Steam Wisps -->
   <g class="bk-steam" fill="none" stroke="#fffaf0" stroke-width="4" opacity="0.65">
    <path d="M168 250q-12-18 0-36q12-18 0-36"/>
    <path d="M214 238q12-18 0-36q-12-18 0-36"/>
    <path d="M260 250q-10-16 0-32q10-16 0-32"/>
   </g>
   <!-- Thick Stone Hearth Ledge -->
   <polygon points="78,444 350,444 362,464 68,464" fill="#f4dfc0" stroke="${WOOD_DARK}" stroke-width="2.4"/>
   <rect x="68" y="464" width="294" height="16" rx="6" fill="#d1ac80" stroke="${WOOD_DARK}" stroke-width="2.4"/>
  </g>

  <!-- CENTER HERO STRUCTURE: Tiered Bakery Pantry & Striped Awning (x:382..742) -->
  <g>
   <rect x="386" y="160" width="352" height="218" rx="10" fill="${WOOD_MID}" stroke="${WOOD_DARK}" stroke-width="2.8"/>
   <rect x="398" y="172" width="328" height="194" rx="6" fill="#7d4e35"/>
   ${pastryTop}
   <polygon points="398,236 726,236 730,245 394,245" fill="${WOOD_TOP}"/>
   <rect x="394" y="245" width="336" height="10" fill="${WOOD_MID}" stroke="${WOOD_DARK}" stroke-width="1.6"/>
   ${jamMid}
   <polygon points="398,314 726,314 730,323 394,323" fill="${WOOD_TOP}"/>
   <rect x="394" y="323" width="336" height="10" fill="${WOOD_MID}" stroke="${WOOD_DARK}" stroke-width="1.6"/>
   <!-- Scalloped Bakery Awning Canopy -->
   ${awningScallops}
   <rect x="378" y="128" width="368" height="12" rx="6" fill="${WOOD_DARK}"/>
  </g>

  <!-- RIGHT HERO STRUCTURE: Sunlit Arched Shopfront Window & Hanging Copper Pans -->
  <g>
   <!-- Hanging Copper Pans on Rack above window/right wall -->
   <path d="M760 110h74" stroke="${WOOD_DARK}" stroke-width="5"/>
   <path d="M778 110v28" stroke="${INK}" stroke-width="4"/><circle cx="778" cy="154" r="18" fill="#e08d4d" stroke="${INK}" stroke-width="2.4"/><circle cx="778" cy="154" r="11" fill="#f3b070" stroke="none"/>
   <path d="M816 110v22" stroke="${INK}" stroke-width="4"/><circle cx="816" cy="146" r="14" fill="#d97f42" stroke="${INK}" stroke-width="2.4"/>
   <!-- Arched Window Molding -->
   <path fill-rule="evenodd" d="M834 342V206C834 118 1108 118 1108 206V342H834ZM848 332V210C848 134 1094 134 1094 210V332Z" fill="${WOOD_DARK}" stroke="${INK}" stroke-width="2.4"/>
   <path d="M971 146V332M848 238H1094" stroke="${CREAM}" stroke-width="8"/>
   <!-- Soft Sun Glare -->
   <path d="M862 190l60-36v30l-60 44z" fill="#ffffff" opacity="0.25"/>
   <!-- Shopfront Window Sill & Cheerful Flower Box -->
   <polygon points="824,332 1118,332 1126,350 816,350" fill="${WOOD_TOP}" stroke="${WOOD_DARK}" stroke-width="2.4"/>
   <rect x="816" y="350" width="310" height="14" rx="5" fill="${WOOD_MID}" stroke="${WOOD_DARK}" stroke-width="2.2"/>
   <!-- Hanging Bakery Sign Emblem inside window -->
   <circle cx="1046" cy="284" r="24" fill="#fff7de" stroke="${WOOD_DARK}" stroke-width="2.6"/>
   <path d="M1046 271l3.6 7.4 8 1.2-5.8 5.6 1.4 8-7.2-3.8-7.2 3.8 1.4-8-5.8-5.6 8-1.2z" fill="${GOLD}" stroke="${INK}" stroke-width="1.6"/>
  </g>
 </svg>`
}

function bakeryOvenObliqueSvg(variant = '') {
 const hot = variant === 'hot'
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 214 188" width="214" height="188" aria-hidden="true" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">
  ${hot ? '<ellipse cx="107" cy="108" rx="98" ry="74" fill="#ffd25a" opacity="0.34" stroke="none"/>' : ''}
  <!-- Domed cast-iron & teal storybook bakery oven -->
  <polygon points="24,34 46,14 168,14 190,34" fill="#46a39e"/>
  <rect x="22" y="32" width="170" height="136" rx="18" fill="#2b7e7c"/>
  <rect x="36" y="42" width="142" height="24" rx="8" fill="${CREAM}"/>
  <circle cx="58" cy="54" r="8" fill="${hot ? '#f0633e' : '#e69b50'}"/>
  <circle cx="156" cy="54" r="8" fill="${hot ? '#f0633e' : '#e69b50'}"/>
  <rect x="82" y="48" width="50" height="12" rx="6" fill="#7d4a31" stroke="none"/>
  <rect x="38" y="74" width="138" height="82" rx="14" fill="${hot ? '#753415' : '#4a2b1c'}"/>
  <rect x="46" y="82" width="122" height="66" rx="10" fill="${hot ? '#f0903c' : '#8f502e'}" stroke="none"/>
  <path d="M68 134q0-28 39-28t39 28z" fill="#f0ae4e"/>
  <path d="M86 112l7 12M106 110l7 14M126 112l6 12" stroke="#7c4727" stroke-width="3"/>
  <rect x="64" y="72" width="86" height="8" rx="4" fill="${GOLD}"/>
  <rect x="34" y="166" width="22" height="12" rx="4" fill="${WOOD_DARK}"/>
  <rect x="158" y="166" width="22" height="12" rx="4" fill="${WOOD_DARK}"/>
 </svg>`
}

function bakeryCounterOccluderSvg() {
 // Rounded, inviting oak & gingham bakery boutique counter (780x208) with front pastry display window!
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 208" width="780" height="208" aria-hidden="true" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">
  <defs>
   <linearGradient id="bk-cnt-top" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#f9dca6"/>
    <stop offset="100%" stop-color="#e8b776"/>
   </linearGradient>
   <linearGradient id="bk-cnt-front" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#c6814e"/>
    <stop offset="100%" stop-color="#9e5e36"/>
   </linearGradient>
  </defs>
  <ellipse cx="390" cy="190" rx="368" ry="16" fill="#462818" opacity="0.24" stroke="none"/>
  <rect x="18" y="88" width="744" height="96" rx="12" fill="url(#bk-cnt-front)"/>
  <!-- Left glass pastry display bay built into counter front -->
  <rect x="44" y="104" width="222" height="62" rx="10" fill="#e4f4f2" stroke="${WOOD_DARK}" stroke-width="2.4"/>
  <ellipse cx="94" cy="144" rx="22" ry="13" fill="#e8a44c"/><ellipse cx="154" cy="142" rx="24" ry="14" fill="#df8c42"/><ellipse cx="216" cy="144" rx="22" ry="13" fill="#f0b858"/>
  <path d="M58 112l38 44M92 112l24 28" stroke="#ffffff" stroke-width="4" opacity="0.65"/>
  <!-- Center gingham cloth crest panel -->
  <rect x="292" y="104" width="196" height="62" rx="10" fill="#d9945d" stroke="${WOOD_DARK}" stroke-width="2.2"/>
  <circle cx="390" cy="135" r="22" fill="${CREAM}" stroke="${WOOD_DARK}" stroke-width="2.2"/>
  <path d="M390 148v-26m0 16l-8-7m8 2l8-7m-8 0l-7-6m7 1l7-6" stroke="#d48935" stroke-width="2.8" fill="none"/>
  <!-- Right warm wood panel -->
  <rect x="514" y="104" width="222" height="62" rx="10" fill="#d9945d" stroke="${WOOD_DARK}" stroke-width="2.2"/>
  <rect x="26" y="176" width="728" height="12" rx="4" fill="${WOOD_DARK}"/>
  <!-- 3/4 Oblique Rounded Tabletop (y=4..84) -->
  <polygon points="52,4 728,4 770,84 10,84" fill="url(#bk-cnt-top)"/>
  <g stroke="#c4874b" stroke-width="2" opacity="0.38" fill="none">
   <path d="M84 22Q260 16 460 24T706 20"/>
   <path d="M52 52Q280 58 500 48T734 54"/>
  </g>
  <rect x="10" y="82" width="760" height="14" rx="6" fill="${WOOD_MID}"/>
  <line x1="18" y1="85" x2="762" y2="85" stroke="#fff1ca" stroke-width="2.4" opacity="0.75"/>
 </svg>`
}

/* =========================================================================
   2. SQUARE (BUSTLING HARBOR TOWN CENTER) ASSETS
   ========================================================================= */

function squareBackdropSvg() {
 const stones = [
  [180, 412], [330, 404], [490, 414], [660, 406], [830, 412], [990, 404],
  [120, 496], [290, 504], [500, 494], [710, 502], [900, 496], [1070, 504],
  [80, 600], [260, 612], [490, 598], [740, 610], [950, 602], [1110, 614],
  [150, 720], [400, 734], [620, 726], [850, 736], [1050, 722]
 ].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="32" ry="9" fill="#e2c28d" opacity="0.58"/>`).join('')

 const buntingColors = ['#ef6c52', '#ffcb4d', '#3db3a8', '#f58ea8', '#ffcb4d', '#3db3a8', '#ef6c52', '#f58ea8', '#ffcb4d']
 const bunting = buntingColors.map((c, i) => {
  const x = 44 + i * 124
  const y = 70 + Math.sin((i + 0.5) * 0.38) * 38
  return `<polygon points="${x},${y} ${x + 58},${y + 5} ${x + 28},${y + 44}" fill="${c}" stroke="${INK}" stroke-width="2"/>`
 }).join('')

 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-320 -120 1840 1040" width="1840" height="1040" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
  <defs>
   <linearGradient id="sq-sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#66c8e3"/>
    <stop offset="100%" stop-color="#fff3c6"/>
   </linearGradient>
   <linearGradient id="sq-sea" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#369eb3"/>
    <stop offset="100%" stop-color="#7ce0d5"/>
   </linearGradient>
   <linearGradient id="sq-stone" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#f5e6c2"/>
    <stop offset="55%" stop-color="#ebd2a1"/>
    <stop offset="100%" stop-color="#d7b37e"/>
   </linearGradient>
  </defs>

  <!-- Bright Coastal Sky & Bleed -->
  <rect x="-320" y="-120" width="1840" height="360" fill="url(#sq-sky)"/>
  <circle cx="965" cy="88" r="46" fill="#fff9cf" opacity="0.92"/>
  <g class="of-cloud" fill="#fffdf6" opacity="0.95">
   <path d="M190 98q16-28 46-22c14-28 56-26 62 0q26-6 32 22z"/>
   <path d="M670 84q14-24 40-18c12-24 48-22 54 0q22-5 26 18z"/>
   <path d="M-160 112q14-24 40-18c12-24 48-22 54 0q22-5 26 18z"/>
   <path d="M1240 106q14-24 40-18c12-24 48-22 54 0q22-5 26 18z"/>
  </g>

  <!-- Lush Green Coastal Hills & Sparkling Harbor Bay -->
  <path d="M-320 236Q80 162 360 208T820 198T1520 226V268H-320Z" fill="#7dc293"/>
  <rect x="-320" y="232" width="1840" height="104" fill="url(#sq-sea)"/>
  <g class="of-wave" stroke="#fffef0" stroke-width="3.2" opacity="0.68">
   <path d="M360 264h58M560 278h72M760 262h54M460 298h66M680 302h56"/>
  </g>
  <!-- Tiny distant harbor sailboat (nested so CSS wave animation keeps sea position) -->
  <g transform="translate(612 292)"><g class="of-wave">
   <path d="M-16 0h32l-5 7h-22z" fill="#854b2f"/>
   <path d="M0 0v-24l16 21H0z" fill="#fffaf0"/>
   <path d="M-2-19l-11 16h11z" fill="#ffd970"/>
  </g></g>

  <!-- Wrap-around Storybook Townscape (Left & Right Buildings + Bleed!) -->
  <g stroke="#694533" stroke-width="2.4">
   <!-- Far-left bleed town house -->
   <rect x="-260" y="186" width="160" height="172" rx="8" fill="#ffe7b2"/>
   <polygon points="-274,190 -180,124 -86,190" fill="#41949c"/>
   <!-- Left plaza terrace houses with striped café awnings & flower boxes -->
   <rect x="-92" y="176" width="144" height="180" rx="8" fill="#fff5d6"/>
   <polygon points="-104,180 -20,120 64,180" fill="#e0674b"/>
   <rect x="44" y="198" width="136" height="156" rx="8" fill="#ffe8b8"/>
   <polygon points="34,200 112,142 190,200" fill="#e0674b"/>
   <rect x="70" y="234" width="32" height="38" rx="6" fill="#8bd6de"/>
   <rect x="120" y="234" width="32" height="38" rx="6" fill="#8bd6de"/>
   <!-- Striped café awning on left cottage -->
   <path d="M54 282h116l8 22H46z" fill="#e36b4f"/>
   <path d="M74 282h20l2 22H72zM114 282h20l2 22h-24z" fill="#fff7df" stroke="none"/>
   <!-- Mid-left storybook clock-tower gable -->
   <rect x="176" y="174" width="102" height="174" rx="8" fill="#fff6da"/>
   <polygon points="168,178 227,124 286,178" fill="#3b949c"/>
   <circle cx="227" cy="212" r="22" fill="#fffdf4" stroke="${WOOD_DARK}" stroke-width="3"/>
   <path d="M227 212v-12m0 12l9 5" stroke="${INK}" stroke-width="2.8"/>

   <!-- Right plaza terrace houses -->
   <rect x="936" y="196" width="122" height="154" rx="8" fill="#ffebc0"/>
   <polygon points="926,198 997,144 1068,198" fill="#f09a42"/>
   <rect x="966" y="234" width="32" height="36" rx="6" fill="#8bd6de"/>
   <path d="M948 282h96l6 20H942z" fill="#3a9694"/>
   <path d="M968 282h18l2 20h-22zM1004 282h18l2 20h-22z" fill="#fff7df" stroke="none"/>
   <rect x="1054" y="176" width="144" height="180" rx="8" fill="#fff5d6"/>
   <polygon points="1042,180 1126,120 1210,180" fill="#e0674b"/>
   <rect x="1088" y="220" width="34" height="40" rx="6" fill="#8bd6de"/>
   <rect x="1138" y="220" width="34" height="40" rx="6" fill="#8bd6de"/>
   <!-- Far-right bleed town house -->
   <rect x="1194" y="192" width="180" height="168" rx="8" fill="#ffe6b2"/>
   <polygon points="1182,196 1284,132 1386,196" fill="#41949c"/>
  </g>

  <!-- Plump Rounded Trees & Vintage Harbor Lamppost -->
  <g stroke="#446b3e" stroke-width="2.4">
   <rect x="292" y="274" width="22" height="72" rx="4" fill="${WOOD_MID}"/>
   <circle cx="303" cy="242" r="48" fill="#6ac06c"/><circle cx="336" cy="258" r="34" fill="#58ad5b"/><circle cx="272" cy="260" r="32" fill="#7cd078"/>
   <rect x="892" y="274" width="22" height="72" rx="4" fill="${WOOD_MID}"/>
   <circle cx="903" cy="242" r="48" fill="#6ac06c"/><circle cx="870" cy="258" r="34" fill="#58ad5b"/><circle cx="934" cy="260" r="32" fill="#7cd078"/>
  </g>
  <!-- Vintage Warm Harbor Lamppost -->
  <g transform="translate(838 228)" stroke="${INK}" stroke-width="2.2">
   <rect x="12" y="24" width="8" height="106" rx="3" fill="#435b5e"/>
   <path d="M6 126h20v8H6z" fill="#435b5e"/>
   <path d="M4 26h24l-4 22H8z" fill="#ffe484"/>
   <polygon points="2,26 16,12 30,26" fill="#435b5e"/>
  </g>

  <!-- Low Harbor Balustrade Wall -->
  <rect x="-320" y="324" width="1840" height="28" fill="#dfca9f" stroke="#856b4d" stroke-width="2.2"/>
  <rect x="-320" y="316" width="1840" height="10" fill="#f7ebd0" stroke="#856b4d" stroke-width="2"/>

  <!-- Wide Sunlit Cobblestone Plaza Ground (+ Bottom/Side Bleed) -->
  <rect x="-320" y="348" width="1840" height="572" fill="url(#sq-stone)"/>
  <!-- Warm Terracotta & Cream Mosaic Plaza Ring -->
  <ellipse cx="600" cy="574" rx="476" ry="172" fill="#f7ebd2" opacity="0.52" stroke="#d49e6a" stroke-width="6"/>
  <ellipse cx="600" cy="574" rx="368" ry="126" fill="none" stroke="#c79e65" stroke-width="4" stroke-dasharray="18 12" opacity="0.55"/>
  ${stones}

  <!-- Festive Swaying Bunting Flags -->
  <g class="sq-bunting">
   <path d="M-40 62Q600 156 1240 62" fill="none" stroke="${WOOD_DARK}" stroke-width="3.5"/>
   ${bunting}
  </g>
 </svg>`
}

function squareFountainAliveSvg() {
 // Vibrant working town centerpiece fountain visible in Phase 0-3 (so Phase 4 going dry has dramatic contrast!)
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 190" width="240" height="190" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
  <ellipse cx="120" cy="158" rx="108" ry="24" fill="#524030" opacity="0.24"/>
  <path d="M20 124q0 44 100 44t100-44l-22 32H42Z" fill="#c7c4b4" stroke="#6c6255" stroke-width="4"/>
  <ellipse cx="120" cy="126" rx="100" ry="19" fill="#6fdce2" stroke="#6c6255" stroke-width="4"/>
  <path d="M98 124v-36q0-22 22-22t22 22v36z" fill="#d6ceb8" stroke="#6c6255" stroke-width="3.8"/>
  <circle cx="120" cy="70" r="9" fill="${GOLD}" stroke="#6c6255" stroke-width="2.5"/>
  <path class="fountain-spray" d="M120 68q-28-44-58 34m58-34q28-44 58 34m-58-34v-40" fill="none" stroke="#28a5ba" stroke-width="7.5"/>
  <path class="fountain-spray" d="M120 68q-18-32-38 24m38-24q18-32 38 24" fill="none" stroke="#b8f4f7" stroke-width="3.5"/>
  <g class="fountain-spray" fill="#e6fcff" stroke="#28a5ba" stroke-width="1.6">
   <circle cx="96" cy="36" r="4"/>
   <circle cx="144" cy="38" r="3.8"/>
   <circle cx="120" cy="20" r="4.5"/>
   <ellipse cx="64" cy="118" rx="12" ry="3.5" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="0.85"/>
   <ellipse cx="176" cy="118" rx="12" ry="3.5" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="0.85"/>
  </g>
 </svg>`
}

function squareWaterworksSvg(variant = '') {
 const [openS, branch, wateredS, restoredS] = variant.split('|')
 const open = openS === '1'
 const watered = wateredS === '1'
 const restored = restoredS === '1'
 const spraying = open && branch === 'fountain'
 const bloomed = watered || restored
 const wetSoil = watered || (open && branch === 'garden')
 const flowerColors = bloomed ? ['#f47b60', '#ffd24d', '#f78fb0', '#ffa050'] : ['#9ec07b', '#88a86b', '#a4c47d', '#90b072']

 const pipes = {
  trunk: 'M600 478 V546',
  garden: 'M600 546 H282 V626',
  fountain: 'M600 546 H918 V626'
 }
 const pipePath = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}"/>`
 const flowPath = key => `<path class="water-flow" d="${pipes[key]}"/>`

 const flowers = [218, 260, 304, 346].map((x, i) =>
  `<path d="M${x} 640v-38m0 28-14-12m14 8 14-14" fill="none" stroke="#458540" stroke-width="6.5" stroke-linecap="round"/>` +
  `<circle cx="${x}" cy="${598 + (i % 2) * 8}" r="${bloomed ? 16 : 8.5}" fill="${flowerColors[i]}" stroke="#5d3b2d" stroke-width="2.4"/>` +
  (bloomed ? `<circle cx="${x}" cy="${598 + (i % 2) * 8}" r="6" fill="#fff6bd"/>` : '')
 ).join('')

 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
  <ellipse cx="600" cy="488" rx="86" ry="20" fill="#5e3c24" opacity="0.22"/>
  <ellipse cx="282" cy="702" rx="138" ry="26" fill="#5e3c24" opacity="0.22"/>
  <ellipse cx="918" cy="702" rx="130" ry="26" fill="#52463a" opacity="0.24"/>

  <g fill="none">
   ${Object.values(pipes).map(d => pipePath(d, '#8a6b4e', 36) + pipePath(d, '#e8d0a4', 24)).join('')}
   ${open ? flowPath('trunk') + flowPath(branch) : pipePath(pipes[branch], '#b48d63', 8)}
  </g>

  <g transform="translate(600 546)">
   <circle r="24" fill="#9a643d" stroke="#5b3b28" stroke-width="4.5"/>
   ${branch === 'garden'
    ? '<path d="M3 -15L20 0L3 15Z" fill="#ffd26d" stroke="#5b3b28" stroke-width="2.5"/>'
    : '<path d="M-3 -15L-20 0L-3 15Z" fill="#ffd26d" stroke="#5b3b28" stroke-width="2.5"/>'}
  </g>

  <path d="M538 422h124v60c0 10-28 17-62 17s-62-7-62-17z" fill="#ba794e" stroke="#66402b" stroke-width="4.5"/>
  <path d="M540 452c28 8 92 8 120 0" fill="none" stroke="#66402b" stroke-width="4.5"/>
  <ellipse cx="600" cy="423" rx="62" ry="15" fill="${open ? '#66d6de' : '#8ac6c9'}" stroke="#66402b" stroke-width="4.5"/>

  <path d="M170 640h224l-24 56H194Z" fill="#c48157" stroke="#6d432c" stroke-width="4.5"/>
  <ellipse cx="282" cy="640" rx="112" ry="15" fill="${wetSoil ? '#6e4c36' : '#966c49'}" stroke="#6d432c" stroke-width="3.8"/>
  ${flowers}
  ${!restored
   ? '<circle cx="236" cy="654" r="5.5" fill="#78e0e6"/><circle cx="320" cy="650" r="5" fill="#78e0e6"/><circle cx="280" cy="658" r="4.5" fill="#c0f6fa"/>'
   : ''}
  ${bloomed
   ? '<g transform="translate(332 558)"><g class="plaza-butterfly"><ellipse cx="-9" cy="-4" rx="9" ry="7" transform="rotate(-18 -9 -4)" fill="#ff9eb8" stroke="#5b3b28" stroke-width="1.8"/><ellipse cx="9" cy="-4" rx="9" ry="7" transform="rotate(18 9 -4)" fill="#ff9eb8" stroke="#5b3b28" stroke-width="1.8"/><ellipse cx="-7" cy="5" rx="6" ry="5" fill="#ffe282" stroke="#5b3b28" stroke-width="1.6"/><ellipse cx="7" cy="5" rx="6" ry="5" fill="#ffe282" stroke="#5b3b28" stroke-width="1.6"/><rect x="-2" y="-8" width="4" height="16" rx="2" fill="#5b3b28"/></g></g>'
   : ''}

  <path d="M810 644q0 48 108 48t108-48l-24 38H834Z" fill="#bfbeb2" stroke="#6c6255" stroke-width="4.5"/>
  <ellipse cx="918" cy="646" rx="108" ry="19" fill="${spraying ? '#6fe0e6' : '#dfd6b8'}" stroke="#6c6255" stroke-width="4.5"/>
  <path d="M895 644v-36q0-23 23-23t23 23v36z" fill="#cfc6b0" stroke="#6c6255" stroke-width="4"/>
  <circle cx="918" cy="588" r="9.5" fill="${GOLD}" stroke="#6c6255" stroke-width="2.6"/>
  ${spraying
   ? '<path class="fountain-rainbow" d="M846 590q72-76 144 0" fill="none" stroke="#f79e6e90" stroke-width="11"/>' +
     '<path class="fountain-rainbow" d="M856 594q62-62 124 0" fill="none" stroke="#ffe17098" stroke-width="8"/>' +
     '<path class="fountain-spray" d="M918 586q-30-46-60 36m60-36q30-46 60 36m-60-36v-46" fill="none" stroke="#22a5ba" stroke-width="9" stroke-linecap="round"/>'
   : ''}
 </svg>`
}

function squarePicnicClothSvg() {
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1020 330" width="1020" height="330" aria-hidden="true">
  <defs>
   <pattern id="sq-gingham" width="48" height="48" patternUnits="userSpaceOnUse">
    <rect width="48" height="48" fill="#fff7dd"/>
    <rect width="24" height="48" fill="#f9be8c" opacity="0.56"/>
    <rect width="48" height="24" fill="#f9be8c" opacity="0.56"/>
   </pattern>
  </defs>
  <polygon points="86,24 934,24 1006,322 14,322" fill="#4f2d1b" opacity="0.22"/>
  <polygon points="90,14 930,14 996,310 24,310" fill="url(#sq-gingham)" stroke="#a65636" stroke-width="5.5" stroke-linejoin="round"/>
  <polygon points="108,28 912,28 972,296 48,296" fill="none" stroke="#e37652" stroke-width="3.5" stroke-dasharray="14 10"/>
 </svg>`
}

/* =========================================================================
   3. PORT (BUSTLING WATERFRONT COVE + BOATHOUSE + TIMBER WHARF) ASSETS
   ========================================================================= */

function portBackdropSvg() {
 // Balanced waterfront camera: compact sunlit sky (y:-120..176), lively harbor cove (y:176..412),
 // and spacious bustling timber foreground wharf (y:412..920) where bags & Lulu have generous breathing room!
 const plankLines = [
  'M-180 412 L-320 610', 'M-20 412 L-210 920', 'M120 412 L-30 920',
  'M270 412 L150 920', 'M420 412 L352 920', 'M580 412 L568 920',
  'M740 412 L788 920', 'M900 412 L1008 920', 'M1060 412 L1220 920',
  'M1220 412 L1450 920'
 ].map(d => `<path d="${d}"/>`).join('')

 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-320 -120 1840 1040" width="1840" height="1040" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
  <defs>
   <linearGradient id="pt-sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#60c5e0"/>
    <stop offset="100%" stop-color="#fff2c4"/>
   </linearGradient>
   <linearGradient id="pt-sea" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#2a94ab"/>
    <stop offset="52%" stop-color="#48b8c7"/>
    <stop offset="100%" stop-color="#78dcd6"/>
   </linearGradient>
   <linearGradient id="pt-wharf" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#e6b278"/>
    <stop offset="55%" stop-color="#d89d61"/>
    <stop offset="100%" stop-color="#be7d48"/>
   </linearGradient>
  </defs>

  <!-- Compact Bright Sky -->
  <rect x="-320" y="-120" width="1840" height="304" fill="url(#pt-sky)"/>
  <circle cx="964" cy="64" r="42" fill="#fff9cf" opacity="0.92"/>
  <g class="of-cloud" fill="#fffdf6" opacity="0.95">
   <path d="M220 76q14-26 42-20c12-26 52-24 58 0q24-6 30 20z"/>
   <path d="M680 86q12-20 34-15c10-20 40-18 46 0q18-4 22 15z"/>
   <path d="M1160 76q14-22 38-16c12-22 44-20 50 0q20-5 24 16z"/>
  </g>

  <!-- Green Coastal Headland, Far Harbor Cottages & Red-White Lighthouse (shifted clear of top-left HUD!) -->
  <path d="M-320 176Q120 104 380 148T800 152T1520 142V194H-320Z" fill="#7fc396"/>
  <path d="M-320 182Q180 132 430 166T900 164T1520 160V200H-320Z" fill="#5ea980"/>
  <!-- Tiny distant harbor cottages along the opposite bay shore -->
  <g stroke="#6b4634" stroke-width="1.8">
   <rect x="668" y="138" width="28" height="24" rx="2" fill="#fff4d2"/>
   <polygon points="664,140 682,124 700,140" fill="#e0664a"/>
   <rect x="704" y="142" width="24" height="20" rx="2" fill="#ffe2a0"/>
   <polygon points="701,143 716,130 731,143" fill="#3a949a"/>
   <rect x="738" y="136" width="30" height="26" rx="2" fill="#fff4d2"/>
   <polygon points="734,138 753,121 772,138" fill="#f09b42"/>
   <rect x="776" y="144" width="24" height="18" rx="2" fill="#ffebc2"/>
   <polygon points="773,145 788,133 803,145" fill="#e0664a"/>
  </g>
  <!-- Red-White Harbor Lighthouse on Headland Point (x=344, fully visible in open sky!) -->
  <g transform="translate(332 44)" stroke="${INK}" stroke-width="2.4">
   <path d="M18 122L30 28h22l12 94z" fill="#fff9e6"/>
   <polygon points="24,74 58,74 61,94 21,94" fill="#e05e42" stroke="none"/>
   <polygon points="27,42 55,42 56,58 26,58" fill="#e05e42" stroke="none"/>
   <rect x="25" y="16" width="32" height="14" rx="3" fill="#ffdf6b"/>
   <polygon points="20,18 41,0 62,18" fill="#e05e42"/>
  </g>

  <!-- Compact, Lively Layered Harbor Cove Sea (y:176..418) -->
  <rect x="-320" y="176" width="1840" height="244" fill="url(#pt-sea)"/>
  <!-- Cozy rocky breakwater jetty reaching from lighthouse shore -->
  <path d="M270 182q44-16 112-8t76 14H260z" fill="#c7b699" stroke="#7a6852" stroke-width="2.2"/>
  <g class="of-wave" stroke="#fffef0" stroke-width="3.6" opacity="0.64">
   <path d="M190 226h66M470 218h76M780 232h68M1040 214h62"/>
   <path d="M250 292h74M650 282h78M880 288h64M180 356h72M470 364h78M770 354h66"/>
  </g>
  <!-- Distant little harbor sailboat on the right bay horizon (nested so it never flies!) -->
  <g transform="translate(838 242)"><g class="of-wave">
   <path d="M-16 0h32l-5 7h-22z" fill="#82492f" stroke="${INK}" stroke-width="1.6"/>
   <path d="M0 0v-23l15 20H0z" fill="#fffaf0" stroke="${INK}" stroke-width="1.6"/>
   <path d="M-2-18l-10 15h10z" fill="#ffd96e" stroke="${INK}" stroke-width="1.6"/>
  </g></g>

  <!-- LEFT WING HARBOR BOATHOUSE / WAREHOUSE (grounded cleanly on y=412 quay) -->
  <g transform="translate(-226 118)" stroke="${INK}" stroke-width="2.8">
   <rect x="44" y="106" width="290" height="196" rx="8" fill="#fff2d2"/>
   <polygon points="24,112 189,36 354,112" fill="#e0664a"/>
   <path d="M196 154h142l12 30H184z" fill="#329492"/>
   <path d="M222 154h24l4 30h-28zM274 154h24l4 30h-28z" fill="#fff7df" stroke="none"/>
   <rect x="218" y="192" width="84" height="108" rx="6" fill="${WOOD_MID}"/>
   <circle cx="122" cy="184" r="32" fill="#7fd6de" stroke="${WOOD_DARK}" stroke-width="6"/>
   <circle cx="316" cy="236" r="24" fill="#fffaf0" stroke="#e05a40" stroke-width="10"/>
   <circle cx="316" cy="236" r="24" fill="none" stroke="${INK}" stroke-width="2"/>
   <rect x="288" y="254" width="44" height="54" rx="10" fill="${WOOD_LIGHT}"/>
   <line x1="288" y1="272" x2="332" y2="272" stroke="${WOOD_DARK}" stroke-width="4"/>
   <line x1="288" y1="290" x2="332" y2="290" stroke="${WOOD_DARK}" stroke-width="4"/>
  </g>

  <!-- RIGHT LANDING PIER (Pipi's Pier in Case 3, scenic pier always, grounded into harbor cove) -->
  <g stroke="${WOOD_DARK}" stroke-width="2.6">
   <rect x="962" y="362" width="18" height="58" fill="#6b3e28"/>
   <rect x="1056" y="362" width="18" height="58" fill="#6b3e28"/>
   <rect x="1150" y="362" width="18" height="58" fill="#6b3e28"/>
   <rect x="1250" y="362" width="18" height="58" fill="#6b3e28"/>
   <polygon points="932,352 1520,318 1520,378 932,378" fill="${WOOD_LIGHT}"/>
   <rect x="932" y="372" width="588" height="14" fill="${WOOD_MID}"/>
   <rect x="1130" y="256" width="10" height="100" rx="3" fill="#5e3c29"/>
   <path d="M1114 262h42" stroke="#5e3c29" stroke-width="5"/>
   <rect x="1116" y="268" width="18" height="22" rx="5" fill="#ffe580"/>
  </g>

  <!-- SPACIOUS FOREGROUND TIMBER WHARF (y:412..920 + full side bleed!) -->
  <rect x="-320" y="412" width="1840" height="508" fill="url(#pt-wharf)"/>
  <g stroke="#945b33" stroke-width="2.5" opacity="0.40" fill="none">
   ${plankLines}
   <line x1="-320" y1="472" x2="1520" y2="472"/>
   <line x1="-320" y1="544" x2="1520" y2="544"/>
   <line x1="-320" y1="628" x2="1520" y2="628"/>
   <line x1="-320" y1="724" x2="1520" y2="724"/>
   <line x1="-320" y1="826" x2="1520" y2="826"/>
  </g>
  <rect x="-320" y="406" width="1840" height="22" fill="${WOOD_MID}" stroke="${WOOD_DARK}" stroke-width="2.8"/>
  <line x1="-320" y1="410" x2="1520" y2="410" stroke="#fff0c6" stroke-width="2.4" opacity="0.68"/>

  <!-- Warm Timber Cargo Runner / Deck Accent Band under the Bags -->
  <rect x="98" y="540" width="710" height="114" rx="22" fill="#f5d59c" opacity="0.28" stroke="#a6683a" stroke-width="2.5" stroke-dasharray="12 10"/>

  <!-- Heavy Mooring Bollards, Coiled Rope & Side Crates -->
  <g stroke="${INK}" stroke-width="2.4">
   <rect x="52" y="378" width="30" height="50" rx="6" fill="#664330"/>
   <ellipse cx="67" cy="378" rx="18" ry="8" fill="#825a44"/>
   <ellipse cx="106" cy="450" rx="34" ry="14" fill="#ebd094" stroke="#8a5e32" stroke-width="3.2"/>
   <ellipse cx="106" cy="448" rx="20" ry="8" fill="none" stroke="#9e6d3b" stroke-width="2.6"/>
   <rect x="822" y="380" width="28" height="46" rx="6" fill="#664330"/>
   <ellipse cx="836" cy="380" rx="17" ry="7.5" fill="#825a44"/>
   <!-- Left & Right Wing Stacked Harbor Crates (in bleed) -->
   <rect x="-112" y="516" width="92" height="84" rx="8" fill="#d99a54"/>
   <path d="M-102 526l72 64M-30 526l-72 64" stroke="#945b33" stroke-width="3"/>
   <rect x="1186" y="514" width="96" height="86" rx="8" fill="#d99a54"/>
   <path d="M1196 524l76 66M1272 524l-76 66" stroke="#945b33" stroke-width="3"/>
  </g>
 </svg>`
}

function portCargoRoutesSvg() {
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" aria-hidden="true">
  <path d="M286 386 Q444 236 600 248 Q764 236 932 364" fill="none" stroke="#fff9d9e0" stroke-width="10" stroke-dasharray="14 16" stroke-linecap="round"/>
  <path d="M352 390 L526 392 M696 392 L870 368" fill="none" stroke="#f7b69499" stroke-width="5.5" stroke-dasharray="6 10" stroke-linecap="round"/>
 </svg>`
}

function portGullsSvg() {
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 76" width="150" height="76" aria-hidden="true" fill="none" stroke="#fffdf6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 48q15-18 28-4q13-14 28 4"/>
  <path d="M60 26q13-16 24-3q11-12 24 3"/>
  <path d="M96 50q11-13 20-2q9-11 20 2"/>
 </svg>`
}

/* =========================================================================
   4. ILLUSTRATED COASTAL HARBOR MAP ASSET (Full-Bleed Vibrant Storybook Island)
   ========================================================================= */

function mapBackdropSvg() {
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-320 -120 1840 1040" width="1840" height="1040" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
  <defs>
   <linearGradient id="mp-sea" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#4fc0cd"/>
    <stop offset="100%" stop-color="#84ded5"/>
   </linearGradient>
   <linearGradient id="mp-land" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#fbf0d2"/>
    <stop offset="100%" stop-color="#f0d69e"/>
   </linearGradient>
  </defs>

  <!-- Full-Bleed Sparkling Turquoise Ocean -->
  <rect x="-320" y="-120" width="1840" height="1040" fill="url(#mp-sea)"/>
  <g class="of-wave" stroke="#ecfcfb" stroke-width="4" opacity="0.72" fill="none">
   <path d="M-180 180q20-10 40 0t40 0M-220 560q20-10 40 0t40 0M1260 220q20-10 40 0t40 0M1280 620q20-10 40 0t40 0"/>
   <path d="M560 726q18-10 36 0t36 0M1060 404q16-8 32 0t32 0M60 734q18-10 36 0t36 0"/>
  </g>
  <!-- Cute Animated Tiny Sailboat in Outer Harbor (nested so it never flies!) -->
  <g transform="translate(1240 436)"><g class="of-wave">
   <path d="M-22 0h44l-8 10h-28z" fill="#824b2f" stroke="${INK}" stroke-width="2"/>
   <path d="M0 0v-32l22 28H0z" fill="#fffaf0" stroke="${INK}" stroke-width="2"/>
   <path d="M-2-26l-15 22h15z" fill="#ffd968" stroke="${INK}" stroke-width="2"/>
  </g></g>

  <!-- Vibrant Coastal Peninsula Island -->
  <path d="M44 96Q126 30 390 42T894 48Q1132 62 1164 218Q1184 384 1064 446Q994 480 1022 574Q1046 680 906 716Q734 756 574 696Q412 756 218 720Q66 690 44 532Q22 364 44 96Z"
   fill="#d8b679" stroke="#966a3c" stroke-width="6"/>
  <path d="M60 106Q140 44 394 56T890 62Q1114 74 1146 224Q1164 376 1050 434Q980 470 1006 566Q1026 664 894 700Q730 738 576 680Q418 738 228 702Q82 674 62 526Q42 364 60 106Z"
   fill="url(#mp-land)"/>

  <!-- Lush Green Storybook Hills & Trees -->
  <g fill="#7dc67c" stroke="#4d8a50" stroke-width="2.4">
   <ellipse cx="600" cy="126" rx="108" ry="42"/>
   <ellipse cx="122" cy="392" rx="52" ry="56"/>
   <ellipse cx="600" cy="402" rx="64" ry="38"/>
   <circle cx="566" cy="116" r="22" fill="#69b569"/><circle cx="632" cy="120" r="20" fill="#8cd488"/>
  </g>

  <!-- Wide Sunlit Cobblestone Roads Connecting All 4 Districts -->
  <g fill="none" stroke="#c9995a" stroke-width="38">
   <path d="M300 256 Q600 202 900 256"/>
   <path d="M300 256 Q236 402 300 546"/>
   <path d="M900 256 Q958 402 900 546"/>
   <path d="M300 546 Q600 604 900 546"/>
   <path d="M300 256 Q596 402 900 546"/>
  </g>
  <g fill="none" stroke="#fff7df" stroke-width="26">
   <path d="M300 256 Q600 202 900 256"/>
   <path d="M300 256 Q236 402 300 546"/>
   <path d="M900 256 Q958 402 900 546"/>
   <path d="M300 546 Q600 604 900 546"/>
   <path d="M300 256 Q596 402 900 546"/>
  </g>
  <g fill="none" stroke="#dfa963" stroke-width="4" stroke-dasharray="10 12">
   <path d="M300 256 Q600 202 900 256"/>
   <path d="M300 256 Q236 402 300 546"/>
   <path d="M900 256 Q958 402 900 546"/>
   <path d="M300 546 Q600 604 900 546"/>
  </g>

  <!-- Plump Compass Rose -->
  <g transform="translate(88 686)">
   <circle r="44" fill="#fff8e0" stroke="${WOOD_DARK}" stroke-width="3.5"/>
   <polygon points="0,-34 9,-8 0,0 -9,-8" fill="${CORAL}"/>
   <polygon points="0,34 9,8 0,0 -9,8" fill="${TEAL}"/>
   <polygon points="-34,0 -8,-9 0,0 -8,9" fill="${GOLD}"/>
   <polygon points="34,0 8,-9 0,0 8,9" fill="${GOLD}"/>
   <circle r="6" fill="${WOOD_DARK}"/>
  </g>
 </svg>`
}

registerAssets({
 bakery_backdrop: {kind: 'svg', render: bakeryBackdropSvg, displayW: 1840, displayH: 1040, defaultAnchor: [0, 0]},
 bakery_room_shell: {kind: 'svg', render: bakeryRoomShellSvg, displayW: 1840, displayH: 1040, defaultAnchor: [0, 0]},
 bakery_oven_oblique: {kind: 'svg', render: bakeryOvenObliqueSvg, displayW: 212, displayH: 186, defaultAnchor: [0.5, 0.92]},
 bakery_counter_occluder: {kind: 'svg', render: bakeryCounterOccluderSvg, displayW: 780, displayH: 208, defaultAnchor: [0.5, 0.96]},
 square_backdrop: {kind: 'svg', render: squareBackdropSvg, displayW: 1840, displayH: 1040, defaultAnchor: [0, 0]},
 square_fountain_alive: {kind: 'svg', render: squareFountainAliveSvg, displayW: 236, displayH: 186, defaultAnchor: [0.5, 0.90]},
 square_waterworks_art: {kind: 'svg', render: squareWaterworksSvg, displayW: 1200, displayH: 800, defaultAnchor: [0, 0]},
 square_picnic_cloth: {kind: 'svg', render: squarePicnicClothSvg, displayW: 1010, displayH: 320, defaultAnchor: [0.5, 0.5]},
 port_backdrop: {kind: 'svg', render: portBackdropSvg, displayW: 1840, displayH: 1040, defaultAnchor: [0, 0]},
 port_cargo_routes: {kind: 'svg', render: portCargoRoutesSvg, displayW: 1200, displayH: 800, defaultAnchor: [0, 0]},
 port_gulls: {kind: 'svg', render: portGullsSvg, displayW: 150, displayH: 76, defaultAnchor: [0.5, 0.5]},
 map_backdrop: {kind: 'svg', render: mapBackdropSvg, displayW: 1840, displayH: 1040, defaultAnchor: [0, 0]}
})

/* =========================================================================
   SCENE SPECIFICATIONS
   ========================================================================= */

export const bakerySceneSpec = {
 id: 'bakery',
 label: places.bakery,
 width: STAGE_WIDTH,
 height: STAGE_HEIGHT,
 buildNodes(s, ui = {}) {
  const p = s.phase
  const cook = p === 4 && ui.baking
  const selectedTopping = ui.topping || 'plain'
  const popoMood = p >= 3 ? 'happy' : p === 2 ? 'worried' : ''

  const doughBoardHtml = !cook ? '' :
   '<div class="stage-bake-bench" role="group" aria-label="パンづくり">' +
   '<div class="dough-row">' +
   shapes.map(shape =>
    '<button type="button" data-id="dough-' + shape + '" aria-pressed="' + (ui.dough === shape) + '">' +
    picSpan(shape, selectedTopping === 'plain' ? '' : selectedTopping) + '<span>' + shapeNames[shape] + '</span></button>'
   ).join('') +
   '</div><div class="topping-row">' +
   toppings.map(t =>
    '<button type="button" class="top-btn top-' + t + '" data-id="topping-' + t + '" aria-pressed="' + (selectedTopping === t) + '">' +
    toppingNames[t] + '</button>'
   ).join('') +
   '</div></div>'

  const trayHtml = !s.tray.length ? '' :
   '<div class="stage-plate-wrap">' +
   '<button type="button" data-id="clear" class="counter-plate" aria-label="おさらの パンを かたづける">' +
   s.tray.map(item => breadVisual(item)).join('') + '</button>' +
   '<button type="button" data-id="pack-basket" class="pack-btn" aria-label="パンを かごに いれて もっていく">' +
   picSpan('basket') + 'もっていく</button></div>'

  return [
   {id: 'bk-backdrop', assetId: 'bakery_backdrop', layer: 'backdrop', x: -320, y: -120, w: 1840, h: 1040, anchor: [0, 0], z: 100, bleed: true},
   {id: 'bk-shell', assetId: 'bakery_room_shell', layer: 'room_shell', x: -320, y: -120, w: 1840, h: 1040, anchor: [0, 0], z: 200, bleed: true},
   {
    id: 'oven',
    actionId: cook && ui.dough ? 'oven-bake' : 'oven',
    assetId: 'bakery_oven_oblique',
    variant: cook && ui.dough ? 'hot' : '',
    layer: 'back_furniture',
    x: 214,
    y: 458,
    w: 212,
    h: 186,
    anchor: [0.5, 0.92],
    z: 455,
    interactive: true,
    label: cook && ui.dough ? 'オーブンで やく' : '',
    ariaLabel: cook && ui.dough ? 'えらんだ パンを オーブンで やく' : 'オーブン',
    shadow: {w: 86, h: 16, oy: 0, opacity: 0.24},
    classes: cook && ui.dough ? 'stage-gentle-cue' : ''
   },
   {
    id: 'popo',
    actionId: p === 3 ? 'give' : 'popo',
    assetId: 'popo',
    variant: popoMood,
    layer: 'mid_actors',
    x: 712,
    y: 544,
    w: 228,
    h: 228,
    anchor: [0.5, 0.94],
    z: 530,
    interactive: true,
    label: p === 3 ? 'ポポに わたす' : '',
    ariaLabel: p === 3 ? 'レシピを ポポに わたす' : 'パンやの ポポに はなしかける',
    classes: 'stage-actor-idle stage-pop-actor' + (p === 3 ? ' stage-gentle-cue' : '')
   },
   {
    id: 'bk-counter',
    assetId: 'bakery_counter_occluder',
    layer: 'mid_occluder',
    x: 598,
    y: 700,
    w: 780,
    h: 208,
    anchor: [0.5, 0.96],
    z: 610,
    blocksPointer: true
   },
   {
    id: 'stand',
    actionId: 'stand',
    assetId: p === 4 ? 'paper1' : 'stand',
    layer: 'surface_props',
    x: 256,
    y: 580,
    w: 108,
    h: 98,
    anchor: [0.5, 0.88],
    z: 714,
    interactive: true,
    ariaLabel: p === 4 ? 'ほしの パンの レシピ' : 'からの レシピだい',
    shadow: {w: 78, h: 18, oy: -2, opacity: 0.22},
    classes: p === 2 && !s.clues.includes('stand') ? 'stage-gentle-cue' : ''
   },
   !cook ? {
    id: 'bread',
    actionId: 'bread',
    assetId: p === 4 ? 'star' : 'bread',
    layer: 'surface_props',
    x: 478,
    y: 584,
    w: 128,
    h: 110,
    anchor: [0.5, 0.88],
    z: 716,
    interactive: true,
    label: p === 4 ? 'パンを やく' : '',
    ariaLabel: p === 4 ? 'パンを やく' : 'やきたての パン',
    shadow: {w: 82, h: 18, oy: -2, opacity: 0.24}
   } : {
    id: 'bake-bench',
    layer: 'surface_props',
    x: 504,
    y: 566,
    w: 328,
    h: 116,
    anchor: [0.5, 0.5],
    z: 732,
    html: doughBoardHtml
   },
   {
    id: 'flour',
    actionId: 'flour',
    assetId: 'flour',
    layer: 'surface_props',
    x: 760,
    y: 594,
    w: 100,
    h: 96,
    anchor: [0.5, 0.90],
    z: 718,
    interactive: true,
    ariaLabel: 'こむぎこの ふくろ',
    shadow: {w: 76, h: 18, oy: -2, opacity: 0.22}
   },
   {
    id: 'delivery',
    actionId: 'delivery',
    assetId: 'board',
    layer: 'surface_props',
    x: 892,
    y: 588,
    w: 104,
    h: 92,
    anchor: [0.5, 0.88],
    z: 720,
    interactive: true,
    label: 'にもつの ひかえ',
    ariaLabel: 'にもつの ひかえ',
    shadow: {w: 80, h: 18, oy: -2, opacity: 0.22},
    classes: p === 2 && !s.clues.includes('bag1') ? 'stage-gentle-cue' : ''
   },
   s.tray.length ? {
    id: 'counter-tray',
    layer: 'front_actors',
    x: 598,
    y: 674,
    w: 400,
    h: 70,
    anchor: [0.5, 0.5],
    z: 810,
    html: trayHtml
   } : null
  ].filter(Boolean)
 }
}

const tapIcon = '<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M20 4v17m-9-17h18M10 24h20" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/></svg>'
const gateLeftIcon = '<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M32 15H8m10-9-10 9 10 9" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
const gateRightIcon = '<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M8 15H32m-10-9 10 9-10 9" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'

export const squareSceneSpec = {
 id: 'square',
 label: places.square,
 width: STAGE_WIDTH,
 height: STAGE_HEIGHT,
 buildNodes(s, ui = {}) {
  const base = {id: 'sq-backdrop', assetId: 'square_backdrop', layer: 'backdrop', x: -320, y: -120, w: 1840, h: 1040, anchor: [0, 0], z: 100, bleed: true}

  // Mode A: Phase 0-3 Vibrant Bustling Town Center (with lively centerpiece stone fountain!)
  if (s.phase < 4) {
   return [
    base,
    {
     id: 'sq-center-fountain', assetId: 'square_fountain_alive', layer: 'back_furniture',
     x: 600, y: 492, w: 236, h: 186, anchor: [0.5, 0.90], z: 460
    },
    {
     id: 'notice', actionId: 'notice', assetId: 'board', layer: 'back_furniture',
     x: 194, y: 496, w: 146, h: 132, anchor: [0.5, 0.92], z: 470,
     interactive: true, label: 'おしらせ', ariaLabel: 'まちの おしらせ',
     shadow: {w: 78, h: 16, oy: -2, opacity: 0.24}
    },
    {
     id: 'bench', actionId: 'bench', assetId: 'bench', layer: 'mid_actors',
     x: 396, y: 634, w: 228, h: 152, anchor: [0.5, 0.90], z: 540,
     interactive: true, ariaLabel: 'ベンチ',
     shadow: {w: 86, h: 16, oy: -2, opacity: 0.25}
    },
    {
     id: 'pipi', actionId: 'pipi', assetId: 'pipi', layer: 'mid_actors',
     x: 794, y: 602, w: 214, h: 214, anchor: [0.5, 0.94], z: 550,
     interactive: true, label: 'ピピ', ariaLabel: 'ゆうびんやの ピピに はなしかける',
     shadow: {w: 68, h: 16, oy: -2, opacity: 0.26},
     classes: 'stage-actor-idle stage-pop-actor' + (s.phase === 2 && !s.clues.includes('pipi') ? ' stage-gentle-cue' : '')
    },
    {
     id: 'flower', actionId: 'flower', assetId: 'flower', layer: 'surface_props',
     x: 1018, y: 662, w: 134, h: 134, anchor: [0.5, 0.90], z: 620,
     interactive: true, ariaLabel: 'ひろばの おはな',
     shadow: {w: 76, h: 16, oy: -2, opacity: 0.24}
    }
   ]
  }

  // Mode C: Case 4 Secret Tea Party
  if (s.cargo.delivered && ui.mode === 'party') {
   const p = s.party
   const guestNodes = parties.map(({id, accepts}, i) => {
    const heard = p.heard.includes(id) || p.celebrating
    const wishHtml = heard
     ? accepts.map(shape => picSpan(shape)).join('')
     : '<span class="wish-unknown" aria-hidden="true">？</span>'
    const portion = p.plates[i]
     ? picSpan(p.plates[i])
     : '<span class="empty-plate" aria-hidden="true"></span>'
    const labelText = names[id] + (heard
     ? '。すきな かたち ' + accepts.map(shape => shapeNames[shape]).join(' または ')
     : '。まだ すきな かたちを きいていないよ') +
     '。おさら ' + (p.plates[i] ? shapeNames[p.plates[i]] : 'から')
    const mood = p.celebrating ? 'happy' : (heard ? '' : 'curious')
    const gx = [316, 600, 884][i]
    return {
     id: 'party-guest-' + i,
     layer: 'surface_props',
     x: gx,
     y: 528,
     w: 242,
     h: 190,
     anchor: [0.5, 0.5],
     z: 715,
     html:
      '<button type="button" class="stage-guest" data-id="party-guest-' + i + '" aria-label="' + esc(labelText) + '">' +
      '<span class="guest-wish ' + (heard ? 'known' : 'mystery') + '">' + wishHtml + '</span>' +
      picSpan(id, mood) +
      '<span class="guest-name">' + names[id] + '</span>' +
      '<span class="guest-plate">' + portion + '</span></button>'
    }
   })

   const basketControls = p.celebrating
    ? '<button type="button" class="primary" data-id="party-celebrate">' + picSpan('album') + 'きねんしゃしん</button>' +
      '<button type="button" data-id="party-replay">' + picSpan('bread') + 'もういちど わける</button>'
    : shapes.map(shape =>
       '<button type="button" data-id="party-pick-' + shape + '" aria-pressed="' + (ui.chosen === shape) + '">' +
       picSpan(shape) + shapeNames[shape] + '</button>'
      ).join('') +
      '<button type="button" class="primary" data-id="party-serve">' + picSpan('teacup') + 'みんなで たべる</button>'

   return [
    base,
    {
     id: 'sq-fountain-bg', assetId: 'square_fountain_alive', layer: 'back_furniture',
     x: 218, y: 404, w: 184, h: 146, anchor: [0.5, 0.90], z: 420
    },
    {
     id: 'sq-mode-water', layer: 'surface_props',
     x: 600, y: 318, w: 244, h: 54, anchor: [0.5, 0.5], z: 750,
     html: '<button type="button" class="stage-mode-btn" data-id="water-view">' + picSpan('square') + 'ふんすい・みずみち</button>'
    },
    {
     id: 'popo-party', actionId: 'popo', assetId: 'popo', variant: 'happy', layer: 'mid_actors',
     x: 1036, y: 416, w: 174, h: 174, anchor: [0.5, 0.94], z: 480,
     interactive: true, label: 'ポポ', ariaLabel: 'ポポに はなしかける',
     shadow: {w: 66, h: 16, oy: -2, opacity: 0.24}, classes: 'stage-actor-idle stage-pop-actor'
    },
    {
     id: 'picnic-cloth', assetId: 'square_picnic_cloth', layer: 'mid_occluder',
     x: 600, y: 572, w: 1010, h: 320, anchor: [0.5, 0.5], z: 500
    },
    ...guestNodes,
    {
     id: 'party-basket', layer: 'front_actors',
     x: 600, y: 674, w: 830, h: 66, anchor: [0.5, 0.5], z: 740,
     html: '<div class="stage-party-basket" role="group" aria-label="パンを わける">' + basketControls + '</div>'
    }
   ]
  }

  // Mode B: Phase 4 Plaza Waterworks
  const w = s.water
  const spraying = w.open && w.branch === 'fountain'
  const bloomed = w.watered || w.restored
  const wVariant = `${w.open ? 1 : 0}|${w.branch}|${w.watered ? 1 : 0}|${w.restored ? 1 : 0}`
  const pipiMood = w.restored ? 'happy' : 'worried'

  return [
   base,
   {
    id: 'notice', actionId: 'notice', assetId: 'board', layer: 'back_furniture',
    x: 162, y: 424, w: 122, h: 112, anchor: [0.5, 0.92], z: 440,
    interactive: true, label: 'おしらせ', ariaLabel: 'まちの おしらせ',
    shadow: {w: 74, h: 15, oy: -2, opacity: 0.22}
   },
   {
    id: 'bench', actionId: 'bench', assetId: 'bench', layer: 'back_furniture',
    x: 370, y: 434, w: 168, h: 112, anchor: [0.5, 0.90], z: 445,
    interactive: true, ariaLabel: 'ベンチ',
    shadow: {w: 82, h: 15, oy: -2, opacity: 0.22}
   },
   {
    id: 'pipi', actionId: 'pipi', assetId: 'pipi', variant: pipiMood, layer: 'mid_actors',
    x: 994, y: 444, w: 182, h: 182, anchor: [0.5, 0.94], z: 480,
    interactive: true, label: 'ピピ', ariaLabel: 'ピピに はなしかける',
    shadow: {w: 66, h: 16, oy: -2, opacity: 0.25}, classes: 'stage-actor-idle stage-pop-actor'
   },
   s.cargo.delivered ? {
    id: 'sq-mode-party', layer: 'surface_props',
    x: 600, y: 336, w: 234, h: 56, anchor: [0.5, 0.5], z: 750,
    html: '<button type="button" class="stage-mode-btn primary" data-id="party-view">' + picSpan('teacup') + 'おちゃかいへ</button>'
   } : null,
   {
    id: 'waterworks-art', assetId: 'square_waterworks_art', variant: wVariant, layer: 'mid_occluder',
    x: 0, y: 0, w: 1200, h: 800, anchor: [0, 0], z: 520
   },
   {
    id: 'water-inspect-garden', layer: 'surface_props',
    x: 282, y: 644, w: 250, h: 130, anchor: [0.5, 0.5], z: 710,
    html: '<button type="button" class="stage-spot-btn" data-id="water-inspect-garden" aria-label="はなだんを しらべる">' +
     '<span class="spot-tag">' + (bloomed ? 'はなだん' : 'ぬれた はなだん') + '</span></button>'
   },
   {
    id: 'water-inspect-fountain', layer: 'surface_props',
    x: 918, y: 644, w: 244, h: 130, anchor: [0.5, 0.5], z: 710,
    html: '<button type="button" class="stage-spot-btn" data-id="water-inspect-fountain" aria-label="ふんすいを しらべる">' +
     '<span class="spot-tag">' + (spraying ? 'ふんすい' : 'しずかな ふんすい') + '</span></button>'
   },
   {
    id: 'water-toggle', layer: 'surface_props',
    x: 600, y: 432, w: 164, h: 56, anchor: [0.5, 0.5], z: 725,
    html: '<button type="button" class="stage-water-ctrl valve-btn" data-id="water-toggle" aria-pressed="' + w.open + '">' +
     tapIcon + '<span>' + (w.open ? 'とめる' : 'ひらく') + '</span></button>'
   },
   {
    id: 'water-garden', layer: 'surface_props',
    x: 420, y: 544, w: 174, h: 56, anchor: [0.5, 0.5], z: 725,
    html: '<button type="button" class="stage-water-ctrl" data-id="water-garden" aria-pressed="' + (w.branch === 'garden') + '">' +
     gateLeftIcon + '<span>はなだんへ</span></button>'
   },
   {
    id: 'water-fountain', layer: 'surface_props',
    x: 780, y: 544, w: 174, h: 56, anchor: [0.5, 0.5], z: 725,
    html: '<button type="button" class="stage-water-ctrl" data-id="water-fountain" aria-pressed="' + (w.branch === 'fountain') + '">' +
     gateRightIcon + '<span>ふんすいへ</span></button>'
   }
  ].filter(Boolean)
 }
}

export const portSceneSpec = {
 id: 'port',
 label: places.port,
 width: STAGE_WIDTH,
 height: STAGE_HEIGHT,
 buildNodes(s) {
  const base = {id: 'pt-backdrop', assetId: 'port_backdrop', layer: 'backdrop', x: -320, y: -120, w: 1840, h: 1040, anchor: [0, 0], z: 100, bleed: true}
  const cargoActive = s.water.restored && !s.cargo.delivered

  if (cargoActive) {
   const c = s.cargo
   const shipCoords = {dock: [286, 386], buoy: [600, 248], pier: [908, 364]}
   const [sx, sy] = shipCoords[c.at]

   const stopNodes = stops.map(id => {
    if (c.at === id) {
     return {
      id: 'cargo-ship',
      actionId: 'cargo-move-' + id,
      assetId: 'ship',
      layer: 'mid_actors',
      x: sx,
      y: sy,
      w: 204,
      h: 186,
      anchor: [0.5, 0.86],
      z: 545,
      interactive: true,
      label: stopNames[id],
      ariaLabel: stopNames[id] + 'の ふね',
      classes: 'stage-afloat stage-pop-actor'
     }
    }
    if (id === 'buoy') {
     return {
      id: 'cargo-buoy',
      layer: 'mid_actors',
      x: 600,
      y: 248,
      w: 144,
      h: 92,
      anchor: [0.5, 0.5],
      z: 530,
      html: '<button type="button" class="stage-buoy" data-id="cargo-move-buoy" aria-label="うきの みちへ すすむ"><span></span><b>うきの みち</b></button>'
     }
    }
    if (id === 'pier') {
     return {
      id: 'cargo-pier',
      actionId: 'cargo-move-pier',
      assetId: 'pipi',
      layer: 'mid_actors',
      x: 1044,
      y: 358,
      w: 164,
      h: 164,
      anchor: [0.5, 0.94],
      z: 535,
      interactive: true,
      label: c.recipientGuessed ? 'ピピの さんばし' : 'むこうの さんばし',
      ariaLabel: c.recipientGuessed ? 'ピピの さんばしへ いく' : 'むこうの さんばしへ いく',
      shadow: {w: 64, h: 15, oy: -2, opacity: 0.24},
      classes: 'stage-actor-idle stage-pop-actor'
     }
    }
    return {
     id: 'cargo-dock',
     layer: 'mid_actors',
     x: 286,
     y: 386,
     w: 158,
     h: 64,
     anchor: [0.5, 0.5],
     z: 530,
     html: '<button type="button" class="stage-pier-spot" data-id="cargo-move-dock" aria-label="にもつの きしへ もどる"><b>にもつの きし</b></button>'
    }
   })

   const crateNode = c.loaded ? {
    id: 'boat-crate',
    assetId: 'box',
    layer: 'mid_actors',
    x: sx,
    y: sy - 60,
    w: 82,
    h: 76,
    anchor: [0.5, 0.5],
    z: 560,
    classes: 'stage-afloat'
   } : {
    id: 'cargo-crate-inspect',
    actionId: 'cargo-crate-inspect',
    assetId: 'box',
    layer: 'surface_props',
    x: 224,
    y: 636,
    w: 170,
    h: 160,
    anchor: [0.5, 0.92],
    z: 716,
    interactive: true,
    label: c.inspected ? 'なぞの はこ' : 'だれかの はこ？',
    ariaLabel: 'きしに おかれた はこを しらべる',
    shadow: {w: 84, h: 18, oy: -2, opacity: 0.26},
    classes: !c.inspected ? 'stage-gentle-cue' : ''
   }

   return [
    base,
    {id: 'cargo-routes', assetId: 'port_cargo_routes', layer: 'wall_fixtures', x: 0, y: 0, w: 1200, h: 800, anchor: [0, 0], z: 490},
    ...stopNodes,
    {
     id: 'cargo-driftwood',
     actionId: 'cargo-driftwood',
     assetId: 'driftwood',
     layer: 'mid_actors',
     x: 612,
     y: 392,
     w: 158,
     h: 100,
     anchor: [0.5, 0.72],
     z: 525,
     interactive: true,
     label: 'うきぎ',
     ariaLabel: 'みちを ふさぐ うきぎ',
     classes: 'stage-afloat'
    },
    crateNode,
    (!c.loaded && c.at === 'dock') ? {
     id: 'cargo-load',
     layer: 'surface_props',
     x: 486,
     y: 594,
     w: 224,
     h: 64,
     anchor: [0.5, 0.5],
     z: 730,
     html: '<button type="button" class="stage-load-btn primary" data-id="cargo-load">' + picSpan('ship') + 'ふねに のせる</button>'
    } : null,
    {
     id: 'lulu',
     actionId: 'lulu',
     assetId: 'lulu',
     variant: 'curious',
     layer: 'surface_props',
     x: 984,
     y: 654,
     w: 226,
     h: 226,
     anchor: [0.5, 0.94],
     z: 720,
     interactive: true,
     label: 'ルル',
     ariaLabel: 'みなとの ルルに はなしかける',
     shadow: {w: 70, h: 18, oy: -2, opacity: 0.26},
     classes: 'stage-actor-idle stage-pop-actor'
    }
   ].filter(Boolean)
  }

  // Normal Bustling Waterfront & Free Sailing (spacious foreground wharf y=412..800!)
  const boatCoords = [[594, 398], [326, 360], [866, 360]]
  const [bx, by] = boatCoords[s.boat] || boatCoords[0]
  const canExploreSea = s.cargo.delivered
  const finds = s.seaFinds || []

  return [
   base,
   (canExploreSea && finds.includes('dolphin')) ? {
    id: 'sea-dolphin', assetId: 'dolphin', layer: 'mid_actors',
    x: 116, y: 274, w: 90, h: 90, anchor: [0.5, 0.5], z: 505, classes: 'stage-sea-pop'
   } : null,
   (canExploreSea && finds.includes('gulls')) ? {
    id: 'sea-gulls', assetId: 'port_gulls', layer: 'mid_actors',
    x: 936, y: 176, w: 146, h: 72, anchor: [0.5, 0.5], z: 505, classes: 'stage-gulls'
   } : null,
   (canExploreSea && finds.includes('bottle')) ? {
    id: 'sea-shell', assetId: 'shell', layer: 'mid_actors',
    x: 704, y: 224, w: 64, h: 64, anchor: [0.5, 0.5], z: 505, classes: 'stage-afloat'
   } : null,
   {
    id: 'ship',
    actionId: 'ship',
    assetId: 'ship',
    layer: 'mid_actors',
    x: bx,
    y: by,
    w: 216,
    h: 196,
    anchor: [0.5, 0.85],
    z: 540,
    interactive: true,
    ariaLabel: 'みなとの ふね',
    classes: 'stage-afloat stage-pop-actor'
   },
   {
    id: 'sail-1',
    layer: 'mid_actors',
    x: 168,
    y: 348,
    w: 78,
    h: 78,
    anchor: [0.5, 0.5],
    z: 530,
    html: '<button type="button" class="stage-buoy" data-id="sail-1" aria-label="ひだりの うき"><span></span></button>'
   },
   {
    id: 'sail-2',
    layer: 'mid_actors',
    x: 1032,
    y: 348,
    w: 78,
    h: 78,
    anchor: [0.5, 0.5],
    z: 530,
    html: '<button type="button" class="stage-buoy alt" data-id="sail-2" aria-label="みぎの うき"><span></span></button>'
   },
   canExploreSea ? {
    id: 'sail-0',
    layer: 'mid_actors',
    x: 594,
    y: 186,
    w: 76,
    h: 76,
    anchor: [0.5, 0.5],
    z: 530,
    html: '<button type="button" class="stage-buoy sea-spot" data-id="sail-0" aria-label="おきあいの みなと"><span></span></button>'
   } : null,
   ...papers.map((paper, i) => ({
    id: 'bag' + i,
    actionId: 'bag' + i,
    assetId: 'bag' + i,
    variant: i === 1 && s.phase >= 3 ? 'empty' : '',
    layer: 'surface_props',
    x: 204 + 244 * i,
    y: 626,
    w: 170,
    h: 170,
    anchor: [0.5, 0.92],
    z: 712 + i,
    interactive: true,
    ariaLabel: paper.bag,
    shadow: {w: 78, h: 18, oy: -2, opacity: 0.25},
    classes: s.phase === 2 && i === 1 && s.clues.includes('pipi') ? 'stage-gentle-cue' : ''
   })),
   {
    id: 'lulu',
    actionId: 'lulu',
    assetId: 'lulu',
    variant: s.cargo.delivered ? 'happy' : '',
    layer: 'surface_props',
    x: 984,
    y: 654,
    w: 228,
    h: 228,
    anchor: [0.5, 0.94],
    z: 720,
    interactive: true,
    label: 'ルル',
    ariaLabel: 'みなとの ルルに はなしかける',
    shadow: {w: 70, h: 18, oy: -2, opacity: 0.26},
    classes: 'stage-actor-idle stage-pop-actor'
   }
  ].filter(Boolean)
 }
}

export const mapSceneSpec = {
 id: 'map',
 label: places.map,
 width: STAGE_WIDTH,
 height: STAGE_HEIGHT,
 buildNodes(s) {
  const coords = {
   office: [300, 248],
   bakery: [900, 248],
   square: [300, 536],
   port: [900, 536]
  }
  const c = activeCase(s)
  let curiosityAt = {water: 'square', cargo: 'port', party: 'square'}[c]
  let curiosityIcon = {water: 'square', cargo: 'box', party: 'teacup'}[c]
  if (s.phase <= 1) {
   curiosityAt = 'office'
   curiosityIcon = s.phase === 0 ? 'bell' : 'popo'
  } else if (s.phase === 2) {
   curiosityAt = s.clues.includes('pipi') ? 'port' : (s.clues.includes('bag1') ? 'square' : 'bakery')
   curiosityIcon = 'paper1'
  } else if (s.phase === 3) {
   curiosityAt = 'bakery'
   curiosityIcon = 'paper1'
  }

  return [
   {id: 'mp-backdrop', assetId: 'map_backdrop', layer: 'backdrop', x: -320, y: -120, w: 1840, h: 1040, anchor: [0, 0], z: 100, bleed: true},
   ...Object.keys(coords).map(id => {
    const [x, y] = coords[id]
    const isHere = s.previous === id
    const hasCuriosity = curiosityAt === id
    const badges =
     (isHere ? '<span class="map-here-pin" aria-hidden="true">' + picSpan('mil', 'happy') + '<em>いまここ</em></span>' : '') +
     (hasCuriosity ? '<span class="map-curiosity" aria-hidden="true">' + picSpan(curiosityIcon) + '</span>' : '')
    return {
     id: 'map-' + id,
     actionId: id,
     assetId: id,
     layer: 'surface_props',
     x,
     y,
     w: 264,
     h: 220,
     anchor: [0.5, 0.5],
     z: 710,
     interactive: true,
     label: places[id],
     ariaLabel: places[id] + (isHere ? '（いま いる ばしょ）' : 'へ いく'),
     badgeHtml: badges,
     shadow: {w: 80, h: 16, oy: 42, opacity: 0.22},
     classes: 'stage-map-place' + (isHere ? ' last-place' : '') + (hasCuriosity ? ' has-curiosity' : '')
    }
   })
  ]
 }
}
