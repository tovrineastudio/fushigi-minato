// Cohesive case definitions, harbor mystery & navigation, tea-party deduction,
// and creative cross-location free-play data.

export const parties = [
 {id: 'mil', accepts: ['star', 'heart']},
 {id: 'pipi', accepts: ['bread', 'heart']},
 {id: 'lulu', accepts: ['star']}
]

export const shapes = ['star', 'heart', 'bread']
export const shapeNames = {star: 'ほし', heart: 'ハート', bread: 'まる'}

export const toppings = ['plain', 'honey', 'berry']
export const toppingNames = {plain: 'プレーン', honey: 'はちみつ', berry: 'ベリー'}

export const stops = ['dock', 'buoy', 'pier']
export const stopNames = {dock: 'にもつの きし', buoy: 'うきの みち', pier: 'ピピの さんばし'}

export const cargoClueIds = ['cargoTag', 'cargoPopoClue', 'cargoBlocked', 'cargoDone']

export const decorSlots = {
 window: {label: 'まどべ', choices: ['flower', 'ship', 'star', 'shell']},
 desk: {label: 'つくえ', choices: ['hat', 'bell', 'bread', 'star']},
 wall: {label: 'かべ', choices: ['garland', 'wreath', 'ribbon']}
}

export const eventDefaults = () => ({
 cargo: {
  at: 'dock',
  loaded: false,
  delivered: false,
  inspected: false,
  recipientGuessed: false,
  observations: []
 },
 party: {
  plates: [null, null, null],
  served: false,
  celebrating: false,
  heard: []
 }
})

