// Detective Office 1200x800 core + full-bleed scenic overscan (-320..-120..1520..920).
// Closer camera, larger expressive characters, rounded storybook furniture, and warm HQ storytelling.
import {STAGE_WIDTH, STAGE_HEIGHT, registerAssets} from './stage.js'

const INK = '#4d2f24'
const WOOD_DARK = '#7c482e'
const WOOD_MID = '#b26f43'
const WOOD_LIGHT = '#e3ae70'
const WOOD_TOP = '#f2ca8f'
const CREAM = '#fff7e0'
const GOLD = '#ffc84d'
const TEAL = '#26857f'
const CORAL = '#e06b4f'

function officeBackdropSvg() {
 // Full-bleed harbor sky & bay visible through bay window (x:164..388, y:122..336) and door pane (x:904..1026, y:172..288).
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-320 -120 1840 1040" width="1840" height="1040" aria-hidden="true">
  <defs>
   <linearGradient id="of-sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#6ccbe3"/>
    <stop offset="100%" stop-color="#fff3c9"/>
   </linearGradient>
   <linearGradient id="of-sea" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#369cb0"/>
    <stop offset="100%" stop-color="#7ce0d5"/>
   </linearGradient>
   <clipPath id="of-win-clip">
    <rect x="164" y="124" width="224" height="212" rx="14"/>
   </clipPath>
   <clipPath id="of-door-clip">
    <rect x="904" y="172" width="122" height="116" rx="12"/>
   </clipPath>
  </defs>
  <g clip-path="url(#of-win-clip)">
   <rect x="158" y="118" width="236" height="148" fill="url(#of-sky)"/>
   <circle cx="344" cy="162" r="26" fill="#fff8ce" opacity="0.92"/>
   <g class="of-cloud">
    <path d="M180 180q8-15 24-12c6-17 30-15 34 0q14-4 18 12z" fill="#fffdf5" opacity="0.95"/>
    <path d="M276 198q6-11 19-9c5-12 22-11 26 0q10-3 14 9z" fill="#fffdf5" opacity="0.88"/>
   </g>
   <path d="M158 256Q218 214 282 242T396 234V268H158Z" fill="#7bc096"/>
   <path d="M158 260Q232 234 308 256T396 248V270H158Z" fill="#5da67e"/>
   <rect x="188" y="242" width="18" height="18" rx="2" fill="#fff4d2"/>
   <path d="M185 244l12-11 12 11z" fill="#e0664a"/>
   <rect x="214" y="244" width="16" height="16" rx="2" fill="#ffe19e"/>
   <path d="M212 245l10-9 10 9z" fill="#3c919b"/>
   <rect x="318" y="243" width="18" height="17" rx="2" fill="#fff4d2"/>
   <path d="M315 244l12-10 12 10z" fill="#f09b42"/>
   <rect x="158" y="260" width="236" height="82" fill="url(#of-sea)"/>
   <g class="of-wave" stroke="#fffef0" stroke-width="2.8" stroke-linecap="round" opacity="0.72">
    <path d="M182 280h28M248 292h36M314 278h24M202 314h40M286 318h32M340 304h24"/>
   </g>
   <g transform="translate(272 302)"><g class="of-wave">
    <path d="M-13 0h26l-4 6h-18z" fill="#82492f"/>
    <path d="M0 0v-20l13 18H0z" fill="#fff9e6"/>
    <path d="M-1-16l-10 14h10z" fill="#ffd97a"/>
   </g></g>
  </g>
  <g clip-path="url(#of-door-clip)">
   <rect x="898" y="166" width="134" height="128" fill="url(#of-sky)"/>
   <circle cx="994" cy="198" r="14" fill="#fff8ce" opacity="0.9"/>
   <path d="M898 256Q952 232 1032 248V294H898Z" fill="#84c596" opacity="0.82"/>
  </g>
 </svg>`
}

function officeRoomShellSvg() {
 // Full-bleed (-320..-120..1520..920) cozy coastal detective HQ with rich personality on both wings!
 const plankLines = [
  'M-180 436 L-320 620', 'M-20 436 L-220 920', 'M122 436 L-70 920',
  'M230 436 L44 920', 'M340 436 L220 920', 'M454 436 L408 920',
  'M570 436 L588 920', 'M688 436 L770 920', 'M804 436 L958 920',
  'M920 436 L1145 920', 'M1078 436 L1320 920', 'M1230 436 L1520 790'
 ].map(d => `<path d="${d}"/>`).join('')

 const plankSeams = [468, 506, 552, 608, 676, 756, 848]
  .map(y => `<line x1="-320" y1="${y}" x2="1520" y2="${y}"/>`).join('')

 const topBooks = [
  [434, 174, 17, 64, '#5fa39b'], [452, 182, 16, 56, '#d97b5d'], [469, 170, 19, 68, '#eab75c'],
  [489, 184, 15, 54, '#79ad6c'], [505, 176, 18, 62, '#a86b58'], [524, 180, 16, 58, '#5fa39b'],
  [546, 172, 17, 66, '#d97b5d'], [564, 184, 19, 54, '#eab75c'], [584, 176, 16, 62, '#79ad6c'],
  [601, 180, 17, 58, '#5fa39b'], [619, 172, 17, 66, '#c77052']
 ].map(([x, y, w, h, c]) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}" stroke="#5f3f30" stroke-width="1.4"/>` +
  `<rect x="${x + 1}" y="${y + h - 13}" width="${w - 2}" height="3.5" fill="#fff4d8" opacity="0.78"/>`
 ).join('')

 const bottomBooks = [
  [434, 354, 19, 58, '#a86b58'], [454, 362, 17, 50, '#5fa39b'], [472, 356, 18, 56, '#eab75c'],
  [491, 366, 19, 46, '#79ad6c'], [558, 358, 19, 54, '#d97b5d'], [578, 352, 17, 60, '#5fa39b'],
  [596, 362, 19, 50, '#eab75c'], [616, 356, 18, 56, '#a86b58']
 ].map(([x, y, w, h, c]) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}" stroke="#5f3f30" stroke-width="1.4"/>`
 ).join('')

 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-320 -120 1840 1040" width="1840" height="1040" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
  <defs>
   <linearGradient id="of-wall-back" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#c6e8da"/>
    <stop offset="100%" stop-color="#a8d8c5"/>
   </linearGradient>
   <linearGradient id="of-wall-side" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#8ec4b3"/>
    <stop offset="100%" stop-color="#acd9c7"/>
   </linearGradient>
   <linearGradient id="of-floor" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#dfa96e"/>
    <stop offset="52%" stop-color="#ecbf84"/>
    <stop offset="100%" stop-color="#cd9259"/>
   </linearGradient>
   <pattern id="of-wall-pat" width="32" height="36" patternUnits="userSpaceOnUse">
    <path d="M16 9l3.8 5.2-3.8 5.2-3.8-5.2z" fill="#fff9e6" opacity="0.34"/>
   </pattern>
   <linearGradient id="of-sunbeam" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#fff8cc" stop-opacity="0.4"/>
    <stop offset="100%" stop-color="#fff8cc" stop-opacity="0.02"/>
   </linearGradient>
   <clipPath id="of-floor-clip">
    <polygon points="-320,620 122,436 1078,436 1520,620 1520,920 -320,920"/>
   </clipPath>
  </defs>

  <!-- Warm Timber Ceiling & Upper Bleed -->
  <rect x="-320" y="-120" width="1840" height="186" fill="#7c4b32"/>
  <path d="M-120 -120L-60 62M180 -120L240 62M480 -120L504 62M780 -120L760 62M1060 -120L1008 62M1340 -120L1280 62" stroke="#5e3622" stroke-width="7" opacity="0.45"/>

  <!-- Left Extended Wing Wall (seamless overscan bleed -320..122) -->
  <polygon points="-320,0 122,62 122,436 -320,620" fill="url(#of-wall-side)"/>
  <polygon points="-320,0 122,62 122,436 -320,620" fill="url(#of-wall-pat)" opacity="0.72"/>
  <polygon points="-320,468 122,326 122,436 -320,620" fill="#5e9286"/>
  <path d="M-320 468L122 326" stroke="#8e5438" stroke-width="9"/>
  <path d="M-320 610L122 429" stroke="#6c3f28" stroke-width="13"/>
  <!-- Left Wing Wall Picture & Detective Lantern (fills widescreen left naturally!) -->
  <g transform="translate(-80 154)" stroke="${WOOD_DARK}" stroke-width="2.5">
   <polygon points="0,16 112,34 112,134 0,118" fill="#fff3d2"/>
   <polygon points="10,26 102,42 102,122 10,108" fill="#8ad0d8" stroke="none"/>
   <path d="M10 92q44-18 92 8v22l-92-14z" fill="#4f99a6" stroke="none"/>
   <circle cx="76" cy="60" r="11" fill="#ffe17d" stroke="none"/>
  </g>
  <!-- Left Wing Corner Shelf with Detective Globe -->
  <g transform="translate(22 252)" stroke="${INK}" stroke-width="2.2">
   <polygon points="-14,54 70,38 84,48 -2,66" fill="${WOOD_TOP}"/>
   <path d="M-2 66l86-18v11l-86 18z" fill="${WOOD_MID}"/>
   <circle cx="38" cy="18" r="24" fill="#6cc8ce"/>
   <path d="M24 12q14-8 26 4q-6 14-18 14q-12-4-8-18z" fill="#83bd77" stroke="none"/>
   <path d="M18 36q20 12 40-2M38 42v10M24 52h28" fill="none" stroke="${WOOD_DARK}" stroke-width="3.5"/>
  </g>

  <!-- Right Extended Wing Wall (seamless overscan bleed 1078..1520) -->
  <polygon points="1078,62 1520,0 1520,620 1078,436" fill="url(#of-wall-side)"/>
  <polygon points="1078,62 1520,0 1520,620 1078,436" fill="url(#of-wall-pat)" opacity="0.72"/>
  <polygon points="1078,326 1520,468 1520,620 1078,436" fill="#5a8d81"/>
  <path d="M1078 326L1520 468" stroke="#8e5438" stroke-width="9"/>
  <path d="M1078 429L1520 610" stroke="#6c3f28" stroke-width="13"/>
  <!-- Right Wing Coat Rack, Detective Scarf & Umbrella Stand (cozy HQ life!) -->
  <g transform="translate(1110 198)" stroke="${INK}" stroke-width="2.4">
   <rect x="26" y="18" width="12" height="232" rx="5" fill="${WOOD_MID}"/>
   <path d="M32 238L8 264M32 238L56 264M32 242V268" stroke="${WOOD_DARK}" stroke-width="7"/>
   <path d="M32 34L8 20M32 42L58 26" stroke="${WOOD_DARK}" stroke-width="5"/>
   <!-- Red-gold cozy detective scarf draped on peg -->
   <path d="M12 24q12 6 14 28l-16 42l-12-6l12-44z" fill="${CORAL}"/>
   <path d="M10 42h14M6 58h14M2 74h14" stroke="${GOLD}" stroke-width="3"/>
   <!-- Umbrella stand right beside door -->
   <path d="M62 184h44l-6 78H68z" fill="#327c7a"/>
   <ellipse cx="84" cy="184" rx="22" ry="7" fill="#469e9b"/>
   <path d="M78 184v-46q0-14 14-14q10 0 10 10" fill="none" stroke="${GOLD}" stroke-width="5"/>
  </g>

  <!-- Back Wall with transparent cutouts for Harbor Window & Entrance Door Pane -->
  <path fill-rule="evenodd" d="M122 62H1078V436H122ZM164 124H388V336H164ZM904 172H1026V288H904Z" fill="url(#of-wall-back)"/>
  <path fill-rule="evenodd" d="M122 62H1078V326H122ZM164 124H388V326H164ZM904 172H1026V288H904Z" fill="url(#of-wall-pat)"/>

  <!-- Back Wall Wainscoting & Crown Molding -->
  <rect x="122" y="326" width="956" height="110" fill="#64998d"/>
  <g stroke="#508075" stroke-width="2" opacity="0.5">
   ${Array.from({length: 24}, (_, i) => `<line x1="${146 + i * 40}" y1="330" x2="${146 + i * 40}" y2="428"/>`).join('')}
  </g>
  <rect x="122" y="322" width="956" height="9" fill="#94593b"/>
  <rect x="122" y="426" width="956" height="12" fill="#73442d"/>
  <rect x="122" y="56" width="956" height="12" fill="#94593b"/>
  <rect x="122" y="68" width="956" height="4" fill="#ffe19e" opacity="0.65"/>

  <!-- Full-Bleed Perspective Honey Wood Floor -->
  <polygon points="-320,620 122,436 1078,436 1520,620 1520,920 -320,920" fill="url(#of-floor)"/>
  <g clip-path="url(#of-floor-clip)" stroke="#a86d3f" stroke-width="2.2" opacity="0.34" fill="none">
   ${plankLines}
   ${plankSeams}
  </g>
  <polygon points="122,436 1078,436 1094,456 106,456" fill="#4f2d1b" opacity="0.16"/>

  <!-- Warm Woven Oval Rug (unifies desk workspace) -->
  <g transform="translate(556 618)">
   <ellipse cx="0" cy="7" rx="368" ry="118" fill="#5e371f" opacity="0.16"/>
   <ellipse cx="0" cy="0" rx="362" ry="112" fill="#fff2d2" stroke="#96603c" stroke-width="3.5"/>
   <ellipse cx="0" cy="0" rx="336" ry="98" fill="none" stroke="#399790" stroke-width="12" opacity="0.88"/>
   <ellipse cx="0" cy="0" rx="314" ry="86" fill="none" stroke="${CORAL}" stroke-width="6" stroke-dasharray="16 10" opacity="0.82"/>
   <ellipse cx="0" cy="0" rx="288" ry="74" fill="#fff7e2" stroke="#d9b67a" stroke-width="2.2"/>
  </g>

  <!-- Coir Doormat right inside Entrance Door -->
  <g>
   <polygon points="880,450 1058,450 1084,514 862,514" fill="#53321f" opacity="0.18"/>
   <polygon points="882,446 1054,446 1078,508 866,508" fill="#d49a5a" stroke="#7d5030" stroke-width="2.8"/>
   <polygon points="894,456 1044,456 1062,498 882,498" fill="none" stroke="#966238" stroke-width="2.2" stroke-dasharray="6 4"/>
  </g>

  <!-- Harbor Bay Window with Lush Potted Fern beside it -->
  <g>
   <path fill-rule="evenodd" d="M150 110q0-6 6-6h240q6 0 6 6v236H150ZM164 124H388V336H164Z" fill="${WOOD_DARK}" stroke="${INK}" stroke-width="2.4"/>
   <path fill-rule="evenodd" d="M157 117H395V340H157ZM164 124H388V336H164Z" fill="#fbe2b4"/>
   <rect x="271" y="124" width="10" height="212" fill="${CREAM}"/>
   <rect x="164" y="220" width="224" height="10" fill="${CREAM}"/>
   <path d="M172 132h54l-54 86zM380 140v34l-64 102h-22z" fill="#ffffff" opacity="0.24"/>
   <!-- Plump Rounded Terracotta Curtains -->
   <path d="M144 110h58q-8 66-36 116q14 48 16 108h-38z" fill="#db654d" stroke="#7a3426" stroke-width="2.4"/>
   <path d="M162 114q2 64-8 112M182 114q-4 58-22 110" fill="none" stroke="#f09278" stroke-width="4.5" opacity="0.72"/>
   <rect x="142" y="220" width="34" height="11" rx="5.5" fill="${GOLD}" stroke="#7a4c28" stroke-width="1.8"/>
   <path d="M408 110h-58q8 66 36 116q-14 48-16 108h38z" fill="#db654d" stroke="#7a3426" stroke-width="2.4"/>
   <path d="M390 114q-2 64 8 112M370 114q4 58 22 110" fill="none" stroke="#f09278" stroke-width="4.5" opacity="0.72"/>
   <rect x="376" y="220" width="34" height="11" rx="5.5" fill="${GOLD}" stroke="#7a4c28" stroke-width="1.8"/>
   <!-- 3D Rounded Window Sill -->
   <polygon points="142,334 410,334 420,352 132,352" fill="${WOOD_TOP}" stroke="${WOOD_DARK}" stroke-width="2.2"/>
   <rect x="132" y="352" width="288" height="14" rx="5" fill="${WOOD_MID}" stroke="${WOOD_DARK}" stroke-width="2.2"/>
   <!-- Cozy Potted Leafy Plant under left side of window -->
   <g transform="translate(152 384)" stroke="${INK}" stroke-width="2.2">
    <path d="M22 30Q4 4 14-12Q30-4 28 24Z" fill="#63b06b"/>
    <path d="M28 28Q30-10 46-14Q46 6 34 28Z" fill="#77c47a"/>
    <path d="M34 30Q54 6 64 16Q52 32 36 32Z" fill="#58a160"/>
    <path d="M12 28h36l-5 32H17z" fill="#d97b52"/>
    <rect x="9" y="24" width="42" height="9" rx="4" fill="#ea8f63"/>
   </g>
  </g>

  <!-- Standing Rounded 3D Bookshelf (middle shelf y=322 holds album & 4 mementos) -->
  <g>
   <polygon points="414,442 656,442 666,458 404,458" fill="#462818" opacity="0.24"/>
   <polygon points="414,152 426,138 644,138 656,152" fill="${WOOD_TOP}" stroke="${WOOD_DARK}" stroke-width="2.2"/>
   <rect x="416" y="152" width="238" height="292" rx="8" fill="${WOOD_MID}" stroke="${WOOD_DARK}" stroke-width="2.6"/>
   <rect x="428" y="164" width="214" height="260" rx="4" fill="#66402e"/>
   ${topBooks}
   <polygon points="428,238 642,238 646,247 424,247" fill="${WOOD_TOP}"/>
   <rect x="424" y="247" width="222" height="10" rx="2" fill="${WOOD_MID}" stroke="${WOOD_DARK}" stroke-width="1.6"/>
   <rect x="428" y="257" width="214" height="66" fill="#7a4e38"/>
   <polygon points="428,318 642,318 648,328 422,328" fill="${WOOD_TOP}" stroke="${WOOD_DARK}" stroke-width="1.6"/>
   <rect x="422" y="328" width="226" height="10" rx="2" fill="${WOOD_MID}" stroke="${WOOD_DARK}" stroke-width="1.6"/>
   ${bottomBooks}
   <rect x="416" y="422" width="238" height="22" rx="4" fill="${WOOD_DARK}"/>
  </g>

  <!-- Harbor Entrance Door (x:878..1052) -->
  <g>
   <path fill-rule="evenodd" d="M878 146q0-16 16-16h142q16 0 16 16v298H878ZM904 172H1026V288H904Z" fill="${WOOD_DARK}" stroke="${INK}" stroke-width="2.4"/>
   <path fill-rule="evenodd" d="M890 158q0-9 9-9h132q9 0 9 9v284H890ZM904 172H1026V288H904Z" fill="${WOOD_MID}"/>
   <g stroke="#7c482e" stroke-width="2" opacity="0.65">
    <line x1="916" y1="294" x2="916" y2="438"/><line x1="942" y1="294" x2="942" y2="438"/>
    <line x1="968" y1="294" x2="968" y2="438"/><line x1="994" y1="294" x2="994" y2="438"/>
    <line x1="1020" y1="294" x2="1020" y2="438"/>
   </g>
   <rect x="904" y="172" width="122" height="116" rx="10" fill="none" stroke="${WOOD_DARK}" stroke-width="6"/>
   <rect x="961" y="172" width="8" height="116" fill="${WOOD_DARK}"/>
   <rect x="904" y="226" width="122" height="8" fill="${WOOD_DARK}"/>
   <rect x="898" y="322" width="18" height="42" rx="7" fill="#5d3826"/>
   <circle cx="907" cy="336" r="10" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>
   <circle cx="904" cy="333" r="3.5" fill="${CREAM}"/>
   <polygon points="876,442 1054,442 1060,450 870,450" fill="#8b593c" stroke="#5d3826" stroke-width="1.6"/>
   <path d="M950 118h32M966 118v12" stroke="${WOOD_DARK}" stroke-width="4.5" fill="none"/>
  </g>

  <!-- Warm Sunbeam + Gently Floating Sun Dust Motes -->
  <polygon points="162,340 400,340 648,656 226,656" fill="url(#of-sunbeam)"/>
  <g class="of-motes" fill="#fff9d6" opacity="0.75">
   <circle cx="272" cy="414" r="4"/>
   <circle cx="348" cy="456" r="3"/>
   <circle cx="412" cy="428" r="3.5"/>
   <circle cx="298" cy="496" r="2.8"/>
  </g>
 </svg>`
}

function deskChairSvg() {
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 160" width="150" height="160" aria-hidden="true" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
  <path d="M38 102L30 148M112 102L120 148M52 102L50 138M98 102L100 138" stroke="${WOOD_DARK}" stroke-width="7"/>
  <path d="M26 24Q75 8 124 24L118 82H32Z" fill="${WOOD_MID}"/>
  <path d="M40 30V78M62 26V78M88 26V78M110 30V78" stroke="${WOOD_DARK}" stroke-width="5.5"/>
  <path d="M22 22Q75 4 128 22Q128 34 118 36Q75 22 32 36Q22 34 22 22Z" fill="${WOOD_LIGHT}"/>
  <ellipse cx="75" cy="92" rx="50" ry="17" fill="${TEAL}"/>
  <ellipse cx="75" cy="89" rx="41" ry="11" fill="#3aa69f" stroke="none"/>
 </svg>`
}

