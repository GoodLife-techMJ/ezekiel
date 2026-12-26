// 以西結書第四十二章：聖屋；放下聖衣；四面的牆
import { Actor, bg, glint, later, play, tally } from './kit.js';
import { brickMark, measureAlong, measurer, visionCourt, visionGate, wallOn } from './ezekielstage.js';
import { CENTRE, at, fit, folk, land, role, thing } from './proverbstage.js';
import { skyTo } from './psalmthings.js';
import { sky } from './stagecraft.js';
import { walkTo } from './troupe.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home } from './town.js';

async function theHolyRooms() {
  // 北邊有一排屋子，叫作聖屋，有三層樓，前面有一條長長的走道。南邊也有一排，長得一模一樣，好像雙胞胎。門都開向北邊
  visionCourt('dawn', { mood: 'still', where: 'moriah', wall: false, sun: null }); const north = new Actor('holychambers', at(0.6, 0.2), -5.2, { y: 0.72, scale: fit(0.48, 0.66), sink: 0, shadow: false }), south = new Actor('holychambers', at(5, 11), -5.4, { y: 0.72, scale: fit(0.48, 0.66), sink: 0, shadow: false }), guide = measurer([0.6, 0.8]), prophet = role('年長的以西結', [-0.6, -1.6], { pose: 'side' }); void prophet; await arrive(CENTRE, '走到北邊的聖屋');
  await tell(1, 4, { '帶我進入聖屋': () => { glint(north.p.x, 3, -4.6, '#ffe08a', 40); play('chime'); }, '長一百肘': () => { tally('長', 0, 100, '肘', 2.6); measureAlong(guide, [-0.6, -2], [3, 5], { count: 7, seconds: 2.6 }); }, '第三層樓上': () => { glint(north.p.x, 5, -4.6, '#ffffff', 30); play('rise'); }, '一條夾道': () => { guide.sp = 1.6; bg(walkTo(guide, at(2.6, 4.4), -0.8)); play('step'); } });
  await tell(5, 8, { '比中下兩層窄些': 'breath', '聖屋有三層': () => { tally('第', 1, 3, '層', 2); play('pop'); }, '長五十肘': () => tally('長', 0, 50, '肘', 2) });
  await tell(9, 12, { '有進入之處': 'creak', '向南': () => { glint(south.p.x, 3, -4.8, '#ffe08a', 40); play('chime'); }, '夾道長寬一樣': () => measureAlong(guide, [2.8, 4.8], [4.6, 9], { count: 4, seconds: 1.8 }), '有門可以進入': 'step' }, { endHold: 3 }); await close();
}

async function layDownTheHolyClothes() {
  // 祭司做完事情，不可以穿著聖衣到外面去。他們要在這間屋子裡，把聖衣脫下來，摺得整整齊齊，放好，再換上平常的衣服出門。聖潔的東西，要好好珍惜
  home({ hemiI: 1.15, keyI: 0.9 }, { centre: CENTRE, table: true, family: false, day: true, mood: 'still', door: 18, lamps: [] }); const priests = folk(['priest', [0.6, 0.8], -0.6, 'linen'], ['priestb', [2.6, 4.2], -0.8, 'linen']), robes = [[1.4, 2.2], [3.4, 5.6]].map(spot => thing('linenrobes', spot, -1.4, { scale: 0.44, y: 1.2, hidden: true })), guide = measurer([-0.8, -2.2]); void guide; await arrive(CENTRE, '走進聖屋裡面');
  await tell(13, 13, { '都是聖屋': 'chime', '吃至聖的物': () => { thing('showbread', [2, 3.2], -1, { scale: 0.4 }); play('pop'); }, '此處為聖': () => { heaven(at(1.6, 2.6), { rest: 0.3 }).pulse(1.2); play('light'); } });
  await tell(14, 14, { '不可直到外院': 'breath', '放下他們供職的衣服': () => { priests.forEach((person, index) => later(index * 0.5, () => { person.wear(index ? 'moss' : 'ochre'); robes[index].show(0.6, 'pop'); glint(robes[index].p.x, 2, -1, '#ffffff', 20); })); }, '穿上別的衣服': () => { priests.forEach(person => { person.sp = 1.4; bg(walkTo(person, person.p.x + fit(1.4, 3), person.p.z)); }); play('step'); play('harp'); } }, { endHold: 3 }); await close();
}

async function aWallOnFourSides() {
  // 最後，他們走到外面，量整座院子的牆。東邊五百，北邊五百，南邊五百，西邊也是五百，四四方方。這道牆告訴大家：裡面是聖潔的地方，和外面不一樣
  land('gold', 'highland', 'light', { hill: 1.4, grass: 620, flowers: 0.4, trees: ['cedar'] }); const wall = wallOn(at(1.6, 2.6), -4.4, { gap: fit(2.4, 3.2), tone: '#fff0d0', count: 2, scale: fit(0.62, 0.84) }), gate = visionGate([1.6, 2.6], { z: -4.6, scale: fit(0.4, 0.54) }), guide = measurer([-0.4, -1.2]), prophet = role('年長的以西結', [-1.4, -3.4], { pose: 'side' }), side = (sky, from, to) => { tally('長', 0, 500, '肘', 2.2); measureAlong(guide, from, to, { count: 6, seconds: 2.2, y: 1.6 }); if (sky) skyTo(sky, 2); guide.sp = 2; bg(walkTo(guide, at(...to), -0.8, at(...to) < guide.p.x)); }; void wall; void prophet; await arrive(CENTRE, '走到高高的牆外面');
  await tell(15, 17, { '出朝東的門': () => { glint(gate.p.x, 4, -4, '#ffe08a', 40); play('creak'); }, '量東面五百肘': () => side(null, [-0.4, -1.2], [2.6, 4.4]), '量北面五百肘': () => side('dusk', [2.6, 4.4], [0.2, 0]) });
  await tell(18, 20, { '量南面五百肘': () => side('night', [0.2, 0], [2.8, 4.8]), '轉到西面': () => side('dawn', [2.8, 4.8], [0.4, 0.4]), '四圍有牆': () => { wall.forEach((piece, index) => later(index * 0.2, () => glint(piece.p.x, 3, -4, '#fff0c0', 16))); play('light'); }, '分別聖地與俗地': () => { skyTo('morning', 3); heaven(gate.p.x, { rest: 0.4, z: -5 }).pulse(1.2); play('horn'); brickMark(42); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [theHolyRooms, layDownTheHolyClothes, aWallOnFourSides];
