// 以西結書第四章：磚上的城；側臥的日子；一點點的餅；折斷的杖
import { bg, fire, glint, later, petals, play, setMood, tally } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { ache } from './lamentationsstage.js';
import { CENTRE, at, fit, folk, land, role, thing } from './proverbstage.js';
import { daysGoBy, stirDust } from './psalmland.js';
import { nightRoom } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home, village } from './town.js';
import { inHands } from './land.js';
import { quake } from './battle.js';

async function aCityOnABrick() {
  // 以西結不說話，他用做的，好像在演戲。他拿一塊軟軟的泥磚，畫上耶路撒冷，再堆上小小的土臺，擺上小小的塔，中間豎一個煎餅用的鐵盤。鄰居都圍過來看
  village({ ...SKY.harvest, place: 'urland' }, { start: CENTRE - 14, well: null, mood: 'still', spacing: 6.4 }); const prophet = role('以西結', [-0.6, -1.4], { pose: 'dig' }), brick = thing('drawnbrick:0', [0.9, 1.2], -0.3, { scale: 0.5 }), watchers = folk(['boy', [2.8, 4.4], -0.9, 'sun'], ['mother', [3.5, 5.6], -1.1, 'rose'], ['elder', [4.3, 6.9], -0.9, 'wool']); watchers.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到坐在地上做東西的人旁邊');
  await tell(1, 3, { '擺在你面前': () => { play('thud'); stirDust(brick.p.x, 10, 1); }, '畫在其上': () => { play('scribble'); prophet.face('smith'); later(1.2, () => { brick.setArt('drawnbrick:1'); play('pop'); glint(brick.p.x, 1.6, 0, '#ffe0a0', 20); }); }, '造臺築壘': () => { brick.setArt('drawnbrick:2'); play('dig'); stirDust(brick.p.x, 18, 2); }, '撞錘攻城': () => { thing('siegeramp', [2, 2.7], -0.2, { scale: 0.2 }); thing('siegetower', [-0.1, -0.2], -0.1, { scale: 0.2 }); play('thunder'); quake(0.08, 0.6); }, '鐵鏊': () => { thing('ironpan', [0.3, 0.4], 0.1, { scale: 0.42 }); play('clang'); }, '以色列家的預兆': () => { watchers.forEach((person, index) => later(index * 0.2, () => { person.face('up'); play('breath'); })); prophet.face('side'); } }, { endHold: 3 }); await close();
}

async function lyingOnOneSide() {
  // 他躺在地上，朝左邊側著身子睡，一天、兩天、三天……一共三百九十天。再翻到右邊，又睡四十天。身上還綁著繩子，不能翻來翻去。他在替大家擔著過錯
  const room = nightRoom(CENTRE, { mood: 'hold', bed: 40, lamp: at(-1.8, -4.6) - CENTRE, dim: 1, extras: false }); void room; thing('sleepmat', [1.6, 2], -0.7, { scale: 0.8, y: 0.8 }); const prophet = role('以西結', [1.6, 2], { pose: 'sit', z: -0.6 }), brick = thing('drawnbrick:2', [3.6, 5.2], -0.6, { scale: 0.42 }); await arrive(CENTRE, '走進以西結的屋子');
  await tell(4, 6, { '你要向左側臥': () => { prophet.face('bow', true); play('breath'); }, '三百九十日': () => { bg(daysGoBy([SKY.night, SKY.dawn, SKY.dusk, SKY.night], 1.5)); tally('第', 1, 390, '日', 5); }, '你滿了這些日子': 'chime', '四十日': () => { prophet.face('bow', false); tally('第', 1, 40, '日', 3); } });
  await tell(7, 8, { '你要露出膀臂': () => { prophet.face('side'); glint(brick.p.x, 1.8, 0, '#ffb060', 20); play('drum'); }, '我用繩索捆綁你': () => { prophet.face('sit'); thing('rope', [1.6, 2], -0.4, { scale: 0.5, y: 0.8 }); play('creak'); }, '困城的日子': () => { setMood('silent'); play('low'); } }, { endHold: 3 }); await close();
}

