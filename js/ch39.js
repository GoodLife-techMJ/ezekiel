// 以西結書第三十九章：打落的弓；七年的柴火；七個月；飛鳥走獸；不再掩面
import { Actor, bg, fire, glint, glow, later, onUpdate, petals, play, setMood, tally, tweenEnv, wind } from './kit.js';
import { bareTrees, brickMark, fourWinds } from './ezekielstage.js';
import { CENTRE, at, fit, folk, land, role, thing } from './proverbstage.js';
import { sunrise } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown, village } from './town.js';
import { inHands } from './land.js';
import { openGround } from './kingdom.js';
import { pilgrims } from './sanctuary.js';

async function theFallenBow() {
  // 上帝把歌革左手的弓打落了，右手的箭也掉了，叮叮噹噹掉了一地。山上安靜下來，再也沒有人喊打仗。上帝說：大家會知道，我的名字是聖潔的
  land('dawn', 'twomountains', 'hold', { hill: 1.8, grass: 420, flowers: 0, trees: ['oak', 'olive'] }); const gog = shades([['prince', at(2.4, 4), -1]], { colour: '#2c2438' })[0], bow = thing('bow', [1.9, 3.2], -0.7, { scale: 0.6, y: 1.6 }), quiver = thing('quiver', [3, 4.9], -0.7, { scale: 0.5, y: 1.5 }); gog.a.mesh.scale.setScalar(1.2); gog.face('down'); await arrive(CENTRE, '走到早晨的山上');
  await tell(1, 3, { '與你為敵': 'horn', '打落你的弓': () => { bow.tip(1.4, 0.5); bow.to(bow.p.x - 0.4, 0.8, 0.5); play('clang'); later(0.5, () => play('thud')); }, '打掉你的箭': () => { quiver.tip(-1.4, 0.5); quiver.to(quiver.p.x + 0.4, 0.8, 0.5); play('rain'); } });
  await tell(4, 8, { '倒在以色列的山上': () => { gog.leave(2.4); play('low'); }, '降火在瑪各': () => { skyTo('ember', 2); later(3, () => skyTo('dawn', 3)); play('fire'); }, '顯出我的聖名': () => { heaven(at(2, 3.4), { rest: 0.5 }).pulse(1.6); play('light'); setMood('light'); }, '所說的日子': 'chime' }, { endHold: 3 }); await close();
}

async function sevenYearsOfFirewood() {
  // 打仗用的盾牌、弓箭、長槍，現在都不用了，大家把它們撿回家，當柴火燒，燒了整整七年！晚上圍著火，暖呼呼的，煮湯、烤餅，不用再上山砍樹
  village({ ...SKY.night, place: 'goodland', stars: 1.6 }, { start: CENTRE - 14, well: null, mood: 'rest', spacing: 6.4 }); const heap = thing('weaponheap', [3.4, 5.8], -0.9, { scale: 0.6 }), flames = fire(at(1.6, 2.6), -0.4, 0.78, 1.1, 1); glow(at(1.6, 2.6), 1.8, 0.8, () => 1, { c: '#ff9a50', dist: 10, k: 20 }); void flames; const family = folk(['mother', [0.6, 0.8], -0.6, 'rose'], ['boy', [2.4, 3.8], -0.4, 'sun'], ['elder', [-0.2, -0.6], -0.8, 'wool'], ['father', [4.4, 7.6], -0.8, 'ochre']); family.slice(0, 3).forEach(person => person.face('sit')); await arrive(CENTRE, '走到暖暖的火堆旁邊');
  await tell(9, 10, { '撿器械': () => { inHands(family[3], 'bigshield', { scale: 0.3 }); family[3].sp = 1.4; bg(walkTo(family[3], at(2.6, 4.2), -0.7, true)); play('step'); }, '當柴燒火': () => { glint(at(1.6, 2.6), 1.8, 0, '#ffb050', 60); play('fire'); heap.size(0.8, 2); }, '直燒七年': () => { tally('第', 1, 7, '年', 5); play('crackle'); }, '不必從樹林伐木': () => { play('harp'); family.forEach(person => person.face('up')); }, '搶奪那搶奪他們的人': () => { heap.size(0.4, 2); play('chime'); } }, { endHold: 3.2 }); await close();
}