export const eventLines = {
 // Case 3: Harbor Mystery Crate (Investigation + Deduction + Spatial Route Planning)
 cargoGoal: 'みなとの まいごの はこを しらべよう。',
 cargoMystery: 'あれ？ きしに だれかの はこが のこっているよ。なまえが しぶきで にじんで みえないね。',
 cargoTag: 'はこから ほしの パンの いい におい！ あおい はねの しるしと、カップの えが ついているよ。',
 cargoPopoClue: 'おちゃかいの じゅんびの はこ、ピピの さんばしへ おくったの。まだ ついてないの？',
 cargoPipiClue: 'ポポからの おちゃかいの はこ、ぼくの さんばしに とどく はずなんだけどな。',
 cargoLuluClue: 'まっすぐの うみに うきぎが ながれてきたんだ。うきの ほうなら ふねが とおれるよ。',
 cargoGuessPrompt: 'この はこは だれへの とどけものかな？',
 cargoGuessRight: 'あおい はねの しるしは ピピだね！ ふねに のせて ピピの さんばしへ とどけよう！',
 cargoGuessPopo: 'ほしの パンの においは ポポからだね。でも あおい はねの しるしは だれの ものかな？',
 cargoGuessLulu: 'ルルの しるしは かいがらだよ。あおい はねの もちぬしは だれだったかな？',
 cargoBrief: 'ピピの にもつが のこったよ。きしで ふねに のせられるよ。',
 cargoCrate: 'はこは この きしに あるよ。ふねを よせてから のせよう。',
 cargoBlocked: 'まっすぐな みちには うきぎが あるね。うきの ほうを まわろう。',
 cargoLoaded: 'はこが ふねに のったよ。ピピの さんばしまで いこう。',
 cargoBuoy: 'うきの そばに きたよ。ここから さんばしへ いけるね。',
 cargoEmpty: 'ピピの さんばしだ。にもつは きしに あるよ。',
 cargoDone: 'とどいたよ！ ポポからの おちゃかいの はこだ。',
 cargoSolvedJoy: 'ありがとう たんていさん！ はこが とどいたから、ひろばで みんなと おちゃかいを ひらこう！',
 cargoHint: 'はこ、ふね、ピピの さんばし。どこから はじめると よさそう？',
 cargoLoadedHint: 'はこは のったね。うきぎを よけられる みちを みつけよう。',
 cargoPartner: 'はこの ふだが にじんでいるよ！ よく みると しるしが のこっているかも。',

 // Case 4: Harbor Tea Party Finale (Clue Gathering + Constraint Deduction + Town Celebration)
 partyGoal: 'ひろばで みんなに パンを わけよう。',
 partyMystery: 'かぜで なまえの ふだが とんじゃった！ みんなに すきな かたちを きいて、おさらに わけよう。',
 partyBrief: 'ポポの パンが みっつ。みんなに ひとつずつ わけよう。',
 partyMil: 'ぼくは ほしも ハートも すきだよ。',
 partyPipi: 'ハートか まるが いいな。',
 partyLulu: 'ぼくは ほしの パンを たべたいな。',
 partyHint: 'すきな パンが ひとつだけの ひとから かんがえてみよう。',
 partyChoose: 'どの おさらに おこうかな？',
 partyMissing: 'まだ からの おさらが あるよ。',
 partyMismatch: 'みんなの すきな かたちを みくらべて、かえてみよう。',
 partyDone: 'みんなの すきな パンだ！ いただきます。',
 partyReceived: 'いっしょに たべると おいしいね。',
 partyFinale: 'たんていさん、ありがとう！ みんなのおかげで みなとまちが もっと だいすきに なったよ。',
 partyPartner: 'まだ おはなししてない ともだちが いるかも？ ひとりずつ すきな かたちを きいてみよう！',
 freeGoal: 'まちで あそぼう。',

 // Creative Free Play: Bread toppings, gifting, sailing discoveries, office customizing
 breadPacked: 'かごに いれたよ！ まちの みんなに とどけに いけるよ。',
 giftMil: 'わあ！ きみが やいた パンだ！ じむしょで いっしょに たべようよ。',
 giftPopo: 'すてきな くみあわせ！ こんがり おいしそう。パンやの しんさくに しようか！',
 giftPipi: 'わあい！ ぼくに くれるの？ つぎの はいたつも げんきに とべそう！',
 giftLulu: 'うみの かぜと パンの におい、さいこうだね！ ありがとう たんていさん。',
 giftStarLulu: 'ほしの パンだ！ しかも とくべつな あじ！ ぼくの いちばん すきな やつだよ！',
 giftBerryPipi: 'あまい ベリーの におい！ ひろばの おはなみたいに きれいだね！',
 giftHoneyPopo: 'はちみつが きらきらしてる！ とっても じょうずに やけたね！',
 seaDolphin: 'ざぶん！ うきのもとで イルカが はねたよ！',
 seaGulls: 'かもめが ふねの うえを くるくる とんでいるよ！',
 seaBottle: 'なみの あいだに キラキラの かいがらが うかんでいたよ！',
 decorChanged: 'わあ、すてきな じむしょに なってきたね！'
}

export function activeCase(s) {
 if (s.phase < 2) return 'intro'
 if (s.phase < 4) return 'recipe'
 if (!s.water.restored) return 'water'
 if (!s.cargo.delivered) return 'cargo'
 return s.party.served ? 'free' : 'party'
}

export function canSail(from, to) {
 return Math.abs(stops.indexOf(from) - stops.indexOf(to)) === 1
}

export function moveCargo(cargo, action, value) {
 if (action === 'cargo-load' && cargo.at === 'dock') cargo.loaded = true
 if (action === 'cargo-move' && canSail(cargo.at, value)) {
  cargo.at = value
  if (cargo.loaded && value === 'pier') {
   cargo.delivered = true
   cargo.recipientGuessed = true
   cargo.inspected = true
  }
 }
}

export function assignBread(party, index, shape) {
 const old = party.plates.indexOf(shape)
 const displaced = party.plates[index]
 if (old !== -1) party.plates[old] = displaced
 party.plates[index] = shape
}

export const readyParty = party =>
 parties.every(({accepts}, i) => accepts.includes(party.plates[i]))

export function breadLabel(item) {
 const shape = typeof item === 'string' ? item : item.shape
 const topping = typeof item === 'string' ? 'plain' : (item.topping || 'plain')
 return (topping === 'plain' ? '' : toppingNames[topping] + 'の ') + shapeNames[shape] + 'の パン'
}
