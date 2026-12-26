// 以西結書第十五章：葡萄樹的枝；火中的柴
import { bg, fire, glint, glow, later, play, setMood, tween, wind } from './kit.js';
import { bareTrees, brickMark } from './ezekielstage.js';
import { CENTRE, at, fit, folk, role, thing } from './proverbstage.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown } from './town.js';
import { vineyard } from './land.js';
import { openGround } from './kingdom.js';
import { smokeColumn } from './battle.js';

async function whatIsVineWoodGoodFor() {
  // 木匠拿起一根葡萄藤，彎彎的、細細的，做桌子不行，做釘子也不行。葡萄樹最好的地方，就是結出甜甜的葡萄。要是不結果子，它的木頭什麼用都沒有
  vineyard({ ...SKY.morning }, { start: CENTRE - 4, from: -8, to: 40, mood: 'land' }); const carpenter = folk(['mason', [0.4, 0.4], -0.7, 'ochre'])[0], stick = thing('vinewood:0', [1.4, 2.2], -0.4, { scale: 0.5, y: 1.4 }), pot = thing('pot', [2.4, 3.8], -0.4, { scale: 0.34 }); thing('splitlog', [3.2, 5.2], -0.6, { scale: 0.4 }); carpenter.face('side'); await arrive(CENTRE, '走進葡萄園');
  await tell(1, 3, { '有甚麼強處': () => { glint(stick.p.x, 1.8, 0, '#c8f0a0', 20); play('chime'); }, '做甚麼工用': () => { carpenter.face('smith'); stick.tip(0.16, 0.5); play('creak'); }, '做釘子掛甚麼器皿': () => { pot.to(stick.p.x + 0.6, 1.5, 0.8); later(1, () => { stick.tip(-0.4, 0.3); pot.to(stick.p.x + 0.9, 0.8, 0.4); play('crack'); carpenter.face('glum'); }); } });
  await tell(4, 5, { '拋在火中當作柴燒': () => { stick.to(stick.p.x + 0.2, 0.9, 0.7); later(0.8, () => { fire(stick.p.x, -0.3, 0.75, 0.9, 0.9); play('fire'); stick.setArt('vinewood:1'); }); }, '中間也被燒了': 'crackle', '被火燒壞': () => { glint(stick.p.x, 1.4, 0, '#ff8030', 30); play('low'); } }, { endHold: 3 }); await close();
}

async function woodInTheFire() {
  // 上帝難過地說：耶路撒冷就像一棵葡萄樹，我好用心地種它，它卻不結果子。天黑了，火堆裡只剩下紅紅的炭，園子空空的，好安靜
  openGround({ ...SKY.deepnight, place: 'vineland', stars: 0.8, hemiI: 0.46, keyI: 0.34 }, { mood: 'grief', hill: 1, grass: 90, flowers: 0, sun: null, trees: [] }); bareTrees([-4.4, -10], [5, 11]); const prophet = role('以西結', [0, -0.2], { pose: 'sit' }), logs = thing('vinewood:1', [1.5, 2.4], -0.4, { scale: 0.62 }), flames = fire(logs.p.x, -0.5, 0.8, 1.1, 1); glow(logs.p.x, 1.8, 0.8, () => flames.k ?? 1, { c: '#ff8a40', dist: 9, k: 18 }); const smoke = smokeColumn(logs.p.x, -0.6, { rate: 10, strength: 0.6, size: 0.07, height: 0.6 }); await arrive(CENTRE, '走到火堆旁邊');
  await tell(6, 8, { '我怎樣使它在火中當柴': 'crackle', '耶路撒冷的居民': () => { prophet.face('glum'); const city = farTown(at(3, 7), -11, { scale: fit(0.4, 0.5), wings: 0, seed: 6 }); void city; play('flute'); }, '向他們變臉': () => { heaven(prophet.p.x, { rest: 0.3 }).pulse(1.6); play('thunder'); }, '使地土荒涼': () => { flames.k !== undefined && bg(tween(4, t => { flames.k = 1 - t * 0.75; })); smoke.to(1, 2); wind(50, 20); play('wind'); }, '這是主耶和華說的': () => { setMood('silent'); play('breath'); brickMark(15); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [whatIsVineWoodGoodFor, woodInTheFire];
