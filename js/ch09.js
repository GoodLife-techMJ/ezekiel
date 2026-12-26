// 以西結書第九章：墨盒子；額上的記號；俯伏在地
import { Actor, bg, fade, glint, later, play, setMood } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { ache } from './lamentationsstage.js';
import { CENTRE, at, fit, folk, heart, role, thing } from './proverbstage.js';
import { moonByNight } from './psalmland.js';
import { shades } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { inHands, onHead } from './land.js';
import { templeCourt } from './temple.js';
import { quake } from './battle.js';

async function theManWithTheInkCase() {
  // 六個人從北門走進來，手裡拿著兵器。可是中間有一個人不一樣，他穿著白白的細麻衣，腰上掛著一個墨盒子，要去寫字、畫記號。上帝的光從基路伯那裡升起來，停在門檻上
  templeCourt(SKY.ember, { stage: 4, centre: CENTRE, pillars: true, mood: 'hold' }); thing('bronzealtar', [3, 5.4], -2.2, { scale: 0.62 }); const six = shades(Array.from({ length: 6 }, (_, index) => ['soldier', at(5 + index * 0.9, 10 + index * 1.4), -1.4 - index % 2 * 0.4])), scribe = role('穿細麻衣的人', [4.6, 9], { pose: 'side', left: true, z: -0.8, hidden: true }), seer = role('以西結', [-0.8, -2], { pose: 'side' }); inHands(scribe, 'inkcase', { scale: 0.34, dx: 0.3, dy: 0.42 }); await arrive(CENTRE, '走到銅祭壇旁邊');
  await tell(1, 2, { '大聲喊叫': () => { play('thunder'); quake(0.18, 1); seer.face('up'); }, '忽然有六個人': () => { six.forEach((person, index) => { person.sp = 1.6; bg(walkTo(person, person.p.x - fit(2.2, 4.4), person.p.z, true)); }); play('drum'); seer.face('side'); }, '身穿細麻衣': () => { scribe.appear(1); scribe.sp = 1.6; bg(walkTo(scribe, at(1.8, 2.8), -0.6, true)); play('chime'); }, '銅祭壇旁': () => { scribe.named(2.4); glint(scribe.p.x, 1.6, 0, '#ffffff', 16); } });
  await tell(3, 4, { '升到殿的門檻': () => { const light = heaven(at(1.2, 1.4), { rest: 0.9, z: -4 }); light.pulse(2.4); play('light'); setMood('light'); }, '召來': () => { scribe.face('up'); play('horn'); }, '歎息哀哭的人': () => { setMood('grief'); play('flute'); heart(scribe, { power: 1 }).beat(); }, '畫記號在額上': () => { onHead(scribe, 'tavmark', { scale: 0.5, dy: 2.1 }); play('star'); glint(scribe.p.x, 2.6, 0, '#ffe08a', 30); } }, { endHold: 3 }); await close();
}

async function aMarkOnTheForehead() {
  // 這一段很難過，所以我們只看那個穿白衣服的人。他走過一條又一條街，看見有人在為壞事難過、在哭，就輕輕地在他額頭上畫一個記號。有記號的人，誰都不可以碰他
  const street = village({ ...SKY.night, place: 'salem', stars: 0.6 }, { start: CENTRE - 14, well: null, mood: 'grief', spacing: 6 }); void street; const mourners = folk(['mother', [0.8, 1.2], -0.8, 'dim'], ['elder', [2.2, 3.8], -0.9, 'wool'], ['boy', [3.4, 6.2], -0.8, 'clay']), scribe = role('穿細麻衣的人', [-0.6, -1.4], { pose: 'side', z: -0.6 }); inHands(scribe, 'inkcase', { scale: 0.34, dy: 0.42 }); mourners.forEach(person => person.face('sit')); mourners.forEach((person, index) => later(1 + index, () => weep(person, 16))); const mark = person => { onHead(person, 'tavmark', { scale: 0.44, dy: 1.9 }); person.face('up'); glint(person.p.x, 2.2, 0.2, '#ffe08a', 26); heart(person, { power: 0.8 }).beat(); play('star'); }, visit = (index, shift = 0.8) => { scribe.sp = 1.6; bg(walkTo(scribe, mourners[index].p.x - shift, -0.4)); later(1.5, () => mark(mourners[index])); play('step'); }; await arrive(CENTRE, '走進夜裡的街上');
  await tell(5, 7, { '要跟隨他走遍全城': () => { visit(0); play('low'); }, '年老的、年少的': () => { visit(1); play('flute'); }, '凡有記號的人': () => { visit(2); }, '不要挨近他': () => { mourners.forEach(person => glint(person.p.x, 2, 0.2, '#ffe8a8', 12)); play('light'); play('chime'); }, '他們就出去': () => { fade(0.45, 2); setMood('silent'); play('low'); } }, { endHold: 3 }); await close();
}

async function faceDownOnTheGround() {
  // 院子裡只剩下以西結一個人。他趴在地上哭著說：主啊，你要把剩下的人都除去嗎？過了好久，穿細麻衣的人回來了，說：你吩咐的，我做完了
  templeCourt(SKY.night, { stage: 4, centre: CENTRE + 30, pillars: false, mood: 'grief', fireOn: false }); for (let i = -1; i < 3; i++) new Actor('courtwall', at(0) + i * fit(8, 10), -4.4, { y: 0.7, scale: fit(0.66, 0.84), sink: 0, shadow: false }); const seer = role('以西結', [0.4, 0.4], { pose: 'side' }), scribe = role('穿細麻衣的人', [4.6, 9], { pose: 'side', left: true, z: -0.7, hidden: true }); moonByNight(0.2, 0.3); await arrive(CENTRE, '走到只剩一個人的院子');
  await tell(8, 10, { '我就俯伏在地': () => { seer.face('bow'); play('breath'); }, '主耶和華啊': () => { ache(seer); weep(seer, 7); play('heart'); }, '罪孽極其重大': () => { play('thunder'); heaven(seer.p.x, { rest: 0.3 }).pulse(1.8); }, '他看不見我們': 'low', '報應在他們頭上': 'drum' });
  await tell(11, 11, { '那穿細麻衣': () => { scribe.appear(1); scribe.sp = 1.8; bg(walkTo(scribe, at(2.2, 3.4), -0.6, true)); play('step'); }, '我已經照你所吩咐的行了': () => { onHead(scribe, 'tavmark', { scale: 0.44, dy: 2.1 }); seer.face('up'); play('star'); brickMark(9, { y: 0.8 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [theManWithTheInkCase, aMarkOnTheForehead, faceDownOnTheGround];
