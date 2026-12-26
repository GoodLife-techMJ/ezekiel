// 以西結書第三十三章：吹角的人；轉回吧；公平的道；城已攻破；荒場的人；好聽的歌
import { Actor, bg, glint, later, onUpdate, petals, play, setMood, wind } from './kit.js';
import { bareTrees, brickMark } from './ezekielstage.js';
import { northRiders, prowler } from './jeremiahstage.js';
import { babylonCanal, exiles } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, land, pay, role, sparks, thing, words } from './proverbstage.js';
import { skyTo } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { inHands } from './land.js';
import { openGround } from './kingdom.js';

async function theManWithTheTrumpet() {
  // 一個人站在高高的城樓上，看著遠遠的地方。他看見危險，就用力吹角：嗚——！聽見的人趕快躲起來，就得救了。上帝對以西結說：你就是我選的守望的人
  land('mist', 'gilead', 'hold', { hill: 1.4, grass: 360, flowers: 0, trees: ['oak'] }); const tower = new Actor('citywall:gate', at(1.6, 2.6), -3.6, { scale: fit(0.8, 1), sink: 0.05, shadow: false }), watchman = role('以西結', [1.6, 2.6], { pose: 'side', z: -3.8 }), high = fit(1.75, 2.25); onUpdate(() => { watchman.p.y = 0.75 + high; }); void tower; const sleepy = folk(['man', [3, 5.2], -0.7, 'ochre'], ['mother', [3.9, 6.8], -0.9, 'rose'])  , danger = northRiders(fit(3, 5), { spot: [6, 13], z: -7.4 }); sleepy.forEach(person => person.face('sit')); void danger; await arrive(CENTRE, '走到高高的城樓底下');
  await tell(1, 3, { '選立一人為守望的': () => { watchman.named(2.2); play('chime'); }, '若吹角警戒眾民': () => { play('horn'); sparks().burst(20, (index, random) => ({ x: watchman.p.x + 0.8, y: watchman.p.y + 1.6, z: -3.4, vx: 2 + random() * 3, vy: (random() - 0.3) * 1.4, drag: 1.2, life: 1.4, size: 0.07, color: '#ffe9b0', bright: 1.5 })); } });
  await tell(4, 6, { '不受警戒': 'breath', '他若受警戒': () => { sleepy.forEach(person => { person.face('up'); }); play('step'); }, '不吹角': 'low' });
  await tell(7, 9, { '作以色列家守望的人': () => { heaven(at(1.6, 2.6), { rest: 0.4, z: -3.8 }).pulse(1.6); play('light'); }, '警戒他們': 'horn', '救自己脫離了罪': () => { sleepy.forEach((person, index) => { person.sp = 1.8; bg(walkTo(person, at(1.6 + index * 0.6, 2.4 + index), -1.6, true)); }); play('chime'); } }, { endHold: 3 }); await close();
}

