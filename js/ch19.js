// 以西結書第十九章：小獅子；關進籠子；枯了的枝幹
import { Beast, bg, fire, glint, later, petals, play, setMood, tween, wind } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { CENTRE, at, fit, land, role, thing } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { farTown } from './town.js';
import { inHands } from './land.js';
import { riverside } from './citadel.js';
import { quake } from './battle.js';

async function theLionCub() {
  // 這一章是一首哀歌，唱給以色列的王聽。有一隻母獅子，在草原上養大一隻小獅子。小獅子長大了，學會抓東西吃，連人都傷害。大家就挖了一個坑，把牠抓走，用鉤子拉到埃及去
  land('harvest', 'steppe', 'land', { hill: 0.7, grass: 820, flowers: 0.1, trees: ['acacia', 'acacia'] }); const mother = new Beast('lion', at(1.2, 1.8), -1, { s: 1, flip: true }), cub = new Beast('lion', at(2.4, 3.8), -0.5, { s: 0.5 }), singer = role('以西結', [-0.8, -2], { pose: 'side' }); void mother; inHands(singer, 'lyre', { scale: 0.34 }); await arrive(CENTRE, '走進高高的草叢');
  await tell(1, 2, { '作起哀歌': () => { singer.face('harp'); play('harp'); }, '母獅子': () => { play('roar'); glint(at(1.2, 1.8), 1.8, 0, '#ffe08a', 12); }, '養育小獅子': () => { play('heart'); } });
  await tell(3, 4, { '成了少壯獅子': () => { bg(tween(2, t => { cub.a.mesh.scale.setScalar(1 + t * 0.9); })); play('roar'); }, '抓食而吃人': () => { cub.sp = 3; bg(cub.go(at(3.4, 6), -0.8)); play('low'); setMood('hold'); }, '坑中': () => { thing('pit', [3.4, 6], -0.3, { scale: 0.7 }); play('crash'); stirDust(at(3.4, 6), 24, 2.4); }, '拉到埃及地去': () => { bg(tween(1.6, t => { cub.a.u.uBirth.value = Math.max(0.001, 1 - t); })); play('clang'); singer.face('glum'); } }, { endHold: 3 }); await close();
}

async function putInACage() {
  // 母獅子等呀等，等不到牠回來，就再養大另一隻。這一隻更兇，吼一聲，整個城都嚇跑了。各國的人一起來，用網子網住牠，關進籠子，送去巴比倫。山上再也聽不到牠的吼聲
  land('ember', 'ridge', 'hold', { hill: 1.6, grass: 360, flowers: 0, trees: ['oak', 'pine'] }); const second = new Beast('lion', at(1.2, 1.8), -0.8, { s: 0.95 }), hunters = shades([['soldier', at(5.2, 10), -0.8], ['soldier', at(6, 11.4), -1], ['soldier', at(6.8, 12.8), -0.8]]), town = farTown(at(3.4, 7), -11, { scale: fit(0.36, 0.46), wings: 0, seed: 9 }), cage = thing('lioncage:0', [1.2, 1.8], -0.6, { scale: fit(0.5, 0.6), y: 7, hidden: true }); void town; await arrive(CENTRE, '走到山腳邊');
  await tell(5, 7, { '失了指望': 'flute', '走來走去': () => { second.sp = 1.6; bg(second.go(at(2.6, 4.4), -0.8)); later(3, () => bg(second.go(at(1.2, 1.8), -0.8))); play('step'); }, '咆哮的聲音': () => { play('roar'); quake(0.2, 1.4); wind(50, 16); } });
  await tell(8, 9, { '四圍邦國': () => { hunters.forEach(person => { person.sp = 1.6; bg(walkTo(person, person.p.x - fit(2, 4), person.p.z, true)); }); play('drum'); }, '將網撒在牠身上': () => { const net = thing('huntnet:0', [1.2, 1.8], -0.5, { scale: 0.42, y: 5, hidden: true }); net.show(0.3, 'wind'); net.to(net.p.x, 0.9, 0.8); later(4, () => net.hide(0.6)); }, '將牠放在籠中': () => { second.a.mesh.visible = false; cage.setArt('lioncage:1'); cage.show(0.4, 'clang'); cage.to(cage.p.x, 0.75, 0.9); later(0.9, () => { play('crash'); stirDust(cage.p.x, 24, 3); }); }, '不再聽見': () => { setMood('silent'); play('breath'); skyTo('night', 3); } }, { endHold: 3 }); await close();
}

async function theWitheredBranch() {
  // 以前，有一棵葡萄樹長在水邊，枝子又粗又高，可以拿來做國王的手杖。後來，它被拔起來，丟在曠野，沒有水，乾掉了，火又從自己身上燒起來。沒有枝子可以做手杖了
  riverside({ ...SKY.gold, place: 'pasture' }, { mood: 'strings', wide: 7, near: 2.4, place: 'pasture', reeds: 4, grass: 620 }); const vine = thing('greatvine:2', [1.6, 2.6], -1.2, { scale: fit(0.5, 0.7) }), sceptre = thing('scepter', [1.6, 2.6], -0.8, { scale: 0.6, y: fit(3.4, 4), hidden: true, glow: 0.5 }); await arrive(CENTRE, '走到水邊的葡萄樹');
  await tell(10, 11, { '栽於水旁': 'splash', '多結果子': () => { petals(24, vine.p.x, 6, ['#7c3c94', '#a060b8', '#78b468']); play('pop'); }, '可作掌權者的杖': () => sceptre.show(0.8, 'chime') });
  const waste = await changeScene(() => { land('dust', 'negev', 'grief', { hill: 1.1, grass: 20, flowers: 0, trees: [] }); const dry = thing('drybush', [1.4, 2.2], -0.8, { scale: 1.1 }), singer = role('以西結', [-0.6, -1.6], { pose: 'glum' }); standBy(CENTRE); return { dry, singer }; });
  await tell(12, 14, { '被拔出摔在地上': () => { play('crash'); stirDust(waste.dry.p.x, 30, 3); wind(80, 22); }, '曠野乾旱': 'wind', '火也從它枝幹中發出': () => { [-0.5, 0.3].forEach(dx => fire(waste.dry.p.x + dx, -0.6, 0.8, 0.9, 0.9)); play('fire'); skyTo('ember', 3); }, '以致沒有堅固的枝幹': 'crackle', '這是哀歌': () => { inHands(waste.singer, 'lyre', { scale: 0.34 }); waste.singer.face('harp'); play('harp'); brickMark(19); } }, { endHold: 6.6 }); await close(2);
}

export const SCENES = [theLionCub, putInACage, theWitheredBranch];
