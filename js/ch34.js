// 以西結書第三十四章：只顧自己；追討羊群；親自尋找；肥羊和瘦羊；平安的約
import { Actor, Beast, bg, fire, glint, later, lerp, petals, play, setMood } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { prowler } from './jeremiahstage.js';
import { rainbow } from './garden.js';
import { CENTRE, at, fit, folk, land, role, thing } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { inHands } from './land.js';
import { openGround, rainfall } from './kingdom.js';
import { riverside } from './citadel.js';

async function shepherdsWhoFeedThemselves() {
  // 牧人應該照顧羊，可是這些牧人只顧自己。他們吃得飽飽的，穿著暖暖的羊毛，坐在帳棚前面。生病的羊沒有人醫，走丟的羊沒有人找，小羊餓得站不起來
  openGround({ ...SKY.ember, place: 'steppe' }, { mood: 'hold', hill: 0.9, grass: 160, flowers: 0, sun: null, trees: [[at(-4.6, -11), -6, 'acacia']] }); thing('tent', [3.2, 5.8], -2.6, { scale: fit(0.62, 0.8) }); const herders = folk(['wealthy', [2.2, 3.6], -0.8, 'crimson'], ['man', [3.2, 5.4], -0.9, 'saffron']), flames = fire(at(2.7, 4.5), -0.4, 0.75, 0.7, 0.8); void flames; herders.forEach(person => person.face('sit')); const thin = [[0.6, 0.8, -0.4], [-0.6, -1.6, -1], [1.3, 1.9, -1.6]].map(([phone, wide, z], index) => new Beast('sheep', at(phone, wide), z, { s: 0.62, flip: index % 2 === 0 })); thin.forEach(sheep => sheep.a.mat.color.set('#c8c0b4')); await arrive(CENTRE, '走到牧人的帳棚前面');
  await tell(1, 3, { '只知牧養自己': () => { herders.forEach(person => { inHands(person, 'bread', { scale: 0.24 }); person.face('sit'); }); play('low'); }, '穿羊毛': () => { herders[0].wear('wool'); play('pop'); } });
  await tell(4, 6, { '有病的': () => { play('sheep'); thin[0].a.mesh.rotation.z = 0.12; }, '你們沒有纏裹': 'flute', '羊就分散': () => { thin.forEach((sheep, index) => { sheep.sp = 1.2; bg(sheep.go(at([-6, 6.6, -5][index], [-13, 14, -11][index]), sheep.p.z - 1.4)); }); play('wind'); }, '無人去尋': () => { setMood('grief'); skyTo('night', 4); play('breath'); } }, { endHold: 3 }); await close();
}

async function whereAreMySheep() {
  // 起霧了，羊走散在山谷裡，狼在旁邊繞來繞去。上帝說：我的羊呢？我要向你們要回來！從現在起，你們不可以再當牧人了
  land('mist', 'ridge', 'hold', { hill: 1.8, grass: 420, flowers: 0, trees: ['pine', 'oak'] }); const herders = folk(['wealthy', [2.4, 4], -0.8, 'wool'], ['man', [3.4, 5.6], -0.9, 'saffron']), staffs = herders.map(person => inHands(person, 'pole', { scale: 0.4 })), lost = [[0.4, 0.4], [-1.4, -4.4]].map(([phone, wide], index) => new Beast('sheep', at(phone, wide), -1.2 - index, { s: 0.6, flip: index === 1 })); herders.forEach(person => person.face('side')); await arrive(CENTRE, '走進起霧的山谷');
  await tell(7, 8, { '要聽耶和華的話': 'horn', '野獸的食物': () => { prowler('wolf', [6, 13], [-6, -13], { z: -3.4, seconds: 7 }); play('sheep'); } });
  await tell(9, 10, { '追討我的羊': () => { heaven(at(2.9, 4.8), { rest: 0.5 }).pulse(1.8); play('thunder'); staffs.forEach(staff => staff.drop?.()); herders.forEach(person => person.face('bow')); }, '不再牧養自己': 'drum', '救我的羊脫離': () => { heaven(lost[0].p.x, { rest: 0.7 }).pulse(1.6); lost.forEach(sheep => glint(sheep.p.x, 1.2, 0, '#ffe8b0', 14)); play('light'); play('sheep'); setMood('strings'); } }, { endHold: 3 }); await close();
}

