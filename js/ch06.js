// 以西結書第六章：對山說話；剩下的人；拍手頓足
import { Actor, bg, fire, glint, glow, later, play, setMood, wind } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { ache } from './lamentationsstage.js';
import { CENTRE, at, collapse, fit, folk, land, role, thing, words } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { quake, smokeColumn } from './battle.js';

async function speakToTheMountains() {
  // 以西結對著大山說話，好像山有耳朵一樣。山頂上搭了好多臺子，擺著木頭和石頭刻的假神。上帝說：這些都要打碎，一個也不留
  land('storm', 'twomountains', 'hold', { hill: 1.4, grass: 300, flowers: 0, trees: ['oak', 'pine'] }); const prophet = role('以西結', [-1, -2.6], { pose: 'side' }), shrine = [['baalaltar', 0.6, 0.8, -1.6, 0.6], ['asherah', 2, 3.2, -1.8, 0.62], ['obelisk', 3.4, 5.8, -2, 0.5]].map(([art, phone, wide, z, scale]) => thing(art, [phone, wide], z, { scale })), peaks = [[-2.6, -7, 1], [4.4, 9.6, 1.25], [1, 1.2, 0.8]].map(([phone, wide, size], index) => new Actor('hillrock', at(phone, wide), -13 - index, { y: -0.2, scale: fit(0.62, 0.86) * size, sink: 0, shadow: false })), idols = [['idol', 1.3, 2, -0.9], ['baal', 2.8, 4.6, -1]].map(([art, phone, wide, z]) => thing(art, [phone, wide], z, { scale: 0.42 })); await arrive(CENTRE, '走到山腳下');
  await tell(1, 3, { '以色列的眾山說預言': () => { words(prophet, shrine[1], 'good', { count: 26, high: 2 }); play('horn'); }, '大山、小岡': () => { quake(0.18, 1.6); play('rumble'); peaks.forEach(peak => glint(peak.p.x, 4, -11, '#e8f0ff', 14)); }, '毀滅你們的邱壇': () => { bg(collapse(shrine[0])); play('thunder'); } });
  await tell(4, 7, { '日像必被打碎': () => { bg(collapse(shrine[2], 1.3)); }, '偶像面前': 'low', '城邑要變為荒場': () => { skyTo('ash', 4); wind(60, 20); play('wind'); }, '將你們的偶像打碎': () => { idols.forEach((item, index) => later(index * 0.4, () => bg(collapse(item, 0.9, index ? -0.3 : 0.3)))); }, '你們的日像被砍倒': () => { bg(collapse(shrine[1], 1.2, 0.3)); play('crack'); }, '你們就知道我是耶和華': () => { heaven(prophet.p.x, { rest: 0.3 }).pulse(2); prophet.face('up'); play('light'); } }, { endHold: 3 }); await close();
}

async function theOnesWhoRemember() {
  // 在很遠很遠的外國，晚上，有幾個人圍著一堆小小的火。他們逃出來了，想起上帝，想起自己以前做的壞事，心裡好後悔，眼淚一直掉
  openGround({ ...SKY.deepnight, place: 'steppe', stars: 1.6, hemiI: 0.5, keyI: 0.4 }, { mood: 'grief', hill: 0.7, grass: 420, flowers: 0, sun: null, trees: [[at(-4.4, -10), -5.6, 'poplar'], [at(4.8, 11), -6, 'poplar']] }); const campfire = fire(at(1.4, 2.2), -0.4, 0.75, 0.9, 0.8); void campfire; glow(at(1.4, 2.2), 1.8, 0.8, () => 0.9, { c: '#ff9a50', dist: 9, k: 16 }); const rest = folk(['father', [0, 0], -0.8, 'dim'], ['mother', [2.7, 4], -0.8, 'wool'], ['youth', [3.4, 5.4], -1, 'clay'], ['boy', [0.6, 1], -1.2, 'sack']); rest.forEach(person => person.face('sit')); thing('goattent', [4.2, 8], -3, { scale: fit(0.4, 0.56) }); await arrive(CENTRE, '走到遠方的火堆旁邊');
  await tell(8, 10, { '剩下脫離刀劍的人': () => { rest.forEach(person => glint(person.p.x, 1.6, 0, '#ffd890', 7)); play('chime'); }, '記念我': () => { rest[0].face('up'); heaven(rest[0].p.x, { rest: 0.4 }).pulse(1.9); play('light'); }, '何等傷破': () => { weep(rest[1], 6); ache(rest[0]); play('heart'); }, '必厭惡自己': () => { rest[0].face('pray'); play('flute'); }, '並非空話': 'chime' }, { endHold: 3 }); await close();
}

async function clapAndStamp() {
  // 上帝叫以西結拍手、跺腳，大聲說：哎呀！因為好多地方都有人在大樹底下拜假神。最後整片地都安靜了，從曠野一直到很遠的第伯拉他，什麼都沒有
  land('bronze', 'gilead', 'hold', { hill: 1.7, grass: 520, flowers: 0, trees: ['oak', 'oak', 'oak'] }); const prophet = role('以西結', [0, -0.4], { pose: 'up' }), altars = [[1.8, 3], [3.4, 6]].map((spot, index) => thing(index ? 'calfaltar' : 'baalaltar', spot, -1.6, { scale: 0.5 })), smoke = altars.map(altar => smokeColumn(altar.p.x, -1.8, { rate: 12, strength: 0.7, size: 0.09 })); await arrive(CENTRE, '走到橡樹底下');
  await tell(11, 12, { '拍手頓足': () => { [0, 0.5, 1].forEach(seconds => later(seconds, () => { play('step'); play('drum'); quake(0.1, 0.3); prophet.face(seconds === 0.5 ? 'side' : 'up'); stirDust(prophet.p.x, 14, 1.4); })); }, '必倒在刀劍': 'low', '在遠處的': 'wind', '那存留被圍困的': () => { prophet.face('glum'); play('flute'); } });
  await tell(13, 14, { '祭壇四圍的偶像': () => { altars.forEach((altar, index) => later(index * 0.5, () => { bg(collapse(altar, 1)); smoke[index].to(0, 1); })); }, '茂密的橡樹下': 'crack', '從曠野到第伯拉他': () => { skyTo('ash', 4); wind(90, 26); play('wind'); }, '極其荒涼': () => { setMood('silent'); prophet.face('bow'); play('breath'); brickMark(6); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [speakToTheMountains, theOnesWhoRemember, clapAndStamp];