function deskOccluderSvg() {
 // Rounded, chunky 3/4 oblique oak detective desk (576x206, flush top edge for exact occlusion).
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 206" width="576" height="206" aria-hidden="true" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">
  <defs>
   <linearGradient id="of-desk-top" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#f7d396"/>
    <stop offset="100%" stop-color="#e5b06e"/>
   </linearGradient>
   <linearGradient id="of-desk-front" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#c47e4c"/>
    <stop offset="100%" stop-color="#9e5e37"/>
   </linearGradient>
  </defs>
  <ellipse cx="288" cy="184" rx="264" ry="19" fill="#462818" opacity="0.24" stroke="none"/>
  <rect x="74" y="106" width="20" height="66" rx="5" fill="${WOOD_DARK}"/>
  <rect x="482" y="106" width="20" height="66" rx="5" fill="${WOOD_DARK}"/>
  <rect x="92" y="120" width="392" height="14" fill="#6f412b" opacity="0.85"/>
  <polygon points="20,94 52,72 52,138 20,148" fill="${WOOD_DARK}"/>
  <polygon points="556,94 524,72 524,138 556,148" fill="${WOOD_DARK}"/>
  <rect x="26" y="108" width="26" height="86" rx="6" fill="${WOOD_MID}"/>
  <rect x="524" y="108" width="26" height="86" rx="6" fill="${WOOD_MID}"/>
  <rect x="24" y="92" width="528" height="54" rx="8" fill="url(#of-desk-front)"/>
  <rect x="60" y="102" width="192" height="34" rx="7" fill="#d4905c" stroke="${WOOD_DARK}" stroke-width="2.2"/>
  <ellipse cx="156" cy="119" rx="11" ry="6" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>
  <rect x="324" y="102" width="192" height="34" rx="7" fill="#d4905c" stroke="${WOOD_DARK}" stroke-width="2.2"/>
  <ellipse cx="420" cy="119" rx="11" ry="6" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>
  <!-- Cute star detective crest on desk front -->
  <circle cx="288" cy="119" r="14" fill="${TEAL}" stroke="${WOOD_DARK}" stroke-width="2"/>
  <path d="M288 110l2.6 5.4 6 .8-4.4 4.2 1 6-5.2-2.8-5.2 2.8 1-6-4.4-4.2 6-.8z" fill="${GOLD}" stroke="none"/>
  <!-- 3/4 Oblique Tabletop Surface (y=2..86) -->
  <polygon points="52,2 524,2 566,86 10,86" fill="url(#of-desk-top)"/>
  <g stroke="#be8048" stroke-width="2" opacity="0.4" fill="none">
   <path d="M80 20Q210 14 340 22T504 20"/>
   <path d="M58 46Q200 54 330 44T528 48"/>
   <path d="M40 70Q188 64 360 72T544 68"/>
  </g>
  <rect x="10" y="84" width="556" height="14" rx="6" fill="${WOOD_MID}"/>
  <line x1="18" y1="87" x2="558" y2="87" stroke="#fff0c6" stroke-width="2.4" opacity="0.72"/>
 </svg>`
}

function drawerChestSvg() {
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 172 168" width="172" height="168" aria-hidden="true" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
  <polygon points="16,60 80,22 154,44 98,86" fill="${WOOD_TOP}"/>
  <g transform="translate(80 26)">
   <path d="M8 15L4 0M15 14L14 -3M22 15L26 1" stroke-width="4.5" stroke="${CORAL}"/>
   <path d="M15 14L14 -3" stroke-width="4.5" stroke="${GOLD}"/>
   <path d="M22 15L26 1" stroke-width="4.5" stroke="${TEAL}"/>
   <path d="M4 13h22l-2 20H6z" fill="${CREAM}" stroke="${INK}" stroke-width="2.2"/>
   <ellipse cx="15" cy="13" rx="11" ry="4" fill="#dfcfa8" stroke="${INK}" stroke-width="1.8"/>
  </g>
  <polygon points="18,64 96,88 96,154 18,126" fill="${WOOD_DARK}"/>
  <polygon points="96,88 152,46 152,112 96,154" fill="${WOOD_MID}"/>
  <polygon points="103,92 146,58 146,84 103,118" fill="${WOOD_LIGHT}" stroke="${WOOD_DARK}" stroke-width="2.2"/>
  <circle cx="125" cy="88" r="5.5" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>
  <polygon points="103,122 146,88 146,112 103,146" fill="${WOOD_LIGHT}" stroke="${WOOD_DARK}" stroke-width="2.2"/>
  <circle cx="125" cy="118" r="5.5" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>
  <path d="M24 128v12M92 152v12M146 114v12" stroke="${WOOD_DARK}" stroke-width="7"/>
 </svg>`
}

