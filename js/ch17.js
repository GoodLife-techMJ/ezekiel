// 以西結書第十七章：大鷹來了；另一隻鷹；謎底；最嫩的枝子
import { Actor, bg, glint, later, petals, play, setMood, tween, tweenEnv, wind } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { greatEagle } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, land, role, thing } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { birdFlight, shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cedarHall, riverside } from './citadel.js';
import { lebanon } from './temple.js';

async function theGreatEagle() {
  // 上帝要以西結出一個謎語：有一隻好大的老鷹，羽毛好多顏色，飛到黎巴嫩，把香柏樹最上面的嫩枝折走。又拿一顆種子種在水邊，長出一棵矮矮的葡萄樹，枝子都朝著老鷹
  lebanon({ ...SKY.morning }, { mood: 'land' }); const cedar = new Actor('lebanoncedar', at(2.4, 4), -4.4, { scale: fit(0.6, 0.76), sink: 0.05 }), riddler = role('以西結', [-0.8, -2], { pose: 'side' }); await arrive(CENTRE, '走進黎巴嫩的香柏樹林');
  await tell(1, 4, { '出謎語': () => { riddler.named(2); play('chime'); }, '有一大鷹': () => { greatEagle([-7, -15], [2.4, 4], { seconds: 4 }); play('bird'); riddler.face('up'); }, '將香柏樹梢擰去': () => { play('crack'); cedar.tip?.(0.04, 0.3); glint(cedar.p.x, 6, -4, '#c8f0a0', 40); petals(20, cedar.p.x, 4, ['#4c8c50', '#78b468']); }, '貿易之地': () => { greatEagle([2.4, 4], [9, 18], { seconds: 4 }); play('wind'); } });
  const field = await changeScene(() => { riverside({ ...SKY.noon, place: 'nile' }, { mood: 'strings', wide: 7, near: 2.4, place: 'nile', reeds: 5, grass: 620 }); const vine = thing('greatvine:0', [1.4, 2.2], -1.2, { scale: 0.62 }); standBy(CENTRE); return { vine }; });
  await tell(5, 6, { '栽於肥田裡': () => { stirDust(field.vine.p.x, 14, 1.4); play('dig'); }, '插在大水旁': 'splash', '漸漸生長': () => { field.vine.setArt('greatvine:1'); play('rise'); later(2.4, () => { field.vine.setArt('greatvine:2'); play('pop'); }); }, '其枝轉向那鷹': () => { greatEagle([-7, -14], [7, 14], { seconds: 6 }); field.vine.tip(0.08, 2); }, '生出枝子': 'chime' }, { endHold: 3 }); await close();
}

async function anotherEagle() {
  // 又來了一隻大老鷹。葡萄樹看見新的老鷹，就把根和枝子都彎過去，想要更多的水。可是東風一吹，它就枯乾了，在自己的田裡乾掉了
  land('gold', 'nile', 'land', { hill: 0.4, grass: 520, flowers: 0.2, trees: ['palm'] }); const vine = thing('greatvine:2', [1.2, 1.8], -1.4, { scale: fit(0.5, 0.66) }), dry = thing('drybush', [1.2, 1.8], -1.3, { scale: 1.3, hidden: true }), riddler = role('以西結', [-1, -2.6], { pose: 'side' }); await arrive(CENTRE, '走到葡萄樹旁邊');
  await tell(7, 8, { '又有一大鷹': () => { greatEagle([8, 16], [-6, -13], { seconds: 6 }); play('bird'); }, '彎過根來': () => { vine.tip(-0.12, 2.4); play('creak'); }, '結果子': () => { petals(20, vine.p.x, 3, ['#7c3c94', '#a060b8']); play('pop'); } });
  await tell(9, 10, { '豈能發旺呢': 'low', '拔出它的根來': () => { vine.tip(-0.4, 1.4); play('crack'); }, '一經東風': () => { wind(110, 26); play('wind'); skyTo('scorch', 3); }, '枯乾了': () => { vine.hide(1); dry.show(1.2, 'crackle'); riddler.face('glum'); setMood('grief'); } }, { endHold: 3 }); await close();
}

