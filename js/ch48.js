// 以西結書第四十八章：七個支派；聖地在當中；城在當中；五個支派；十二個門；城的名字
import { Actor, bg, glint, later, petals, play, setMood, tally } from './kit.js';
import { brickMark, measureAlong, measurer, sharedLand, trickle, visionCourt } from './ezekielstage.js';
import { rainbow } from './garden.js';
import { CENTRE, at, fit, folk, heart, land, role } from './proverbstage.js';
import { sunrise } from './psalmland.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { inHands } from './land.js';
import { openGround } from './kingdom.js';
import { pilgrims } from './sanctuary.js';

async function theFirstSevenTribes() {
  // 地圖上，一條一條的地分好了。從北邊開始：但、亞設、拿弗他利、瑪拿西、以法蓮、流便、猶大。每一家都是從東邊到西邊，一樣長，沒有人比較大塊
  land('morning', 'highland', 'psalm', { hill: 1.5, grass: 620, flowers: 0.6, trees: ['cedar', 'olive'] }); const map = sharedLand([2.6, 5], { done: 0, scale: fit(0.56, 0.52) }), elders = folk(['elder', [0.2, 0.2], -0.7, 'crimson'], ['father', [1, 1.6], -0.9, 'moss'], ['sage', [4.6, 8.8], -0.7, 'azure'], ['father', [5.4, 10.2], -0.9, 'saffron']); elders.forEach(person => person.face('up')); await arrive(CENTRE, '走到大大的地圖前面');
  await tell(1, 3, { '是但的一分': () => map.give(1), '是亞設的一分': () => map.give(2), '是拿弗他利的一分': () => map.give(3) });
  await tell(4, 7, { '是瑪拿西的一分': () => map.give(4), '是以法蓮的一分': () => map.give(5), '是流便的一分': () => map.give(6), '是猶大的一分': () => { map.give(7); play('harp'); } }, { endHold: 3 }); await close();
}

async function theHolyLandInTheMiddle() {
  // 猶大旁邊，正中間，是獻給上帝的地。聖殿就在那裡，一直守在上帝旁邊的祭司，也住在那裡。這塊地不可以賣，也不可以換，因為是上帝的
  visionCourt('gold', { mood: 'light', where: 'goodland', sun: null }); const map = sharedLand([4.6, 9], { done: 7, scale: fit(0.4, 0.52), y: 1.4 }), temple = new Actor('newtemple:1', at(1.2, 1.8), -5.4, { y: 0.72, scale: fit(0.5, 0.66), sink: 0, shadow: false }), priests = folk(['priest', [0, -0.4], -0.8, 'linen'], ['priestb', [2.4, 4], -0.8, 'linen'], ['levite', [3.3, 5.6], -0.9, 'moss']); priests.forEach(person => person.face('down')); await arrive(CENTRE, '走到正中間的聖地');
  await tell(8, 10, { '聖地當在其中': () => { map.give(8); glint(temple.p.x, 4, -4.8, '#fff0c0', 60); play('light'); }, '歸與祭司': () => { priests.slice(0, 2).forEach(person => glint(person.p.x, 1.8, 0, '#ffffff', 14)); play('chime'); } });
  await tell(11, 14, { '撒督的子孫': () => { priests[0].face('pray'); play('harp'); }, '利未人所得的地': () => { priests[2].face('up'); play('pop'); }, '不可賣，不可換': 'drum', '歸耶和華為聖的': () => { heaven(temple.p.x, { rest: 0.4, z: -5 }).pulse(1.2); play('light'); } }, { endHold: 3 }); await close();
}

async function theCityInTheMiddle() {
  // 旁邊還有一座城，四四方方，每一邊都一樣長，四面都有草地。每一個支派都有人到城裡來工作，大家一起種田、一起吃飯
  land('noon', 'fields', 'city', { hill: 0.9, grass: 720, flowers: 0.4, trees: ['olive', 'fig'] }); const city = new Actor('gatecity:0', at(2.4, 4.4), -7.4, { scale: fit(0.5, 0.72), sink: 0.05, shadow: false }), workers = folk(['father', [0.2, 0.2], -0.6, 'ochre'], ['youth', [1.4, 2.2], -0.9, 'moss'], ['mother', [2.8, 4.6], -0.6, 'rose'], ['man', [4.2, 7.2], -0.9, 'azure']), guide = measurer([-0.9, -2.4]); workers.forEach((person, index) => person.face('dig', index % 2 === 1)); await arrive(CENTRE, '走到城外的田裡');
  await tell(15, 17, { '城要在當中': () => { glint(city.p.x, 4, -6.8, '#ffe8b0', 60); play('chime'); }, '城的尺寸': () => { tally('每一面', 0, 4500, '肘', 3); measureAlong(guide, [-0.6, -1.8], [4.6, 9], { count: 7, seconds: 2.6, y: 2, z: -4 }); }, '城必有郊野': () => { petals(30, at(2, 3), 18, ['#c8f0a0', '#ffffff', '#ffe08a']); play('wind'); } });
  await tell(18, 20, { '工人的食物': () => { inHands(workers[2], 'basketwide', { scale: 0.28 }); workers[2].face('down'); play('pop'); }, '都要耕種這地': () => { play('dig'); }, '是四方的': 'thud' });
  await tell(21, 22, { '要歸與王': 'horn', '聖地要在其中': 'light' }, { endHold: 3 }); await close();
}

