// 以西結書第二十章：長老來求問；在埃及；在曠野；他們的兒女；高處叫甚麼；從杖下經過；聖山；南方的樹林
import { Actor, Beast, bg, fire, glint, glow, later, petals, play, setMood, tweenEnv, wind } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { holyMount } from './isaiahstage.js';
import { nileRiver } from './isaiahlands.js';
import { CENTRE, at, collapse, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { sunrise } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home } from './town.js';
import { inHands } from './land.js';
import { openGround } from './kingdom.js';
import { smokeColumn } from './battle.js';
import { pilgrims } from './sanctuary.js';

async function theEldersComeToAsk() {
  // 幾個長老又來了，坐在以西結前面，想問上帝問題。上帝說：你們是來問我的嗎？我先說一個很長的故事給你們聽，就是你們祖先的故事
  home({ hemiI: 1.1, keyI: 0.9 }, { centre: CENTRE, table: false, family: false, day: true, mood: 'still', door: 24, lamps: [] }); const prophet = role('以西結', [0, -0.2], { pose: 'side' }), elders = folk(['elder', [1.7, 2.6], -0.8, 'moss'], ['sage', [2.6, 4.2], -1, 'plum'], ['elder', [3.5, 5.8], -0.8, 'wool'], ['elder', [4.4, 7.4], -1, 'saffron']); elders.forEach(person => person.face('sit')); await arrive(CENTRE, '走進白天的屋子');
  await tell(1, 4, { '長老來求問耶和華': () => { elders.forEach((person, index) => later(index * 0.2, () => person.face('pray'))); play('chime'); }, '你們來是求問我嗎': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(1.6); elders.forEach(person => person.face('up')); play('horn'); }, '必不被你們求問': () => { elders.forEach(person => person.face('sit')); play('low'); }, '列祖那些可憎的事': () => { const book = thing('openscroll', [0.8, 1.2], -0.6, { scale: 0.26, y: 2.8, hidden: true }); book.show(0.8, 'scribble'); } }, { endHold: 3 }); await close();
}

async function longAgoInEgypt() {
  // 很久以前，他們的祖先在埃及做奴隸。上帝說：我要帶你們到一塊流奶與蜜的好地方，把埃及的假神丟掉吧！可是，他們捨不得丟
  nileRiver(SKY.noon, { mood: 'hold', near: 2.4 }); new Actor('pyramid', at(4, 7.6), -12, { y: 0, scale: fit(0.7, 0.9), sink: 0, shadow: false }); const slaves = folk(['father', [0.6, 0.8], -0.7, 'clay'], ['mother', [1.7, 2.6], -0.9, 'sack'], ['youth', [2.8, 4.4], -0.7, 'dim']), idols = slaves.map(person => inHands(person, 'idol', { scale: 0.26 })); void idols; slaves.forEach(person => person.face('side')); await arrive(CENTRE, '走到埃及的大河邊');
  await tell(5, 7, { '我揀選以色列': () => { heaven(at(1.7, 2.6), { rest: 0.4 }).pulse(1.2); slaves.forEach(person => person.face('up')); play('light'); }, '流奶與蜜之地': () => { petals(30, at(1.7, 2.6), 9, ['#fff8e0', '#ffc840', '#ffe08a']); play('harp'); }, '拋棄眼所喜愛': 'horn' });
  await tell(8, 9, { '不離棄埃及的偶像': () => { slaves.forEach(person => person.face('glum')); play('low'); }, '忿怒傾在他們身上': 'thunder', '為我名的緣故': () => { setMood('light'); play('chime'); }, '我領他們出埃及地': () => { slaves.forEach(person => { person.sp = 1.4; bg(walkTo(person, person.p.x + fit(2.4, 5), person.p.z)); }); play('step'); } }, { endHold: 3 }); await close();
}

async function inTheWilderness() {
  // 上帝帶他們走過大曠野，把好的規矩教給他們，還給他們安息日，就是一起休息的日子。他們還是不聽。可是上帝看著他們，捨不得放棄
  land('dust', 'paran', 'land', { hill: 1.4, grass: 20, flowers: 0, trees: ['acacia'] }); const pillar = new Actor('stormcloud', at(4, 7.4), -7, { y: fit(5, 4.4), scale: fit(0.4, 0.5), sink: 0, shadow: false }); pillar.mat?.color.set('#ffffff'); const tablets = thing('tablets', [1, 1.6], -0.6, { scale: 0.6, y: 2.4, hidden: true, glow: 0.4 }), walkers = pilgrims(fit(4, 6), at(1.6, 2.4), { z: -0.7 }); walkers.forEach(person => person.face?.('side')); await arrive(CENTRE, '走進大曠野');
  await tell(10, 12, { '領他們到曠野': 'step', '將我的律例賜給他們': () => { tablets.show(1, 'light'); }, '安息日賜給他們': () => { skyTo('gold', 4); setMood('rest'); play('harp'); } });
  await tell(13, 17, { '在曠野悖逆我': () => { tablets.setArt('tabletsbroken'); play('crack'); skyTo('storm', 3); }, '我卻為我名的緣故': () => { heaven(at(2.4, 4), { rest: 0.4 }).pulse(1.6); play('light'); }, '隨從自己的偶像': 'low', '我眼仍顧惜他們': () => { skyTo('dusk', 4); setMood('strings'); play('heart'); petals(20, at(2.4, 4), 9, ['#ffffff', '#ffe8c0']); } }, { endHold: 3 }); await close();
}

