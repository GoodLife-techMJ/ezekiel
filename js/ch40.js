// 以西結書第四十章：至高的山；朝東的門；外院；內院；八張桌子；歌唱的屋子
import { Actor, bg, glint, later, play, room, tally } from './kit.js';
import { brickMark, measureAlong, measurer, visionCourt, visionGate } from './ezekielstage.js';
import { CENTRE, at, fit, folk, heart, role, thing } from './proverbstage.js';
import { sunrise } from './psalmland.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { harpNotes } from './elah.js';
import { musicians } from './choir.js';

async function onAVeryHighMountain() {
  // 過了二十五年，以西結年紀大了，頭髮也白了。上帝帶他到一座好高、好高的山上，看見一座亮亮的新殿。門口站著一個人，全身像銅一樣發光，手裡拿著麻繩和一根長長的竿子
  openGround({ ...SKY.dawn, place: 'highland' }, { mood: 'still', hill: 2, grass: 620, flowers: 0.6, sun: null, trees: [[at(-4.8, -12), -6.4, 'cedar'], [at(6, 14.6), -6.6, 'cedar']] }); const peak = new Actor('hillrock', at(2.6, 5), -13, { y: -0.4, scale: fit(0.9, 1.2), sink: 0, shadow: false }), house = new Actor('gatecity:0', at(2.6, 5), -12.4, { y: fit(5, 6.6), scale: fit(0.26, 0.34), sink: 0, shadow: false, birth: 0.001 }), prophet = role('年長的以西結', [0, -0.4], { pose: 'side' }), guide = measurer([2, 3.2], { left: true, hidden: true }); void peak; await arrive(CENTRE, '走上好高的山');
  await tell(1, 2, { '第二十五年': () => { prophet.named(2.4); play('chime'); }, '帶我到以色列地': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(1.4); prophet.face('up'); play('light'); }, '彷彿一座城建立': () => { bg(house.birth(2)); glint(house.p.x, 9, -12, '#ffe8b0', 60); play('harp'); sunrise(6); } });
  await tell(3, 4, { '顏色': () => { guide.appear(1.2); glint(guide.p.x, 1.8, 0, '#ffc060', 40); play('star'); }, '量度的竿': () => { guide.named(2.4); measureAlong(guide, [2.4, 3.8], [3.4, 5.6], { count: 3, seconds: 1.4 }); }, '用眼看，用耳聽': () => { prophet.face('side'); play('chime'); }, '放在心上': () => { heart(prophet, { power: 1 }).beat(); play('heart'); }, '告訴以色列家': 'horn' }, { endHold: 3 }); await close();
}

async function theGateFacingEast() {
  // 那個人走到東邊的大門，拿竿子量呀量：牆一竿厚、一竿高；門檻一竿寬。門裡面有守衛的小房間，窗戶密密的，柱子上刻著棕樹。一樣一樣，都量得剛剛好
  visionCourt('morning', { mood: 'light', where: 'moriah', sun: null }); const gate = visionGate([2.4, 4], { z: -4.8, scale: fit(0.52, 0.7), y: 0.72 }), guide = measurer([0.6, 0.8]), prophet = role('年長的以西結', [-0.6, -1.6], { pose: 'side' }); void prophet; const measure = (from, to, options) => measureAlong(guide, from, to, options); await arrive(CENTRE, '走到朝東的大門');
  await tell(5, 7, { '長六肘': () => { tally('長', 0, 6, '肘', 1.6); play('pop'); }, '他用竿量牆': () => measure([-0.6, -2], [1, 1], { y: 1.4, z: -4 }), '上門的臺階': () => { guide.sp = 1.4; bg(walkTo(guide, at(1.6, 2.6), -2.6)); play('step'); }, '有衛房': () => { [-1, 1].forEach(side => glint(gate.p.x + side * fit(2, 2.8), 3.4, -4.4, '#ffe08a', 20)); play('chime'); } });
  await tell(8, 11, { '廊子': 'step', '這旁三間': () => { [-1, 0, 1].forEach((n, index) => later(index * 0.3, () => { glint(gate.p.x - fit(2, 2.8) + n * 0.4, 3.4, -4.4, '#ffe08a', 10); play('pop'); })); }, '寬十肘': () => { tally('寬', 0, 10, '肘', 1.6); measure([1.8, 3], [3, 5], { count: 4, seconds: 1.6, y: 1.6, z: -4.2 }); } });
  await tell(12, 16, { '二十五肘': () => tally('寬', 0, 25, '肘', 2), '共五十肘': () => tally('長', 0, 50, '肘', 2), '雕刻的棕樹': () => { [-1, 1].forEach(side => glint(gate.p.x + side * fit(1.1, 1.5), 4, -4.4, '#ffe08a', 40)); play('harp'); } }, { endHold: 3 }); await close();
}

