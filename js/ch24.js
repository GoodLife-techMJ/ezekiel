// 以西結書第二十四章：記下這一天；長鏽的鍋；沒有出聲；百姓問他；開口的日子
import { bg, fire, glint, glow, later, petals, play, setMood, tweenEnv } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { babylonCanal } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, role, thing, words } from './proverbstage.js';
import { sunrise, way } from './psalmland.js';
import { nightRoom, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home, village } from './town.js';
import { inHands } from './land.js';
import { smokeColumn } from './battle.js';

async function writeDownThisDay() {
  // 上帝說：把今天的日子寫下來。因為就在今天，巴比倫王的軍隊到了耶路撒冷。以西結在很遠的巴比倫，拿起筆，手抖抖地寫下：十月初十
  nightRoom(CENTRE, { mood: 'hold', bed: 40, lamp: at(3.4, 6) - CENTRE, dim: 1.1, extras: false }); thing('writingtable', [1.4, 2.1], -0.9, { scale: 0.5 }); const prophet = role('以西結', [0.4, 0.8], { pose: 'side' }), page = thing('openscroll', [2, 3.4], -1.2, { scale: fit(0.26, 0.34), y: fit(3.4, 3.4), hidden: true, glow: 0.4 }); inHands(prophet, 'reedpen', { scale: 0.4 }); await arrive(CENTRE, '走到寫字的桌子旁邊');
  await tell(1, 2, { '第九年十月初十日': () => { prophet.named(2.2); play('chime'); }, '你要將這日記下': () => { page.show(1, 'scribble'); prophet.face('smith'); play('scribble'); } });
  const yard = await changeScene(() => { village({ ...SKY.night, place: 'urland' }, { start: CENTRE - 14, well: null, mood: 'hold', spacing: 6.2 }); const pot = thing('rustpot:0', [1.4, 2.2], -0.6, { scale: 0.7 }), teller = role('以西結', [-0.2, -0.4], { pose: 'side' }), lookers = folk(['mother', [3, 5], -0.8, 'rose'], ['youth', [3.9, 6.6], -0.9, 'moss']); lookers.forEach(person => person.face('side', true)); standBy(CENTRE); return { pot, teller, lookers }; });
  await tell(3, 5, { '將鍋放在火上': () => { fire(yard.pot.p.x, -0.3, 0.78, 0.9, 0.9); play('fire'); }, '倒水在其中': 'splash', '一切肥美的肉塊': () => { petals(12, yard.pot.p.x, 1, ['#c86850', '#e8c0a0']); play('pop'); }, '使鍋開滾': () => { const steam = smokeColumn(yard.pot.p.x, -0.7, { rate: 12, strength: 0.8, colour: '#d8e4ec', size: 0.07, height: 0.6, y: 2.2 }); void steam; play('bigsplash'); } }, { endHold: 3 }); await close();
}

async function theRustyPot() {
  // 這口鍋子長滿了鏽，洗也洗不掉。把東西都倒出來，再把鍋子空空地放在火上燒，燒到紅通通，鏽還是在。上帝說：我想把你洗乾淨，你卻不肯
  land('dust', 'judea', 'grief', { hill: 0.9, grass: 30, flowers: 0, trees: [] }); const pot = thing('rustpot:1', [1.4, 2.2], -0.6, { scale: 0.86 }), prophet = role('以西結', [-0.4, -1], { pose: 'side' }), flames = fire(pot.p.x, -0.3, 0.8, 1, 0.8); glow(pot.p.x, 2, 1, () => 0.9, { c: '#ff8a40', dist: 9, k: 16 }); thing('sticks', [2.8, 4.4], -0.5, { scale: 0.5 }); await arrive(CENTRE, '走到火上的鍋子旁邊');
  await tell(6, 9, { '長鏽的鍋': () => { glint(pot.p.x, 2, 0, '#e08040', 30); play('low'); }, '淨光的磐石上': () => { thing('hammeredrock', [3.8, 6.6], -1.2, { scale: 0.6 }); play('thud'); }, '發忿怒施行報應': 'thunder', '大堆火柴': () => { flames.size?.(1.4); play('crackle'); } });
  await tell(10, 12, { '使火著旺': () => { fire(pot.p.x - 1, -0.9, 0.8, 0.9, 0.8); fire(pot.p.x + 1, -0.9, 0.8, 0.9, 0.8); play('fire'); }, '把鍋倒空': () => { pot.tip(0.5, 0.5); later(0.7, () => pot.tip(0, 0.5)); play('splash'); }, '使銅燒紅': () => { pot.setArt('rustpot:2'); glint(pot.p.x, 2, 0, '#ff5020', 60); }, '仍未除掉': () => { prophet.face('glum'); play('flute'); } });
  await tell(13, 14, { '你卻不潔淨': () => { heaven(prophet.p.x, { rest: 0.3 }).pulse(1.4); play('heart'); }, '必不返回': 'drum', '審判你': () => { skyTo('ember', 3); setMood('silent'); play('low'); } }, { endHold: 3 }); await close();
}

