// 以西結書第二十七章：全然美麗；水手和勇士；各國來交易；香料和寶石；東風打破；海中的寂寞
import { Actor, Beast, bg, glint, later, petals, play, setMood, tween, wind } from './kit.js';
import { brickMark, sail, tyreSea } from './ezekielstage.js';
import { CENTRE, at, fit, folk, land, market, role, thing } from './proverbstage.js';
import { breathe } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { inHands } from './land.js';
import { openGround, rainfall } from './kingdom.js';
import { quake } from './battle.js';

async function perfectInBeauty() {
  // 這一章是一首唱給泰爾的歌，把她比作一艘大船。船板是松木，桅杆是香柏木，槳是橡木，帆是埃及的繡花細麻布，還有藍色、紫色的涼棚。她說：我最漂亮了！
  tyreSea('dawn', { city: false, near: 1.4 }); const ship = new Actor('tyreship:0', at(2, 3.4), -3.6, { y: -0.1, scale: fit(0.6, 0.78), sink: 0, shadow: false }); breathe(ship, 0.08, 1.2); const singer = role('以西結', [-1, -2.6], { pose: 'side' }); await arrive(CENTRE, '走到大船旁邊');
  await tell(1, 4, { '作起哀歌': () => { inHands(singer, 'lyre', { scale: 0.34 }); singer.face('harp'); play('harp'); }, '眾民的商埠': 'chime', '全然美麗的': () => { glint(ship.p.x, 5, -3, '#ffe8b0', 70); play('light'); } });
  await tell(5, 7, { '示尼珥的松樹': () => { glint(ship.p.x - 1, 1.6, -3, '#c8a878', 30); play('thud'); }, '香柏樹做桅杆': () => { glint(ship.p.x, 5, -3, '#e0b080', 40); play('creak'); }, '橡樹做你的槳': 'splash', '埃及繡花細麻布': () => { petals(30, ship.p.x, 8, ['#8c5cc0', '#5c8ce0', '#ffffff']); play('wind'); }, '藍色、紫色布': () => { glint(ship.p.x + 2.6, 3, -3, '#a070e0', 30); play('chime'); } }, { endHold: 3 }); await close();
}

async function sailorsAndMighty() {
  // 划槳的、掌舵的、補船縫的，都是最厲害的人。戰士從好遠的國家來，把盾牌和頭盔掛在牆上，排得整整齊齊，太陽一照，閃閃發亮
  openGround({ ...SKY.noon, place: 'coast' }, { mood: 'city', hill: 0.5, grass: 200, flowers: 0, sun: [0.16, 0.24], trees: [] }); new Actor('babylonwall', at(2.4, 4.4), -4.4, { scale: fit(0.6, 0.78), sink: 0.05, shadow: false }).mat.color.set('#ffe8d0'); const hung = [0, 1, 2, 3].map(index => thing(index % 2 ? 'bronzehelm' : 'goldshield', [0.6 + index * 1.2, 1 + index * 2.2], -3.9, { scale: 0.5, y: fit(3.2, 3.8), hidden: true })), crew = folk(['sailor', [0.4, 0.2], -0.6, 'teal'], ['captain', [1.6, 2.4], -0.8, 'crimson'], ['soldier', [2.8, 4.6], -0.6, 'saffron'], ['cushite', [4, 6.8], -0.8, 'azure']); crew.forEach((person, index) => person.face('side', index % 2 === 1)); await arrive(CENTRE, '走到泰爾的牆邊');
  await tell(8, 9, { '盪槳的': () => { inHands(crew[0], 'pole', { scale: 0.36 }); play('splash'); }, '作掌舵的': () => { crew[1].face('up'); play('horn'); }, '作補縫的': () => { play('thud'); crew[2].face('smith'); } });
  await tell(10, 11, { '作戰士': 'drum', '懸掛盾牌和頭盔': () => { hung.forEach((item, index) => later(index * 0.35, () => { item.show(0.4, 'clang'); glint(item.p.x, item.p.y + 0.6, -3.6, '#ffe8a0', 16); })); }, '成全你的美麗': () => { petals(24, at(2, 3.4), 12, ['#ffe08a', '#ffffff']); play('chime'); } }, { endHold: 3 }); await close();
}

