// 以西結書第十二章：收拾行李；蒙住臉的王；發抖的手；不再耽延
import { Actor, G, bg, glint, later, onUpdate, play, setMood, tweenEnv, wind } from './kit.js';
import { bareTrees, brickMark, wallOn } from './ezekielstage.js';
import { CENTRE, at, fit, folk, land, role, sparks, thing, words } from './proverbstage.js';
import { moonByNight, stirDust } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home } from './town.js';
import { inHands, onHead } from './land.js';
import { openGround } from './kingdom.js';
import { babylon } from './prophets.js';

async function packingInPlainSight() {
  // 以西結白天把鍋子、毯子、水壺都搬出來，好像要搬家。晚上，他用手在牆上挖一個洞，把包袱扛在肩膀上，蒙著臉走出去。大家都看得呆住了
  babylon({ ...SKY.noon }, { centre: CENTRE + 60, mood: 'hold' }); const wall = thing('dugwall:0', [2, 3.4], -2.4, { scale: fit(0.5, 0.64) }), prophet = role('以西結', [-0.4, -1], { pose: 'side' }), luggage = [['waterjug', 0.7, 0.8], ['rug', 1.6, 2.2], ['pot', 2.6, 3.8]].map(([art, phone, wide], index) => thing(art, [phone, wide], -0.3, { scale: index === 1 ? 0.36 : 0.4, hidden: true })); wallOn(wall.p.x, -2.5, { gap: fit(2.4, 3) }); const lookers = folk(['mother', [3.9, 6.8], -0.9, 'rose'], ['boy', [4.6, 8], -0.7, 'sun'], ['elder', [5.2, 9.2], -0.9, 'wool']); lookers.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到以西結家門口');
  await tell(1, 3, { '有眼睛看不見': () => { lookers.forEach(person => person.face('down')); play('low'); }, '擄去使用的物件': () => { luggage.forEach((item, index) => later(index * 0.4, () => item.show(0.4, 'thud'))); prophet.face('dig'); }, '在白日當他們眼前': () => { lookers.forEach(person => person.face('side', true)); prophet.face('side'); }, '揣摩思想': 'chime' });
  await tell(4, 7, { '到了晚上': () => { skyTo('night', 3, { stars: 1 }); setMood('night'); }, '挖通了牆': () => { prophet.sp = 1.8; bg(walkTo(prophet, wall.p.x - fit(1, 1.3), -1.7)); later(1, () => { play('dig'); wall.setArt('dugwall:1'); stirDust(wall.p.x, 16, 1.4); }); later(2, () => { wall.setArt('dugwall:2'); play('crash'); }); }, '搭在肩頭上帶出去': () => { luggage.forEach(item => item.hide(0.5)); onHead(prophet, 'sack', { scale: 0.4, dy: 1.5 }); }, '蒙住臉看不見地': () => { prophet.face('glum'); play('breath'); }, '我就照著所吩咐的去行': 'step' , '天黑的時候': () => { prophet.sp = 1.2; bg(walkTo(prophet, wall.p.x + 0.4, -2.2)); play('flute'); } }, { endHold: 3 }); await close();
}

async function theKingWithACoveredFace() {
  // 早上，大家問以西結：你在做什麼？他說：這是在演國王。有一天晚上，國王也會這樣，扛著包袱，蒙著臉，從牆洞逃走。可是有一張大網，會把他網住
  openGround({ ...SKY.deepnight, place: 'judea', stars: 1, hemiI: 0.48, keyI: 0.36 }, { mood: 'hold', hill: 1.4, grass: 80, flowers: 0, sun: null, trees: [] }); bareTrees([-4.6, -11], [4.6, 11]); wallOn(at(-0.6, -2.4), -2.7, { gap: fit(2.4, 3.1) }); const wall = new Actor('dugwall:2', at(-0.6, -2.4), -2.6, { scale: fit(0.5, 0.66), sink: 0, shadow: false }), king = role('西底家王', [0, -1.6], { pose: 'side', z: -0.8, hidden: true }), guards = shades([['soldier', at(6, 11), -1.4], ['soldier', at(6.8, 12.4), -1.6], ['soldier', at(7.6, 13.8), -1.4]]); void wall; moonByNight(0.2, 0.28); await arrive(CENTRE, '走到夜裡的城牆外');
  await tell(8, 11, { '你做什麼呢': 'word', '耶路撒冷的君王': () => { king.appear(1); play('chime'); }, '我作你們的預兆': 'horn', '必被擄去': 'low' });
  await tell(12, 13, { '搭在肩頭上帶出去': () => { onHead(king, 'sack', { scale: 0.4, dy: 1.5 }); king.sp = 1.1; bg(walkTo(king, at(1.6, 2), -0.8)); play('step'); }, '他必蒙住臉': () => { king.face('glum'); play('breath'); }, '將我的網撒在他身上': () => { const net = thing('huntnet:0', [1.6, 2], -0.6, { scale: 0.4, y: 5, hidden: true }); net.show(0.3, 'wind'); net.to(net.p.x, 0.9, 0.8); later(0.8, () => { king.face('bow'); play('thud'); stirDust(king.p.x, 16, 2); }); }, '帶他到迦勒底人之地': () => { guards.forEach(person => { person.sp = 1.4; bg(walkTo(person, person.p.x - fit(3, 6), person.p.z, true)); }); play('drum'); }, '卻看不見那地': 'flute' });
  await tell(14, 16, { '分散四方': () => { wind(80, 24); play('wind'); }, '留下他們幾個人': () => { const rest = folk(['mother', [3, 5], -0.4, 'rose'], ['boy', [3.6, 6], -0.4, 'sun']); rest.forEach(person => glint(person.p.x, 1.6, 0, '#ffe0a0', 12)); skyTo('dawn', 5); setMood('still'); play('chime'); } }, { endHold: 3 }); await close();
}

