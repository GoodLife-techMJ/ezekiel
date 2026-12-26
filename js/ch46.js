// 以西結書第四十六章：安息日開門；從對門出去；每早晨；王的產業；四角的廚房
import { Beast, G, bg, fire, glint, glow, petals, play, setMood, tally } from './kit.js';
import { brickMark, measurer, visionCourt, visionGate } from './ezekielstage.js';
import { CENTRE, at, fit, folk, heart, pay, role, thing } from './proverbstage.js';
import { daysGoBy, sunrise } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { inHands, vineyard } from './land.js';
import { smokeColumn } from './battle.js';
import { pilgrims } from './sanctuary.js';

async function theGateOpensOnTheSabbath() {
  // 裡面院子的東門，平常六天都關著。到了安息日，還有每個月的第一天，咿呀——，門就打開了！王站在門框旁邊敬拜，大家也都來到門口，一起敬拜上帝
  visionCourt('dawn', { mood: 'still', where: 'moriah', sun: null }); const gate = visionGate([2, 3.4], { z: -4.8, scale: fit(0.52, 0.7), y: 0.72 }), king = folk(['goodking', [1, 1.6], -1.2, 'purple'])[0], people5 = folk(['mother', [3.2, 5.4], -0.7, 'rose'], ['father', [4, 6.8], -0.9, 'ochre'], ['girl', [4.7, 8], -0.6, 'sun']); king.face('up'); people5.forEach(person => person.face('up')); await arrive(CENTRE, '走到關著的東門前面');
  await tell(1, 3, { '六日內必須關閉': () => { tally('第', 1, 6, '日', 2.4); play('thud'); }, '必須敞開': () => { gate.setArt('visiongate:1'); play('creak'); play('light'); glint(gate.p.x, 3, -4.2, '#fff0c0', 60); setMood('rest'); skyTo('morning', 3); }, '站在門框旁邊': () => { king.sp = 1.2; bg(walkTo(king, at(1.2, 2), -2.6)); play('step'); }, '耶和華面前敬拜': () => { people5.forEach(person => person.face('pray')); king.face('bow'); play('harp'); } });
  await tell(4, 8, { '羊羔六隻': () => { const flock = Array.from({ length: 6 }, (_, index) => new Beast('sheep', at(-1.8 + index * 0.5, -4.6 + index * 0.9), -0.4 - index % 2 * 0.4, { s: 0.42 })); void flock; play('sheep'); }, '月朔': () => { play('horn'); }, '必由此而出': () => { king.face('side', true); play('step'); } }, { endHold: 3 }); await close();
}

async function outThroughTheOtherGate() {
  // 過節的時候，人好多好多。規矩是這樣：從北門進來的，要從南門出去；從南門進來的，要從北門出去。大家一直往前走，不回頭，王也走在大家中間
  visionCourt('noon', { mood: 'city', where: 'salem', sun: [0.16, 0.24] }); const gates = [visionGate([-2.4, -6.6], { z: -5.2, scale: fit(0.36, 0.5), open: 1, y: 0.72 }), visionGate([5, 11], { z: -5.2, scale: fit(0.36, 0.5), open: 1, y: 0.72 })], crowd = pilgrims(fit(5, 8), at(-2.4, -6.4), { z: -0.7 }), back = pilgrims(fit(3, 5), at(4.4, 8.6), { z: -2.2, offset: 3 }), king = folk(['goodking', [0, -0.4], -0.4, 'purple'])[0]; king.face('side'); await arrive(CENTRE, '走進過節的人群');
  await tell(9, 10, { '從北門進入敬拜的': () => { glint(gates[0].p.x, 3, -4.6, '#ffe08a', 40); crowd.forEach(person => { person.sp = 1.3; bg(walkTo(person, person.p.x + fit(5, 11), person.p.z)); }); play('step'); }, '從南門進入的': () => { glint(gates[1].p.x, 3, -4.6, '#ffe08a', 40); back.forEach(person => { person.sp = 1.3; bg(walkTo(person, person.p.x - fit(5, 11), person.p.z, true)); }); }, '直往前行': 'horn', '王也要在民中進入': () => { king.sp = 1.2; bg(walkTo(king, at(3, 5.4), -0.4)); play('harp'); } });
  await tell(11, 12, { '節期和聖會': 'chime', '甘心獻的': () => { heart(king, { power: 1 }).beat(); play('heart'); }, '將門關閉': 'creak' }, { endHold: 3 }); await close();
}

