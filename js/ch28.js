// 以西結書第二十八章：高傲的心；伊甸的寶石；變為爐灰；西頓；栽種葡萄園
import { Actor, bg, fire, glint, later, petals, play, setMood, tweenEnv, wind } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { CENTRE, at, fit, folk, land, role, thing } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown } from './town.js';
import { onHead } from './land.js';
import { openGround } from './kingdom.js';
import { riverside } from './citadel.js';
import { goldenHall } from './temple.js';

async function aProudHeart() {
  // 泰爾的國王坐在好高的椅子上，旁邊堆滿金銀。他覺得自己好聰明、好厲害，就說：我跟上帝一樣！上帝說：你再厲害，也只是人，不是上帝
  goldenHall({ centre: CENTRE + 40, mood: 'hold', light: 0.9, furnished: false }); const prince = folk(['youngking', [2, 3.4], -2.2, 'purple'])[0], heaps = [[0.8, 1.2], [3.4, 5.8], [4.2, 7.4]].map((spot, index) => thing('goldheap:' + (index + 1), spot, -1.2, { scale: 0.5 })), seer = role('以西結', [-0.8, -2], { pose: 'side' }); thing('ivorythrone', [2, 3.4], -2.6, { scale: 0.9 }); prince.face('down'); onHead(prince, 'crown', { scale: 0.34, dy: 1.78 }); await arrive(CENTRE, '走進泰爾王的大廳');
  await tell(1, 5, { '心裡高傲': () => { prince.face('up'); play('horn'); }, '也不過是人': () => { heaven(at(2, 3.4), { rest: 0.3 }).pulse(1.6); prince.face('down'); play('thunder'); }, '比但以理更有智慧': 'word', '得了金銀財寶': () => { heaps.forEach((heap, index) => later(index * 0.3, () => { glint(heap.p.x, 1.6, -0.8, '#ffe08a', 26); play('clang'); })); } });
  await tell(6, 10, { '列國中的強暴人': () => { shades([['soldier', at(5.4, 10), -1], ['raider', at(6.2, 11.4), -1.2]]).forEach(person => { person.sp = 1.4; bg(walkTo(person, person.p.x - fit(1, 2), person.p.z, true)); }); play('drum'); }, '必使你下坑': 'low', '並不是': () => { prince.face('glum'); play('crack'); }, '這是主耶和華說的': () => { tweenEnv({ hemiI: 0.36, keyI: 0.26 }, 3); seer.face('up'); play('chime'); } }, { endHold: 3 }); await close();
}

async function jewelsOfEden() {
  // 上帝用一首歌說，他本來好像住在伊甸園裡，身上戴滿寶石：紅寶石、金鋼石、藍寶石……，在發亮的石頭中間走來走去，好漂亮
  land('morning', 'eden', 'eden', { hill: 1.2, grass: 820, flowers: 1.4, trees: ['pomegranate', 'fig', 'palm', 'pomegranate'] }); const prince = folk(['youngking', [1.6, 2.6], -0.8, 'linen'])[0], gems = Array.from({ length: 10 }, (_, index) => { const a = Math.PI * (0.06 + index / 9 * 0.88); return thing('jewel:' + index, [1.6 - Math.cos(a) * 2.5, 2.6 - Math.cos(a) * 4.6], -1.4, { scale: 0.42, y: 1.2 + Math.sin(a) * fit(3.4, 3), hidden: true, glow: 0.4 }); }); await arrive(CENTRE, '走進開滿花的園子');
  await tell(11, 12, { '作起哀歌': 'harp', '全然美麗': () => { prince.face('up'); glint(prince.p.x, 2, 0, '#fff0c0', 40); play('chime'); } });
  await tell(13, 15, { '佩戴各樣寶石': () => { gems.forEach((gem, index) => later(index * 0.32, () => gem.show(0.4, index % 2 ? 'chime' : 'pop'))); }, '精美的鼓笛': () => { play('drum'); play('flute'); }, '發光如火的寶石': () => { gems.forEach((gem, index) => later(index * 0.1, () => glint(gem.p.x, gem.p.y + 0.3, -1, '#ffd080', 14))); prince.face('side'); play('light'); }, '又察出不義': () => { skyTo('dusk', 4); setMood('hold'); play('low'); gems.forEach((gem, index) => later(index * 0.2, () => gem.hide(0.6))); } }, { endHold: 3 }); await close();
}

