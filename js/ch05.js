// 以西結書第五章：平分的頭髮；列邦之中；三分之一
import { bg, fade, fire, glint, glow, later, petals, play, setMood, tween, wind } from './kit.js';
import { bareTrees, brickMark } from './ezekielstage.js';
import { burntZion } from './lamentationsstage.js';
import { prowler } from './jeremiahstage.js';
import { CENTRE, at, fit, heart, land, role, thing } from './proverbstage.js';
import { birdFlight, skyTo, volley } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown } from './town.js';
import { openGround } from './kingdom.js';

async function hairOnTheScale() {
  // 以西結拿一把好快的刀，把頭髮和鬍子都剃下來，放在天平上，分成三堆。一堆用火燒，一堆用刀砍，一堆丟給風吹走。最後，他撿起幾根，小心地包在衣角裡
  land('ember', 'shinar', 'hold', { hill: 0.2, grass: 120, flowers: 0, trees: ['palm'] }); const prophet = role('以西結', [-0.6, -1], { pose: 'side' }), scale = thing('hairscale', [1.1, 1.6], -0.5, { scale: fit(0.42, 0.54) }), piles = [[2.4, 4], [3.4, 5.8], [4.4, 7.6]].map(spot => thing('hairheap', spot, -0.7, { scale: 0.5, hidden: true })), blade = thing('razor', [-0.1, -0.3], 0, { scale: 0.34, y: 2 }); await arrive(CENTRE, '走到拿著刀的人旁邊');
  await tell(1, 2, { '一把快刀': () => { glint(blade.p.x, 2.2, 0.2, '#ffffff', 26); play('clang'); }, '剃你的頭髮': () => { prophet.face('bow'); petals(26, prophet.p.x, 1.4, ['#6c4428', '#4c2c18', '#8c6040']); play('scribble'); later(1.4, () => blade.hide(0.5)); }, '用天平': () => { scale.tip(0.08, 0.6); later(0.8, () => scale.tip(0, 0.8)); play('clang'); prophet.face('side'); }, '用火焚燒': () => { piles.forEach((pile, index) => later(index * 0.2, () => pile.show(0.4, 'pop'))); later(0.9, () => { fire(piles[0].p.x, -0.6, 0.7, 0.7, 0.8); play('fire'); }); }, '用刀砍碎': () => { piles[1].tip(0.2, 0.3); play('clang'); glint(piles[1].p.x, 1.4, 0, '#ffffff', 14); }, '任風吹散': () => { wind(70, 18); petals(30, piles[2].p.x, 2, ['#6c4428', '#8c6040', '#4c2c18']); piles[2].hide(1); play('wind'); } });
  await tell(3, 4, { '包在衣襟裡': () => { heart(prophet, { power: 1 }).beat(); play('heart'); glint(prophet.p.x, 1.2, 0, '#ffe08a', 14); }, '扔在火中焚燒': () => { play('crackle'); glint(piles[0].p.x, 1.4, 0, '#ff9040', 40); } }, { endHold: 3 }); await close();
}

async function setAmongTheNations() {
  // 耶路撒冷在好多國家的正中間，上帝把她放在那裡，要她做一個好榜樣，好像屋子中間的一盞燈。可是她比旁邊的人還要不聽話，燈就暗下去了
  openGround({ ...SKY.dusk, place: 'highland' }, { mood: 'hold', hill: 1.1, grass: 260, flowers: 0, sun: null, trees: [[at(-4, -10), -6, 'cedar'], [at(5, 13), -6.4, 'pine']] }); const zion = farTown(at(0.8, 1.4), -7.4, { scale: fit(0.62, 0.8), wings: 1, seed: 5 }), around = [[-3.4, -8.4], [4.6, 8.8]].map((spot, index) => farTown(at(...spot), -9.4, { scale: fit(0.34, 0.46), wings: 0, seed: 11 + index })); void zion; void around; const lamp = { k: 0 }; glow(at(0.8, 1.4), 3.4, -5.6, () => lamp.k, { c: '#ffd890', dist: 16, k: 22 }); const seer = role('以西結', [-1.2, -3], { pose: 'side' }); await arrive(CENTRE, '走到看得見許多國家的高地');
  await tell(5, 7, { '列邦之中': () => { bg(tween(2, t => { lamp.k = t; })); play('light'); }, '都在她的四圍': 'chime', '違背我的典章': () => { bg(tween(3, t => { lamp.k = 1 - t * 0.7; })); play('low'); seer.face('glum'); }, '棄掉我的典章': () => { skyTo('storm', 4); play('wind'); }, '四圍列國的惡規': 'drum' });
  await tell(8, 10, { '我與你反對': 'thunder', '我所未曾行的': () => { bg(tween(2, t => { lamp.k = 0.3 * (1 - t); })); setMood('grief'); }, '父親要吃兒子': () => { seer.face('bow'); play('flute'); }, '分散四方': () => { wind(80, 24); play('wind'); [[-6, 3], [6, 3], [-3, 5], [4, 5]].forEach(([dx, dy], index) => later(index * 0.2, () => birdFlight([at(0.8, 1.4), 3.4, -5], [at(0.8, 1.4) + dx * 2, 3 + dy, -7], { kind: 'dove', seconds: 4, scale: 0.4 }))); } }, { endHold: 3 }); await close();
}

async function aThirdAThirdAThird() {
  // 三堆頭髮就是城裡的三群人。這一幕很難過，我們只看火光、箭和風。那幾根包在衣角裡的，還在。上帝心裡很痛，因為他很愛他們
  openGround({ ...SKY.deepnight, place: 'salem', stars: 0, hemiI: 0.42, keyI: 0.34 }, { mood: 'grief', hill: 1, grass: 60, flowers: 0, sun: null, trees: [] }); bareTrees([-4.6, -11], [5, 12]); const city = burntZion([1.2, 2.4], -8.4, { smoke: 1 }), prophet = role('以西結', [-0.8, -2.2], { pose: 'side' }); void city; await arrive(CENTRE, '走到夜裡的山坡上');
  await tell(11, 13, { '玷污了我的聖所': 'low', '必遭瘟疫而死': () => { fade(0.3, 1.4); play('low'); later(2, () => fade(0, 1.4)); }, '倒在刀下': () => { volley([at(-6, -11), 5, -6], [at(1.2, 2.4), 2.4, -7], 5); play('clang'); }, '三分之一分散四方': () => { wind(90, 24); play('wind'); petals(26, city.p?.x ?? at(1.2, 2.4), 6, ['#6c4428', '#8c6040', '#a88860']); }, '出於熱心': () => { heaven(prophet.p.x, { rest: 0.3 }).pulse(1.8); play('heart'); prophet.face('up'); } });
  await tell(14, 17, { '成了荒涼和羞辱': () => { prophet.face('glum'); play('flute'); }, '譏刺、警戒': 'breath', '惡箭': () => { volley([at(6, 12), 6, -5], [at(1.6, 3), 2, -7], 4); }, '饑荒和惡獸': () => { prowler('wolf', [6, 12], [3.4, 7], { z: -5, seconds: 4 }); }, '刀劍臨到你': () => { play('thunder'); prophet.face('bow'); brickMark(5); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [hairOnTheScale, setAmongTheNations, aThirdAThirdAThird];
