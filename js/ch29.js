// 以西結書第二十九章：河裡的大魚；蘆葦的杖；滿了四十年；軍兵的酬勞
import { Actor, bg, glint, later, play, setMood, tally, wind } from './kit.js';
import { bareTrees, brickMark, sail } from './ezekielstage.js';
import { nileRiver } from './isaiahlands.js';
import { CENTRE, at, fit, folk, land, pay, role, thing } from './proverbstage.js';
import { breathe, cord, daysGoBy, stirDust, sunrise } from './psalmland.js';
import { birdFlight, skyTo } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { army, quake } from './battle.js';

async function theMonsterInTheRiver() {
  // 埃及王法老，像一隻躺在河裡的大怪物。他說：這條河是我的，是我自己造的！河是誰造的呢？上帝拿著鉤子，把他從水裡拉上來，連黏在他鱗片上的小魚，也一起拉了上來
  nileRiver(SKY.noon, { mood: 'hold', near: 2.4 }); const beast = thing('nilebeast:0', [2, 3.4], -1.8, { scale: fit(0.5, 0.66), y: -0.3 }), prophet = role('以西結', [-0.8, -2], { pose: 'side' }); breathe(beast, 0.05, 1.4); void prophet; await arrive(CENTRE, '走到埃及的大河邊');
  await tell(1, 3, { '法老預言': 'horn', '臥在自己河中': () => { play('bigsplash'); glint(beast.p.x, 1.4, -1, '#a0ffd0', 30); }, '這河是我的': () => { play('roar'); beast.tip(-0.08, 0.5); later(1, () => beast.tip(0, 0.6)); } });
  await tell(4, 5, { '用鉤子鉤住': () => { beast.setArt('nilebeast:1'); const hook = thing('fishhook', [2 - 1.6, 3.4 - 3.4], -1.6, { scale: 0.4, y: 5, hidden: true }); hook.show(0.3, 'clang'); cord(() => [hook.p.x, 9, -1.6], () => [hook.p.x, hook.p.y + 0.6, -1.6], { colour: '#c4b088', slack: 0 }); hook.to(hook.p.x, 1.4, 0.8); later(2, () => { hook.to(hook.p.x, 3, 2.4); beast.to(beast.p.x, 1.4, 2.4); play('bigsplash'); quake(0.18, 1.4); }); }, '江河中的魚': 'splash', '拋在曠野': () => { play('thud'); skyTo('dust', 3); wind(40, 18); }, '空中飛鳥作食物': () => { birdFlight([at(-6, -12), 6, -4], [at(6, 12), 7, -4], { kind: 'stork', seconds: 5, scale: 0.7 }); play('bird'); } }, { endHold: 3 }); await close();
}

async function leaningOnAReed() {
  // 以色列人想靠埃及幫忙，好像走路時拄著一根蘆葦。蘆葦細細的，一靠上去，喀啦！斷了，還刺傷了手和肩膀。後來埃及的城，都空空的，只剩下風
  land('scorch', 'egyptfarm', 'hold', { hill: 0.5, grass: 220, flowers: 0, trees: ['palm', 'palm'] }); const traveller2 = folk(['man', [1, 1.6], -0.6, 'clay'])[0], reed = thing('reedstaff:0', [1.7, 2.5], -0.5, { scale: fit(0.5, 0.6) }); traveller2.face('side'); await arrive(CENTRE, '走到拿著蘆葦的人旁邊');
  await tell(6, 8, { '蘆葦的杖': () => { glint(reed.p.x, 2.6, 0, '#c8e890', 20); play('chime'); }, '用手持住你': 'creak', '你就斷折': () => { reed.setArt('reedstaff:1'); play('crack'); traveller2.face('bow'); stirDust(traveller2.p.x, 12, 1.2); }, '刀劍臨到你': 'drum' });
  const empty = await changeScene(() => { openGround({ ...SKY.dust, place: 'egyptfarm' }, { mood: 'grief', hill: 0.4, grass: 30, flowers: 0, sun: null, trees: [] }); new Actor('pyramid', at(3.6, 6.6), -12, { y: 0, scale: fit(0.6, 0.8), sink: 0, shadow: false }); [[1, 1.4, -4.6], [4.4, 8.6, -4.2]].forEach(([phone, wide, z], index) => new Actor('ruin:' + (index + 2), at(phone, wide), z, { scale: fit(0.6, 0.8), sink: 0.05 }).mat.color.set('#e8c89c')); bareTrees([-4, -9]); standBy(CENTRE); return {}; }); void empty;
  await tell(9, 12, { '荒廢淒涼': () => { wind(80, 24); play('wind'); }, '獸的蹄都不經過': 'breath', '四十年之久': () => { tally('第', 1, 40, '年', 4); bg(daysGoBy([SKY.night, SKY.dust, SKY.dusk, SKY.dust], 1.1)); }, '四散在列邦': 'flute' }, { endHold: 3 }); await close();
}