async function tremblingHands() {
  // 以西結坐下來吃飯，手一直抖，水都灑出來了。他在告訴大家：住在耶路撒冷的人，以後連吃飯喝水都會害怕
  home({ hemiI: 0.7, keyI: 0.5 }, { centre: CENTRE + fit(1.4, 2), table: true, family: false, mood: 'hold', door: 24, lamps: [CENTRE - fit(2.4, 6)] }); const prophet = role('以西結', [0.4, 0.2], { pose: 'sit' }), cup = inHands(prophet, 'bowl', { scale: 0.3 }); void cup; await arrive(CENTRE, '走到飯桌旁邊');
  await tell(17, 20, { '你吃飯必膽戰': () => { let left = 7; onUpdate(dt => { left -= dt; if (left > 0) prophet.p.x = at(0.4, 0.2) + Math.sin(G.time * 40) * 0.03; }); play('heart'); }, '喝水必惶惶憂慮': () => { play('splash'); sparks().burst(16, (index, random) => ({ x: prophet.p.x + 0.4, y: 1.8, z: 0, vx: random() - 0.3, vy: 0.6 + random(), g: 4, life: 0.8, size: 0.05, color: '#b0e0f8', bright: 1.2 })); }, '喝水必驚惶': 'splash', '荒廢': () => { tweenEnv({ hemiI: 0.36, keyI: 0.24 }, 3); play('wind'); }, '變為荒場': () => { prophet.face('glum'); play('flute'); }, '你們就知道我是耶和華': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(2); prophet.face('up'); play('light'); } }, { endHold: 3 }); await close();
}

async function noMoreDelay() {
  // 有人笑嘻嘻地說：以西結講的都是好久、好久以後的事啦。上帝說：不會再拖了，我說的每一句，都會做到。日晷上的影子，一直走、一直走
  land('morning', 'urland', 'still', { hill: 0.2, grass: 420, flowers: 0.2, trees: ['palm', 'willow'] }); const dial = thing('sundial', [1, 1.6], -0.8, { scale: 0.7 }), prophet = role('以西結', [-0.6, -1.4], { pose: 'side' }), idle = folk(['neighbour', [2.6, 4.2], -0.8, 'saffron'], ['companion', [3.5, 5.6], -0.9, 'teal']); idle.forEach((person, index) => person.face('side', index === 1)); await arrive(CENTRE, '走到日晷旁邊');
  await tell(21, 24, { '日子遲延': () => { words(idle[0], idle[1], 'false', { count: 20 }); play('word'); }, '使這俗語止息': 'drum', '日子臨近': () => { glint(dial.p.x, 1.9, 0, '#ffd870', 30); play('chime'); skyTo('noon', 3); }, '虛假的異象': 'low' });
  await tell(25, 28, { '必定成就': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(2); prophet.face('up'); play('light'); skyTo('gold', 4); }, '極遠的時候': 'word', '沒有一句再耽延的': () => { skyTo('dusk', 3); idle.forEach(person => person.face('glum')); glint(dial.p.x, 1.9, 0, '#ff9850', 40); play('horn'); }, '我所說的必定成就': () => { play('chime'); brickMark(12); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [packingInPlainSight, theKingWithACoveredFace, tremblingHands, noMoreDelay];
