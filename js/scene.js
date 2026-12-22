// Harbour scenery. Coordinates form grounded perspective spaces for interactive play.
const repeat = (n, f) => Array.from({length: n}, (_, i) => f(i)).join('')
const g = (x, y, s, a) => `<g transform="translate(${x} ${y}) scale(${s})">${a}</g>`
const r = (x, y, w, h, c, b = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${b}" fill="${c}"/>`
const e = (x, y, w, h, c) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`
const p = (d, c = 'none', line = 'none', w = 2) => `<path d="${d}" fill="${c}" stroke="${line}" stroke-width="${w}"/>`
const grad = (id, a, b) => `<linearGradient id="bg-${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
const cream = '#fff1ca', wood = '#904d37', deep = '#603d34', aqua = '#458782', jade = '#417a62'
const defs = `<defs>
${grad('sky', '#77ccde', '#ffefc7')}${grad('sea', '#3d99a7', '#8ce0d4')}${grad('land', '#84bb75', '#d9d77c')}
${grad('leaf', '#afcc5a', '#538656')}${grad('desk', '#f5bc71', '#c37a46')}${grad('pane', '#8ad6e1', '#ffefb4')}
${grad('wall', '#f7cf92', '#e69e63')}${grad('wall2', '#abd4bc', '#589793')}
<pattern id="bg-dots" width="28" height="36" patternUnits="userSpaceOnUse">${p('M14 7l4 6-4 6-4-6zM0 27l4 6h-8z', '#fff4ca50')}</pattern>
<clipPath id="bg-view">${r(0, 0, 245, 254, cream, 16)}</clipPath>
<clipPath id="bg-bay">${p('M0 0H1000V600H0Z', cream)}</clipPath>
</defs>`

function tree(x, y, s = 1) {
 return g(x, y, s, e(3, 0, 39, 7, '#29544839') + p('M-8 0L-4-67H5L9 0Z', wood) +
  e(0, -81, 38, 53, jade) + e(-18, -68, 30, 33, jade) + e(20, -68, 29, 27, jade) +
  e(-4, -92, 36, 49, 'url(#bg-leaf)') + e(-25, -76, 23, 29, 'url(#bg-leaf)') +
  p('M-30-112q8-18 22-18M-21-84l3-3M11-101l1-1', 'none', '#ffe282', 6) +
  e(18, -80, 6, 6, '#f99144') + e(-19, -65, 5, 5, '#ffd355'))
}

const shrub = (x, y, s) => g(x, y, s, e(0, 2, 52, 25, jade) + e(-25, -13, 26, 26, 'url(#bg-leaf)') + e(10, -22, 32, 32, 'url(#bg-leaf)') + e(35, -7, 21, 21, 'url(#bg-leaf)') + repeat(9, i => e(i * 11 - 42, -i * 23 % 30, 4, 4, [cream, '#f7946b', '#ffd349'][i % 3])))

function house(x, y, s, i) {
 const roof = ['#c8583e', '#4a8690', '#df913c'][i % 3]
 return g(x, y, s, r(-49, -103, 98, 103, [cream, '#ffdc9b', '#f6ad83'][i % 3], 3) +
  r(23, -156, 15, 54, wood) + r(20, -158, 21, 7, '#b56242', 2) +
  p('M-48-104L0-157L48-104V-88H-48Z', '#ffdf9c') +
  p('M-56-94L0-158L56-94', 'none', deep, 15) + p('M-57-99L0-163L57-99', 'none', roof, 13) +
  e(0, -111, 13, 13, cream) + e(0, -111, 10, 10, aqua) + p('M0-121v20M-10-111h20', 'none', cream, 3) +
  repeat(2, k => g(-24 + k * 48, -66, 1, r(-15, -19, 30, 36, '#fffbe0', 4) + r(-11, -15, 22, 28, '#557b80', 5) + p('M0-15V13M-11-2H11', 'none', cream, 3) + r(-17, 10, 34, 6, wood, 2))) +
  p('M-15 0V-20a15 15 0 0 1 30 0V0Z', roof) + e(8, -11, 2, 2, cream) + r(-49, -44, 98, 7, wood) +
  repeat(8, k => r(-52 + 13 * k, -45, 13, 15, k % 2 ? cream : roof, 4)))
}

function boat(x, y, s) {
 return g(x, y, s, e(0, 4, 51, 5, '#226e8b50') + p('M-45-16H44L29 0H-30Z', wood) + p('M-45-16H44M0-16V-94', 'none', deep, 3) + p('M-5-86V-22H-41ZM5-70L37-22H5Z', cream) + p('M0-95l24 6-24 7Z', '#ec6643'))
}

const sky = r(0, 0, 1000, 350, 'url(#bg-sky)') + e(796, 95, 69, 69, '#fff9d248') + e(796, 95, 49, 49, '#ffefad') +
 repeat(5, i => g(i * 232 - 25, 48 + i * 73 % 145, .57 + i % 3 * .22, '<g class="bg-cloud">' + p('M0 0Q0-23 38-21C44-82 119-76 127-34Q165-47 179-12Q215-16 220 0Z', '#fff9e6da') + '</g>')) +
 p('M0 222Q95 124 264 235T570 231T831 203T1000 229V324H0Z', '#87b7a1') +
 p('M0 192Q149 204 326 283T724 263T1000 195V313H0Z', '#619b81') +
 repeat(22, i => house(i * 49, 295 - i % 4 * 4, .18 + i % 4 * .038, i)) +
 repeat(3, i => g(630 + 38 * i, 87 + i % 2 * 16, .9 - i * .16, p('M0 0Q10-3 16 6Q20-4 32-6', 'none', '#416976', 3)))

const sea = r(0, 260, 1000, 340, 'url(#bg-sea)') +
 '<g class="bg-wave">' + repeat(96, i => r(i * 193 % 1000, 268 + (i * 71 % 322), 6 + i * 7 % 48, 2 + i % 3, '#fffee779', 3)) + '</g>' +
 g(206, 315, .44, '<g class="bg-boat">' + boat(0, 0, 1) + '</g>') + boat(718, 295, .3)

const quay = (x, k) => g(x, 0, 1, repeat(4, i => tree(i * 85, 360 - i * 15, .82)) + r(-47, 344, 317, 34, '#b77e5a', 10) + repeat(4, i => house(i * 83, 350, 1.2 - i * .16, k + i)) + r(-47, 348, 320, 9, cream, 3))

const title = sky + sea + boat(887, 388, .84) + quay(-38, 1) + quay(779, 0) + boat(292, 470, 1.3) +
 p('M0 460Q215 550 477 520T1000 450V600H0Z', 'url(#bg-land)') + repeat(10, i => shrub(i < 5 ? i * 55 : 1000 - (i - 5) * 55, 535 + i % 3 * 32, 1.6))

// Square: open sunlit cobblestone plaza in lower half so fountain, water channels, Pipi, and picnic cloth sit grounded in the world.
const cobble = repeat(110, i => r(i * 123 % 988, 312 + i * 37 % 288, 24 + i % 6 * 3, 10, i % 2 ? '#ffebbc' : '#e2b27f', 6))
const square = sky + r(0, 248, 1000, 62, 'url(#bg-sea)') +
 r(0, 298, 1000, 302, '#efc893') + r(0, 298, 1000, 10, '#fff2cf') + cobble +
 repeat(7, i => house(i < 4 ? i * 102 : 715 + (i - 4) * 126, 304, .98 + i % 3 * .22, i)) +
 tree(115, 328, 1.55) + tree(926, 336, 1.65) + shrub(52, 336, 1.3) + shrub(842, 326, 1.2) +
 p('M0 9Q470 112 1000 13', 'none', deep, 3) +
 repeat(24, i => g(i * 43, 9 + 52 * Math.sin(i * Math.PI / 23), 1, p('M0 0l12 25L26 0Z', ['#df6953', cream, '#e8a92d', aqua][i % 4])))

function boards(y, n) {
 return repeat(n, i => g(0, y + i * 43, 1, r(0, 0, 1000, 43, wood) + r(0, 0, 1000, 40, 'url(#bg-desk)', 3) +
  repeat(6, j => g(j * 178 + (i % 2) * 48, 0, 1, p('M0 10q29-6 72 0t93-2M38 30q50 5 100 0', 'none', '#99512845') + e(28, 21, 10, 3, '#ae673f69') + e(151, 12, 3, 3, wood)))))
}

// Port: expansive living harbor bay (y:240..435) + grounded timber foreground pier (y:435..600).
const port = sky + r(0, 232, 1000, 220, 'url(#bg-sea)') +
 '<g class="bg-wave">' + repeat(72, i => r(i * 193 % 1000, 240 + (i * 53 % 192), 8 + i * 7 % 44, 2 + i % 3, '#fffee780', 3)) + '</g>' +
 // Distant side piers & lighthouse silhouette for spatial depth
 quay(-150, 2) +
 // Pipi's far landing pier on the right bay edge
 g(820, 330, 1, r(0, 0, 190, 26, '#b77e5a', 6) + r(0, 0, 190, 8, '#f0be84', 4) + r(16, 22, 14, 24, wood) + r(84, 22, 14, 24, wood)) +
 // Foreground wooden pier planks
 boards(432, 4) +
 repeat(6, i => g(i * 191 + 25, 446, 1, r(-12, -52, 24, 52, wood, 5) + e(0, -52, 12, 5, '#ffd197') + r(-14, -42, 28, 10, cream, 4) + (i < 5 ? p('M0-36q92 44 191 0', 'none', '#ffe8b8', 6) : '')))

const map = sky + sea + p('M-15 599V80Q124-21 283 30T654 14Q896-40 978 96Q1030 230 827 278Q674 301 663 409Q656 494 457 512T-15 599Z', '#ffe09f', cream, 11) +
 p('M-15 557V60Q124-41 283 10T654-6Q896-60 957 96Q1006 212 807 258Q654 281 643 389Q636 474 437 492T-15 557Z', 'url(#bg-land)') +
 repeat(46, i => tree(i * 197 % 1000, i * 47 % 115, .42 + i % 3 * .14)) +
 repeat(35, i => e(i * 167 % 620, i * 59 % 377 + 108, 8, 3, '#69984b56')) +
 g(602, 408, 1, r(0, -5, 220, 60, wood) + repeat(15, i => r(i * 15, -8, 13, 58, '#e3a162', 2))) +
 p('M-30 451Q350 490 460 279T750 187M252 173Q442 179 461 279T630 425M462 280Q424 389 255 433', 'none', '#d2965c', 35) +
 p('M-30 451Q350 490 460 279T750 187M252 173Q442 179 461 279T630 425M462 280Q424 389 255 433', 'none', '#ffe0a4', 29) +
 repeat(6, i => tree(31 + i * 104, 300 + i % 2 * 27, .53)) + tree(556, 471, .86) + tree(40, 500, .84) + boat(922, 504, .87) + shrub(392, 485, .6)

function shelves(bake) {
 const x = bake ? 402 : 318
 const y = bake ? 86 : 92
 const s = bake ? 0.9 : 0.88
 return g(x, y, s, r(-10, -12, 320, 270, wood, 12) + r(0, 0, 300, 248, deep, 9) + repeat(3, i => g(0, 84 + i * 81, 1,
  (bake ? repeat(6, j => g(27 + j * 49, 0, 1, r(-18, -51, 36, 51, ['#e2c07f', '#d17854', '#b6d4b3'][(i + j) % 3], 10) + r(-15, -56, 30, 8, '#f1ac60', 3) + r(-13, -37, 26, 19, cream, 4) + r(-13, -50, 5, 38, '#ffffff50', 3))) :
   repeat(15, j => g(10 + j * 20, 0, 1, r(-8, -50 - j * 13 % 29, 17, 50 + j * 13 % 29, [aqua, '#ca634a', '#e1a652', '#7c9b6a', '#853f36'][(i + j) % 5], 2) + r(-8, -15, 17, 4, cream)))) +
  r(-18, -3, 336, 14, 'url(#bg-desk)', 5))))
}

const windowView = g(44, 88, 0.92, r(-21, -21, 287, 299, wood, 24) + r(-14, -14, 273, 284, '#ffd599', 21) +
 '<g clip-path="url(#bg-view)">' + g(-118, -10, .51, sky + sea) + p('M0 0H118L0 187ZM245 5V55L100 254H65Z', '#fffbe33d') + '</g>' +
 r(116, 0, 12, 254, cream) + r(0, 105, 245, 12, cream) + r(-28, 249, 301, 16, 'url(#bg-desk)', 5) +
 repeat(2, i => g(i * 245, 0, 1, `<g transform="scale(${i ? -1 : 1} 1)">` + p('M-17-15H69Q62 62 5 131Q28 179 31 239H-17Z', '#c9513f') + p('M10-13Q14 78 0 127L7 236M40-13Q33 80 0 127', 'none', '#ec8361', 7) + r(-18, 122, 37, 12, '#efb355', 4) + '</g>')))

function stoneOvenBay() {
 return g(23, 141, 1, p('M10 311V112C10 15 72 -5 188 -5s174 20 174 117V311Z', '#ab6753', deep, 5) +
  p('M36 311V114C36 35 86 19 188 19s147 21 147 95v197Z', '#d2a078', wood, 4) +
  repeat(8, i => p('M37 ' + (73 + i * 29) + 'H337', 'none', '#93654d', 2)) +
  r(8, 312, 357, 18, wood, 5) + r(16, 305, 340, 10, '#edba7e', 5))
}

function room(bake) {
 return r(0, 0, 1000, 600, bake ? 'url(#bg-wall)' : 'url(#bg-wall2)') + r(0, 0, 1000, 360, 'url(#bg-dots)') +
  r(0, 0, 1000, 21, wood) + r(0, 21, 1000, 8, '#ffc778') +
  repeat(26, i => r(39 * i, 355, 38, 217, bake ? '#b65a3f' : aqua)) + r(0, 350, 1000, 12, wood) + (bake ? stoneOvenBay() : windowView) + shelves(bake) +
  g(772, 66, 1, r(-11, -9, 226, 415, deep, 40) + r(0, 0, 204, 404, 'url(#bg-desk)', 33) +
   repeat(6, i => r(10 + 31 * i, 33, 29, 362, wood, 5)) + r(13, 25, 178, 174, deep, 27) + r(22, 34, 160, 156, 'url(#bg-pane)', 23) + r(95, 34, 12, 156, wood) + r(22, 108, 160, 10, wood) + r(16, 225, 27, 55, deep, 9) + e(30, 240, 14, 14, '#edac40') + e(26, 235, 5, 5, cream)) +
  p('M84 329H308L757 600H200Z', '#fff6a62b') + boards(458, 2) + r(0, 542, 1000, 58, wood) + r(0, 542, 1000, 10, deep) +
  repeat(5, i => r(10 + i * 200, 564, 180, 73, '#b8643b', 8))
}

const scenes = {title, map, office: room(false), bakery: room(true), square, port}

export function scene(id) {
 return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 1000 600" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
 <style>
 @keyframes tide-bg {to{transform:translate(10px,2px)}}
 @keyframes breeze-bg {to{transform:translateX(38px)}}
 @media(prefers-reduced-motion:no-preference){
 .bg-wave,.bg-boat{animation:tide-bg 4s ease-in-out infinite alternate}
 .bg-cloud{animation:breeze-bg 24s ease-in-out infinite alternate}}
 </style>${defs}${scenes[id] || title}</svg>`
}
