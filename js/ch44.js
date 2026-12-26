// 以西結書第四十四章：關閉的門；留心聽；看守殿的人；細麻衣；我是產業
import { Actor, bg, glint, glow, later, petals, play, setMood, tally } from './kit.js';
import { brickMark, measurer, visionCourt, visionGate } from './ezekielstage.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, role, thing, words } from './proverbstage.js';
import { shades } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home } from './town.js';
import { inHands } from './land.js';
import { quake } from './battle.js';

async function theGateThatStaysShut() {
  // 東邊的大門關起來了，誰都不可以從這裡走，因為上帝已經從這個門進來了。只有王，可以坐在門裡面吃餅。以西結繞到北門去，看見殿裡充滿了光，就趴在地上
  visionCourt('dusk', { mood: 'silent', where: 'moriah', sun: null }); const gate = visionGate([1.8, 3], { z: -4.8, scale: fit(0.54, 0.72), y: 0.72 }), guide = measurer([0.4, 0.4]), prophet = role('年長的以西結', [-0.8, -2], { pose: 'side' }), prince = folk(['prince', [3.2, 5.8], -1.4, 'purple'])[0]; prince.a.u.uBirth.value = 0.001; void guide; await arrive(CENTRE, '走到關起來的大門前面');
  await tell(1, 3, { '那門關閉了': () => { glint(gate.p.x, 3, -4.2, '#c89858', 30); play('thud'); }, '誰也不可由其中進入': () => { prophet.face('up'); play('low'); }, '已經由其中進入': () => { heaven(gate.p.x, { rest: 0.3, z: -4.6 }).pulse(1.2); play('light'); }, '坐在其內': () => { bg(prince.a.birth(0.8)); prince.face('sit'); inHands(prince, 'bread', { scale: 0.22 }); play('chime'); } });
  const court = await changeScene(() => { visionCourt('night', { mood: 'light', where: 'salem', sun: null }); const temple = new Actor('newtemple:1', at(2, 3.4), -5.2, { y: 0.72, scale: fit(0.56, 0.74), sink: 0, shadow: false }), seer = role('年長的以西結', [0, -0.2], { pose: 'side' }); glow(at(2, 3.4), 3.4, -3, () => 0.9, { c: '#ffe8b0', dist: 16, k: 11 }); standBy(CENTRE); return { temple, seer }; });
  await tell(4, 4, { '榮光充滿': () => { glint(court.temple.p.x, 4, -4.4, '#fff0c0', 70); play('light'); play('horn'); }, '俯伏在地': () => { court.seer.face('bow'); play('breath'); } }, { endHold: 3.2 }); await close();
}

async function listenWithCare() {
  // 上帝說：你要用眼睛仔細看，用耳朵仔細聽，好好放在心裡。以前，大家讓不認識上帝的人隨便跑進聖殿，還叫別人來替自己看守。上帝說：夠了吧！
  visionCourt('morning', { mood: 'hold', where: 'moriah', sun: [0.12, 0.2] }); const gate = visionGate([4, 7.4], { z: -5, scale: fit(0.4, 0.52), open: 1, y: 0.72 }), prophet = role('年長的以西結', [0.2, 0.2], { pose: 'side' }), strangers = shades([['stranger', at(2, 3.2), -1], ['raider', at(2.9, 4.8), -1.2], ['stranger', at(3.8, 6.4), -1]], { colour: '#5c5058' }); await arrive(CENTRE, '走到以西結旁邊');
  await tell(5, 6, { '用眼看': () => { glint(prophet.p.x, 2.2, 0.2, '#ffffff', 16); play('star'); }, '用耳聽': 'chime', '一切出入之處': () => { glint(gate.p.x, 3, -4.4, '#ffe08a', 30); play('creak'); }, '當夠了吧': () => { play('thunder'); quake(0.16, 1); prophet.face('up'); } });
  await tell(7, 9, { '領進我的聖地': () => { strangers.forEach(person => person.face('side', true)); play('step'); }, '派別人在聖地': 'low', '都不可入我的聖地': () => { strangers.forEach((person, index) => { person.sp = 1.4; bg(walkTo(person, at(6 + index, 12 + index), person.p.z)); later(2.4, () => person.leave(1)); }); play('drum'); setMood('still'); } }, { endHold: 3 }); await close();
}

