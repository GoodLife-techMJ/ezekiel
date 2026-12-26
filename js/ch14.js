// 以西結書第十四章：絆腳石；回頭吧；三個義人；得安慰
import { bg, fade, later, petals, play, setMood, wind } from './kit.js';
import { bareTrees, brickMark } from './ezekielstage.js';
import { prowler } from './jeremiahstage.js';
import { babylonCanal } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, land, road, role, thing } from './proverbstage.js';
import { nightRoom, skyTo } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { inHands } from './land.js';
import { openGround } from './kingdom.js';
import { quake } from './battle.js';

async function stumblingStones() {
  // 幾個長老來找以西結，坐得很端正，好像很想聽上帝的話。可是上帝看見他們的心裡，還藏著小小的假神，像一塊石頭擋在路中間
  nightRoom(CENTRE, { mood: 'hold', bed: 40, lamp: at(1, 1.4) - CENTRE, dim: 1.1, extras: false }); const prophet = role('以西結', [-0.4, -1], { pose: 'side' }), elders = folk(['elder', [2.2, 3.4], -0.8, 'wool'], ['sage', [3.1, 5], -1, 'plum'], ['elder', [4, 6.6], -0.8, 'moss']); elders.forEach(person => person.face('sit')); await arrive(CENTRE, '走到長老們坐的地方');
  await tell(1, 5, { '坐在我面前': 'step', '假神接到心裡': () => { elders.forEach((person, index) => later(index * 0.4, () => { const secret = thing('idol', [[2.2, 3.1, 4][index], [3.4, 5, 6.6][index]], -0.3, { scale: 0.28, y: 2.7, hidden: true, glow: 0.5 }); secret.show(0.6, 'low'); later(8, () => secret.hide(1)); })); }, '絆腳石放在面前': () => { thing('boulder', [1.4, 2.2], -0.3, { scale: 0.3 }); play('thud'); quake(0.06, 0.4); }, '必按他眾多的假神': 'drum', '與我生疏': () => { prophet.face('glum'); heaven(prophet.p.x, { rest: 0.3 }).pulse(1.6); play('heart'); } }, { endHold: 3 }); await close();
}

async function turnBack() {
  // 路口有兩條路。上帝大聲喊：回頭吧！有一個人停下來，把手裡的假神放下，慢慢地轉過身來。上帝說：你們要作我的子民
  land('noon', 'shephelah', 'land', { hill: 1.1, grass: 520, flowers: 0.4, trees: ['fig', 'olive'] }); road([[at(-6, -14), 0.1], [at(0, 0), -0.4], [at(7, 14), -2.6]]); const person = folk(['man', [1, 1.6], -0.6, 'clay'])[0], idol = inHands(person, 'idol', { scale: 0.3 }), other = folk(['neighbour', [3.6, 6.4], -1.2, 'dim'])[0]; person.face('side'); other.face('side'); await arrive(CENTRE, '走到分岔的路口');
  await tell(6, 8, { '回頭吧': () => { play('horn'); heaven(person.p.x, { rest: 0.6 }).pulse(2.2); person.face('up'); }, '離開你們的偶像': () => { idol.drop?.(); play('thud'); thing('idol', [1.8, 2.8], -0.3, { scale: 0.3 }).tip(1.3, 0.6); person.face('side', true); }, '求問我的': 'breath', '從我民中剪除': () => { other.sp = 1.4; bg(walkTo(other, at(7, 13), -2)); play('low'); } });
  await tell(9, 11, { '先知若被迷惑': 'word', '罪孽都是一樣': 'drum', '不再走迷離開我': () => { person.sp = 1.4; bg(walkTo(person, at(0.3, 0.4), -0.5, true)); play('step'); }, '只要作我的子民': () => { heart(person, { power: 1.1 }).beat(); play('heart'); setMood('light'); petals(24, person.p.x, 6, ['#ffe08a', '#ffffff', '#ffc0b0']); } }, { endHold: 3 }); await close();
}

async function threeRighteousMen() {
  // 挪亞、但以理、約伯，三個人都很愛上帝。上帝說：就算他們三個都在這裡，也只能救自己。別人的好，不能當作我的好。每一個人都要自己來到上帝面前
  openGround({ ...SKY.dust, place: 'negev' }, { mood: 'hold', hill: 1.3, grass: 40, flowers: 0, sun: null, trees: [] }); bareTrees([-4.4, -10], [5, 12]); const righteous = [role('挪亞', [0.6, 0.6], { pose: 'down' }), role('但以理', [2, 3], { pose: 'down' }), role('約伯', [3.4, 5.4], { pose: 'down' })], lights = righteous.map(person => heaven(person.p.x, { rest: 0, width: 0.6 })); await arrive(CENTRE, '走到三個人站的地方');
  await tell(12, 14, { '折斷他們的杖': () => { play('crack'); wind(50, 18); }, '挪亞、但以理、約伯': () => { righteous.forEach((person, index) => later(index * 0.9, () => { lights[index].pulse(1.4); person.named(2); person.face('up'); play('chime'); })); }, '救自己的性命': 'breath' });
  await tell(15, 18, { '使惡獸經過': () => { prowler('wolf', [-6, -13], [7, 14], { z: -3, seconds: 6 }); }, '連兒帶女都不能得救': 'flute', '刀劍哪，要經過那地': () => { play('clang'); skyTo('storm', 4); } });
  await tell(19, 20, { '瘟疫流行那地': () => { fade(0.35, 1.4); later(2.2, () => fade(0, 1.6)); play('low'); }, '雖有挪亞、但以理、約伯': () => { righteous.forEach((person, index) => later(index * 0.4, () => { person.face('pray'); lights[index].pulse(1.2); })); play('harp'); }, '救自己的性命': 'heart' }, { endHold: 3 }); await close();
}

async function comfortedAtLast() {
  // 很久以後，有一群人從耶路撒冷走到巴比倫，又餓又累，可是活下來了。河邊的人跑過去抱住他們。上帝做的事，不是沒有原因的
  babylonCanal(SKY.gold, { mood: 'strings' }); const waiting = folk(['mother', [0.8, 1], -0.7, 'rose'], ['youth', [1.7, 2.6], -0.9, 'moss']), prophet = role('以西結', [-0.4, -1], { pose: 'side' }), arrivals = folk(['father', [5.4, 10], -0.7, 'sack'], ['boy', [6.2, 11.4], -0.6, 'wool'], ['woman', [7, 12.8], -0.8, 'dim']); waiting.forEach(person => person.face('side')); await arrive(CENTRE, '走到河邊等的人那裡');
  await tell(21, 23, { '四樣大災': () => { play('low'); prophet.face('glum'); }, '必有剩下的人': () => { arrivals.forEach((person, index) => { person.sp = 1.8; bg(walkTo(person, at(2.8 + index * 0.8, 4.2 + index * 1.3), person.p.z, true)); }); play('step'); }, '帶到你們這裡來': () => { waiting.forEach(person => { person.sp = 2; bg(walkTo(person, person.p.x + fit(0.5, 1), person.p.z)); }); play('chime'); }, '便得了安慰': () => { [waiting[0], arrivals[0]].forEach(person => heart(person, { power: 1 }).beat()); weep(waiting[0], 4); play('heart'); setMood('light'); }, '並非無故': () => { prophet.face('up'); heaven(at(2, 3), { rest: 0.4 }).pulse(2); play('light'); brickMark(14); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [stumblingStones, turnBack, threeRighteousMen, comfortedAtLast];