function trayObliqueSvg() {
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 134 78" width="134" height="78" aria-hidden="true" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
  <polygon points="10,46 40,39 46,52 16,58" fill="${TEAL}"/>
  <polygon points="10,24 40,10 124,40 94,60" fill="${WOOD_TOP}"/>
  <polygon points="20,24 41,15 112,41 91,53" fill="#d8a268" stroke="none"/>
  <polygon points="10,24 94,60 94,70 10,34" fill="${WOOD_MID}"/>
  <polygon points="94,60 124,40 124,50 94,70" fill="${WOOD_DARK}"/>
  <path d="M40 26L92 45" stroke="#fff7d8" stroke-width="3" opacity="0.75" fill="none"/>
 </svg>`
}

function hatObliqueSvg(variant = '') {
 const peekBell = variant === 'peek'
  ? `<g class="hat-bell-peek">
      <path d="M68 62c0-12 20-12 20 0z" fill="${GOLD}" stroke="${INK}" stroke-width="2.2"/>
      <rect x="65" y="61" width="26" height="7" rx="3.5" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>
      <circle cx="78" cy="70" r="3.6" fill="${WOOD_MID}" stroke="${INK}" stroke-width="1.6"/>
      <path d="M92 49l6-5M94 57h7" stroke="#ffe169" stroke-width="2.8" fill="none"/>
     </g>`
  : ''

 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 82" width="112" height="82" aria-hidden="true" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
  ${peekBell}
  <ellipse cx="52" cy="56" rx="45" ry="16" fill="${WOOD_MID}"/>
  <ellipse cx="52" cy="54" rx="42" ry="13" fill="${TEAL}"/>
  <path d="M17 52Q19 14 52 16Q85 14 87 52Q52 63 17 52Z" fill="#c78048"/>
  <path d="M34 52Q38 18 52 17Q66 18 70 52M23 36Q52 29 81 36" fill="none" stroke="${WOOD_DARK}" stroke-width="2"/>
  <ellipse cx="52" cy="14" rx="7.5" ry="5" fill="${WOOD_MID}"/>
  <path d="M18 48Q52 57 86 48v7Q52 64 18 55z" fill="${TEAL}"/>
  <path d="M31 49l2.2 4.4 4.8.7-3.4 3.2.8 4.6-4.4-2.2-4.4 2.2.8-4.6-3.4-3.2 4.8-.7z" fill="${GOLD}" stroke="${INK}" stroke-width="1.4"/>
 </svg>`
}