async function afterFortyYears() {
  // 滿了四十年，上帝讓埃及人也可以回家。小小的船，一艘一艘回來了。他們變成一個小小的國家，不再覺得自己最厲害
  nileRiver(SKY.dawn, { mood: 'still', near: 2.4 }); const boats = [[-5, -11, 0], [-6.6, -14.4, 1], [-8.2, -18, 2]].map(([phone, wide, index]) => sail('papyrusboat', [phone, wide], [1.4 + index * 1.4, 2 + index * 3], 11, { z: -1.8 - index * 0.3, scale: fit(0.5, 0.6) })), waiting = folk(['mother', [2.4, 4], 0, 'linen'], ['boy', [3.2, 5.4], 0, 'sun']); void boats; waiting.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到早晨的河邊');
  await tell(13, 14, { '滿了四十年': 'chime', '被擄的人回來': () => { waiting.forEach(person => person.face('up')); setMood('strings'); play('harp'); }, '低微的國': 'flute' });
  await tell(15, 16, { '不再自高': 'breath', '不再作以色列家所倚靠': () => { play('step'); }, '他們就知道我是主耶和華': () => { heaven(at(2.4, 4), { rest: 0.4 }).pulse(1.2); sunrise(4); play('light'); } }, { endHold: 3 }); await close();
}

async function wagesForTheSoldiers() {
  // 巴比倫的軍兵攻打泰爾，打了好久好久，頭髮都磨光了，肩膀都磨破了，卻什麼也沒有拿到。上帝說：埃及就給他們當工錢吧。然後上帝對以西結說：你又可以開口了
  land('bronze', 'coast', 'hold', { hill: 0.5, grass: 220, flowers: 0, trees: ['palm'] }); const troop = army('babylon', fit(4, 6), at(1.2, 1.8), { spacing: 1.05, faceLeft: false }), prophet = role('以西結', [-0.8, -2], { pose: 'side' }), king = role('巴比倫王', [4.8, 8.4], { pose: 'side', left: true }); void troop; await arrive(CENTRE, '走到累壞的軍兵那裡');
  await tell(17, 18, { '大大效勞': 'drum', '肩都磨破': () => { play('low'); stirDust(at(2, 3), 20, 6); }, '甚麼酬勞': 'breath' });
  await tell(19, 21, { '賜給巴比倫王': () => { king.named(2.4); play('horn'); }, '軍兵的酬勞': () => { pay(king, { p: { x: at(1.6, 2.6), z: -0.6 }, a: king.a }, 6); play('clang'); }, '角發生': () => { skyTo('gold', 4); setMood('strings'); play('horn'); }, '得以開口': () => { prophet.face('up'); heaven(prophet.p.x, { rest: 0.4 }).pulse(1.6); play('light'); brickMark(29); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [theMonsterInTheRiver, leaningOnAReed, afterFortyYears, wagesForTheSoldiers];