async function theAnswerToTheRiddle() {
  // 謎底來了！第一隻老鷹是巴比倫王，第二隻是埃及的法老。猶大王對巴比倫王發過誓，卻偷偷派人去埃及借馬借兵。上帝說：說好的話不算數，不可以
  cedarHall({ dim: false, mood: 'hold', throne: at(3.2, 6) }); const king = role('西底家王', [3.2, 6], { pose: 'sit', z: -2.6 }), envoy = folk(['messenger', [1.6, 2.6], -0.8, 'teal'])[0], teller = role('以西結', [-0.6, -1.4], { pose: 'side' }), oath = thing('scrollstrip', [0.8, 1.2], -0.5, { scale: 0.5, y: 2.6, hidden: true }); void teller; envoy.face('side'); await arrive(CENTRE, '走進王宮');
  await tell(11, 14, { '是甚麼意思': 'chime', '巴比倫王曾到耶路撒冷': () => { shades([['soldier', at(5.6, 10.4), -1.6], ['soldier', at(6.2, 11.6), -1.8]]); play('drum'); }, '使他發誓': () => { king.face('up'); oath.show(0.8, 'scribble'); } });
  await tell(15, 18, { '往埃及去': () => { envoy.sp = 2.2; bg(walkTo(envoy, at(-6, -12), -0.6, true)); play('step'); }, '背約豈能逃脫': () => { oath.tip(0.7, 0.5); play('crack'); later(1.4, () => oath.hide(0.8)); }, '法老雖領大軍隊': 'horn', '輕看誓言': () => { king.face('glum'); play('low'); } });
  await tell(19, 21, { '這罪歸在他頭上': 'thunder', '我的網撒在他身上': () => { const net = thing('huntnet:0', [3.2, 6], -2, { scale: 0.44, y: 6, hidden: true }); net.show(0.3, 'wind'); net.to(net.p.x, 2, 1); later(1, () => play('thud')); }, '帶他到巴比倫': 'drum', '分散四方': () => { wind(60, 20); tweenEnv({ hemiI: 0.4, keyI: 0.26 }, 3); play('wind'); } }, { endHold: 3 }); await close();
}

async function theTenderTwig() {
  // 這一次，不是老鷹，是上帝自己。他折下一根最嫩、最嫩的小枝子，種在高高的山上。小枝子長成好大的香柏樹，各種小鳥都飛來，在它的影子下睡覺
  land('dawn', 'moriah', 'still', { hill: 2, grass: 620, flowers: 0.6, trees: ['cedar', 'olive'] }); const sprout = thing('lightsprout', [1.6, 2.6], -1.6, { scale: 0.4, y: 6, hidden: true, glow: 0.6 }), giant = new Actor('worldcedar', at(1.6, 2.6), -4.6, { scale: fit(0.46, 0.54), sink: 0.1, birth: 0.001 }), seer = role('以西結', [-1, -2.6], { pose: 'side' }); await arrive(CENTRE, '走到高高的山上');
  await tell(22, 22, { '香柏樹梢': () => { heaven(sprout.p.x, { rest: 0.6 }).pulse(2.2); play('light'); }, '折一嫩枝': () => { sprout.show(0.6, 'chime'); }, '栽於極高的山上': () => { sprout.to(sprout.p.x, 0.9, 2); later(2, () => { play('thud'); stirDust(sprout.p.x, 10, 1); }); seer.face('up'); } });
  await tell(23, 24, { '它就生枝子': () => { sprout.hide(0.8); bg(tween(4, t => { giant.u.uBirth.value = Math.max(0.001, t); giant.mesh.scale.setScalar(0.3 + 0.7 * t); })); setMood('light'); play('rise'); skyTo('morning', 4); }, '各類飛鳥': () => { [['dove', -6, -13], ['stork', 7, 15], ['dove', 6, 12], ['dove', -5, -11]].forEach(([kind, phone, wide], index) => later(index * 0.5, () => { birdFlight([at(phone, wide), 7, -5], [giant.p.x + (index - 1.5) * 0.9, 4 + index % 2, -4], { kind, seconds: 3.4, scale: 0.5 }); play('bird'); })); }, '高樹矮小': 'low', '枯樹發旺': () => { petals(40, at(1, 1.6), 14, ['#78b468', '#b8e08a', '#ffe8a0']); play('harp'); }, '也如此行了': () => { play('chime'); brickMark(17); } }, { endHold: 6.6 }); await close(2);
}

export const SCENES = [theGreatEagle, anotherEagle, theAnswerToTheRiddle, theTenderTwig];