async function theirSonsAndDaughters() {
  // 爸爸媽媽那一代老了，換孩子們長大了。上帝對孩子說：不要學你們爸媽做的壞事。晚上的營火旁邊，孩子們聽著。可是後來，他們也忘記了
  openGround({ ...SKY.night, place: 'steppe', stars: 2 }, { mood: 'still', hill: 0.9, grass: 120, flowers: 0, sun: null, trees: [] }); [[4.4, 8.4, -4], [-3.6, -8.6, -4.6]].forEach(([phone, wide, z]) => new Actor('goattent', at(phone, wide), z, { scale: fit(0.46, 0.62), sink: 0.03 })); const kids = folk(['boy', [0.6, 0.8], -0.6, 'sun'], ['girl', [2.4, 3.6], -0.6, 'rose'], ['youth', [3.2, 5], -0.9, 'moss']), flames = fire(at(1.5, 2.2), -0.5, 0.75, 0.9, 0.9); glow(at(1.5, 2.2), 1.8, 0.8, () => 1, { c: '#ff9a50', dist: 9, k: 16 }); void flames; kids.forEach(person => person.face('sit')); await arrive(CENTRE, '走到夜裡的營火旁邊');
  await tell(18, 20, { '對他們的兒女說': () => { heaven(at(1.5, 2.2), { rest: 0.4 }).pulse(1.6); kids.forEach(person => person.face('up')); play('light'); }, '謹守遵行': 'chime', '安息日為聖': () => { setMood('rest'); play('harp'); } });
  await tell(21, 24, { '他們的兒女悖逆我': () => { kids.forEach(person => person.face('glum')); play('low'); }, '縮手沒有這樣行': 'breath', '四散在列邦': () => { kids.forEach((person, index) => { person.sp = 1; bg(walkTo(person, person.p.x + [-1.4, 1, 1.8][index], person.p.z - 0.6, index === 0)); }); wind(60, 20); play('wind'); } });
  await tell(25, 26, { '不美的律例': 'drum', '一切頭生的經火': () => { tweenEnv({ hemiI: 0.26, keyI: 0.18 }, 2.4); setMood('silent'); play('low'); }, '使他們知道我是耶和華': () => { heaven(at(1.5, 2.2), { rest: 0.4 }).pulse(1.4); play('light'); } }, { endHold: 3 }); await close();
}

async function whatIsThisHighPlace() {
  // 上帝把他們帶到好漂亮的地方，有高高的山、綠綠的大樹。他們一看見山，就跑上去拜別的神。上帝問：你們一直去的那個高處，叫什麼名字？
  land('morning', 'ephraimhills', 'land', { hill: 2, grass: 760, flowers: 0.7, trees: ['oak', 'pine', 'oak'] }); const altar = thing('calfaltar', [2, 3.4], -1.6, { scale: 0.6 }), smoke = smokeColumn(altar.p.x, -1.8, { rate: 12, strength: 0, size: 0.09 }), climbers = folk(['man', [0.8, 1.2], -0.7, 'clay'], ['woman', [3.4, 5.8], -0.8, 'plum'], ['elder', [4.2, 7.2], -0.9, 'wool']), seer = role('以西結', [-1, -2.6], { pose: 'side' }); climbers.forEach((person, index) => person.face('side', index > 0)); await arrive(CENTRE, '走上綠綠的山');
  await tell(27, 29, { '應許賜給他們的地': 'harp', '各茂密樹': () => { climbers.forEach(person => person.face('up')); play('chime'); }, '焚燒馨香': () => { smoke.to(1, 1.4); play('fire'); }, '叫甚麼呢': () => { seer.face('up'); play('horn'); }, '巴麻': 'word' });
  await tell(30, 32, { '仍照你們列祖': () => { climbers.forEach(person => person.face('pray')); play('low'); }, '我豈被你們求問': 'thunder', '木頭與石頭': () => { bg(collapse(altar, 1.2)); smoke.to(0, 1); climbers.forEach(person => person.face('glum')); }, '萬不能成就': 'drum' }, { endHold: 3 }); await close();
}