async function aLittleBread() {
  // 小麥、大麥、豆子、紅豆、小米、粗麥，全部倒進一個盆子裡，只能做一點點餅。每天吃的要秤，喝的水要量，好像城被圍住、快沒有東西吃的時候
  home({ hemiI: 0.78, keyI: 0.5 }, { centre: CENTRE, table: false, family: false, mood: 'still', door: 24, lamps: [CENTRE - fit(3, 6), CENTRE + fit(4.4, 8)] }); const prophet = role('以西結', [-0.4, -0.8], { pose: 'side' }), pan = thing('kneadingbowl', [0.8, 1], -0.4, { scale: 0.56 }), grains = ['grainheap', 'wheatgrain', 'lentils'].map((art, index) => thing(art, [[1.8, 2.6, 3.4][index], [2.8, 4.4, 6][index]], -0.7, { scale: 0.42 })), scale = thing('silverscale', [-1.8, -3.6], -0.6, { scale: fit(0.4, 0.5) }); void grains; await arrive(CENTRE, '走進做餅的屋子');
  await tell(9, 11, { '小麥、大麥': () => { grains.forEach((heap, index) => later(index * 0.35, () => { glint(heap.p.x, 1.6, 0, '#ffdc90', 10); play('pop'); })); }, '裝在一個器皿中': () => { petals(24, pan.p.x, 1, ['#e8c878', '#c07850', '#f0e0a8']); play('rain'); prophet.face('dig'); }, '按分兩吃': () => { glint(scale.p.x, 2, 0, '#e8f0ff', 20); scale.tip(0.06, 0.8); play('clang'); }, '每日二十舍客勒': () => { thing('bread', [-1.9, -3.8], -0.4, { scale: 0.22, y: 1.9 }); play('pop'); }, '你喝水也要按制子': () => { inHands(prophet, 'waterjug', { scale: 0.3 }); prophet.face('side'); play('splash'); } });
  await tell(12, 13, { '大麥餅': () => { fire(pan.p.x, 0.1, 0.8, 0.5, 0.7); play('fire'); }, '在眾人眼前燒烤': 'crackle', '各國中': () => { prophet.face('glum'); play('low'); } }, { endHold: 3 }); await close();
}

async function theStaffIsBroken() {
  // 以西結受不了了，他說：主啊，我從小到大都沒有吃過不乾淨的東西。上帝聽了，就讓他換一種柴火。糧食就像拐杖，靠著它人才站得住。拐杖斷了，大家分一點點餅、一點點水，好害怕
  land('scorch', 'judea', 'grief', { hill: 0.8, grass: 40, flowers: 0, trees: ['stump'] }); const prophet = role('以西結', [0, -0.4], { pose: 'side' }), staff = thing('reedstaff:0', [1.4, 2.2], -0.4, { scale: fit(0.5, 0.6) }), queue = folk(['mother', [2.6, 4.2], -1, 'dim'], ['boy', [3.2, 5.2], -0.8, 'wool'], ['elder', [4, 6.4], -1, 'sack']); queue.forEach(person => person.face('glum', true)); await arrive(CENTRE, '走到以西結旁邊');
  await tell(14, 15, { '主耶和華啊': () => { prophet.face('pray'); ache(prophet); play('heart'); }, '從幼年到如今': 'flute', '我給你牛糞': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(2.2); play('light'); prophet.face('up'); } });
  await tell(16, 17, { '折斷他們的杖': () => { staff.setArt('reedstaff:1'); play('crack'); quake(0.1, 0.6); }, '吃餅要按分兩': () => { queue.forEach((person, index) => later(index * 0.4, () => { inHands(person, 'coalbread', { scale: 0.22 }); play('pop'); })); }, '驚惶而喝': 'splash', '彼此驚惶': () => { queue.forEach(person => person.face('sit')); play('low'); }, '罪孽消滅': () => { play('flute'); brickMark(4); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [aCityOnABrick, lyingOnOneSide, aLittleBread, theStaffIsBroken];