async function turnBackTurnBack() {
  // 有一個人低著頭，一直往黑黑的大坑走過去。上帝大聲喊：轉回，轉回吧！何必死呢？這句話，上帝喊了兩次，因為他好著急，好捨不得
  openGround({ ...SKY.night, place: 'moabhighland', stars: 1 }, { mood: 'grief', hill: 1.3, grass: 120, flowers: 0, sun: null, trees: [] }); bareTrees([-4.4, -10]); const wanderer = folk(['man', [1, 1.6], -0.6, 'dim'])[0]; thing('pit', [3.4, 5.8], -0.4, { scale: fit(0.7, 0.9) }); const seer = role('以西結', [-0.8, -2.2], { pose: 'side' }); wanderer.face('side'); await arrive(CENTRE, '走到低著頭的人旁邊');
  await tell(10, 10, { '怎能存活呢': () => { wanderer.sp = 0.8; bg(walkTo(wanderer, at(2.4, 4), -0.6)); play('step'); play('flute'); } });
  await tell(11, 11, { '我斷不喜悅惡人死亡': () => { heaven(at(2.4, 4), { rest: 0.6 }).pulse(2); play('heart'); }, '轉回，轉回吧': () => { play('horn'); later(0.8, () => play('horn')); wanderer.face('side', true); seer.face('up'); }, '何必死亡呢': () => { wanderer.sp = 1.4; bg(walkTo(wanderer, at(0.8, 1.2), -0.6, true)); wanderer.wear('ochre'); setMood('strings'); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function isItFair() {
  // 大家抱怨：上帝不公平！上帝說：我很公平。一個壞人，今天轉過來做好事，以前的錯我就不記了。一個好人，如果今天轉去做壞事，也不能說「我以前很好」
  land('noon', 'carmel', 'still', { hill: 1, grass: 420, flowers: 0.3, trees: ['olive', 'fig'] }); const scale = thing('silverscale', [1.6, 2.6], -1.6, { scale: fit(0.9, 1.1), y: 0.9 }), turned = folk(['raider', [0.2, 0.2], -0.5, 'dim'])[0], proud = folk(['upright', [3.2, 5.4], -0.5, 'azure'])[0], grumblers = folk(['neighbour', [4.4, 7.6], -0.8, 'saffron'])[0]; turned.face('side'); proud.face('side', true); grumblers.face('side', true); await arrive(CENTRE, '走到大大的天平前面');
  await tell(12, 14, { '不能救他': 'low', '倚靠他的義': () => { proud.face('side'); proud.wear('dim'); play('breath'); scale.tip(0.06, 1); }, '行正直與合理的事': () => { turned.face('up'); play('chime'); } });
  await tell(15, 16, { '還人的當頭': () => { pay(turned, grumblers, 4); }, '不被記念': () => { turned.wear('ochre'); petals(20, turned.p.x, 3, ['#4c4450', '#6c6470']); play('wind'); }, '必定存活': () => { heart(turned, { power: 1.1 }).beat(); play('heart'); } });
  await tell(17, 20, { '主的道不公平': () => { words(grumblers, proud, 'harsh', { count: 18 }); play('word'); }, '就必因此存活': 'harp', '所行的審判你們': () => { scale.tip(0, 1); glint(scale.p.x, 4, -1, '#ffffff', 60); play('clang'); heaven(at(1.6, 2.6), { rest: 0.3 }).pulse(1); } }, { endHold: 3 }); await close();
}

async function theCityHasFallen() {
  // 前一天晚上，以西結的嘴巴就能說話了。第二天早上，有一個人跑了好遠、好遠的路，喘著氣說：城破了！耶路撒冷，真的沒有了。大家都坐到地上，說不出話
  babylonCanal(SKY.night, { mood: 'silent' }); const prophet = role('以西結', [0.4, 0.6], { pose: 'side' }), neighbours = exiles([[2.2, 3.6], [3, 5]], { z: -0.9 }), runner = folk(['messenger', [6.4, 13], -0.6, 'sack'])[0]; neighbours.forEach(person => person.face('sit')); await arrive(CENTRE, '走到河邊的以西結旁邊');
  await tell(21, 22, { '十二年十月初五日': 'chime', '從耶路撒冷逃到': () => { skyTo('dawn', 4); runner.sp = 2.6; bg(walkTo(runner, at(1.4, 2.2), -0.5, true)); play('step'); }, '城已攻破': () => { play('low'); runner.face('bow'); neighbours.forEach(person => { person.face('bow'); }); weep(neighbours[0], 6); const far = thing('burntzion', [3, 6], -9, { scale: fit(0.34, 0.46), y: 3, hidden: true, glow: 0.2 }); far.show?.(1.6, 'crack'); later(6, () => far.hide?.(2)); setMood('grief'); }, '開我的口': () => { prophet.face('up'); heaven(prophet.p.x, { rest: 0.5 }).pulse(1.8); play('light'); }, '不再緘默': 'chime' }, { endHold: 3.4 }); await close();
}

async function peopleInTheRuins() {
  // 有些人躲在破掉的城裡，說：亞伯拉罕一個人都能得到這塊地，我們這麼多人，更可以啦！可是他們靠刀、拜假神。上帝說：不是人多，地就是你的
  openGround({ ...SKY.dust, place: 'judea' }, { mood: 'hold', hill: 1.1, grass: 60, flowers: 0, sun: null, trees: [] }); [[0.6, 0.6, -4], [3.4, 6.2, -4.4], [-3.6, -8.6, -4.6]].forEach(([phone, wide, z], index) => new Actor(index % 2 ? 'rubblewall' : 'leaningwall', at(phone, wide), z, { scale: fit(0.5, 0.66), sink: 0.05, shadow: false })); const squatters = folk(['raider', [1.2, 1.8], -0.8, 'clay'], ['man', [2.4, 3.8], -0.9, 'dim'], ['raider', [3.6, 6], -0.8, 'moss']); squatters.forEach((person, index) => { person.face('side', index > 0); inHands(person, index % 2 ? 'spear' : 'bigsword', { scale: 0.26 }); }); await arrive(CENTRE, '走進破掉的城');
  await tell(23, 26, { '亞伯拉罕獨自一人': () => { squatters[0].face('up'); play('word'); }, '仰望偶像': 'low', '倚仗自己的刀劍': () => { squatters.forEach(person => person.face('up')); play('clang'); }, '還能得這地為業嗎': () => { heaven(at(2.4, 3.8), { rest: 0.4 }).pulse(1.6); play('thunder'); squatters.forEach(person => person.face('down')); } });
  await tell(27, 29, { '交給野獸': () => { prowler('wolf', [6, 13], [-6, -13], { z: -3, seconds: 7 }); }, '無人經過': () => { squatters.forEach((person, index) => later(index * 0.4, () => person.leave(1.4))); wind(80, 24); play('wind'); }, '他們就知道我是耶和華': 'flute' }, { endHold: 3 }); await close();
}

async function likeALovelySong() {
  // 大家跑來聽以西結說話，坐得好整齊，說：哇，真好聽，好像在聽唱歌！可是聽完了，拍拍衣服就走了，一句也沒有去做。有一天，他們會想起來：原來，他說的都是真的
  village({ ...SKY.gold, place: 'urland' }, { start: CENTRE - 14, well: null, mood: 'strings', spacing: 6.2 }); const prophet = role('以西結', [0.2, 0.2], { pose: 'side' }), listeners = folk(['mother', [1.7, 2.6], -0.6, 'rose'], ['merchant', [2.5, 4], -0.8, 'teal'], ['youth', [3.3, 5.4], -0.6, 'sun'], ['elder', [4.1, 6.8], -0.8, 'wool']); listeners.forEach(person => person.face('sit')); await arrive(CENTRE, '走到以西結家門口');
  await tell(30, 31, { '聽聽有甚麼話': () => { words(listeners[1], listeners[2], 'kind', { count: 16 }); play('word'); }, '坐在你面前': 'step', '心卻追隨財利': () => { glint(listeners[1].p.x, 1.2, 0, '#ffd860', 16); play('clang'); } });
  await tell(32, 33, { '所唱的雅歌': () => { play('harp'); words(prophet, listeners[1], 'good', { count: 30 }); listeners.forEach(person => person.face('up')); }, '卻不去行': () => { listeners.slice(1).forEach((person, index) => { person.sp = 1.6; bg(walkTo(person, at(6 + index, 13 + index), person.p.z)); }); play('step'); prophet.face('glum'); }, '快要應驗': () => { skyTo('dusk', 4); play('low'); }, '有了先知': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(1.6); prophet.face('up'); listeners[0].face('pray'); play('light'); brickMark(33); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [theManWithTheTrumpet, turnBackTurnBack, isItFair, theCityHasFallen, peopleInTheRuins, likeALovelySong];