async function passingUnderTheRod() {
  // 傍晚，牧人站在羊圈門口，拿著杖，讓羊一隻一隻從杖下走過去，一隻一隻數。上帝說：我也要這樣，把你們一個一個帶回來，一個一個認出來
  land('dusk', 'steppe', 'still', { hill: 0.8, grass: 420, flowers: 0.1, trees: ['acacia'] }); const fold = thing('sheepfold', [3.6, 6.4], -2.2, { scale: fit(0.5, 0.7) }), shepherd = folk(['father', [1.8, 3], -1, 'camelhair'])[0], flock = Array.from({ length: 6 }, (_, index) => new Beast('sheep', at(-0.4 - index * 0.8, -1 - index * 1.3), -0.4 - index % 2 * 0.2, { s: 0.8 })); void fold; inHands(shepherd, 'pole', { scale: 0.5, dx: 0.3, dy: 0.3 }); await arrive(CENTRE, '走到羊圈的門口');
  await tell(33, 35, { '我總要作王': () => { heaven(shepherd.p.x, { rest: 0.5 }).pulse(1.8); play('horn'); }, '大能的手': 'thunder', '聚集你們': () => { flock.forEach((sheep, index) => { sheep.sp = 0.7; bg(sheep.go(sheep.p.x + fit(1, 1.6), sheep.p.z)); }); play('sheep'); }, '當面刑罰你們': 'low' });
  await tell(36, 38, { '從杖下經過': () => { flock.forEach((sheep, index) => later(index * 1.1, () => { sheep.sp = 1.6; bg(sheep.go(at(3 + (index % 3) * 0.7, 5 + (index % 3) * 1.2), -1.4 - index % 2 * 0.3)); later(1.2, () => { glint(shepherd.p.x, 1.4, 0, '#ffe08a', 10); play(index % 2 ? 'pop' : 'chime'); }); })); }, '除淨叛逆': 'drum', '你們就知道我是耶和華': () => { skyTo('night', 4); setMood('rest'); play('harp'); } }, { endHold: 3 }); await close();
}

async function onMyHolyMountain() {
  // 上帝說：有一天，全家人都要到我的聖山上來，帶著初熟的果子。我會好高興地接你們，好像聞到香香的味道。這不是因為你們很好，是因為我的名字
  openGround({ ...SKY.dawn, place: 'goodland' }, { mood: 'strings', hill: 1.3, grass: 760, flowers: 0.9, sun: null, trees: [[at(-4.6, -11), -6, 'olive'], [at(5.6, 14), -6, 'fig']] }); const mount = holyMount([2.4, 4.4]); void mount; const family = pilgrims(fit(4, 6), at(0.2, 0.2), { z: -0.7, laden: true }); family.forEach(person => person.face?.('side')); await arrive(CENTRE, '走到聖山腳下');
  await tell(39, 41, { '事奉偶像': 'low', '在我的聖山': () => { heaven(at(2.4, 4.4), { rest: 0.7, z: -8 }).pulse(1.6); play('light'); sunrise(6); }, '初熟的土產': () => { play('pop'); petals(26, at(2, 3), 10, ['#e86048', '#ffc840', '#78b468']); }, '悅納你們': () => { play('harp'); family.forEach(person => person.face?.('up')); } });
  await tell(42, 44, { '進入以色列地': () => { family.forEach(person => { person.sp = 1; bg(walkTo(person, person.p.x + fit(0.8, 1.6), person.p.z)); }); play('step'); }, '厭惡自己': () => { family.forEach(person => person.face?.('bow')); play('flute'); }, '為我名的緣故': () => { heart(family[1], { power: 1.1 }).beat(); play('heart'); setMood('light'); } }, { endHold: 3.2 }); await close();
}

async function theForestOfTheSouth() {
  // 以西結對著南邊的樹林說：火要來了，青的樹、乾的樹都會燒起來。大家聽了搖搖頭說：他又在打比方了吧？以西結歎了一口氣，他們就是不肯聽
  land('bronze', 'negevfield', 'hold', { hill: 0.8, grass: 360, flowers: 0, trees: [] }); const woods = [[1.6, 2.4, -3.2], [2.8, 4.6, -3.8], [4, 6.8, -3.2], [5.2, 9, -3.8], [0.6, 0.4, -4.2]].map(([phone, wide, z], index) => new Actor(index % 2 ? 'baretree' : 'streamtree', at(phone, wide), z, { scale: fit(0.5, 0.62), sink: 0.05 })), prophet = role('以西結', [-0.8, -2.2], { pose: 'side' }), doubters = folk(['neighbour', [1, 1.4], -0.5, 'teal'], ['companion', [1.9, 2.8], -0.6, 'saffron']); doubters.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到南方的樹林旁邊');
  await tell(45, 48, { '面向南方': () => { prophet.face('up'); play('horn'); }, '使火在你中間著起': () => { woods.forEach((tree, index) => later(index * 0.5, () => { fire(tree.p.x, tree.p.z + 0.2, 1.2, 1.1, 0.9); play('fire'); glint(tree.p.x, 3, -2, '#ff8030', 24); })); skyTo('ember', 3); }, '猛烈的火焰': 'crackle', '從南到北': () => { wind(70, 22); play('wind'); }, '必不熄滅': 'drum' });
  await tell(49, 49, { '主耶和華啊': () => { prophet.face('pray'); play('breath'); }, '人都指著我說': () => { words(doubters[0], doubters[1], 'false', { count: 18 }); play('word'); }, '說比喻的': () => { prophet.face('glum'); play('flute'); brickMark(20); } }, { endHold: 6.6 }); await close(2);
}

export const SCENES = [theEldersComeToAsk, longAgoInEgypt, inTheWilderness, theirSonsAndDaughters, whatIsThisHighPlace, passingUnderTheRod, onMyHolyMountain, theForestOfTheSouth];