function bellObliqueSvg(variant = 'desk') {
 if (variant === 'mount_target') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 82 82" width="82" height="82" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
   <circle cx="41" cy="41" r="34" fill="#fff8d6" opacity="0.78" stroke="${GOLD}" stroke-width="3" stroke-dasharray="7 5"/>
   <path d="M22 53c8-8 2-27 19-27s11 19 19 27z" fill="${GOLD}" opacity="0.82" stroke="${INK}" stroke-width="2.2" stroke-dasharray="4 3"/>
   <circle cx="41" cy="58" r="5.5" fill="${WOOD_MID}" opacity="0.8"/>
  </svg>`
 }
 const ringTop = variant === 'mounted'
  ? `<path d="M26 14h30M41 14v10" stroke="${WOOD_DARK}" stroke-width="4.5" fill="none"/>`
  : ''
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 82 82" width="82" height="82" aria-hidden="true" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
  ${ringTop}
  <path d="M34 27v-7a7 7 0 0 1 14 0v7" fill="${GOLD}"/>
  <circle cx="41" cy="65" r="7.5" fill="${WOOD_MID}"/>
  <path d="M16 59C29 49 16 22 41 22C66 22 53 49 66 59Z" fill="${GOLD}"/>
  <path d="M53 32Q52 50 32 57h31Q56 52 53 32" fill="#e6942a" stroke="none"/>
  <rect x="13" y="55" width="56" height="11" rx="5.5" fill="${GOLD}"/>
  <path d="M29 38q1-9 7-11" fill="none" stroke="#fffbe0" stroke-width="3.5"/>
 </svg>`
}

