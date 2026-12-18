export const parties = [
 {id:'mil', accepts:['star','heart']},
 {id:'pipi', accepts:['bread','heart']},
 {id:'lulu', accepts:['star']}
]
export const shapes = ['star','heart','bread']
export const shapeNames = {star:'ほし',heart:'ハート',bread:'まる'}
export const stops = ['dock','buoy','pier']
export const stopNames = {dock:'にもつの きし',buoy:'うきの みち',pier:'ピピの さんばし'}
export const eventDefaults = () => ({
 cargo:{at:'dock', loaded:false, delivered:false, observations:[]},
 party:{plates:[null,null,null], served:false, celebrating:false}
})
export const eventLines = {
 cargoGoal:'みなとの にもつを ピピの さんばしへ はこぼう。',
 cargoBrief:'ピピの にもつが のこったよ。きしで ふねに のせられるよ。',
 cargoCrate:'はこは この きしに あるよ。ふねを よせてから のせよう。',
 cargoBlocked:'まっすぐな みちには うきぎが あるね。うきの ほうを まわろう。',
 cargoLoaded:'はこが ふねに のったよ。ピピの さんばしまで いこう。',
 cargoBuoy:'うきの そばに きたよ。ここから さんばしへ いけるね。',
 cargoEmpty:'ピピの さんばしだ。にもつは きしに あるよ。',
 cargoDone:'とどいたよ！ ポポからの おちゃかいの はこだ。',
 cargoHint:'はこ、ふね、ピピの さんばし。どこから はじめると よさそう？',
 cargoLoadedHint:'はこは のったね。うきぎを よけられる みちを みつけよう。',
 partyGoal:'ひろばで みんなに パンを わけよう。',
 partyBrief:'ポポの パンが みっつ。みんなに ひとつずつ わけよう。',
 partyMil:'ぼくは ほしも ハートも すきだよ。',
 partyPipi:'ハートか まるが いいな。',
 partyLulu:'ぼくは ほしの パンを たべたいな。',
 partyHint:'すきな パンが ひとつだけの ひとから かんがえてみよう。',
 partyChoose:'どの おさらに おこうかな？',
 partyMissing:'まだ からの おさらが あるよ。',
 partyMismatch:'みんなの すきな かたちを みくらべて、かえてみよう。',
 partyDone:'みんなの すきな パンだ！ いただきます。',
 partyReceived:'いっしょに たべると おいしいね。',
 freeGoal:'まちで あそぼう。'
}

export function activeCase(s) {
 if (s.phase<2) return 'intro'
 if (s.phase<4) return 'recipe'
 if (!s.water.restored) return 'water'
 if (!s.cargo.delivered) return 'cargo'
 return s.party.served ? 'free' : 'party'
}
export function canSail(from,to) {
 return Math.abs(stops.indexOf(from)-stops.indexOf(to))===1
}
export function moveCargo(cargo, action, value) {
 if (action==='cargo-load' && cargo.at==='dock') cargo.loaded = true
 if (action==='cargo-move' && canSail(cargo.at,value)) {
  cargo.at = value
  if (cargo.loaded && value==='pier') cargo.delivered = true
 }
}
export function assignBread(party, index, shape) {
 const old = party.plates.indexOf(shape)
 const displaced = party.plates[index]
 if (old!==-1) party.plates[old] = displaced
 party.plates[index] = shape
}
export const readyParty = party => parties.every(({accepts},i)=>accepts.includes(party.plates[i]))