async function withoutASound() {
  // 這一段很難過，我們安安靜靜地看。以西結的妻子，是他眼睛最喜歡看的人。早上，他還在跟大家說話。到了晚上，椅子空了。上帝叫他不要大聲哭，他就靜靜地坐著，讓一盞燈陪著他
  home({ hemiI: 0.92, keyI: 0.7 }, { centre: CENTRE, table: false, family: false, mood: 'still', door: 24, lamps: [] }); const prophet = role('以西結', [0.6, 0.8], { pose: 'side' }), wife = role('以西結的妻子', [2, 3], { pose: 'side', left: true }), lamp = lampOn([2.9, 4.6], -1.2, { lit: true, scale: 0.66 }), chair = thing('emptychair', [2, 3], -0.8, { scale: 0.56, hidden: true }); void lamp; await arrive(CENTRE, '輕輕地走進以西結的家');
  await tell(15, 17, { '眼目所喜愛的': () => { heart(wife, { power: 1 }).beat(); play('heart'); prophet.face('side'); }, '你卻不可悲哀哭泣': () => { setMood('silent'); prophet.face('up'); play('breath'); }, '不可出聲': 'breath', '仍穿鞋': () => { prophet.face('glum'); } });
  await tell(18, 18, { '早晨告訴百姓': () => { play('word'); }, '晚上我的妻就死了': () => { wife.leave(4); tweenEnv({ hemiI: 0.34, keyI: 0.22 }, 4); later(3.4, () => { chair.show(2, 'breath'); }); }, '遵命而行': () => { prophet.face('sit'); play('flute'); } }, { endHold: 5 }); await close(2);
}

async function thePeopleAsk() {
  // 第二天早上，以西結戴著頭巾，穿著鞋子出門，沒有哭。大家覺得好奇怪，問他：你這樣做，和我們有什麼關係呢？他說：你們最愛的聖殿也要沒有了，那時候，你們會難過到哭不出來
  babylonCanal(SKY.mist, { mood: 'grief' }); const prophet = role('以西結', [0.2, 0.4], { pose: 'side' }), people4 = folk(['father', [1.8, 2.8], -0.7, 'clay'], ['mother', [2.6, 4.2], -0.9, 'rose'], ['elder', [3.4, 5.6], -0.7, 'wool'], ['youth', [4.2, 7], -0.9, 'moss']); people4.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到早晨的河邊');
  await tell(19, 21, { '百姓問我說': () => { words(people4[0], prophet, 'kind', { count: 20 }); play('word'); }, '以色列家': 'chime', '心中所愛惜的': () => { const temple = thing('templefront:4', [2.2, 3.6], -8, { scale: fit(0.3, 0.4), y: 3.4, hidden: true, glow: 0.3 }); temple.show(1.6, 'light'); later(6, () => { temple.hide(3); play('low'); }); people4.forEach(person => person.face('up')); } });
  await tell(22, 24, { '不蒙著嘴唇': 'breath', '相對歎息': () => { people4.forEach((person, index) => later(index * 0.3, () => person.face('glum', index % 2 === 0))); play('flute'); }, '為你們作預兆': () => { prophet.face('down'); heaven(prophet.p.x, { rest: 0.3 }).pulse(1.6); play('light'); }, '就知道我是主耶和華': 'heart' }, { endHold: 3 }); await close();
}

async function theDayHeSpeaks() {
  // 上帝對以西結說：有一天，會有一個人從耶路撒冷逃出來，跑到你這裡。那一天，你的嘴巴就會打開，可以再說話了。以西結站在路口，看著很遠很遠的地方，等著
  land('dawn', 'shinar', 'still', { hill: 0.4, grass: 520, flowers: 0.1, trees: ['palm', 'willow'] }); way(t => [at(-2 + t * 9, -5 + t * 20), -0.9 - t * 4], { wide: fit(1.3, 1.7), colour: '#a08868', gold: '#ffe0a8', shown: 1 }); const prophet = role('以西結', [0, -0.4], { pose: 'side' }), runner = folk(['messenger', [4.6, 9.6], -3.4, 'sack', 0.72])[0]; runner.a.u.uBirth.value = 0.001; await arrive(CENTRE, '走到路口');
  await tell(25, 27, { '我除掉他們所倚靠': () => { play('low'); prophet.face('glum'); }, '眼中所喜愛': 'heart', '那日逃脫的人': () => { bg(runner.a.birth(1.6)); runner.sp = 0.9; bg(walkTo(runner, at(3, 6), -2.6, true)); prophet.face('side'); play('step'); }, '不再啞口': () => { prophet.face('up'); heaven(prophet.p.x, { rest: 0.5 }).pulse(2.2); play('light'); play('chime'); setMood('strings'); }, '他們就知道我是耶和華': () => { sunrise(5); play('harp'); brickMark(24); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [writeDownThisDay, theRustyPot, withoutASound, thePeopleAsk, theDayHeSpeaks];