function boxObliqueSvg() {
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 114" width="120" height="114" aria-hidden="true" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
  <polygon points="86,44 110,30 110,86 86,100" fill="${WOOD_DARK}"/>
  <polygon points="14,44 86,44 86,100 14,100" fill="${WOOD_MID}"/>
  <rect x="41" y="44" width="19" height="56" fill="${CORAL}"/>
  <polygon points="93,40 103,34 103,89 93,95" fill="#bd543b"/>
  <polygon points="10,30 34,18 114,18 88,30" fill="#f7be6d"/>
  <polygon points="10,30 88,30 88,45 10,45" fill="#e8a24e"/>
  <polygon points="88,30 114,18 114,33 88,45" fill="${WOOD_MID}"/>
  <polygon points="39,30 60,18 78,18 57,30" fill="${CORAL}"/>
  <rect x="40" y="30" width="19" height="15" fill="${CORAL}"/>
  <path d="M60 22Q36 18 42 7Q50 0 60 22Q70 0 78 7Q84 18 60 22Z" fill="${CORAL}"/>
  <path d="M50 64l3.2 6.4 7 1-5 5 1.2 6.8-6.4-3.3-6.4 3.3 1.2-6.8-5-5 7-1z" fill="${GOLD}" stroke="${INK}" stroke-width="1.8"/>
 </svg>`
}

function bookObliqueSvg() {
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 76" width="108" height="76" aria-hidden="true" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
  <polygon points="10,48 76,60 98,30 98,40 76,68 10,56" fill="${WOOD_DARK}"/>
  <polygon points="14,46 75,57 95,31 95,38 75,63 14,52" fill="${CREAM}" stroke="none"/>
  <polygon points="10,46 35,12 98,24 74,58" fill="${TEAL}"/>
  <path d="M18 47L42 14" stroke="${GOLD}" stroke-width="2.5"/>
  <polygon points="26,42 45,18 88,26 70,51" fill="none" stroke="${GOLD}" stroke-width="2"/>
  <ellipse cx="58" cy="32" rx="11" ry="8" fill="#a2ebe8" stroke="${INK}" stroke-width="2.2"/>
  <path d="M65 38l9 8" stroke="${INK}" stroke-width="5"/>
  <path d="M53 29q3-2.5 7-2" stroke="#ffffff" stroke-width="2.2" fill="none"/>
 </svg>`
}