async function iWillSearchMyself() {
  // 上帝說：我要自己去找我的羊。夜裡，一道暖暖的光在山裡走來走去，找到一隻，又一隻，又一隻。受傷的，包起來；走丟的，帶回來。天亮了，羊都躺在青草地上，旁邊有小溪
  openGround({ ...SKY.storm, place: 'highland', hemiI: 0.5, keyI: 0.4 }, { mood: 'grief', hill: 1.4, grass: 420, flowers: 0, sun: null, trees: [[at(-4.6, -11), -6, 'cedar']] }); const flock = [[-1.6, -4, -2], [1.6, 2.6, -1.4], [4, 7.4, -2.2]].map(([phone, wide, z], index) => new Beast('sheep', at(phone, wide), z, { s: 0.66, flip: index % 2 === 0 })); const visit = index => { const spot = flock[index].p.x; const beam = heaven(spot, { rest: 0.7, width: 0.8 }); beam.pulse(1.6); play('light'); glint(spot, 1.2, flock[index].p.z + 0.4, '#ffe8b0', 26); later(0.4, () => play('sheep')); }; await arrive(CENTRE, '走進黑黑的山裡');
  await tell(11, 12, { '親自尋找我的羊': () => { play('horn'); visit(0); }, '密雲黑暗的日子': 'thunder', '救回牠們來': () => { visit(1); later(1.6, () => visit(2)); } });
  const meadow = await changeScene(() => { riverside({ ...SKY.dawn, place: 'pasture' }, { mood: 'strings', wide: 6, near: 2.6, place: 'pasture', reeds: 3, grass: 820 }); const herd = Array.from({ length: fit(5, 8) }, (_, index) => new Beast(index % 4 === 3 ? 'sheepb' : 'sheep', at(-1 + index * 1.05, -2 + index * 1.5), -0.6 - index % 3 * 0.7, { s: index % 3 === 2 ? 0.5 : 0.72, flip: index % 2 === 0 })); standBy(CENTRE); return { herd }; });
  await tell(13, 14, { '一切溪水旁邊': 'splash', '美好的草場': () => { petals(30, at(1.6, 2.6), 16, ['#ffffff', '#ffe08a', '#c8f0a0']); play('harp'); }, '佳美之圈中躺臥': () => { setMood('rest'); } });
  await tell(15, 16, { '親自作我羊的牧人': () => { heaven(at(1.8, 2.8), { rest: 0.4 }).pulse(1.1); play('light'); }, '失喪的，我必尋找': () => { const last = new Beast('sheep', at(6, 12.4), -0.4, { s: 0.5, flip: true }); last.sp = 1.6; bg(last.go(at(3.4, 5.6), -0.4)); play('sheep'); }, '我必纏裹': 'chime', '我必醫治': () => { glint(at(1.8, 2.8), 1.4, 0, '#c8ffc8', 26); play('heart'); }, '秉公牧養': 'harp' }, { endHold: 3.4 }); await close();
}

async function fatSheepThinSheep() {
  // 肥肥壯壯的羊，自己吃飽喝足了，還把剩下的草踩爛，把水踢髒，用角把瘦小的羊推開。上帝說：我都看見了，我會幫瘦小的羊說話
  land('noon', 'pasture', 'land', { hill: 0.9, grass: 720, flowers: 0.4, trees: ['oak', 'poplar'] }); const pool = thing('puddle', [1.6, 2.6], -0.5, { scale: 1.3 }), rams = [new Beast('ram', at(2.6, 4.2), -0.6, { s: 1, flip: true }), new Beast('ram', at(3.6, 6), -1, { s: 0.95, flip: true })], thin = [new Beast('sheep', at(0.4, 0.4), -0.5, { s: 0.55 }), new Beast('sheep', at(-0.6, -1.4), -0.9, { s: 0.5 })]; await arrive(CENTRE, '走到水池旁邊');
  await tell(17, 19, { '公綿羊與公山羊': 'sheep', '用蹄踐踏了': () => { stirDust(at(2.6, 4.2), 20, 3); play('step'); }, '用蹄攪渾了': () => { petals(20, pool.p.x, 2, ['#8c7050', '#6c5438']); play('splash'); pool.mat?.color.set('#a08060'); }, '所攪渾的': () => { thin.forEach(sheep => { sheep.a.mesh.rotation.z = 0.06; }); play('flute'); } });
  await tell(20, 22, { '用脅用肩擁擠': () => { rams[0].sp = 2.6; bg(rams[0].go(at(1, 1.4), -0.6)); thin.forEach((sheep, index) => { sheep.sp = 2.4; bg(sheep.go(at(-1.6 - index, -4.4 - index * 2), sheep.p.z)); }); play('thud'); }, '拯救我的群羊': () => { heaven(at(0.2, 0), { rest: 0.4 }).pulse(1.1); play('light'); bg(rams[0].go(at(3, 5), -0.8)); thin.forEach((sheep, index) => bg(sheep.go(at(0.8 - index, 1.2 - index * 1.6), sheep.p.z))); pool.mat?.color.set('#ffffff'); }, '施行判斷': 'chime' }, { endHold: 3 }); await close();
}

