// 以西結書第三十七章：遍滿骸骨；有響聲；四方的風；打開墳墓；兩根木杖；平安的約
import { Actor, Beast, bg, glint, glow, later, petals, play, setMood, tween, wind } from './kit.js';
import { boneValley, brickMark, fourWinds } from './ezekielstage.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { moonByNight, stirDust, sunrise } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { openGround } from './kingdom.js';
import { farLights, quake } from './battle.js';

async function theValleyOfBones() {
  // 上帝帶以西結來到一個好大的平原，地上全是骨頭，白白的、乾乾的，已經好久好久了。上帝問他：這些骨頭，能活過來嗎？以西結說：主啊，只有你知道
  openGround({ ...SKY.dusk, place: 'shinar' }, { mood: 'silent', hill: 0.6, grass: 40, flowers: 0, sun: null, trees: [] }); boneValley([[0.6, 0.8, -1], [1.8, 2.8, -0.6], [3, 4.8, -1.2], [4.2, 6.8, -0.7], [2.4, 3.8, -2], [-2, -5, -1.4], [5.2, 8.8, -1.6]]); const prophet = role('以西結', [-0.6, -1.4], { pose: 'side' }); await arrive(CENTRE, '走進滿是骨頭的平原');
  await tell(1, 2, { '將我放在平原中': () => { prophet.named(2.2); heaven(prophet.p.x, { rest: 0.3 }).pulse(1.6); play('light'); }, '從骸骨的四圍經過': () => { prophet.sp = 1; bg(walkTo(prophet, at(1.2, 1.8), -0.1)); play('step'); }, '極其枯乾': () => { wind(40, 20); play('wind'); play('crackle'); } });
  await tell(3, 3, { '能復活嗎': () => { prophet.face('up'); heaven(prophet.p.x, { rest: 0.4 }).pulse(1.6); play('horn'); }, '你是知道的': () => { prophet.face('pray'); play('breath'); } }, { endHold: 3.2 }); await close();
}

async function aRattlingSound() {
  // 以西結對骨頭說：要聽上帝的話！喀啦喀啦，喀啦喀啦，骨頭動起來了！腳找到腿，手找到肩膀，一塊一塊接好了，還長出了肉。可是，他們還沒有呼吸
  openGround({ ...SKY.night, place: 'shinar', stars: 1.4 }, { mood: 'hold', hill: 0.6, grass: 40, flowers: 0, sun: null, trees: [] }); const valley = boneValley([[1, 1.4, -0.8], [2, 3, -1.2], [3, 4.6, -0.8], [4, 6.2, -1.2], [1.5, 2.2, -2.2], [2.5, 3.8, -2.4], [3.5, 5.4, -2.2]]), prophet = role('以西結', [-0.4, -1], { pose: 'side' }); moonByNight(0.22, 0.3); await arrive(CENTRE, '走到以西結旁邊');
  await tell(4, 6, { '枯乾的骸骨啊': () => { words(prophet, { p: { x: at(2.4, 3.6), y: 0.8, z: -1 }, a: prophet.a }, 'good', { count: 26 }); play('horn'); }, '氣息進入你們裡面': 'breath', '加上筋': 'chime' });
  await tell(7, 8, { '有響聲': () => { valley.rattle(1); }, '骨與骨互相聯絡': () => { valley.rattle(1); valley.join(); }, '也長了肉': () => { valley.flesh(); play('rise'); }, '還沒有氣息': () => { setMood('silent'); play('breath'); prophet.face('glum'); } }, { endHold: 3.4 }); await close();
}