async function turnedToAshes() {
  // 他因為自己太漂亮，心就驕傲了，做生意也騙人。火從他自己裡面燒出來，最後，地上只剩一小堆灰。大家看見了，都說不出話
  openGround({ ...SKY.blaze, place: 'coast' }, { mood: 'grief', hill: 0.7, grass: 60, flowers: 0, sun: null, trees: [] }); const crown = thing('crown', [1.6, 2.6], -0.5, { scale: 0.9 }), watchers = folk(['merchant', [3.2, 5.4], -0.8, 'teal'], ['stranger', [4.2, 7], -0.9, 'plum'], ['sailor', [-0.6, -1.6], -0.9, 'clay']); watchers.forEach((person, index) => person.face('side', index < 2)); await arrive(CENTRE, '走到紅紅的天空底下');
  await tell(16, 17, { '貿易很多': 'clang', '驅逐你': () => { play('thunder'); wind(60, 20); }, '摔倒在地': () => { crown.tip(1.6, 0.6); play('thud'); stirDust(crown.p.x, 20, 2); } });
  await tell(18, 19, { '使火從你中間發出': () => { fire(crown.p.x, -0.4, 0.75, 1.2, 1); play('fire'); }, '變為地上的爐灰': () => { crown.setArt('ashmound'); play('crackle'); skyTo('ash', 4); }, '都必為你驚奇': () => { watchers.forEach(person => person.face('up')); play('breath'); }, '直到永遠': () => { setMood('silent'); play('flute'); } }, { endHold: 3 }); await close();
}

async function thornsArePulledOut() {
  // 西頓也是海邊的城，常常刺痛以色列，好像路邊的荊棘。上帝說：刺人的荊棘，我會拔掉。大家就會知道，我是誰
  riverside({ ...SKY.dawn, place: 'coast' }, { mood: 'hold', wide: 400, near: 1.8, place: 'coast', reeds: 0, grass: 260 }); const town = farTown(at(-3.4, -8), -2.4, { scale: fit(0.3, 0.36), wings: 0, houses: 3, seed: 19 }), thorns = [[0.8, 1.2], [2.2, 3.6], [3.6, 6]].map((spot, index) => thing('thornhedge', spot, -0.2 - index * 0.1, { scale: fit(0.36, 0.44) })), traveller2 = folk(['mother', [5, 8.6], -0.1, 'rose'])[0]; void town; traveller2.face('side', true); await arrive(CENTRE, '走到西頓的海邊');
  await tell(20, 23, { '西頓哪': () => { play('horn'); }, '顯為聖的時候': () => { heaven(at(1.6, 2.6), { rest: 0.4 }).pulse(1.4); play('light'); }, '四圍有刀劍': 'low' });
  await tell(24, 24, { '刺人的荊棘': () => { thorns.forEach((bush, index) => later(index * 0.5, () => { bush.tip(0.6, 0.4); play('crack'); later(0.4, () => bush.hide(0.6)); })); }, '人就知道': () => { traveller2.sp = 1.4; bg(walkTo(traveller2, at(2, 3.2), -0.1, true)); play('step'); setMood('still'); } }, { endHold: 3 }); await close();
}

async function plantingVineyardsAgain() {
  // 最後，是一個好消息。上帝說：我會把你們從各地帶回來，讓你們安安心心地住在這裡，蓋房子、種葡萄。敲敲打打，咚咚咚，家又回來了
  land('morning', 'goodland', 'strings', { hill: 1.2, grass: 720, flowers: 0.7, trees: ['olive', 'fig'] }); const house = new Actor('house:3', at(3.4, 6), -3.6, { scale: fit(0.7, 0.86), birth: 0.001 }), vines = [[0.4, 0.4], [1.4, 2.1], [2.4, 3.8]].map(spot => thing('greatvine:0', spot, -1.4, { scale: 0.5, hidden: true })), family = folk(['father', [-0.4, -1], -0.6, 'ochre'], ['mother', [1, 1.4], -0.5, 'rose'], ['boy', [2, 3], -0.4, 'sun'], ['elder', [4.6, 8], -0.7, 'wool']); family.forEach(person => person.face('side')); await arrive(CENTRE, '走到回家的人那裡');
  await tell(25, 25, { '招聚回來': () => { family.forEach(person => person.face('up')); heaven(at(1.6, 2.6), { rest: 0.4 }).pulse(1.1); play('horn'); }, '仍然居住': 'chime' });
  await tell(26, 26, { '蓋造房屋': () => { family[3].face('smith'); bg(house.birth(1.6)); [0, 0.5, 1, 1.5].forEach(seconds => later(seconds, () => play('thud'))); }, '栽種葡萄園': () => { family[0].face('dig'); vines.forEach((vine, index) => later(index * 0.4, () => { vine.show(0.5, 'pop'); later(1.6, () => { vine.setArt('greatvine:1'); }); })); }, '安然居住': () => { setMood('rest'); play('harp'); }, '就知道我是耶和華': () => { petals(40, at(2, 3), 16, ['#ffffff', '#ffc0d0', '#ffe08a']); play('light'); brickMark(28); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [aProudHeart, jewelsOfEden, turnedToAshes, thornsArePulledOut, plantingVineyardsAgain];
