// 以西結書第三十六章：永久的山岡；再發枝條；我的聖名；新的心；如伊甸園
import { Actor, Beast, bg, glint, later, petals, play, setMood, tween, wind } from './kit.js';
import { bareTrees, brickMark, fourWinds, healingRiver } from './ezekielstage.js';
import { CENTRE, at, fit, folk, heart, land, market, role, thing, words } from './proverbstage.js';
import { shades, skyTo } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown } from './town.js';
import { openGround } from './kingdom.js';
import { quake } from './battle.js';

async function theEverlastingHills() {
  // 以色列的山光禿禿的，好像沒有人要了。敵人在山腳下笑：啊哈，這些老山岡都是我們的啦！上帝聽了，好生氣，因為他還記得這些山
  openGround({ ...SKY.dust, place: 'twomountains' }, { mood: 'hold', hill: 1.8, grass: 40, flowers: 0, sun: null, trees: [] }); bareTrees([-4.4, -10], [1, 1.4, -6.4], [5, 11.4]); const laughing = shades([['soldier', at(2.4, 4), -1.2], ['man', at(3.4, 5.8), -1.4], ['soldier', at(4.4, 7.6), -1.2]], { colour: '#5c4c44' }), prophet = role('以西結', [-0.6, -1.6], { pose: 'side' }); await arrive(CENTRE, '走到光禿禿的山上');
  await tell(1, 3, { '以色列山哪': () => { prophet.face('up'); play('horn'); }, '這永久的山岡': () => { laughing.forEach(person => person.face('up')); play('word'); }, '多嘴多舌的人': 'word' });
  await tell(4, 7, { '荒廢之地': 'wind', '憤恨如火': () => { play('thunder'); quake(0.2, 1.4); heaven(at(0.4, 0.6), { rest: 0.4 }).pulse(1.6); laughing.forEach(person => person.face('down')); }, '擔當自己的羞辱': () => { laughing.forEach((person, index) => later(index * 0.4, () => person.leave(1.6))); play('drum'); } }, { endHold: 3 }); await close();
}

async function branchesAgain() {
  // 上帝對大山說話，好像跟老朋友說話：山啊，你要再長出樹枝，再結果子，因為我的孩子快要回來了！光光的樹上，冒出一片一片綠葉子，有人來種田，有人來蓋房子
  land('dawn', 'ephraimhills', 'strings', { hill: 1.7, grass: 420, flowers: 0.4, trees: [] }); const spots = [[1, 1.4, -4.4], [4.4, 8.4, -4.8], [-3.6, -9, -5]], bare = spots.map(([phone, wide, z]) => new Actor('baretree', at(phone, wide), z, { scale: 0.86, sink: 0.05 })), green = spots.map(([phone, wide, z]) => new Actor('streamtree', at(phone, wide), z + 0.05, { scale: fit(0.62, 0.8), birth: 0.001 })), farmers = folk(['father', [2.2, 3.6], -0.7, 'ochre'], ['mother', [3.1, 5.2], -0.9, 'rose'], ['boy', [3.9, 6.6], -0.6, 'sun']); farmers.forEach(person => { person.a.u.uBirth.value = 0.001; }); await arrive(CENTRE, '走到早晨的山上');
  await tell(8, 9, { '你必發枝條': () => { green.forEach((tree, index) => later(index * 0.5, () => { bg(tree.birth(1.6)); bg(tween(1.2, t => { bare[index].u.uBirth.value = Math.max(0.001, 1 - t); })); play('pop'); })); play('rise'); }, '快要來到': () => { farmers.forEach((person, index) => later(index * 0.3, () => { bg(person.a.birth(1)); person.face('side', true); })); play('step'); }, '得以耕種': () => { farmers[0].face('dig'); play('dig'); } });
  await tell(10, 12, { '荒場再被建造': () => { const home2 = new Actor('house:4', at(5.4, 10.6), -4.4, { scale: fit(0.6, 0.76), birth: 0.001 }); bg(home2.birth(1.6)); [0, 0.5, 1].forEach(seconds => later(seconds, () => play('thud'))); }, '生養眾多': () => { [[0.6, 0.6], [-0.6, -1.8]].forEach(([phone, wide], index) => { const calf = new Beast(index ? 'sheep' : 'goat', at(phone, wide), -1.2, { s: 0.7 }); void calf; }); play('sheep'); }, '賜福與你': () => { heaven(at(2, 3), { rest: 0.3 }).pulse(1); play('light'); } });
  await tell(13, 15, { '吞吃人的': 'low', '必不再吞吃人': 'chime', '不再受萬民的辱罵': () => { petals(36, at(2, 3), 16, ['#c8f0a0', '#ffffff', '#ffc0d0']); play('harp'); } }, { endHold: 3 }); await close();
}