async function nationsComeToTrade() {
  // 港口好熱鬧！他施人搬來銀子和鐵，陀迦瑪人牽著馬，底但人帶著象牙，連猶大人也拿麥子、蜂蜜和油來換東西
  market('morning', 'philistia', 'city', { stalls: [0, 1, 2], clear: 0 }); const traders = folk(['merchant', [0.2, 0.2], -0.6, 'teal'], ['cushite', [1.6, 2.6], -0.8, 'saffron'], ['stranger', [3, 5], -0.6, 'plum'], ['father', [4.4, 7.4], -0.8, 'ochre']); traders.forEach((person, index) => person.face('side', index % 2 === 1)); const show = (art, index, scale = 0.32) => { inHands(traders[index], art, { scale }); glint(traders[index].p.x, 1.7, 0, '#ffe8a0', 12); play('pop'); }; await arrive(CENTRE, '走進港口的市場');
  await tell(12, 14, { '他施人': () => show('silver', 0, 0.4), '銅器': 'clang', '用馬和戰馬': () => { const horse = new Beast('horse', at(6, 12), -1.4, { s: 0.9, flip: true }); horse.sp = 2.2; bg(horse.go(at(3.8, 6.2), -1.4)); play('step'); } });
  await tell(15, 17, { '象牙、烏木': () => show('tusks', 1, 0.3), '綠寶石、紫色布': () => { show('clothroll:1', 2, 0.34); play('chime'); }, '猶大和以色列地的人': () => show('honeycomb', 3, 0.26), '麥子、餅、蜜': () => { petals(20, traders[3].p.x, 4, ['#e8c878', '#ffc840']); play('harp'); } }, { endHold: 3 }); await close();
}

async function spicesAndJewels() {
  // 傍晚，駱駝隊到了。箱子一打開，是香香的香料、亮亮的寶石和黃金，還有繡花的藍色布包。他施的大船，一艘接著一艘開出去。泰爾有錢得不得了
  land('harvest', 'philistia', 'city', { hill: 0.4, grass: 160, flowers: 0, trees: ['palm', 'palm'] }); const camels = [[2, 3.4, -1.6], [3.8, 6.8, -1.2]].map(([phone, wide, z]) => new Beast('camel', at(phone, wide), z, { s: 0.95, flip: true })), chests = [['gemchest', 0.6, 0.8], ['spicejars', 1.4, 2], ['woodchest', 2.6, 4.4]].map(([art, phone, wide]) => thing(art, [phone, wide], -0.3, { scale: 0.42, hidden: true })), queen = folk(['princess', [4.6, 8.4], -0.7, 'saffron'])[0]; void camels; queen.face('side', true); await arrive(CENTRE, '走到駱駝隊旁邊');
  await tell(18, 21, { '黑本酒和白羊毛': () => { thing('fleecepile', [3.4, 5.8], -0.2, { scale: 0.4 }); play('pop'); }, '高貴的毯子': () => { thing('rug', [0, -0.6], -0.2, { scale: 0.4 }); play('thud'); }, '羊羔': 'sheep' });
  await tell(22, 24, { '上好的香料': () => { chests[1].show(0.5, 'pop'); petals(26, chests[1].p.x, 3, ['#e8a060', '#c86040', '#ffe0a0']); }, '各類的寶石': () => { chests[0].show(0.5, 'chime'); glint(chests[0].p.x, 1.5, 0, '#a0ffe8', 40); }, '香柏木的箱子': () => chests[2].show(0.5, 'thud') });
  const bay = await changeScene(() => { tyreSea('gold', { spot: [3.4, 7] }); [0, 1, 2].forEach(index => sail(index === 1 ? 'tyreship:0' : 'ship', [-2 + index * 2, -9 + index * 6], [4 + index * 3, 2 + index * 8], 22, { z: -4 - index * 0.7, scale: fit(0.3, 0.4) })); standBy(CENTRE); return {}; }); void bay;
  await tell(25, 25, { '接連成幫': () => { play('horn'); play('wind'); }, '極其榮華': () => { petals(30, at(2, 3), 16, ['#ffe08a', '#ffffff']); play('light'); } }, { endHold: 3.2 }); await close();
}