async function sevenMonthsOfCleaning() {
  // 大家花了七個月，把整片地打掃乾淨。有人走來走去仔細看，看見了，就在旁邊立一個小牌子，再輕輕地埋好。就算是敵人，也好好地送他們最後一程
  land('mist', 'shephelah', 'silent', { hill: 1.1, grass: 520, flowers: 0.1, trees: ['olive', 'olive'] }); const walkers = folk(['father', [-0.4, -1], -0.6, 'clay'], ['youth', [1, 1.6], -0.8, 'moss'], ['elder', [4, 6.8], -0.7, 'wool']), signs = [[0.6, 0.8], [2.2, 3.6], [3.2, 5.4], [4.8, 8.4]].map((spot, index) => thing('helpstone', spot, -1.2 - index % 2 * 0.4, { scale: 0.4, hidden: true })); walkers.forEach(person => person.face('side')); await arrive(CENTRE, '走進安靜的山谷');
  await tell(11, 13, { '賜給歌革為墳地': 'flute', '用七個月葬埋': () => { tally('第', 1, 7, '個月', 5); walkers[0].face('dig'); play('dig'); }, '得榮耀的日子': 'chime' });
  await tell(14, 16, { '時常巡查遍地': () => { walkers[1].sp = 1.2; bg(walkTo(walkers[1], at(2.8, 4.6), -0.8)); play('step'); }, '在旁邊立一標記': () => { signs.forEach((sign, index) => later(index * 0.5, () => sign.show(0.4, 'thud'))); }, '潔淨那地': () => { skyTo('morning', 5); petals(36, at(2.4, 4), 18, ['#ffffff', '#ffe8c0', '#c8f0a0']); setMood('still'); play('harp'); walkers.forEach(person => person.face('pray')); } }, { endHold: 3 }); await close();
}

async function onlyTheBirds() {
  // 這一段說的是仗打完以後的山上。我們只看遠遠的天空：太陽下山了，好多大鳥從四面八方飛過來，一圈一圈地飛。以前最神氣的將軍，現在都安靜了
  land('ember', 'highland', 'grief', { hill: 1.7, grass: 160, flowers: 0, trees: ['cedar'] }); bareTrees([4.6, 9.4]); const seer = role('以西結', [-0.6, -1.6], { pose: 'up' }), shield = thing('bigshield', [2, 3.2], -0.8, { scale: 0.5 }), flock = Array.from({ length: fit(4, 7) }, (_, index) => ({ bird: new Actor('sky:stork', 0, -6, { y: 7, scale: 0.4 + (index % 3) * 0.08, sink: 0, shadow: false }), turn: index * 0.9 })); shield.tip(0.5, 0.1); onUpdate(dt => { flock.forEach((item, index) => { item.turn += dt * (0.4 + index % 3 * 0.06); item.bird.p.x = at(2, 3.4) + Math.cos(item.turn) * fit(3, 6 + index % 3); item.bird.p.y = fit(7.4, 6.2) + Math.sin(item.turn) * 0.9 + index % 3 * 0.4; item.bird.flip = Math.sin(item.turn) > 0; }); }); void seer; await arrive(CENTRE, '走到夕陽下的山上');
  await tell(17, 18, { '各類的飛鳥': () => { play('bird'); }, '要從四方聚到': () => { play('wind'); wind(40, 18); }, '地上首領的血': 'low' });
  await tell(19, 20, { '必吃飽了脂油': 'low', '馬匹和坐車的人': () => { play('flute'); skyTo('night', 5, { stars: 0.8 }); }, '這是主耶和華說的': () => { setMood('silent'); play('breath'); } }, { endHold: 3 }); await close();
}

async function noLongerHidingHisFace() {
  // 以前，因為大家做錯事，上帝轉過臉去，天就暗了。現在他說：我不再轉過臉去了。我要把每一個人都帶回家，一個也不留在外面。然後，我要把我的靈，像水一樣澆在他們身上
  openGround({ ...SKY.storm, place: 'moriah' }, { mood: 'grief', hill: 1.6, grass: 620, flowers: 0.5, sun: null, trees: [[at(-4.8, -12), -6, 'olive'], [at(5.8, 14), -6, 'cedar']] }); const zion = farTown(at(2.4, 4.2), -9.4, { scale: fit(0.5, 0.66), wings: 1, seed: 5 }), home2 = pilgrims(fit(5, 8), at(-7, -15), { z: -0.7, laden: true }); zion.dark(0.1); await arrive(CENTRE, '走到看得見家的山坡');
  await tell(21, 24, { '我必顯我的榮耀': () => { heaven(at(2.4, 4.2), { rest: 0.4, z: -8 }).pulse(1.6); play('light'); }, '我就掩面不顧': () => { tweenEnv({ hemiI: 0.4, keyI: 0.26 }, 2); setMood('silent'); play('low'); }, '他們的污穢和罪過': 'flute' });
  await tell(25, 26, { '被擄的人歸回': () => { skyTo('dawn', 5); home2.forEach(person => { person.sp = 1.5; bg(walkTo(person, person.p.x + fit(9, 18), person.p.z)); }); play('step'); setMood('strings'); }, '安然居住': () => { zion.light(1.4); play('harp'); } });
  await tell(27, 29, { '必不再留他們一人在外邦': () => { const last = folk(['boy', [-5, -11], -0.4, 'sack'])[0]; last.sp = 3; bg(walkTo(last, at(0.4, 0.4), -0.4)); play('step'); play('heart'); }, '不再掩面不顧': () => { sunrise(4); setMood('light'); play('light'); }, '我的靈澆灌': () => { petals(70, at(1.6, 2.6), 20, ['#e0f6ff', '#ffffff', '#ffe8a8', '#b8e4ff']); fourWinds(at(1.6, 2.6), 3); home2.forEach(person => person.face?.('up')); play('splash'); play('harp'); brickMark(39); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [theFallenBow, sevenYearsOfFirewood, sevenMonthsOfCleaning, onlyTheBirds, noLongerHidingHisFace];