async function theOuterCourt() {
  // 走進大門，是一個好大的院子，地上鋪著平平的石頭，旁邊有三十間屋子。北邊有門，南邊也有門，要爬七層臺階。那個人從這個門量到那個門，剛剛好一百肘
  visionCourt('noon', { mood: 'light', where: 'salem', sun: [0.16, 0.24], wall: false }); const rooms = [-1, 1].map(side => new Actor('holychambers', at(1, 1.6) + side * fit(4.4, 9), -5.4, { y: 0.72, scale: fit(0.44, 0.62), sink: 0, shadow: false })), gate = visionGate([1, 1.6], { z: -6, scale: fit(0.34, 0.46), y: 0.72 }), guide = measurer([0.4, 0.4]), prophet = role('年長的以西結', [-0.8, -1.8], { pose: 'side' }); void prophet; await arrive(CENTRE, '走進大大的院子');
  await tell(17, 19, { '有鋪石地': () => { for (let i = 0; i < 6; i++) later(i * 0.15, () => { glint(at(-3 + i * 1.4, -8 + i * 3.4), 0.9, 0.4, '#ffffff', 5); play('pop'); }); }, '有屋子三十間': () => { rooms.forEach(room => glint(room.p.x, 4, -5, '#ffe08a', 30)); play('chime'); }, '共寬一百肘': () => { guide.sp = 2; bg(walkTo(guide, at(3, 5), -0.8)); measureAlong(guide, [0.6, 0.8], [3.2, 5.6], { count: 7, seconds: 3 }); tally('寬', 0, 100, '肘', 3); } });
  await tell(20, 23, { '朝北的門': () => { glint(gate.p.x, 4, -5.6, '#ffe8b0', 50); play('horn'); }, '七層臺階': () => { tally('第', 1, 7, '階', 2.4); [0, 0.35, 0.7, 1.05, 1.4, 1.75, 2.1].forEach(seconds => later(seconds, () => play('step'))); }, '從這門量到那門': () => measureAlong(guide, [3.4, 5.8], [0.4, 0.4], { count: 6, seconds: 2.4 }) });
  await tell(24, 27, { '帶我往南去': () => { guide.face('side', true); prophet.sp = 1.4; bg(walkTo(prophet, at(0, -0.4), -0.4)); play('step'); }, '這邊一棵，那邊一棵': () => { [-1, 1].forEach(side => glint(gate.p.x + side, 3, -5.6, '#c8f0a0', 24)); play('harp'); }, '共一百肘': () => tally('寬', 0, 100, '肘', 2) }, { endHold: 3 }); await close();
}

async function theInnerCourt() {
  // 再往裡面走，還有一個院子。這裡的門比較高，要爬八層臺階。南門、東門、北門，三個門都一樣大、一樣漂亮，一點也沒有差錯
  visionCourt('gold', { mood: 'still', where: 'moriah', sun: null }); const gates = [[-2.6, -6.4], [1.6, 2.6], [5.6, 11.6]].map((spot, index) => visionGate(spot, { z: -5.6 + (index === 1 ? 0.6 : 0), scale: fit(0.36, 0.5) * (index === 1 ? 1.15 : 1), y: 0.72, open: 1 })), guide = measurer([0.6, 0.8]), prophet = role('年長的以西結', [-0.6, -1.4], { pose: 'side' }), show = index => { glint(gates[index].p.x, 4, -5, '#ffe08a', 50); play('chime'); }; void prophet; await arrive(CENTRE, '走進裡面的院子');
  await tell(28, 31, { '量南門': () => show(0), '周圍有廊子': 'step', '登八層臺階': () => { tally('第', 1, 8, '階', 2.4); [0, 0.3, 0.6, 0.9, 1.2, 1.5, 1.8, 2.1].forEach(seconds => later(seconds, () => play('step'))); } });
  await tell(32, 34, { '量東門': () => { show(1); measureAlong(guide, [0.8, 1.2], [2.6, 4.4], { count: 5, seconds: 2, y: 1.4 }); }, '雕刻的棕樹': 'harp' });
  await tell(35, 37, { '帶我到北門': () => { show(2); guide.sp = 1.6; bg(walkTo(guide, at(2.6, 4.4), -0.8)); }, '長五十肘': () => tally('長', 0, 50, '肘', 2), '八層臺階': () => { gates.forEach(gate => glint(gate.p.x, 3, -5, '#ffffff', 20)); play('light'); } }, { endHold: 3 }); await close();
}

