// 以西結書第十三章：荒場的狐狸；沒泡透的灰；放走小鳥
import { Actor, Beast, bg, glint, later, petals, play, setMood, wind } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { birdFlight, skyTo } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home } from './town.js';
import { openGround, rainfall } from './kingdom.js';
import { quake } from './battle.js';

async function foxesInTheRuins() {
  // 城牆破了一個大洞，好的先知會跑去補。可是這些假先知，像狐狸一樣，在破牆中間鑽來鑽去，只顧自己，還說：這是上帝說的。其實上帝根本沒有說
  land('dusk', 'burnt', 'hold', { hill: 0.8, grass: 120, flowers: 0, trees: ['stump'] }); const walls = [[1.4, 2.4, 1], [-3.6, -8.4, 0.8], [6, 12, 0.9]].map(([phone, wide, size]) => new Actor('rubblewall', at(phone, wide), -2.6, { scale: fit(0.62, 0.8) * size, sink: 0.05, shadow: false })); void walls; const foxes = [[0.6, 0.6, -1], [2.6, 4.4, -1.4], [3.8, 7, -0.8]].map(([phone, wide, z], index) => new Beast('fox', at(phone, wide), z, { s: 0.8, flip: index % 2 === 0 })), prophet = role('以西結', [-1, -2.6], { pose: 'side' }), liars = folk(['prophetb', [2, 3.2], -0.4, 'purple'], ['prophetc', [3.2, 5.6], -0.4, 'saffron']); await arrive(CENTRE, '走到破掉的城牆邊');
  await tell(1, 4, { '當聽耶和華的話': () => { prophet.face('up'); play('horn'); }, '愚頑的先知': () => { liars.forEach(person => person.face('side', true)); play('low'); }, '好像荒場中的狐狸': () => { foxes.forEach((fox, index) => { fox.sp = 1.6; bg(fox.go(fox.p.x + (index % 2 ? 1.6 : -1.4), fox.p.z)); }); play('step'); } });
  await tell(5, 9, { '堵擋破口': () => { glint(at(1.4, 2.4), 1.4, -2, '#ffb060', 26); play('crack'); }, '虛假，是謊詐': () => { words(liars[0], liars[1], 'false', { count: 26 }); play('word'); }, '其實我沒有說': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(2); play('thunder'); liars.forEach(person => person.face('down')); }, '不錄在以色列家的冊上': () => { const book = thing('openscroll', [0.4, 0.6], -0.6, { scale: 0.24, y: 3, hidden: true }); book.show(0.6, 'scribble'); later(3, () => book.hide(0.8)); }, '你們就知道我是主耶和華': 'chime' }, { endHold: 3 }); await close();
}

async function whitewashOnAWeakWall() {
  // 有人隨便堆了一面牆，歪歪的，再塗上白白的灰，看起來好漂亮。他們說：平安啦、平安啦！一下大雨，灰就掉了，牆也倒了。假的平安，擋不住風雨
  openGround({ ...SKY.gold, place: 'south' }, { mood: 'hold', hill: 0.9, grass: 260, flowers: 0, sun: null, trees: [[at(-4.2, -10), -5.6, 'olive']] }); const wall = thing('whitewall:0', [1.8, 3], -2.2, { scale: fit(0.56, 0.7) }), painter = folk(['mason', [0.4, 0.2], -1.2, 'wool'])[0], liar = folk(['prophetb', [3.8, 6.6], -0.7, 'purple'])[0], rain = rainfall(); painter.face('smith'); liar.face('side', true); await arrive(CENTRE, '走到白白的牆旁邊');
  await tell(10, 12, { '平安': () => { words(liar, painter, 'false', { count: 24 }); play('harp'); }, '未泡透的灰抹上': () => { glint(wall.p.x, 2.4, -1.6, '#ffffff', 40); play('scribble'); }, '必有暴雨漫過': () => { skyTo('storm', 2); rain.fall(0.6, 2); play('rain'); }, '狂風也要吹裂': () => { wall.setArt('whitewall:1'); wind(80, 20); play('wind'); }, '在哪裡呢': 'low' });
  await tell(13, 16, { '使狂風吹裂這牆': () => { wall.setArt('whitewall:2'); play('crack'); quake(0.16, 1); rain.fall(1, 1); }, '降下大冰雹': () => { play('thunder'); petals(40, wall.p.x, 8, ['#e8f4ff', '#ffffff']); painter.leave(1); liar.leave(1); }, '拆平到地': () => { wall.setArt('whitewall:3'); play('crash'); quake(0.3, 1.2); stirDust(wall.p.x, 50, 6); }, '抹牆的人都沒有了': () => { rain.fall(0.3, 3); play('flute'); }, '其實沒有平安': () => { rain.fall(0, 3); skyTo('mist', 3); setMood('silent'); } }, { endHold: 3 }); await close();
}