async function forMyHolyName() {
  // 被抓走的人住在別人的國家，別人看著他們，搖搖頭說：這就是耶和華的百姓嗎？上帝說：我要救你們，不是因為你們很乖，是為了我的名字。我的名字，是聖潔的
  market('dusk', 'urland', 'city', { stalls: [1], clear: 0 }); const lost = folk(['father', [0.6, 0.8], -0.7, 'sack'], ['girl', [1.4, 2], -0.6, 'dim']), gossips = folk(['merchant', [2.8, 4.6], -0.8, 'teal'], ['stranger', [3.8, 6.2], -0.9, 'plum']); lost.forEach(person => person.face('glum')); gossips.forEach((person, index) => person.face('side', index === 0)); await arrive(CENTRE, '走進外國的街上');
  await tell(16, 19, { '玷污那地': 'low', '四散在列邦': () => { wind(40, 14); play('wind'); lost[0].face('side'); } });
  await tell(20, 21, { '這是耶和華的民': () => { words(gossips[0], gossips[1], 'false', { count: 18 }); play('word'); lost.forEach(person => person.face('bow')); }, '顧惜我的聖名': () => { setMood('silent'); play('heart'); } });
  await tell(22, 23, { '不是為你們': 'chime', '乃是為我的聖名': () => { skyTo('night', 3); heaven(at(1, 1.4), { rest: 0.6, width: 1.2 }).pulse(2); play('light'); setMood('light'); }, '他們就知道我是耶和華': () => { gossips.forEach(person => person.face('up')); lost.forEach(person => person.face('up')); play('harp'); } }, { endHold: 3 }); await close();
}