registerAssets({
 office_backdrop: {kind: 'svg', render: officeBackdropSvg, displayW: 1840, displayH: 1040, defaultAnchor: [0, 0]},
 office_room_shell: {kind: 'svg', render: officeRoomShellSvg, displayW: 1840, displayH: 1040, defaultAnchor: [0, 0]},
 office_desk_chair: {kind: 'svg', render: deskChairSvg, displayW: 146, displayH: 156, defaultAnchor: [0.5, 0.94]},
 office_desk_occluder: {kind: 'svg', render: deskOccluderSvg, displayW: 576, displayH: 206, defaultAnchor: [0.5, 0.96]},
 office_drawer_chest: {kind: 'svg', render: drawerChestSvg, displayW: 184, displayH: 178, defaultAnchor: [0.5, 0.92]},
 office_tray_oblique: {kind: 'svg', render: trayObliqueSvg, displayW: 138, displayH: 80, defaultAnchor: [0.5, 0.86]},
 office_hat_oblique: {kind: 'svg', render: hatObliqueSvg, displayW: 118, displayH: 86, defaultAnchor: [0.5, 0.88]},
 office_bell_oblique: {kind: 'svg', render: bellObliqueSvg, displayW: 86, displayH: 84, defaultAnchor: [0.5, 0.88]},
 office_box_oblique: {kind: 'svg', render: boxObliqueSvg, displayW: 132, displayH: 124, defaultAnchor: [0.5, 0.92]},
 office_book_oblique: {kind: 'svg', render: bookObliqueSvg, displayW: 114, displayH: 80, defaultAnchor: [0.5, 0.86]}
})