async function theCovenantOfPeace() {
  // 上帝說：我要給他們一個好牧人，像我的僕人大衛那樣。我要讓雨在剛剛好的時候落下來，福氣像雨一樣多。樹上結滿果子，沒有野獸，沒有人會嚇牠們。你們是我的羊，我是你們的上帝
  land('gold', 'bethlehem', 'strings', { hill: 1.3, grass: 820, flowers: 0.6, trees: ['olive', 'fig'] }); const shepherd = role('牧童大衛', [1.4, 2.2], { pose: 'side' }), flock = Array.from({ length: fit(5, 7) }, (_, index) => new Beast(index % 3 === 1 ? 'sheepb' : 'sheep', at(-1.4 + index * 1.1 + (index > 2 ? 0.9 : 0), -4 + index * 1.9 + (index > 2 ? 1 : 0)), -0.8 - index % 3 * 0.6, { s: index % 3 === 2 ? 0.5 : 0.72, flip: index % 2 === 0 })), fruit = [[4.6, 8.6], [-3, -8.4]].map(([phone, wide]) => new Actor('streamtree', at(phone, wide), -3.6, { scale: fit(0.62, 0.8), birth: 0.001 })), rain = rainfall(); inHands(shepherd, 'pole', { scale: 0.5, dx: 0.36, dy: 0.2 }); await arrive(CENTRE, '走到伯利恆的山坡');
  await tell(23, 25, { '我必立一牧人': () => { shepherd.named(2.4); shepherd.face('down'); play('horn'); }, '在他們中間作王': 'chime', '平安的約': () => { heaven(shepherd.p.x, { rest: 0.4 }).pulse(1.2); setMood('light'); play('harp'); }, '躺臥在林中': 'sheep' });
  await tell(26, 28, { '時雨落下': () => { rain.fall(0.3, 2); play('rain'); }, '福如甘霖': () => { rain.fall(0.5, 1.4); petals(40, at(1.6, 2.6), 18, ['#c8ecff', '#ffffff', '#ffe8a0']); }, '樹必結果': () => { fruit.forEach((tree, index) => later(index * 0.6, () => bg(tree.birth(1.6)))); play('rise'); }, '所負的軛': () => { play('crack'); }, '無人驚嚇': () => { rain.fall(0, 2.4); } });
  await tell(29, 31, { '有名的植物': () => { petals(40, at(2, 3), 18, ['#ffc0d0', '#ffe08a', '#ffffff']); play('chime'); }, '與他們同在': () => { bg(rainbow(at(1, 1.4), 0.4, -10, fit(7, 10), { w: fit(1.2, 1.5), px: 0.14, k: 0.8 }).form(3)); play('light'); }, '你們作我的羊': () => { flock.forEach((sheep, index) => { sheep.sp = 0.8; bg(sheep.go(lerp(sheep.p.x, shepherd.p.x, 0.25), sheep.p.z)); void index; }); play('sheep'); play('harp'); brickMark(34); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [shepherdsWhoFeedThemselves, whereAreMySheep, iWillSearchMyself, fatSheepThinSheep, theCovenantOfPeace];
