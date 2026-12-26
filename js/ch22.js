// 以西結書第二十二章：流血的城；欺負人的手；爐中的渣滓；沒有雨的地；站在破口
import { Actor, fire, glint, glow, later, play, setMood, tweenEnv, wind } from './kit.js';
import { bareTrees, brickMark, wallOn } from './ezekielstage.js';
import { ache } from './lamentationsstage.js';
import { prowler } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, land, market, pay, role, sparks, thing } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { crackInGround } from './psalmstage.js';
import { weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { insideTheCave } from './wild.js';
import { davidsGate } from './citadel.js';
import { farLights, quake } from './battle.js';

async function theCityUnderAStorm() {
  // 天空黑壓壓的，壓在城上面。上帝很難過地說：這座城裡，好多人被傷害了。遠遠近近的人聽見這件事，都在搖頭
  davidsGate({ ...SKY.storm }, { mood: 'hold', centre: CENTRE + fit(4, 9) }); const seer = role('以西結', [0, -0.4], { pose: 'side' }), far = shades([['man', at(-4.6, -9), -3.4], ['woman', at(-3.8, -7.6), -3.6]]); await arrive(CENTRE, '走到烏雲底下的城');
  await tell(1, 5, { '要審問審問': () => { seer.face('up'); play('horn'); }, '陷害自己': () => { play('thunder'); quake(0.14, 1); }, '報應之年來到': () => { wind(60, 20); play('wind'); }, '列邦的譏誚': () => { far.forEach(person => person.face('side')); play('word'); }, '多亂的城': () => { seer.face('glum'); ache(seer); play('heart'); } }, { endHold: 3 }); await close();
}

async function handsThatHurt() {
  // 有錢有勢的人欺負外地來的人，欺負沒有爸爸的孩子和寡婦。賣東西的偷偷動了秤。上帝說：你們竟然忘了我。這些事，我一件一件都看見了
  market('bronze', 'salem', 'hold', { stalls: [0, 2], clear: 0 }); const rich = folk(['wealthy', [1.4, 2.2], -0.7, 'purple'], ['prince', [2.4, 3.8], -0.9, 'crimson']), poor = folk(['widow', [0.2, 0.2], -0.6, 'dim'], ['orphan', [3.5, 5.8], -0.6, 'sack']), scale = thing('silverscale', [4.4, 7.8], -0.8, { scale: 0.44 }); rich[0].face('side', true); rich[1].face('side'); poor.forEach((person, index) => person.face('glum', index === 1)); await arrive(CENTRE, '走進城裡的市場');
  await tell(6, 9, { '各逞其能': () => { rich.forEach(person => person.face('up')); play('drum'); }, '虧負孤兒寡婦': () => { pay(poor[0], rich[0], 4); poor[0].face('bow'); play('low'); }, '干犯了我的安息日': 'breath', '讒謗人': 'word' });
  await tell(10, 12, { '受賄賂的': () => { pay(rich[1], rich[0], 4); }, '向借錢的弟兄取利': () => { scale.tip(0.12, 0.6); play('clang'); }, '竟忘了我': () => { setMood('silent'); heaven(at(1.8, 2.8), { rest: 0.4 }).pulse(1.6); play('heart'); } });
  await tell(13, 16, { '拍掌歎息': () => { [0, 0.4].forEach(seconds => later(seconds, () => play('step'))); rich.forEach(person => person.face('down')); }, '你的心還能忍受嗎': 'drum', '分散在列國': () => { wind(80, 22); play('wind'); }, '你就知道我是耶和華': () => { poor.forEach(person => person.face('up')); play('chime'); } }, { endHold: 3 }); await close();
}

async function drossInTheFurnace() {
  // 銀子要變漂亮，要先放進好熱的爐子裡，把髒東西燒掉。可是爐子裡撈起來的，全都是銅、錫、鐵、鉛的渣渣，沒有一點銀子
  insideTheCave({ mouth: -3, mood: 'war', warm: at(2, 3.2), light: 1.5 }); const smelter = folk(['mason', [0.6, 0.8], -0.8, 'clay'])[0], furnace = thing('furnace', [2, 3.2], -1.8, { scale: 0.9 }), scraps = Array.from({ length: 5 }, (_, index) => thing(index % 2 ? 'rubble' : 'ingots', [3.4 + index * 0.5, 5.2 + index * 0.9], -0.7 + index % 2 * 0.2, { scale: 0.26 })); fire(at(2, 3.2), -1.5, 1, 1.1, 1); glow(at(2, 3.2), 2, -0.4, () => 1, { c: '#ff8a40', dist: 12, k: 22 }); smelter.face('side'); await arrive(CENTRE, '走到爐子旁邊');
  await tell(17, 19, { '看為渣滓': () => { smelter.face('glum'); play('low'); }, '銅、錫、鐵、鉛': () => { scraps.forEach((piece, index) => later(index * 0.3, () => { glint(piece.p.x, 1.4, 0, '#c8c0b0', 12); play('clang'); })); }, '我必聚集你們': () => { scraps.forEach((piece, index) => later(index * 0.2, () => piece.to(furnace.p.x + (index - 2) * 0.12, 1.4, 1))); } });
  await tell(20, 22, { '吹火鎔化': () => { scraps.forEach(piece => piece.hide(0.6)); play('fire'); play('wind'); glint(furnace.p.x, 2, -1, '#ffb040', 90); }, '把我烈怒的火': () => { quake(0.16, 1.2); play('roar'); sparks().burst(40, (index, random) => ({ x: furnace.p.x, y: 2, z: -1.2, vx: (random() - 0.5) * 3, vy: 1.6 + random() * 3, g: 3, life: 1.4, size: 0.06, color: ['#ffe08a', '#ff9030'][index % 2], bright: 1.6 })); }, '銀子怎樣鎔化': 'crackle', '你們就知道我': () => { tweenEnv({ hemiI: 0.5, keyI: 0.3 }, 3); setMood('silent'); } }, { endHold: 3 }); await close();
}

async function aLandWithoutRain() {
  // 這塊地好久沒有下雨，裂成一片一片。先知像獅子一樣搶東西，首領像豺狼一樣傷人，祭司也不教人分對錯。還有人用白灰塗牆，說：沒事，沒事
  land('scorch', 'drycanaan', 'grief', { hill: 0.7, grass: 10, flowers: 0, trees: [] }); bareTrees([-4.2, -10], [5, 12.4]); crackInGround(at(0.6, 0.8), 0.3); crackInGround(at(3.4, 6), -0.4, { scale: fit(0.5, 0.7) }); const widow = folk(['widow', [0.8, 1.2], -0.8, 'dim'], ['orphan', [1.6, 2.4], -0.6, 'sack']), wall = thing('whitewall:0', [4.2, 7.6], -3, { scale: fit(0.34, 0.44) }); widow.forEach(person => person.face('sit')); await arrive(CENTRE, '走進裂開的地');
  await tell(23, 26, { '也沒有雨': () => { play('wind'); stirDust(at(1, 1.6), 30, 10); }, '咆哮的獅子': () => { prowler('lion', [6.4, 13], [-6, -13], { z: -3.4, seconds: 7 }); }, '多有寡婦': () => { weep(widow[0], 5); play('flute'); }, '不分別聖的': 'low', '又遮眼不顧': 'breath' });
  await tell(27, 29, { '彷彿豺狼': () => { prowler('wolf', [-6, -13], [7, 14], { z: -3, seconds: 6 }); }, '未泡透的灰抹牆': () => { glint(wall.p.x, 2, -2.6, '#ffffff', 26); wall.setArt('whitewall:1'); play('crack'); }, '其實耶和華沒有說': 'thunder', '虧負困苦窮乏的': () => { widow.forEach(person => person.face('pray')); play('heart'); } }, { endHold: 3 }); await close();
}

async function standInTheGap() {
  // 城牆破了一個大洞。上帝找呀找，想找到一個人，肯站在破洞那裡，替大家擋住、替大家禱告。風呼呼地吹，等了好久好久，那裡還是空空的
  openGround({ ...SKY.night, place: 'salem', stars: 1.2 }, { mood: 'silent', hill: 1.1, grass: 160, flowers: 0, sun: null, trees: [] }); const gap = new Actor('rubblewall', at(1.4, 2.2), -2.6, { scale: fit(0.8, 1), sink: 0.04, shadow: false }); wallOn(gap.p.x, -2.8, { gap: fit(2.4, 3) }); const light = heaven(at(1.4, 2.2), { rest: 0.3, width: 1.1 }), seer = role('以西結', [-0.9, -2.4], { pose: 'side' }); await arrive(CENTRE, '走到城牆的破洞前面');
  await tell(30, 31, { '尋找一人': () => { light.pulse(1.8); play('light'); farLights(6); }, '站在破口防堵': () => { glint(gap.p.x, 1.4, -2, '#ffe8b0', 40); play('horn'); }, '找不著一個': () => { play('wind'); wind(50, 14); seer.face('glum'); weep(seer, 6); }, '用烈怒的火': () => { play('low'); skyTo('ember', 5); }, '這是主耶和華說的': () => { play('flute'); brickMark(22); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [theCityUnderAStorm, handsThatHurt, drossInTheFurnace, aLandWithoutRain, standInTheGap];