async function thoseWhoGuardTheHouse() {
  // 有一些利未人，以前跑去幫大家拜假神，所以不能再做祭司，只能看門、做雜事。撒督的子孫不一樣，大家都走開的時候，他們還守在上帝旁邊。上帝說：他們可以到我跟前來
  visionCourt('deepnight', { mood: 'night', where: 'salem', sun: null }); const gate = visionGate([3.8, 7], { z: -5, scale: fit(0.44, 0.58), open: 0, y: 0.72 }), keepers = folk(['levite', [2.8, 4.8], -1.6, 'moss'], ['levite', [4.8, 9], -1.6, 'ochre']), zadok = folk(['priest', [0.4, 0.4], -0.8, 'linen'], ['priestb', [1.3, 1.9], -1, 'linen']); void gate; lampOn([1.9, 3], -2, { lit: true, scale: 0.7 }); zadok.forEach(person => person.face('up')); keepers.forEach(person => person.face('down')); await arrive(CENTRE, '走到夜裡點著燈的地方');
  await tell(10, 12, { '走迷離開我': () => { keepers.forEach(person => person.face('glum')); play('flute'); }, '照管殿門': () => { keepers[0].face('side'); play('creak'); }, '罪孽的絆腳石': 'thud' });
  await tell(13, 14, { '擔當自己的羞辱': 'low', '看守殿宇': () => { keepers.forEach(person => person.face('side', false)); play('step'); } });
  await tell(15, 16, { '仍看守我的聖所': () => { zadok.forEach(person => heart(person, { power: 1 }).beat()); play('heart'); }, '他們必親近我': () => { heaven(at(0.9, 1.2), { rest: 0.5 }).pulse(1.8); setMood('light'); play('light'); }, '就近我的桌前': () => { zadok.forEach(person => person.face('pray')); play('harp'); } }, { endHold: 3 }); await close();
}

async function clothesOfLinen() {
  // 祭司工作的時候，要穿涼涼的細麻衣，戴細麻布的頭巾，才不會流汗。他們還要當老師，教大家分辨什麼是聖潔的、什麼是乾淨的。要是有人吵架，也要公平地幫忙
  home({ hemiI: 1.1, keyI: 0.9 }, { centre: CENTRE, table: false, family: false, day: true, mood: 'still', door: 24, lamps: [] }); const priest = folk(['priest', [0.8, 1.2], -0.7, 'moss'])[0], robe = thing('linenrobes', [1.8, 2.8], -1, { scale: 0.5, y: 0.9 }), pupils = folk(['mother', [3, 5], -0.7, 'rose'], ['boy', [3.8, 6.4], -0.6, 'sun'], ['elder', [4.6, 7.8], -0.9, 'wool']), guide = measurer([-0.8, -2.2]); void guide; pupils.forEach(person => person.face('side', true)); await arrive(CENTRE, '走進放衣服的屋子');
  await tell(17, 19, { '必穿細麻衣': () => { priest.wear('linen'); robe.hide(0.6); glint(priest.p.x, 1.6, 0, '#ffffff', 20); play('pop'); }, '細麻布裹頭巾': 'chime', '穿上別的衣服': 'step' });
  await tell(20, 22, { '只可剪髮': 'clang', '不可喝酒': 'low', '以色列後裔中': 'chime' });
  await tell(23, 27, { '知道聖俗的分別': () => { priest.face('side'); words(priest, pupils[1], 'good', { count: 24 }); pupils.forEach(person => person.face('up')); play('word'); }, '有爭訟的事': () => { thing('silverscale', [2, 3.2], -1, { scale: 0.44 }); play('clang'); }, '安息日為聖日': () => { setMood('rest'); play('harp'); }, '再計算七日': () => tally('第', 1, 7, '日', 2.6) }, { endHold: 3 }); await close();
}

async function iAmTheirInheritance() {
  // 別的人都分到土地，祭司沒有。因為上帝說：我，就是他們的產業！大家把第一批成熟的麥子磨成麵，送來給祭司，福氣就進到每一家裡
  land('gold', 'fields', 'strings', { hill: 1, grass: 720, flowers: 0.5, trees: ['olive', 'fig'] }); const priest = folk(['priest', [1.4, 2.2], -0.7, 'linen'])[0], givers = folk(['father', [2.8, 4.6], -0.7, 'ochre'], ['mother', [3.6, 6], -0.8, 'rose'], ['girl', [4.3, 7.2], -0.6, 'sun']); priest.face('down'); givers.forEach((person, index) => { person.face('side', true); inHands(person, ['sheaf', 'kneadingbowl', 'cluster'][index], { scale: [0.34, 0.26, 0.28][index] }); }); [0, 1, 2, 3].forEach(index => thing('sheaf', [-2.4 + index * 0.9, -6 + index * 1.6], -1.8, { scale: 0.44 })); await arrive(CENTRE, '走到金黃色的田邊');
  await tell(28, 29, { '我是他們的產業': () => { heaven(priest.p.x, { rest: 0.4 }).pulse(1.2); priest.face('up'); heart(priest, { power: 1.2 }).beat(); play('heart'); play('light'); }, '我是他們的基業': 'harp', '都要歸他們': 'chime' });
  await tell(30, 31, { '初熟之物': () => { givers.forEach(person => { person.sp = 1; bg(walkTo(person, person.p.x - fit(0.6, 1.2), person.p.z, true)); }); play('step'); }, '福氣就必臨到': () => { petals(44, at(2.2, 3.4), 14, ['#ffe08a', '#ffffff', '#e8c878']); setMood('light'); play('harp'); }, '祭司都不可吃': () => { play('chime'); brickMark(44); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [theGateThatStaysShut, listenWithCare, thoseWhoGuardTheHouse, clothesOfLinen, iAmTheirInheritance];