async function windFromEverySide() {
  // 風啊，從東邊來，從西邊來，從南邊、從北邊來，吹在他們身上吧！呼——！他們吸了一口氣，睜開眼睛，站起來了！一個、兩個、三個……變成好大好大的一群人
  openGround({ ...SKY.ember, place: 'shinar' }, { mood: 'silent', hill: 0.6, grass: 120, flowers: 0, sun: null, trees: [] }); const valley = boneValley([[1, 1.4, -0.6], [2, 3, -1], [3, 4.6, -0.6], [4, 6.2, -1], [5, 7.8, -0.6], [1.5, 2.2, -2], [2.5, 3.8, -2.2], [3.5, 5.4, -2], [4.5, 7, -2.2]], { stage: 'flesh', far: 0 }), prophet = role('以西結', [-0.6, -1.4], { pose: 'side' }); await arrive(CENTRE, '走到安靜的平原上');
  await tell(9, 9, { '向風發預言': () => { prophet.face('up'); play('horn'); }, '要從四方': () => { fourWinds(at(2.8, 4.4), 6); wind(120, 24); quake(0.1, 2); }, '使他們活了': 'rise' });
  await tell(10, 10, { '氣息就進入骸骨': () => { fourWinds(at(2.8, 4.4), 2); valley.breathe(); }, '站起來': () => { skyTo('dawn', 4); sunrise(5); setMood('light'); play('light'); }, '極大的軍隊': () => { const more = folk(...Array.from({ length: fit(4, 8) }, (_, index) => [['man', 'woman', 'youth', 'elder'][index % 4], [-3 + index * 2.2, -8 + index * 2.6], -3.8 - index % 2 * 0.5, ['clay', 'rose', 'moss', 'wool'][index % 4], 0.8])); more.forEach((person, index) => { person.a.u.uBirth.value = 0.001; later(index * 0.12, () => { bg(person.a.birth(0.8)); person.face('up'); }); }); prophet.face('pray'); play('horn'); } }, { endHold: 4 }); await close();
}

async function theGravesAreOpened() {
  // 大家說：我們沒有希望了，完了。上帝說：我的孩子啊，我要打開你們的墳墓，叫你們出來，帶你們回家！石頭滾開了，裡面亮起來，人一個一個走到陽光下
  land('dawn', 'judea', 'grief', { hill: 1.2, grass: 260, flowers: 0.1, trees: ['olive'] }); const tombs = [[1.4, 2.2, -4], [4.8, 9.4, -4.4]].map(([phone, wide, z]) => new Actor('opentomb', at(phone, wide), z, { scale: fit(0.5, 0.66), sink: 0.05, shadow: false })), shining = { k: 0 }; glow(at(1.2, 1.8), 1.6, -3, () => shining.k, { c: '#ffe0a0', dist: 11, k: 24 }); const risen = folk(['father', [1.2, 1.6], -3.2, 'linen'], ['mother', [1.3, 1.9], -3.1, 'linen'], ['boy', [1.1, 1.7], -3, 'linen']); risen.forEach(person => { person.a.u.uBirth.value = 0.001; }); await arrive(CENTRE, '走到山邊的石洞前面');
  await tell(11, 11, { '以色列全家': 'chime', '指望失去了': () => { play('flute'); }, '滅絕淨盡': 'low' });
  await tell(12, 14, { '我必開你們的墳墓': () => { tombs.forEach((tomb, index) => later(index * 0.4, () => { quake(0.14, 0.6); stirDust(tomb.p.x, 20, 3); })); play('rumble'); bg(tween(2, t => { shining.k = t; })); play('light'); }, '從墳墓中出來': () => { risen.forEach((person, index) => later(index * 0.9, () => { bg(person.a.birth(0.8)); person.sp = 1.1; bg(walkTo(person, at(0.6 + index * 1.2, 0.8 + index * 2), -0.7)); play('step'); })); setMood('light'); }, '我開你們的墳墓': 'harp', '將我的靈放在你們裡面': () => { fourWinds(at(1.8, 2.8), 2.6); risen.forEach((person, index) => { person.wear(['ochre', 'rose', 'sun'][index]); person.face('up'); heart(person, { power: 1.1 }).beat(); }); play('heart'); }, '也如此成就了': () => { petals(40, at(2, 3), 16, ['#ffffff', '#ffe08a', '#ffc0d0']); play('horn'); } }, { endHold: 3.4 }); await close();
}