async function theLastFiveTribes() {
  // 再往南邊：便雅憫、西緬、以薩迦、西布倫、迦得。十二個支派，一個也沒有少！地圖上，一條一條亮起來，好像彩虹一樣
  land('dusk', 'south', 'psalm', { hill: 1.3, grass: 420, flowers: 0.4, trees: ['pomegranate', 'olive'] }); const map = sharedLand([2.6, 5], { done: 8, scale: fit(0.56, 0.52) }), families = folk(['mother', [0, -0.2], -0.7, 'rose'], ['boy', [0.8, 1.2], -0.5, 'sun'], ['father', [4.8, 9.2], -0.7, 'teal'], ['girl', [5.5, 10.4], -0.5, 'plum']); families.forEach(person => person.face('up')); await arrive(CENTRE, '走到傍晚的地圖前面');
  await tell(23, 25, { '是便雅憫的一分': () => map.give(9), '是西緬的一分': () => map.give(10), '是以薩迦的一分': () => map.give(11) });
  await tell(26, 29, { '是西布倫的一分': () => map.give(12), '是迦得的一分': () => { map.give(13); play('harp'); }, '直到大海': 'bigsplash', '各支派所得之分': () => { families.forEach((person, index) => later(index * 0.2, () => heart(person, { power: 0.9 }).beat())); glint(map.p.x, 5, -4, '#ffffff', 70); play('light'); play('heart'); } }, { endHold: 3 }); await close();
}

async function twelveGates() {
  // 城有十二個門，東南西北，一邊三個。每一個門，都寫著一個支派的名字：流便、猶大、利未、約瑟、便雅憫、但……。不管從哪一邊來，都有一個門，寫著你家的名字
  openGround({ ...SKY.night, place: 'moriah', stars: 2 }, { mood: 'psalm', hill: 1.4, grass: 620, flowers: 0.5, sun: null, trees: [[at(-5, -12.6), -6.4, 'olive'], [at(6.2, 15), -6.4, 'olive']] }); const city = new Actor('gatecity:0', at(1.8, 3.2), -5.2, { scale: fit(0.62, 0.92), sink: 0.05, shadow: false }), comers = pilgrims(fit(4, 6), at(-8, -18), { z: -0.7 }), light = n => { for (let i = 0; i < 3; i++) later(i * 0.6, () => { glint(city.p.x + (i - 1) * fit(2.4, 3.6), 2, -4.6, ['#ffd890', '#a0e8ff', '#c8f0a0', '#ffb0c8'][n], 50); play('chime'); }); }; await arrive(CENTRE, '走到有十二個門的城');
  await tell(30, 31, { '出城之處': 'creak', '北面有三門': () => light(0) });
  await tell(32, 34, { '東面四千五百肘': () => light(1), '南面四千五百肘': () => { light(2); comers.forEach(person => { person.sp = 2; bg(walkTo(person, person.p.x + fit(8, 18), person.p.z)); }); play('step'); }, '西面四千五百肘': () => light(3), '拿弗他利門': () => { tally('共', 0, 12, '個門', 2.4); city.setArt('gatecity:1'); play('light'); setMood('light'); } }, { endHold: 3.2 }); await close();
}

async function theNameOfTheCity() {
  // 最後一節了。整座城亮了起來，河從聖殿流出來，兩邊都是樹，大家都回家了。這座城有一個新的名字，叫作：耶和華的所在。意思就是，上帝在這裡，他再也不離開了
  openGround({ ...SKY.dawn, place: 'moriah' }, { mood: 'light', hill: 1.4, grass: 820, flowers: 1.2, sun: null, trees: [] }); const city = new Actor('gatecity:1', at(2.2, 4), -6.4, { scale: fit(0.6, 0.9), sink: 0.05, shadow: false }); [[-3.2, -8.8, -4.4, 0], [6, 13.6, -4.6, 2]].forEach(([phone, wide, z, kind]) => new Actor('rivertree:' + kind, at(phone, wide), z, { scale: fit(0.56, 0.76), sink: 0.05 })); trickle([2.2, 4, -5], [0.6, 0.6, 1.6], 5, { wide: fit(0.8, 1.2) }); const prophet = role('年長的以西結', [0, -0.2], { pose: 'side' }), family = folk(['mother', [3, 5.4], -0.6, 'rose'], ['boy', [3.7, 6.6], -0.5, 'sun'], ['stranger', [4.5, 8], -0.7, 'plum'], ['elder', [5.3, 9.4], -0.6, 'wool']); family.forEach(person => person.face('up')); await arrive(CENTRE, '走到發亮的城前面');
  await tell(35, 35, { '一萬八千肘': () => { tally('四圍', 0, 18000, '肘', 3); sunrise(6); play('harp'); }, '從此以後': () => { bg(rainbow(at(1.6, 2.8), 0.4, -10, fit(7, 10.4), { w: fit(1.1, 1.5), px: 0.14, k: 0.7 }).form(4)); play('light'); }, '這城的名字': () => { prophet.face('up'); [prophet, ...family].forEach((person, index) => later(index * 0.2, () => heart(person, { power: 1 }).beat())); play('heart'); }, '耶和華的所在': () => { heaven(city.p.x, { rest: 0.4, z: -6 }).pulse(1.3); petals(70, at(2, 3), 20, ['#ffe08a', '#ffffff', '#ffc0d0', '#c8f0ff']); play('horn'); play('harp'); brickMark(48); } }, { endHold: 10 }); await close(3);
}

export const SCENES = [theFirstSevenTribes, theHolyLandInTheMiddle, theCityInTheMiddle, theLastFiveTribes, twelveGates, theNameOfTheCity];
