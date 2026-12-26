// 以西結書第三十一章：插入雲中；砍斷的樹；江河停流
import { Actor, Beast, bg, glint, later, petals, play, setMood, tween, wind } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { CENTRE, at, fit, land, role, thing } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { birdFlight, shades, skyTo } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { riverside } from './citadel.js';
import { quake } from './battle.js';

async function aTreeAboveTheClouds() {
  // 從前，有一個很大的國家叫亞述，好像一棵好高、好高的香柏樹，樹尖碰到了雲。小鳥在樹上做窩，動物在樹下生寶寶，大家都住在它的影子裡
  land('morning', 'cedars', 'strings', { hill: 1.2, grass: 760, flowers: 0.5, trees: ['cedar'] }); const giant = new Actor('worldcedar', at(2.2, 3.8), -5, { scale: fit(0.56, 0.66), sink: 0.08 }), puffs = [[0.6, 0.6, 8], [4, 7.4, 8.6]].map(([phone, wide, high]) => thing('thoughtcloud', [phone, wide], -4.6, { scale: fit(0.5, 0.7), y: fit(high - 0.4, high - 1.4), hidden: true })); await arrive(CENTRE, '走到好高的大樹底下');
  await tell(1, 4, { '誰能與你相比': 'horn', '枝條榮美': () => { petals(30, giant.p.x, 8, ['#4c8c50', '#78b468', '#a8d888']); play('wind'); }, '樹尖插入雲中': () => { puffs.forEach(puff => puff.show(1.4, 'rise')); }, '眾水使它生長': 'splash' });
  await tell(5, 7, { '發旺的時候': 'chime', '空中的飛鳥': () => { [['dove', -6, -12], ['stork', 7, 14], ['dove', 6, 11]].forEach(([kind, phone, wide], index) => later(index * 0.5, () => { birdFlight([at(phone, wide), 7, -4], [giant.p.x + (index - 1) * 1.2, 4 + index % 2, -4.4], { kind, seconds: 3, scale: 0.5 }); play('bird'); })); }, '田野的走獸': () => { const deer = new Beast('goat', at(5, 10), -1.8, { s: 0.8, flip: true }), lamb = new Beast('sheep', at(5.8, 11.4), -1.4, { s: 0.6, flip: true }); [deer, lamb].forEach((beast, index) => { beast.sp = 1.6; bg(beast.go(at(2.6 + index * 0.8, 4.4 + index * 1.4), beast.p.z)); }); play('sheep'); } });
  await tell(8, 9, { '不能遮蔽它': () => { glint(giant.p.x, 6, -4, '#d8ffb0', 60); play('harp'); }, '沒有它榮美': 'chime', '都嫉妒它': 'low' }, { endHold: 3 }); await close();
}

async function theGreatTreeFalls() {
  // 大樹覺得自己最高、最了不起。後來，它被砍倒了，轟的一聲，躺在山谷裡。本來住在影子底下的人，都走光了，只剩幾隻小鳥停在斷掉的樹枝上
  land('dusk', 'cedars', 'hold', { hill: 1.2, grass: 360, flowers: 0, trees: ['cedar'] }); const giant = new Actor('worldcedar', at(2.2, 3.8), -4.6, { scale: fit(0.5, 0.6), sink: 0.08 }), fallen = thing('worldcedar:1', [2.2, 3.8], -3.4, { scale: fit(0.5, 0.66), hidden: true }), cutters = shades([['soldier', at(0.8, 1.4), -2.6], ['soldier', at(3.6, 6.2), -2.6]]); cutters.forEach((person, index) => person.face('smith', index === 1)); await arrive(CENTRE, '走到傍晚的樹林');
  await tell(10, 11, { '心驕氣傲': () => { play('wind'); wind(40, 14); }, '驅逐他': 'thunder' });
  await tell(12, 14, { '將它砍斷': () => { [0, 0.5, 1].forEach(seconds => later(seconds, () => play('thud'))); later(1.4, () => { play('crack'); bg(tween(1.4, t => { giant.mesh.rotation.z = -t * t * 1.35; })); later(1.4, () => { giant.mesh.visible = false; fallen.show(0.01, 'crash'); stirDust(giant.p.x, 70, 9); quake(0.36, 1.4); }); }); }, '離開它的蔭下': () => { cutters.forEach(person => person.leave(1.4)); play('step'); }, '宿在這敗落的樹上': () => { birdFlight([at(-6, -12), 6, -3], [fallen.p.x + 1, 2, -3], { kind: 'dove', seconds: 3, scale: 0.5 }); play('bird'); }, '不得高大自立': () => { setMood('silent'); play('flute'); } }, { endHold: 3 }); await close();
}

async function theRiversStandStill() {
  // 那一天，江河停下來，不流了，大水也安靜下來，好像在為它難過。樹林都低下頭。上帝問法老：你以為你比這棵樹更高嗎？你也會這樣
  riverside({ ...SKY.mist, place: 'cedars' }, { mood: 'silent', wide: 8, near: 2.4, place: 'cedars', reeds: 4, grass: 320 }); const trees = [[0.6, 0.2, 'lebanoncedar'], [4.4, 8.4, 'lebanoncedar']].map(([phone, wide, art]) => new Actor(art, at(phone, wide), -8.6, { scale: fit(0.34, 0.44), sink: 0.05, shadow: false })), pharaoh = role('法老', [2.2, 3.6], { pose: 'side', left: true, z: 0 }); await arrive(CENTRE, '走到不流的河邊');
  await tell(15, 16, { '江河凝結': () => { play('breath'); }, '都因它發昏': () => { trees.forEach(tree => bg(tween(3, t => { tree.mesh.rotation.z = Math.sin(t * Math.PI) * 0.05; }))); play('creak'); }, '墜落的響聲': () => { quake(0.24, 1.4); play('rumble'); }, '受了安慰': 'flute' });
  await tell(17, 18, { '同下陰間': 'low', '誰能與你相比呢': () => { pharaoh.face('up'); play('horn'); }, '法老和他的群眾': () => { pharaoh.face('glum'); skyTo('night', 5); play('flute'); brickMark(31); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [aTreeAboveTheClouds, theGreatTreeFalls, theRiversStandStill];