async function lettingTheBirdsGo() {
  // 有些女人縫了好多奇怪的枕頭和頭巾，騙人說可以保佑他們。人心就像小鳥，被她們關在籠子裡。上帝說：我要把籠子打開，讓牠們飛走
  home({ hemiI: 1, keyI: 0.8 }, { centre: CENTRE, table: false, family: false, mood: 'still', door: 24, lamps: [CENTRE - fit(3, 7)] }); const cage = thing('birdcage', [1.4, 2.2], -0.6, { scale: 0.62, y: 1.2 }), makers = folk(['woman', [0.2, 0.2], -0.8, 'plum'], ['woman', [2.8, 4.6], -0.8, 'crimson']); makers.forEach((person, index) => person.face('smith', index === 1)); thing('rug', [3.8, 6.4], -0.5, { scale: 0.34 }); await arrive(CENTRE, '走進縫東西的屋子');
  await tell(17, 19, { '縫靠枕': () => { play('scribble'); makers.forEach(person => glint(person.p.x, 1.4, 0, '#ffb0c0', 8)); }, '獵取人的性命': () => { glint(cage.p.x, 2.4, 0, '#c8e0ff', 20); play('low'); }, '兩把大麥': () => { petals(16, makers[1].p.x, 1, ['#e8c878', '#d0a850']); play('pop'); } });
  const field = await changeScene(() => { land('morning', 'fields', 'strings', { hill: 1, grass: 720, flowers: 0.9, trees: ['olive'] }); const open = thing('birdcage', [1.4, 2.2], -0.6, { scale: 0.62 }), prophet = role('以西結', [-0.4, -0.8], { pose: 'side' }), freed = folk(['girl', [3, 5], -0.7, 'sky'], ['mother', [3.9, 6.6], -0.9, 'rose']); standBy(CENTRE); return { open, prophet, freed }; });
  await tell(20, 21, { '從你們的膀臂上扯去': () => { play('crack'); field.open.tip(0.5, 0.6); }, '釋放你們獵取如鳥飛的人': () => { for (let i = 0; i < 8; i++) later(i * 0.16, () => { play('bird'); birdFlight([field.open.p.x, 1.6, -0.4], [field.open.p.x + (i % 2 ? 1 : -1) * (3 + i), 7 + i % 3, -4], { kind: 'dove', seconds: 2.6, scale: 0.4 }); }); field.freed.forEach(person => person.face('up')); setMood('light'); }, '不再被獵取': 'chime' });
  await tell(22, 23, { '不使義人傷心': () => { heart(field.freed[1], { power: 1 }).beat(); play('heart'); }, '得以救活': 'harp', '我必救我的百姓': () => { heaven(at(2.6, 4), { rest: 0.4 }).pulse(2.2); petals(30, at(2, 3), 12, ['#ffffff', '#ffe0a8', '#c8e8ff']); play('light'); brickMark(13); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [foxesInTheRuins, whitewashOnAWeakWall, lettingTheBirdsGo];