async function eightTables() {
  // 北門的廊子裡，擺著八張桌子，是用鑿好的石頭做的，準備獻祭的時候用。旁邊有一間屋子，祭司在那裡用水洗。每一樣東西，都放得整整齊齊
  visionCourt('mist', { mood: 'still', where: 'salem', sun: null, tone: '#e8e0d0' }); const tables = Array.from({ length: 8 }, (_, index) => thing('stonetable', [0.2 + (index % 4) * 1.35, 0.2 + (index % 4) * 2.6], index < 4 ? -2.4 : -0.9, { scale: fit(0.36, 0.52), hidden: true })), priest = folk(['priest', [-1.2, -3], -1.6, 'linen'])[0]; thing('laverstand', [-0.6, -1.8], -2.2, { scale: 0.62 }); const guide = measurer([4.6, 10], { left: true }); void guide; const reveal = (from, to) => tables.slice(from, to).forEach((table, index) => later(index * 0.3, () => table.show(0.4, 'thud'))); await arrive(CENTRE, '走到北門的廊子');
  await tell(38, 40, { '洗燔祭牲': () => { priest.face('dig'); play('splash'); }, '這邊有兩張桌子': () => reveal(0, 2), '那邊也有兩張桌子': () => reveal(2, 4) });
  await tell(41, 43, { '共八張': () => { reveal(4, 8); tally('共', 0, 8, '張', 2); }, '鑿過的石頭': () => { tables.forEach((table, index) => later(index * 0.1, () => glint(table.p.x, 1.8, table.p.z + 0.4, '#ffffff', 6))); play('clang'); }, '有鉤子': 'pop' }, { endHold: 3 }); await close();
}

async function roomsForTheSingers() {
  // 傍晚，院子裡傳出好聽的歌聲。有一間屋子，是專門給唱歌的人住的。祭壇在殿的前面，殿門口的兩邊，各有一根高高的柱子
  visionCourt('dusk', { mood: 'psalm', where: 'moriah', sun: null, wall: false }); const temple = new Actor('newtemple:0', at(2.4, 4.4), -5.8, { y: 0.72, scale: fit(0.5, 0.66), sink: 0, shadow: false }), altar = thing('steppedaltar:0', [-1.6, -5], -4.4, { scale: fit(0.34, 0.46) }), singers = musicians(fit(3, 5), at(0.4, 0.2), { z: -0.8 }), guide = measurer([4.4, 9.6], { left: true }), prophet = role('年長的以西結', [-1, -2.4], { pose: 'side' }); void altar; void guide; void prophet; singers.forEach((person, index) => person.face(index % 2 ? 'side' : 'down')); await arrive(CENTRE, '走到有歌聲的院子');
  await tell(44, 46, { '為歌唱的人而設': () => { harpNotes(singers[1], 5); play('harp'); play('flute'); }, '看守祭壇的祭司': () => { glint(at(-1.6, -5), 3.4, -4, '#ffb060', 30); play('chime'); } });
  await tell(47, 49, { '是見方的': () => { tally('長寬', 0, 100, '肘', 2.4); measureAlong(guide, [-1, -4], [4, 9], { count: 7, seconds: 2.6, y: 0.9, z: 0.4 }); }, '殿前的廊子': () => { glint(temple.p.x, 4, -5, '#ffe08a', 40); play('light'); }, '上廊子有臺階': 'step', '這邊一根，那邊一根': () => { [-1, 1].forEach(side => glint(temple.p.x + side * fit(1.6, 2.1), 4, -5.4, '#ffd060', 40)); play('horn'); brickMark(40, { y: 0.8 }); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [onAVeryHighMountain, theGateFacingEast, theOuterCourt, theInnerCourt, eightTables, roomsForTheSingers];
