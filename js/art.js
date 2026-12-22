// Original vector props, in local game coordinates. No global paint IDs.
const ink = '#533632', ivory = '#fff5da', peach = '#e8815a', teal = '#237d79', blue = '#3479ad',
 gold = '#ffbd4a', oak = '#c37a47', dark = '#905036', sky = '#98dfdf', green = '#76a864', berry = '#e46c86'
const p = (d, f = 'none', w = 2.4, s = ink) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`
const e = (x, y, r, h, f, w = 2) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${f}" stroke-width="${w}"/>`
const r = (x, y, w, h, f, c = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${c}"/>`
const g = (t, body) => `<g transform="${t}">${body}</g>`
const pair = body => body + g('translate(100 0) scale(-1 1)', body)
const shine = d => p(d, 'none', 3, '#fff5cf')
const star = 'M43 12Q50 -2 57 12L67 32L89 35Q101 37 92 47L76 63L80 85Q82 97 70 91L50 81L30 91Q18 97 20 85L24 63L8 47Q-1 37 11 35L33 32Z'
const smallStar = (x, y, k = .25) => g(`translate(${x - 50 * k} ${y - 50 * k}) scale(${k})`, p(star, gold, 5))

const bell = p('M40 25V15a10 10 0 0 1 20 0V25', gold) + e(50, 84, 10, 11, oak) + p('M14 74C33 62 12 21 50 20C88 21 67 62 86 74Z', gold) + p('M70 37Q67 62 38 72H82Q74 65 70 37', '#e59229', 0) + r(10, 70, 80, 13, gold, 6) + shine('M33 46Q34 34 43 31M25 75H46')
const bun = p('M7 59C1 32 30 19 62 22Q96 25 95 58Q96 79 53 80T7 59Z', '#e99b40') + p('M10 60Q50 81 92 57Q92 77 49 77Q11 77 10 60', '#c77032', 0) + p('M24 32L36 51M44 26L56 46M65 27L75 45', 'none', 7, '#ffdc8c') + shine('M14 53L17 45')
const hat = p('M12 62Q13 24 52 26Q83 25 88 65Z', '#bd7742') + e(51, 22, 7, 5, oak) + p('M31 56Q36 25 54 27Q67 30 71 58M21 42Q51 34 81 42', 'none', 1.7, dark) + p('M10 60Q48 48 90 59Q99 62 92 70Q54 85 13 70Q4 69 10 60', teal) + p('M25 66Q56 59 91 67Q96 77 62 80Q37 82 25 66', oak) + smallStar(25, 61, .19)

function friend(id, mood) {
 const fox = id === 'mil', bird = id === 'pipi', bunny = id === 'popo', otter = id === 'lulu'
 const fur = fox ? '#ec823c' : bird ? '#65b4c3' : bunny ? '#fff3da' : '#b46e49'
 const jacket = fox ? teal : bird ? blue : bunny ? '#e98376' : '#eab446'
 const happy = mood === 'happy', worried = mood === 'worried', curious = mood === 'curious'
 let body = fox ? p('M32 92Q-2 97 5 59Q9 72 23 69T40 87', fur) + p('M5 59Q9 72 21 69L16 77L11 76L9 84Q3 75 5 59', ivory) : ''
 body += p('M22 91Q24 54 50 59Q76 54 78 91Q50 99 22 91', jacket)
 body += pair(e(34, 93, 10, 5, fur) + e(24, 81, 8, 10, fur))
 body += bunny ? p('M39 70H61L67 93H33Z', ivory) + smallStar(50, 82, .18) : p('M33 65L46 91L50 76L56 91L69 65', fox ? '#d65b42' : ivory) + e(50, 77, 4, 4, gold)
 body += pair(fox ? p('M18 48Q3 5 12 6Q31 11 43 34', fur) + p('M19 37L14 15L33 32', '#9b4a37', 0) : bunny ? g('rotate(-13 32 30)', e(32, 23, 11, 21, fur) + e(32, 22, 5, 14, '#f8b29c', 0)) : otter ? e(21, 31, 10, 10, fur) + e(21, 31, 5, 5, '#883e30', 0) : '')
 body += p('M15 44C20 12 81 12 85 44Q97 69 50 73Q3 69 15 44', fur, 2.6)
 body += fox ? p('M14 48Q32 42 50 60Q68 42 86 48Q88 70 50 72Q12 70 14 48', ivory, 0) : otter ? e(50, 57, 22, 14, ivory, 0) : bird ? p('M18 48Q30 26 50 44Q70 26 82 48Q87 70 50 72Q13 70 18 48', ivory, 0) : ''
 body += pair(
  e(25, 55, 6, 3, '#ee967d', 0) +
  (happy ? p('M29 48Q34 39 39 48') :
   curious ? e(34, 46, 4.4, 5.6, ink, 0) + e(35.5, 44, 1.7, 1.8, 'white', 0) + p('M28 36Q34 32 40 35') :
   e(34, 47, 3.6, 5, ink, 0) + e(35, 45, 1.3, 1.4, 'white', 0)) +
  (worried ? p('M28 38L38 35') : '')
 )
 body += bird ? p('M42 53Q50 43 58 53L50 59Z', gold) : p('M45 52Q50 49 55 52Q54 58 50 57Q46 57 45 52', bunny ? '#f09d89' : ink, 1.4)
 body += happy ? p('M44 59Q50 61 56 59Q50 70 44 59', '#ef957c', 1.7) :
  curious ? e(50, 62, 3.6, 4, '#ef957c', 1.7) :
  worried ? e(50, 62, 2.5, 2, ink, 0) :
  p('M44 59Q48 63 50 58Q53 63 56 59', 'none', 1.7)
 if (otter) body += pair(p('M33 57L11 54M33 60L13 64', 'none', 1.4))
 if (fox) body += g('translate(14 -8) scale(.72 .55)', hat)
 if (bird || otter) body += p('M19 28Q6 7 44 7Q92 2 79 27Z', bird ? blue : ivory) + p('M17 26Q48 19 81 25Q83 34 50 33Q11 32 17 26', teal) + smallStar(49, 19, .18)
 if (bunny) body += p('M29 32L26 22C13 19 22 2 35 10Q45 -3 54 10C72 5 73 22 63 23L62 32Z', ivory) + p('M29 26H62M38 21L37 17M53 21L54 16')
 if (bird) body += g('translate(33 76) rotate(-6)', r(0, 0, 34, 20, ivory) + p('M0 0L17 12L34 0'))
 return body
}

function bag(i, empty) {
 const c = [peach, blue, green][i]
 return p(i === 1 ? 'M28 42V12H72V42' : i === 0 ? 'M28 42C24 1 76 1 72 42' : 'M24 44L50 10L76 44', 'none', 14) +
  p(i === 1 ? 'M28 42V12H72V42' : i === 0 ? 'M28 42C24 1 76 1 72 42' : 'M24 44L50 10L76 44', 'none', 9, c) +
  (i === 1 ? p('M24 20L32 25M36 8L42 16M53 8L59 16M68 20L76 25', 'none', 4, ivory) : '') +
  r(8, 33, 84, 58, '#b46b42', 10) + r(9, 34, 74, 55, '#dda05e', 9) +
  (empty ? e(49, 43, 39, 10, dark) + e(49, 43, 30, 7, ink, 0) + p('M12 38L19 23H73L87 39', c, 2)
   : p('M6 40Q6 31 14 31H77Q87 31 86 41V54Q49 69 7 54Z', c) + p('M13 50Q49 63 80 50', 'none', 1.5, ivory) + r(38, 51, 15, 24, dark) + r(36, 58, 19, 11, gold) + e(45, 63, 2, 2, ink, 0))
}

function paper(i) {
 return p(i ? 'M14 4H61L87 30V96H14Z' : 'M14 4H87V96H14Z', '#fff9dd', 3) +
  (i ? p('M61 4V30H87Z', '#f5b86c', 3) : '') +
  (i !== 2 ? smallStar(47, 45, .46) : e(47, 45, 16, 16, green)) +
  p('M27 75H71M27 84H60', 'none', 3, oak)
}

const ship = p('M50 8V79M50 9L71 15L50 22', peach) + p('M44 17L10 66H44ZM56 25L83 65H56Z', ivory) + p('M8 70H94L78 88H24Z', teal) + p('M15 76H86', 'none', 3, gold) + p('M4 87Q16 98 27 87Q39 98 50 87Q62 98 73 87Q85 98 96 87', 'none', 4, sky)
const flower = p('M50 71V32M49 62Q15 66 10 37Q35 34 49 62M52 53Q58 28 87 31Q81 56 52 53', green) + Array.from({length: 6}, (_, i) => g('rotate(' + i * 60 + ' 50 28)', e(50, 15, 9, 12, '#ffb6a1'))).join('') + e(50, 28, 11, 11, gold) + p('M23 68H77L68 96H32Z', peach) + r(19, 63, 62, 12, '#ffaa72')
const book = r(17, 9, 67, 84, dark, 7) + r(19, 75, 62, 15, ivory, 6) + r(16, 5, 68, 76, teal, 6) + p('M28 7V79M35 15H74V69H35Z', 'none', 1.8, gold) + e(53, 37, 13, 13, sky) + p('M62 47L72 59', 'none', 6) + shine('M46 36Q47 31 51 31')
const windowPane = r(0, 0, 16, 22, sky, 5) + p('M8 1V21M1 10H15', 'none', 2)

function house(shop) {
 return r(12, 40, 76, 51, shop ? '#ffd9a0' : '#fff1cd') + p('M4 44L17 16H83L96 44Z', shop ? '#c95a43' : teal) +
  p('M16 23H84M11 34H89', 'none', 2, shop ? peach : '#51a392') + p('M25 41L50 6L75 41Z', ivory) +
  p('M21 42L50 5L79 42', 'none', 5, dark) + (shop ? g('translate(35 15) scale(.3)', bun) : e(50, 27, 8, 8, sky) + p('M55 33L62 40', 'none', 4)) +
  pair(g('translate(17 58)', windowPane) + r(15, 79, 20, 5, oak) + e(21, 76, 6, 4, green)) +
  r(39, 55, 22, 36, shop ? teal : oak, 8) + e(55, 74, 2, 2, gold) + r(34, 89, 32, 6, oak) +
  Array.from({length: 8}, (_, i) => r(6 + i * 11, 43, 11, 11, i % 2 ? ivory : shop ? peach : teal, 4)).join('')
}

const starBread = p(star, '#e89939') + g('translate(7 5) scale(.86)', p(star, '#ffca65', 0)) + shine('M44 31L49 17M22 42L32 40') + p('M41 46L46 50M51 38L56 42M53 56L58 60', 'none', 4, oak)
const heartBread = p('M50 90C33 76 -9 48 10 23Q28 2 50 29Q72 2 90 23C109 48 67 76 50 90', '#f7aa4b') + shine('M16 39Q17 22 32 22')

const feather = p('M22 84C24 44 50 18 82 14C78 46 56 72 22 84Z', '#5fb8cc') +
 p('M22 84C42 64 58 42 78 18', 'none', 3, ivory) +
 p('M16 90L26 80', 'none', 4, oak) +
 p('M44 45L58 48M56 32L69 35M36 58L50 61', 'none', 2, blue)

const teacup = p('M18 46H74V62C74 79 62 88 46 88C30 88 18 79 18 62Z', ivory) +
 p('M74 52C89 52 89 72 72 72', 'none', 6, ivory) +
 p('M74 52C89 52 89 72 72 72', 'none', 2.4, ink) +
 e(46, 46, 28, 7, '#d88c4a') +
 p('M10 88H84', 'none', 5, teal) +
 p('M36 32Q32 22 38 14M52 30Q57 20 51 12', 'none', 3, '#b8a089')

const shell = p('M50 86C24 86 10 62 18 36C28 16 72 16 82 36C90 62 76 86 50 86Z', '#ffd6a8') +
 p('M50 84V24M50 84L30 30M50 84L70 30M50 84L18 48M50 84L82 48', 'none', 2.2, peach) +
 r(34, 82, 32, 9, peach, 4)

const driftwood = p('M10 56Q36 42 66 50Q84 55 92 48Q94 64 78 68Q46 74 14 66Z', '#8c5a3c') +
 p('M34 48L46 32L52 36L43 50', '#8c5a3c') +
 p('M22 58Q48 54 74 60', 'none', 2.4, '#c78b5b') +
 p('M6 74Q24 82 44 74T88 74', 'none', 4, sky)

const basket = p('M26 42C26 14 74 14 74 42', 'none', 6, dark) +
 p('M12 42H88L79 86H21Z', '#d89652') +
 p('M16 56H84M19 71H81M34 42L38 86M50 42V86M66 42L62 86', 'none', 2.5, dark) +
 r(8, 37, 84, 11, oak, 5) +
 g('translate(23 18) scale(.35)', starBread) +
 g('translate(49 20) scale(.33)', heartBread)

const garland = p('M4 28Q50 56 96 28', 'none', 3.5, ink) +
 p('M12 31L22 56L32 37Z', peach) +
 p('M35 39L47 64L57 42Z', gold) +
 p('M60 40L72 63L82 35Z', teal) +
 smallStar(48, 22, .22)

const wreath = e(50, 52, 34, 34, 'none', 14) +
 p('M50 18A34 34 0 1 1 49.9 18Z', 'none', 13, green) +
 e(26, 32, 7, 7, '#ffb6a1') + e(74, 34, 7, 7, gold) + e(72, 72, 7, 7, '#ffb6a1') + e(28, 72, 7, 7, sky) +
 p('M42 84L50 74L58 84L50 94Z', peach)

const ribbon = p('M36 62L26 94L42 84L50 96L58 84L74 94L64 62Z', peach) +
 e(50, 44, 28, 28, teal) + e(50, 44, 22, 22, gold) + smallStar(50, 44, .34)

const dolphin = p('M18 68C22 34 54 18 82 34C72 38 66 46 66 56C66 68 78 72 86 68C72 82 46 78 34 66L20 78Z', '#5daec0') +
 p('M46 28L56 14L58 30Z', '#4390a3') +
 e(69, 36, 2.5, 2.5, ink, 0) +
 p('M6 82Q26 92 48 82T94 82', 'none', 4.5, sky)

const clueMark = e(46, 44, 26, 26, '#fff8dc') +
 p('M65 63L84 82', 'none', 9, oak) +
 p('M40 36C40 28 54 28 54 36C54 42 46 43 46 49', 'none', 4.5, teal) +
 e(46, 57, 2.5, 2.5, teal, 0)

const crateTag = r(10, 14, 80, 72, '#fff7dc', 10) +
 e(20, 50, 5, 5, oak) +
 p('M4 50H17', 'none', 3.5, oak) +
 g('translate(24 18) scale(.34)', starBread) +
 g('translate(54 18) scale(.34)', feather) +
 g('translate(38 48) scale(.34)', teacup) +
 p('M68 62Q78 52 86 68Q76 80 62 74Z', '#8fd6dd99', 0)

const props = {
 bell, hat, bread: bun, ship, flower, book,
 star: starBread,
 heart: heartBread,
 feather, teacup, shell, driftwood, basket, garland, wreath, ribbon, dolphin, clueMark, crateTag,
 box: r(12, 31, 76, 58, oak) + r(7, 22, 86, 20, '#efaa5d') + r(38, 22, 24, 67, peach) + p('M50 22Q17 24 24 10Q33 -2 50 22Q67 -2 76 10Q83 24 50 22', peach) + smallStar(50, 56),
 drawer: r(7, 21, 86, 70, dark) + r(3, 16, 94, 10, oak) + [30, 60].map(y => r(12, y, 76, 26, '#e69e5d') + e(50, y + 13, 7, 5, gold)).join(''),
 map: p('M6 19L34 7L66 19L94 7V80L66 93L34 81L6 93Z', ivory) + p('M8 69Q39 32 56 62T92 41V79L66 91L34 79L8 90', sky, 0) + p('M34 8V80M66 20V91', 'none', 2, oak) + p('M19 65Q16 26 48 44T81 28', 'none', 3, peach) + smallStar(79, 27),
 album: r(7, 14, 87, 73, '#b45142', 8) + r(24, 23, 61, 53, ivory) + g('translate(33 27) scale(.44)', ship) + p('M16 20V80', 'none', 3, gold),
 stand: pair(p('M29 94L49 9', 'none', 7, dark)) + p('M22 18H78L89 73H11Z', '#dda064') + p('M27 26H73L81 65H19Z', '#eeb875') + r(5, 69, 90, 10, oak),
 flour: p('M35 24L24 8Q51 1 76 8L65 24C87 50 107 94 63 94H37C-7 94 13 50 35 24', ivory) + r(31, 20, 38, 7, peach) + e(50, 62, 22, 22, gold) + p('M50 79V46M50 60L40 50M50 60L60 50M50 72L38 62M50 72L62 62'),
 oven: r(9, 11, 82, 81, teal, 9) + r(6, 8, 88, 22, '#ffedc0') + pair(e(21, 19, 6, 6, peach)) + r(19, 39, 62, 44, ink, 8) + g('translate(27 43) scale(.46)', bun) + r(21, 37, 58, 7, gold),
 bench: pair(r(14, 26, 8, 66, teal)) + r(8, 19, 84, 16, oak) + r(8, 39, 84, 16, oak) + p('M12 59H88L97 75H3Z', '#e0a369') + r(3, 73, 94, 7, oak),
 board: pair(r(17, 27, 9, 68, dark)) + r(5, 13, 90, 61, oak) + r(11, 19, 78, 49, '#e8b77b') + g('translate(21 21) rotate(8) scale(.42)', paper(0)) + g('translate(50 27) rotate(-7) scale(.39)', paper(2)),
 clock: e(50, 50, 44, 44, oak) + e(50, 50, 37, 37, ivory) + p('M50 18V23M50 77V82M18 50H23M77 50H82M50 30V50L66 59', 'none', 4) + e(50, 50, 4, 4, peach),
 office: house(false),
 bakery: house(true),
 square: e(50, 80, 46, 16, '#a5aba3') + e(50, 73, 46, 14, sky) + p('M33 78L46 33H54L67 78Z', '#f3d6ac') + p('M19 36Q50 75 81 36Z', '#c3b69b') + e(50, 35, 31, 8, sky) + pair(p('M50 34Q34 -14 22 28M45 40Q12 30 13 71', 'none', 5, sky)) + e(50, 24, 9, 9, gold),
 port: p('M26 90L38 29H62L74 90Z', ivory) + p('M34 46H66L69 61H31Z', peach) + r(34, 14, 32, 17, gold) + p('M25 16L50 3L75 16Z', peach) + r(26, 30, 48, 7, teal) + r(44, 71, 12, 19, teal, 6) + p('M6 90Q29 82 50 90T94 90', 'none', 6, sky)
}

function toppingOverlay(topping) {
 if (topping === 'honey') {
  return p('M32 42Q42 32 52 40Q62 34 68 45Q60 56 50 52Q38 58 32 42Z', '#ffd64d', 1.8, '#c67c19') +
   e(42, 42, 3, 2, '#fff9d6', 0) + e(58, 44, 2.5, 2, '#fff9d6', 0)
 }
 if (topping === 'berry') {
  return p('M30 44Q40 30 52 38Q64 30 70 46Q62 56 50 53Q36 58 30 44Z', '#f59bb0', 1.8, '#9d3b56') +
   e(41, 44, 4, 4, berry, 1.4) + e(56, 42, 4, 4, berry, 1.4) + e(50, 50, 3.5, 3.5, berry, 1.4)
 }
 return ''
}

const hatPeek = p('M58 76C58 62 78 62 78 76Z', gold) +
 p('M55 76H81', 'none', 3.5, gold) +
 e(68, 82, 4, 4, oak) +
 p('M83 62L88 57M86 69H92', 'none', 2.6, '#ffe57a')

export function art(id, mood = '') {
 const body = ['mil', 'popo', 'pipi', 'lulu'].includes(id)
  ? friend(id, mood)
  : /^bag[012]$/.test(id)
   ? bag(+id[3], mood === 'empty')
   : /^paper[012]$/.test(id)
    ? paper(+id[5])
    : id === 'hat' && mood === 'peek'
     ? hatPeek + hat
     : (props[id] || '') + (['star', 'heart', 'bread'].includes(id) && mood ? toppingOverlay(mood) : '')
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4">${body}</svg>`
}

// Close-up and room use the same tray. Its right edge is lower than its left.
export const trayArt = '<svg viewBox="0 0 150 82" aria-hidden="true"><path d="M5 24L25 12l118 31-19 17z" fill="#f1d09f" stroke="#6d4c36" stroke-width="5" stroke-linejoin="round"/><path d="M5 24l119 36 19-17v14l-19 14L5 36z" fill="#a76c49" stroke="#6d4c36" stroke-width="4" stroke-linejoin="round"/><path d="M22 24l11-5 95 26-8 7z" fill="#d6a674"/></svg>'
export const speakerArt = '<svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="M21 11q6 5 0 10m4-14q10 9 0 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
export const wayArt = '<svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path d="M5 16h20m-8-8 8 8-8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
