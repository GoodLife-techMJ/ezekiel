// 以西結書第四十一章：至聖所；三層的旁屋；一百肘；棕樹的牆；木頭的桌子
import { Actor, bg, glint, glow, later, play, setMood, tally, tween } from './kit.js';
import { brickMark, measureAlong, measurer, palmHall, visionCourt } from './ezekielstage.js';
import { CENTRE, at, fit, role, thing } from './proverbstage.js';
import { cord } from './psalmland.js';
import { walkTo } from './troupe.js';
import { arrive, close, tell } from './narrate.js';

async function theHolyOfHolies() {
  // 他們走進殿裡面。外面的大廳，長四十肘；再裡面，還有一間四四方方的屋子。以西結停在門口，沒有進去，只有那個人進去量。他出來，小聲地說：這是至聖所
  const hall = palmHall({ mood: 'silent', light: 0.8 }), guide = measurer([1, 1.4]), prophet = role('年長的以西結', [-0.4, -1.2], { pose: 'side' }), inner = new Actor('templegate', at(3.8, 7), -3, { y: 0.8, scale: fit(0.42, 0.56), sink: 0, shadow: false }), shining = { k: 0 }; void hall; glow(at(3.8, 7), 2.6, -1.4, () => shining.k, { c: '#ffe8b0', dist: 12, k: 24 }); await arrive(CENTRE, '走進新的殿');
  await tell(1, 2, { '量牆柱': () => measureAlong(guide, [0.2, 0.2], [1.4, 2.4], { count: 4, seconds: 1.8, y: 2.4, z: -2.8 }), '殿長四十肘': () => { tally('長', 0, 40, '肘', 2.4); play('step'); } });
  await tell(3, 4, { '到內殿': () => { guide.sp = 1.2; bg(walkTo(guide, at(3.4, 6.2), -1.8)); prophet.face('up'); play('step'); }, '寬二十肘': () => { tally('長寬', 0, 20, '肘', 2.2); bg(tween(3, t => { shining.k = t; })); play('light'); }, '這是至聖所': () => { prophet.face('bow'); glint(inner.p.x, 4, -2.6, '#fff0c8', 60); play('star'); setMood('light'); } }, { endHold: 3.2 }); await close();
}

async function threeStoreys() {
  // 殿的旁邊，靠著牆蓋了三層小房間，一層疊一層，每層三十間。好奇怪喔，越高的那一層越寬。房間不插進殿的牆裡，因為殿的牆是聖潔的
  visionCourt('morning', { mood: 'still', where: 'moriah', wall: false, sun: [0.12, 0.2] }); const rooms = new Actor('holychambers', at(2, 3.4), -4.6, { y: 0.72, scale: fit(0.62, 0.86), sink: 0, shadow: false }), guide = measurer([0, -0.2]), prophet = role('年長的以西結', [-1, -2.4], { pose: 'side' }); void prophet; await arrive(CENTRE, '走到殿的旁邊');
  await tell(5, 7, { '牆，厚六肘': () => measureAlong(guide, [0, 0], [1.2, 1.8], { count: 3, seconds: 1.2, y: 1.6, z: -4 }), '旁屋有三層': () => { tally('第', 1, 3, '層', 2.4); [0, 1, 2].forEach(level => later(level * 0.8, () => { glint(rooms.p.x, 1.6 + level * fit(1.4, 2), -4, '#ffe08a', 40); play('chime'); })); }, '每層排列三十間': () => { for (let i = 0; i < 9; i++) later(i * 0.12, () => { glint(rooms.p.x + (i - 4) * fit(0.8, 1.1), 2, -4, '#ffffff', 5); play('pop'); }); }, '越高越寬': 'rise' });
  await tell(8, 12, { '有高月臺': 'step', '寬二十肘': () => { tally('寬', 0, 20, '肘', 2); measureAlong(guide, [0, -0.2], [2.4, 4], { count: 5, seconds: 2 }); }, '一門向北，一門向南': () => { [-1, 1].forEach(side => glint(rooms.p.x + side * fit(3, 4.2), 1.8, -4, '#ffd890', 24)); play('creak'); }, '寬七十肘': () => tally('寬', 0, 70, '肘', 2) }, { endHold: 3 }); await close();
}