async function theEastWindBreaksHer() {
  // 可是，船開到很深很深的海中間，東風來了。浪好高，桅杆喀啦一聲斷掉。船上所有的東西，金子、香料、布，都一起沉到海底下去了
  const sea = tyreSea('storm', { city: false, mood: 'flood' }); sea.showWaves(); sea.rise(0.5, 1); const ship = sail('tyreship:0', [1.6, 2.8], [1.8, 3.2], 20, { z: -4.6, scale: fit(0.5, 0.64), rock: 0.09 }), rain = rainfall(); rain.fall(0.5, 1); await arrive(CENTRE, '走到起風的海邊');
  await tell(26, 27, { '大水之處': () => { sea.rise(0.9, 3); play('bigsplash'); }, '東風在海中將你打破': () => { wind(120, 30); rain.fall(1, 1); play('thunder'); later(0.8, () => { ship.setArt('tyreship:1'); play('crack'); quake(0.3, 1.4); }); }, '沉在海中': () => { bg(tween(6, t => { ship.lean = t * 0.24; ship.sink2 = t * 5.4; })); play('rumble'); } });
  await tell(28, 31, { '呼號之聲': 'horn', '下船登岸': () => { const saved = folk(['sailor', [0.2, 0.4], 0, 'teal'], ['captain', [2.6, 4.4], 0, 'sack'], ['sailor', [3.8, 6.6], 0, 'clay']); saved.forEach(person => { person.a.u.uBirth.value = 0.001; bg(person.a.birth(1)); person.face('up'); later(4, () => person.face('bow')); }); rain.fall(0.3, 4); play('step'); }, '塵土撒在頭上': 'low', '號咷痛哭': () => { play('flute'); setMood('grief'); } }, { endHold: 3 }); await close();
}

async function aloneInTheSea() {
  // 風停了。海上只剩幾塊破木板，漂呀漂。海邊的人唱著：有哪一座城，像泰爾這樣，本來那麼熱鬧，現在在海中間，好安靜、好寂寞
  tyreSea('mist', { city: false, mood: 'grief' }); const wreck = sail('tyreship:2', [2, 3.4], [1.4, 2.4], 40, { z: -4.6, scale: fit(0.5, 0.64) }), mourners = folk(['elder', [-0.6, -1.6], 0.1, 'sack'], ['widow', [3.6, 6.6], 0, 'dim']); mourners.forEach(person => person.face('sit')); await arrive(CENTRE, '走到安靜的海邊');
  await tell(32, 33, { '有何城如泰爾': () => { play('harp'); play('flute'); }, '成為寂寞': () => { glint(wreck.p.x, 1.6, -4, '#d8e8f0', 26); setMood('silent'); play('breath'); }, '地上的君王豐富': 'low' });
  await tell(34, 36, { '都沉下去了': () => { bg(tween(7, t => { wreck.sink2 = t * 3; })); play('splash'); }, '面帶愁容': () => { mourners.forEach(person => person.face('glum')); }, '不再存留於世': () => { skyTo('dusk', 5); play('flute'); brickMark(27); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [perfectInBeauty, sailorsAndMighty, nationsComeToTrade, spicesAndJewels, theEastWindBreaksHer, aloneInTheSea];