async function twoSticksBecomeOne() {
  // 以西結拿出兩根木杖，一根寫「猶大」，一根寫「約瑟」。他把兩根接起來，握在手裡，咦？變成一根了！上帝說：以前吵架分開的兩個國家，也會這樣，變成一家人
  village({ ...SKY.morning, place: 'urland' }, { start: CENTRE - 14, well: null, mood: 'still', spacing: 6.4 }); const prophet = role('以西結', [1.4, 2.2], { pose: 'down' }), left = thing('twinrods:0', [0.6, 1.2], 0, { scale: 0.42, y: 1.7, hidden: true }), right = thing('twinrods:1', [2.2, 3.2], 0, { scale: 0.42, y: 1.7, hidden: true }), one = thing('twinrods:2', [1.4, 2.2], 0.1, { scale: 0.44, y: 1.3, hidden: true, glow: 0.4 }), groups = folk(['father', [-1, -2.4], -0.8, 'crimson'], ['mother', [-0.2, -0.8], -1, 'rose'], ['elder', [3.4, 5.4], -0.8, 'moss'], ['youth', [4.2, 7], -1, 'azure']); groups.forEach((person, index) => person.face('side', index > 1)); await arrive(CENTRE, '走到拿著木杖的人旁邊');
  await tell(15, 17, { '為猶大和他的同伴': () => { left.show(0.5, 'scribble'); glint(left.p.x, 2.8, 0.1, '#ffe08a', 14); }, '為約瑟': () => { right.show(0.5, 'scribble'); glint(right.p.x, 2.8, 0.1, '#ffe08a', 14); }, '接連為一': () => { left.to(one.p.x, 1.7, 1); right.to(one.p.x, 1.7, 1); later(1, () => { left.hide(0.1); right.hide(0.1); one.show(0.3, 'chime'); glint(one.p.x, 2.8, 0.2, '#ffe08a', 60); play('light'); }); } });
  await tell(18, 20, { '這是甚麼意思': () => { groups.forEach(person => person.face('up')); play('word'); }, '在我手中成為一根': () => { heaven(prophet.p.x, { rest: 0.3 }).pulse(1); play('harp'); } });
  await tell(21, 23, { '從四圍聚集他們': 'horn', '成為一國': () => { groups.forEach((person, index) => { person.sp = 1.4; bg(walkTo(person, at([0.2, 0.7, 2.2, 2.8][index], [0, 1, 3.4, 4.4][index]), person.p.z)); }); play('step'); }, '不再為二國': () => { groups.forEach(person => heart(person, { power: 0.9 }).beat()); play('heart'); }, '作我的子民': () => { petals(36, at(1.4, 2.2), 12, ['#ffe08a', '#ffffff']); setMood('light'); } }, { endHold: 3.2 }); await close();
}

async function mySanctuaryAmongThem() {
  // 上帝說：他們會有一個王，一個牧人，像大衛一樣。我要和他們立平安的約，永遠、永遠。我要把我的家，放在他們中間。我作他們的上帝，他們作我的孩子
  openGround({ ...SKY.dusk, place: 'bethlehem', stars: 0.6 }, { mood: 'strings', hill: 1.3, grass: 620, flowers: 0.5, sun: null, trees: [[at(-4.6, -11), -6, 'olive'], [at(5.6, 13.6), -6, 'fig']] }); const king = role('大衛王', [0.4, 0.6], { pose: 'side' }), family = folk(['father', [2.6, 4.2], -0.7, 'ochre'], ['mother', [3.4, 5.6], -0.9, 'rose'], ['girl', [4.1, 6.8], -0.6, 'sun'], ['elder', [4.9, 8.2], -0.9, 'wool']), house = thing('templefront:4', [2.6, 4.4], -8, { scale: fit(0.5, 0.64), hidden: true, glow: 0.3 }), shine = { k: 0 }; glow(at(2.6, 4.4), 3, -5.4, () => shine.k, { c: '#ffe0a0', dist: 16, k: 22 }); family.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到傍晚的草地上');
  await tell(24, 25, { '我的僕人大衛': () => { king.named(2.4); king.face('down'); play('horn'); }, '歸一個牧人': () => { [0, 1, 2].forEach(index => { const sheep = new Beast('sheep', at(-0.6 - index * 0.9, -1.4 - index * 1.4), -0.5 - index * 0.4, { s: 0.6 }); void sheep; }); play('sheep'); }, '子孫的子孫': 'chime' });
  await tell(26, 28, { '平安的約': () => { heaven(at(2.6, 4.4), { rest: 0.4, z: -6 }).pulse(1.8); play('harp'); }, '設立我的聖所': () => { house.show(2, 'light'); bg(tween(3, t => { shine.k = t; })); family.forEach(person => person.face('up')); setMood('light'); }, '我的居所必在他們中間': () => { farLights(6); play('star'); }, '成為聖的耶和華': () => { petals(30, at(2, 3), 16, ['#ffe08a', '#ffffff']); play('horn'); brickMark(37); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [theValleyOfBones, aRattlingSound, windFromEverySide, theGravesAreOpened, twoSticksBecomeOne, mySanctuaryAmongThem];