async function aHundredCubits() {
  // 拉起長長的麻繩，從這一頭量到那一頭：殿長一百肘，空地一百肘，後面的房子也一百肘。每一邊都一樣，好整齊、好穩當
  visionCourt('noon', { mood: 'light', where: 'salem', sun: [0.16, 0.24] }); const temple = new Actor('newtemple:0', at(2, 3.4), -5.2, { y: 0.72, scale: fit(0.56, 0.74), sink: 0, shadow: false }), guide = measurer([-0.6, -1.6]), prophet = role('年長的以西結', [4.6, 9], { pose: 'side', left: true }), rope = cord(() => [guide.p.x + 0.3, guide.p.y + 1, 0], () => [prophet.p.x - 0.3, prophet.p.y + 1, 0], { colour: '#e8c890', slack: 0.4, thick: 0.05 }); void rope; await arrive(CENTRE, '走到拉著麻繩的人旁邊');
  await tell(13, 14, { '長一百肘': () => { tally('長', 0, 100, '肘', 3); measureAlong(guide, [-0.4, -1], [4.4, 8.6], { count: 9, seconds: 3, y: 1.7, z: 0.2 }); }, '寬一百肘': () => { tally('寬', 0, 100, '肘', 2.4); play('chime'); } });
  await tell(15, 17, { '兩旁的樓廊': 'step', '嚴緊的窗櫺': () => { [-1, 1].forEach(side => glint(temple.p.x + side * fit(2.6, 3.4), 3.4, -4.6, '#ffe8b0', 30)); play('pop'); }, '都按尺寸': () => { glint(temple.p.x, 5, -4.6, '#ffffff', 60); play('light'); } }, { endHold: 3 }); await close();
}

async function wallsOfPalmTrees() {
  // 殿裡面的牆，從地上到門頂，刻滿了基路伯和棕樹。一個基路伯，一棵棕樹，一個基路伯，一棵棕樹……。人的臉看著這邊的棕樹，獅子的臉看著那邊的棕樹
  const hall = palmHall({ mood: 'psalm', light: 1.1 }), prophet = role('年長的以西結', [0.6, 1], { pose: 'up' }), guide = measurer([2.6, 4.4], { left: true }); void prophet; void guide; await arrive(CENTRE, '走近刻滿棕樹的牆');
  await tell(18, 19, { '雕刻基路伯和棕樹': () => hall.gleam(), '有二臉': 'star', '有人臉向著棕樹': () => { glint(hall.panels[2].p.x - 1, 4.4, -3, '#ffe0b0', 30); play('chime'); }, '有獅子臉': () => { glint(hall.panels[2].p.x + 1, 4.4, -3, '#ffc060', 30); play('roar'); } });
  await tell(20, 21, { '從地至門以上': () => { hall.gleam('pop'); }, '門柱是方的': 'thud' }, { endHold: 3 }); await close();
}

async function theWoodenTable() {
  // 殿裡有一張木頭做的桌子，不大，角是方方的。那個人說：這是耶和華面前的桌子。門有兩扇，每一扇還可以摺起來，上面也刻著基路伯和棕樹
  palmHall({ mood: 'still', light: 0.7, count: 3 }); const table = thing('showbread', [1.4, 2.2], -1.6, { scale: 0.7 }), doors = [[3.6, 6.2], [4.6, 8]].map(spot => new Actor('cedardoor', at(...spot), -2.8, { y: 0.8, scale: fit(0.5, 0.66), sink: 0, shadow: false })), guide = measurer([0, -0.2]), prophet = role('年長的以西結', [-1.2, -2.8], { pose: 'side' }), shining = { k: 0.2 }; glow(at(1.4, 2.2), 3, 0, () => shining.k, { c: '#ffe0a0', dist: 11, k: 22 }); await arrive(CENTRE, '走到木頭的桌子旁邊');
  await tell(22, 23, { '高三肘': () => { tally('高', 0, 3, '肘', 1.6); measureAlong(guide, [0.8, 1.2], [2, 3.2], { count: 3, seconds: 1.4, y: 1.8, z: -1.2 }); }, '耶和華面前的桌子': () => { bg(tween(2, t => { shining.k = 0.2 + t * 0.8; })); glint(table.p.x, 2.4, -1.2, '#ffe8b0', 40); prophet.face('pray'); play('light'); }, '各有兩扇': () => { doors.forEach((door, index) => later(index * 0.4, () => { glint(door.p.x, 3, -2.4, '#ffd890', 16); play('creak'); })); } });
  await tell(24, 26, { '摺疊的': 'creak', '雕刻基路伯和棕樹': () => { doors.forEach(door => glint(door.p.x, 3.4, -2.4, '#ffe08a', 30)); play('chime'); }, '有木檻': 'step', '殿的旁屋和檻就是這樣': () => { prophet.face('up'); play('harp'); brickMark(41, { y: 0.8 }); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [theHolyOfHolies, threeStoreys, aHundredCubits, wallsOfPalmTrees, theWoodenTable];