async function aNewHeartWithinYou() {
  // 上帝把清清的水灑在大家身上，髒髒的都洗掉了。然後，他把硬硬的石頭心拿走，換一顆軟軟的、會跳的心。他說：我要把我的靈放在你們裡面。咚咚、咚咚，你聽見了嗎？
  healingRiver(SKY.morning, { mood: 'strings', near: 2.4, wide: 7, reeds: 4 }); const crowd = folk(['father', [0.4, 0.4], 0, 'sack'], ['mother', [1.6, 2.4], -0.1, 'dim'], ['youth', [2.8, 4.4], 0, 'sack'], ['elder', [4, 6.4], -0.1, 'dim']); crowd.forEach(person => person.face('glum')); const hearts = crowd.map((person, index) => thing('heartstone:0', [[0.4, 1.6, 2.8, 4][index], [0.4, 2.4, 4.4, 6.4][index]], 0.1, { scale: 0.34, y: 2.7, hidden: true })); await arrive(CENTRE, '走到清清的河邊');
  await tell(24, 25, { '歸回本地': 'horn', '清水灑在你們身上': () => { petals(60, at(2.2, 3.4), 10, ['#d8f4ff', '#ffffff', '#a8dcf4']); play('splash'); play('rain'); }, '你們就潔淨了': () => { crowd.forEach((person, index) => later(index * 0.25, () => { person.wear('linen'); person.face('up'); })); play('chime'); } });
  await tell(26, 28, { '賜給你們一個新心': () => { hearts.forEach((item, index) => later(index * 0.15, () => item.show(0.4, 'thud'))); }, '賜給你們肉心': () => { hearts.forEach((item, index) => later(index * 0.4, () => { item.setArt('heartstone:1'); glint(item.p.x, 3, 0.2, '#ff9a9a', 22); play('heart'); })); setMood('light'); }, '將我的靈放在': () => { fourWinds(at(2.2, 3.4), 3); hearts.forEach((item, index) => later(1 + index * 0.2, () => { item.to(item.p.x, 1.5, 0.8); later(0.8, () => { item.hide(0.4); heart(crowd[index], { power: 1 }).beat(); }); })); }, '作我的子民': () => { heaven(at(2.2, 3.4), { rest: 0.3 }).pulse(1.1); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function likeTheGardenOfEden() {
  // 路過的人站住了，揉揉眼睛：咦？這裡以前不是荒荒的、什麼都沒有嗎？怎麼現在好像伊甸園！田裡是麥子，樹上是果子，城裡都是人，熱熱鬧鬧的，像過節的時候，羊群多得數不清
  openGround({ ...SKY.dust, place: 'goodland' }, { mood: 'still', hill: 1.3, grass: 260, flowers: 0, sun: null, trees: [] }); const trees = [[-3.8, -9.4, -4.6], [0.4, 0, -5], [3.4, 6, -4.6], [5.6, 11.4, -5]].map(([phone, wide, z], index) => new Actor('streamtree', at(phone, wide), z, { scale: fit(0.8, 1.05) * (index % 2 ? 0.8 : 1.1), birth: 0.001 })), visitors = folk(['merchant', [0.2, 0.2], -0.5, 'teal'], ['stranger', [1.1, 1.6], -0.7, 'plum']); visitors.forEach(person => person.face('side')); await arrive(CENTRE, '走到路過的人旁邊');
  await tell(29, 32, { '五穀豐登': () => { for (let i = 0; i < fit(7, 12); i++) later(i * 0.12, () => thing('sheaf', [-0.6 + i * 0.7, -1.6 + i * 1.05], -1.8 - i % 3 * 0.4, { scale: 0.4, hidden: true }).show(0.5, i % 3 ? undefined : 'pop')); skyTo('gold', 4); }, '樹木多結果子': () => { trees.forEach((tree, index) => later(index * 0.4, () => bg(tree.birth(1.4)))); play('rise'); }, '厭惡自己': 'flute', '抱愧蒙羞': 'breath' });
  await tell(33, 36, { '荒場再被建造': () => { const town = farTown(at(3, 6.4), -8.4, { scale: fit(0.44, 0.6), wings: 1, seed: 12 }); town.homes.forEach(house => { house.u.uBirth.value = 0.001; bg(house.birth(1.6)); }); play('thud'); }, '現在成如伊甸園': () => { visitors.forEach(person => person.face('up')); petals(60, at(2, 3), 20, ['#ffc0d0', '#ffffff', '#ffe08a', '#c8a0f0']); setMood('eden'); play('harp'); }, '也必成就': 'chime' });
  await tell(37, 38, { '多如羊群': () => { for (let i = 0; i < fit(5, 8); i++) { const sheep = new Beast(i % 3 === 1 ? 'sheepb' : 'sheep', at(6 + i * 0.9, 13 + i * 1.3), -0.7 - i % 3 * 0.5, { s: 0.62, flip: true }); sheep.sp = 2.2; bg(sheep.go(at(1.8 + i * 0.7, 2.8 + i * 1.2), sheep.p.z)); } play('sheep'); }, '他們就知道我是耶和華': () => { heaven(at(2, 3), { rest: 0.3 }).pulse(1); play('light'); brickMark(36); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [theEverlastingHills, branchesAgain, forMyHolyName, aNewHeartWithinYou, likeTheGardenOfEden];