export const officeSurfaces = {
 window_sill: {xMin: 164, xMax: 388, y: 346},
 bookshelf_display: {xMin: 434, xMax: 638, y: 322},
 wall_above_shelf: {x: 534, y: 104},
 wall_clue_zone: {xMin: 660, xMax: 860, yMin: 90, yMax: 300},
 door_header: {x: 966, y: 114},
 doormat: {x: 974, y: 504},
 left_wall_floor: {x: 122, y: 590},
 desk_seat_floor: {x: 616, y: 546},
 desk_top: {xMin: 295, xMax: 771, yBack: 498, yFront: 584, yMid: 568},
 right_floor_parcel: {x: 904, y: 644}
}

export const officeSceneSpec = {
 id: 'office',
 label: 'たんていじむしょ',
 width: STAGE_WIDTH,
 height: STAGE_HEIGHT,
 surfaces: officeSurfaces,
 buildNodes(s) {
  const p = s.phase
  const nodes = [
   {id: 'backdrop', assetId: 'office_backdrop', layer: 'backdrop', x: -320, y: -120, w: 1840, h: 1040, anchor: [0, 0], z: 100, bleed: true},
   {id: 'room-shell', assetId: 'office_room_shell', layer: 'room_shell', x: -320, y: -120, w: 1840, h: 1040, anchor: [0, 0], z: 200, bleed: true},
   p >= 1 ? {
    id: 'decor-spot-wall', actionId: 'decor-spot-wall', assetId: s.decorSpots.wall, layer: 'wall_fixtures',
    x: 534, y: 104, w: 116, h: 74, anchor: [0.5, 0.5], z: 310,
    interactive: true, ariaLabel: 'かべの かざりを えらぶ', classes: 'stage-wall-prop'
   } : null,
   {
    id: 'clock', actionId: 'clock', assetId: 'clock', layer: 'wall_fixtures',
    x: 762, y: 126, w: 76, h: 76, anchor: [0.5, 0.5], z: 312,
    interactive: true, ariaLabel: 'とけい', classes: 'stage-wall-prop'
   },
   {
    id: 'board', actionId: 'board', assetId: 'board', layer: 'wall_fixtures',
    x: 706, y: 248, w: 106, h: 96, anchor: [0.5, 0.5], z: 314,
    interactive: true, label: 'おねがい', ariaLabel: 'おねがいボード', classes: 'stage-wall-prop'
   },
   {
    id: 'map', actionId: 'map', assetId: 'map', layer: 'wall_fixtures',
    x: 814, y: 250, w: 96, h: 92, anchor: [0.5, 0.5], z: 316,
    interactive: true, label: 'ちず', ariaLabel: 'まちの ちず', classes: 'stage-wall-prop'
   },
   (p === 0 && s.hatLifted) ? {
    id: 'door-mount', actionId: 'mount', assetId: 'office_bell_oblique', variant: 'mount_target', layer: 'wall_fixtures',
    x: 966, y: 114, w: 80, h: 80, anchor: [0.5, 0.5], z: 320,
    interactive: true, label: 'ドアに つける', ariaLabel: 'ドアに すずを つける', classes: 'stage-gentle-cue'
   } : null,
   p >= 1 ? {
    id: 'ring', actionId: 'ring', assetId: 'office_bell_oblique', variant: 'mounted', layer: 'wall_fixtures',
    x: 966, y: 116, w: 68, h: 68, anchor: [0.5, 0.5], z: 320,
    interactive: true, ariaLabel: 'ドアの すず'
   } : null,
   {
    id: 'decor-spot-window', actionId: 'decor-spot-window', assetId: s.decorSpots.window, layer: 'back_furniture',
    x: 276, y: 346, w: 96, h: 96, anchor: [0.5, 0.92], z: 410,
    interactive: true, ariaLabel: 'まどべの かざりを えらぶ', shadow: {w: 70, h: 16, oy: -2, opacity: 0.24}
   },
   {
    id: 'album', actionId: 'album', assetId: 'album', layer: 'back_furniture',
    x: 470, y: 322, w: 70, h: 70, anchor: [0.5, 0.92], z: 415,
    interactive: true, label: 'アルバム', ariaLabel: 'おもいで アルバム', shadow: {w: 74, h: 14, oy: -2, opacity: 0.22}
   },
   p === 4 ? {
    id: 'memento-recipe', assetId: 'ribbon', layer: 'back_furniture',
    x: 524, y: 322, w: 40, h: 40, anchor: [0.5, 0.92], z: 416, shadow: {w: 66, h: 14, oy: -2, opacity: 0.18}
   } : null,
   s.water.restored ? {
    id: 'memento-water', assetId: 'flower', layer: 'back_furniture',
    x: 558, y: 322, w: 40, h: 40, anchor: [0.5, 0.92], z: 416, shadow: {w: 66, h: 14, oy: -2, opacity: 0.18}
   } : null,
   s.cargo.delivered ? {
    id: 'memento-cargo', assetId: 'shell', layer: 'back_furniture',
    x: 592, y: 322, w: 40, h: 40, anchor: [0.5, 0.92], z: 416, shadow: {w: 66, h: 14, oy: -2, opacity: 0.18}
   } : null,
   s.party.served ? {
    id: 'memento-party', assetId: 'teacup', layer: 'back_furniture',
    x: 624, y: 322, w: 40, h: 40, anchor: [0.5, 0.92], z: 416, shadow: {w: 66, h: 14, oy: -2, opacity: 0.18}
   } : null,
   {
    id: 'drawer', actionId: 'drawer', assetId: 'office_drawer_chest', layer: 'back_furniture',
    x: 122, y: 590, w: 184, h: 178, anchor: [0.5, 0.92], z: 430,
    interactive: true, ariaLabel: 'ひきだし', shadow: {w: 86, h: 18, ox: 4, oy: 0, opacity: 0.25}
   },
   {
    id: 'desk-chair', assetId: 'office_desk_chair', layer: 'back_furniture',
    x: 616, y: 528, w: 146, h: 156, anchor: [0.5, 0.94], z: 445, shadow: {w: 78, h: 16, oy: 0, opacity: 0.22}
   },
   p === 1 ? {
    id: 'request', actionId: 'request', assetId: 'popo', variant: 'worried', layer: 'mid_actors',
    x: 974, y: 504, w: 190, h: 190, anchor: [0.5, 0.94], z: 525,
    interactive: true, label: 'ポポ', ariaLabel: 'おきゃくさんの ポポに はなしかける',
    shadow: {w: 66, h: 16, oy: -2, opacity: 0.26}, classes: 'stage-actor-idle stage-pop-actor'
   } : null,
   {
    id: 'companion', actionId: 'companion', assetId: 'mil', variant: p <= 1 ? 'curious' : 'happy', layer: 'mid_actors',
    x: 616, y: 546, w: 228, h: 228, anchor: [0.5, 0.94], z: 532,
    interactive: true, ariaLabel: 'あいぼうの ミルに はなしかける',
    classes: 'stage-actor-idle stage-pop-actor'
   },
   {
    id: 'work-desk', assetId: 'office_desk_occluder', layer: 'mid_occluder',
    x: 538, y: 694, w: 576, h: 206, anchor: [0.5, 0.96], z: 610, blocksPointer: true
   },
   p === 0 ? {
    id: 'tray', actionId: 'tray', assetId: 'office_tray_oblique', layer: 'surface_props',
    x: 364, y: 566, w: 138, h: 80, anchor: [0.5, 0.86], z: 712,
    interactive: true, ariaLabel: 'かたむいた トレー', shadow: {w: 84, h: 20, oy: 2, opacity: 0.22}
   } : {
    id: 'decor-spot-desk', actionId: 'decor-spot-desk', assetId: s.decorSpots.desk, layer: 'surface_props',
    x: 370, y: 566, w: 88, h: 88, anchor: [0.5, 0.90], z: 712,
    interactive: true, ariaLabel: 'つくえの かざりを えらぶ', shadow: {w: 70, h: 18, oy: -2, opacity: 0.22}
   },
   (p === 0 && s.hatLifted) ? {
    id: 'desk-bell', actionId: 'mount', assetId: 'office_bell_oblique', variant: 'desk', layer: 'surface_props',
    x: 522, y: 574, w: 86, h: 84, anchor: [0.5, 0.88], z: 716,
    interactive: true, label: 'すずを ドアへ', ariaLabel: 'みつかった すずを ドアに つける',
    shadow: {w: 70, h: 18, oy: -2, opacity: 0.24}, classes: 'stage-gentle-cue'
   } : {
    id: 'hat', actionId: 'hat', assetId: 'office_hat_oblique', variant: p === 0 ? 'peek' : 'default', layer: 'surface_props',
    x: 522, y: 574, w: 118, h: 86, anchor: [0.5, 0.88], z: 716,
    interactive: true, ariaLabel: 'ぼうし', shadow: {w: 84, h: 20, oy: -2, opacity: 0.24},
    classes: p === 0 ? 'stage-hat-peek' : ''
   },
   {
    id: 'book', actionId: 'book', assetId: 'office_book_oblique', layer: 'surface_props',
    x: 714, y: 568, w: 114, h: 80, anchor: [0.5, 0.86], z: 718,
    interactive: true, ariaLabel: 'たんてい てちょう', shadow: {w: 84, h: 18, oy: 2, opacity: 0.22}
   },
   {
    id: 'box', actionId: 'box', assetId: 'office_box_oblique', layer: 'surface_props',
    x: 904, y: 644, w: 132, h: 124, anchor: [0.5, 0.92], z: 740,
    interactive: true, ariaLabel: 'からの はこ', shadow: {w: 86, h: 18, ox: 2, oy: 0, opacity: 0.26}
   }
  ]

  return nodes.filter(Boolean)
 }
}