async function everySingleMorning() {
  // 每天早上，太陽剛剛出來，祭司就準備一隻小羊、一點細麵、一點油，獻給上帝。今天是這樣，明天是這樣，後天也是這樣。每一天的第一件事，就是想到上帝
  visionCourt('mist', { mood: 'still', where: 'moriah', sun: null }); const altar = thing('steppedaltar:1', [2.4, 4.2], -3.2, { scale: fit(0.52, 0.7) }), priest = folk(['priest', [0.8, 1.2], -0.7, 'linen'])[0], lamb = new Beast('sheep', at(0, -0.4), -0.5, { s: 0.5 }); void altar; inHands(priest, 'goldbowl', { scale: 0.3 }); glow(at(2.4, 4.2), 4, -1.6, () => 0.8 + Math.sin(G.time * 7) * 0.08, { c: '#ffa850', dist: 13, k: 8 }); priest.face('side'); void lamb; await arrive(CENTRE, '走到早晨的祭壇旁邊');
  await tell(13, 13, { '羊羔一隻': 'sheep', '要每早晨預備': () => { skyTo('dawn', 3); sunrise(4); play('chime'); } });
  await tell(14, 15, { '並油一欣': () => { play('splash'); glint(priest.p.x, 1.6, 0, '#ffd070', 16); }, '永遠的定例': () => { bg(daysGoBy([SKY.night, SKY.dawn, SKY.night, SKY.dawn], 1.1)); play('harp'); }, '每早晨要這樣預備': () => { priest.face('pray'); play('bird'); setMood('strings'); } }, { endHold: 3 }); await close();
}

async function thePrinceAndHisLand() {
  // 王想送東西給兒子，要從自己的地裡面分，不可以去搶別人的田，把人家趕走。每一家都住在自己的田裡，種自己的葡萄，誰也不怕被趕走
  vineyard({ ...SKY.harvest }, { start: CENTRE - 4, from: -8, to: 40, mood: 'land' }); const king = folk(['goodking', [0.6, 0.8], -0.7, 'purple'])[0], son = folk(['youth', [1.6, 2.4], -0.6, 'azure'])[0], neighbours = folk(['father', [3.4, 5.6], -0.7, 'ochre'], ['mother', [4.2, 7], -0.8, 'rose']); king.face('side'); son.face('side', true); neighbours.forEach(person => person.face('side', true)); await arrive(CENTRE, '走進葡萄園');
  await tell(16, 17, { '賜給他的兒子': () => { pay(king, son, 3, 'scrollstrip'); son.face('up'); play('chime'); }, '到自由之年': 'horn' });
  await tell(18, 18, { '不可奪取民的產業': () => { heaven(king.p.x, { rest: 0.3 }).pulse(1); play('light'); }, '從自己的地業中': 'harp', '免得我的民分散': () => { neighbours.forEach(person => heart(person, { power: 0.9 }).beat()); play('heart'); petals(24, at(3.6, 6), 8, ['#a060b8', '#78b468', '#ffe08a']); } }, { endHold: 3 }); await close();
}

async function kitchensInTheCorners() {
  // 最後，那個人帶以西結去看院子的四個角落。咦，好香喔！原來這裡是廚房，每個角落都有一間，爐火燒得旺旺的，大鍋子咕嚕咕嚕。獻給上帝的，大家也一起分享
  visionCourt('ember', { mood: 'rest', where: 'salem', sun: null }); const pots = [[0.6, 0.8], [2.2, 3.6], [3.8, 6.4]].map((spot, index) => { const pot = thing('cauldron', spot, -1.8, { scale: 0.56 }); fire(pot.p.x - 0.7, -1.9, 0.78, 0.6, 0.9); fire(pot.p.x + 0.7, -1.9, 0.78, 0.6, 0.9); const steam = smokeColumn(pot.p.x, -2, { rate: 8, strength: 0.7, colour: '#e0e4e8', size: 0.06, height: 0.6, y: 2.2 + index * 0.05 }); void steam; return pot; }), cooks = folk(['levite', [1.4, 2.2], -1.2, 'moss'], ['levite', [3, 5], -1.2, 'ochre']), guide = measurer([-0.6, -1.6]), prophet = role('年長的以西結', [-1.5, -3.6], { pose: 'side' }); glow(at(2.2, 3.6), 2, 0, () => 1, { c: '#ff9a50', dist: 13, k: 16 }); void prophet; void guide; cooks.forEach((person, index) => person.face('dig', index === 1)); await arrive(CENTRE, '走到香香的角落');
  await tell(19, 21, { '預備的聖屋': 'creak', '煮贖愆祭': () => { pots.forEach(pot => glint(pot.p.x, 1.8, -1.2, '#ffd890', 16)); play('fire'); }, '院子的四拐角': () => { tally('第', 1, 4, '個角', 2.4); play('step'); } });
  await tell(22, 24, { '長四十肘': () => tally('長', 0, 40, '肘', 2), '煮肉的地方': 'crackle', '都是煮肉的房子': () => { cooks.forEach(person => person.face('down')); play('harp'); }, '煮民的祭物': () => { const guests = folk(['boy', [4.8, 8.4], -0.4, 'sun'], ['mother', [5.6, 9.8], -0.6, 'rose']); guests.forEach(person => { person.a.u.uBirth.value = 0.001; bg(person.a.birth(0.8)); person.face('side', true); }); play('chime'); brickMark(46, { y: 0.8 }); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [theGateOpensOnTheSabbath, outThroughTheOtherGate, everySingleMorning, thePrinceAndHisLand, kitchensInTheCorners];
