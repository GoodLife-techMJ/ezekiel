// 以西結書第八章：天地中間；牆上的窟窿；畫像的屋子；背向聖殿
import { Actor, G, bg, glint, later, onUpdate, play, setMood, tween, tweenEnv, wind } from './kit.js';
import { brickMark, visionCourt } from './ezekielstage.js';
import { CENTRE, at, fit, folk, role, thing } from './proverbstage.js';
import { stirDust, sunrise } from './psalmland.js';
import { nightRoom, shades, skyTo } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown, home } from './town.js';
import { inHands } from './land.js';
import { openGround } from './kingdom.js';
import { gloryCloud, templeCourt } from './temple.js';
import { smokeColumn } from './battle.js';

async function betweenEarthAndHeaven() {
  // 以西結坐在家裡，長老們坐在他前面。忽然，他看見一團像火的光。靈把他提起來，提到天和地的中間，飛呀飛，飛到耶路撒冷的聖殿門口
  home({ hemiI: 0.9, keyI: 0.7 }, { centre: CENTRE, table: false, family: false, mood: 'still', door: 24, lamps: [CENTRE - fit(3.2, 7), CENTRE + fit(4.6, 9)] }); const prophet = role('以西結', [0.4, 0.4], { pose: 'sit' }), elders = folk(['elder', [2, 3.2], -0.8, 'wool'], ['sage', [2.9, 4.8], -1, 'plum'], ['elder', [3.8, 6.4], -0.8, 'moss']); elders.forEach(person => person.face('sit')); await arrive(CENTRE, '走進以西結的家');
  await tell(1, 2, { '長老坐在我面前': () => { elders.forEach(person => glint(person.p.x, 1.6, 0, '#ffe0a0', 5)); play('chime'); }, '降在我身上': () => { heaven(prophet.p.x, { rest: 0.6 }).pulse(2.2); prophet.face('up'); play('light'); }, '火的形狀': () => { glint(at(1.2, 1.8), 3.4, -1, '#ff9a40', 50); play('fire'); }, '光耀的精金': () => { glint(at(1.2, 1.8), 4.4, -1, '#fff0b8', 60); play('star'); } });
  const sight = await changeScene(() => { openGround({ ...SKY.night, place: 'salem', stars: 1.6 }, { mood: 'light', hill: 1, grass: 200, flowers: 0, sun: null, trees: [] }); const flyer = role('以西結', [-0.4, -1], { pose: 'side' }); flyer.p.y = 3.6; const base = { y: 3.6 }; onUpdate(() => { flyer.p.y = base.y + Math.sin(G.time * 1.6) * 0.12; }); farTown(at(2, 4.4), -9, { scale: fit(0.5, 0.66), wings: 1, seed: 4 }); gloryCloud(flyer.p.x, { width: 5, high: 5 }).to?.(0.4, 1); wind(60, 20); const temple = new Actor('templefront', at(2, 4.4), -8.6, { y: 2.2, scale: fit(0.3, 0.4), sink: 0, shadow: false }); standBy(CENTRE); return { flyer, base, temple }; });
  await tell(3, 4, { '舉到天地中間': () => { bg(tween(4, t => { sight.base.y = 3.6 + Math.sin(t * Math.PI) * 1.2; })); play('wind'); play('rise'); }, '帶我到耶路撒冷': () => { glint(sight.temple.p.x, 4, -7, '#ffe0a0', 60); play('chime'); }, '惹動忌邪的': 'low', '以色列': () => { heaven(at(2, 4.4), { rest: 0.7, z: -7 }).pulse(2.6); play('light'); } }, { endHold: 3 }); await close();
}

async function aHoleInTheWall() {
  // 門口立著一個假神，這已經夠糟了。上帝說：你還會看見更糟的。牆上有一個小洞，以西結用手挖呀挖，洞變大了，裡面藏著一扇門
  visionCourt('dusk', { mood: 'hold', where: 'salem', wall: false, sun: null }); const wall = thing('dugwall:0', [1.6, 2.6], -2.2, { scale: fit(0.56, 0.72), y: 0.72 }), prophet = role('以西結', [-0.2, -0.4], { pose: 'side' }), image = thing('baal', [4.4, 8.4], -1.4, { scale: 0.6 }); for (const side of [-1, 1]) new Actor('courtwall', at(1.6, 2.6) + side * fit(7.4, 9.6), -2.6, { y: 0.7, scale: fit(0.6, 0.8), sink: 0, shadow: false }); await arrive(CENTRE, '走到院子的牆邊');
  await tell(5, 6, { '舉目向北觀看': () => { prophet.face('up'); play('breath'); }, '惹忌邪的偶像': () => { glint(image.p.x, 2, -1, '#ff6040', 30); play('low'); prophet.face('side'); }, '使我遠離我的聖所': 'flute', '你看見了嗎': 'chime' });
  await tell(7, 9, { '牆上有個窟窿': () => { wall.setArt('dugwall:1'); play('crack'); stirDust(wall.p.x, 16, 1.4); }, '你要挖牆': 'horn', '我一挖牆': () => { prophet.sp = 2; bg(walkTo(prophet, wall.p.x - fit(1.2, 1.4), -1.4)).then?.(() => {}); later(1, () => { prophet.face('dig'); [0, 0.5, 1].forEach(seconds => later(seconds, () => { play('dig'); stirDust(wall.p.x, 14, 1.4); })); later(1.2, () => { wall.setArt('dugwall:2'); play('crash'); }); }); }, '你進去': () => { prophet.face('side'); play('step'); } }, { endHold: 3 }); await close();
}

async function theRoomOfPictures() {
  // 裡面好黑，牆上畫滿了蛇、蜥蜴和怪怪的動物。七十個長老偷偷站在那裡，手裡拿著冒煙的香爐。他們說：上帝看不見我們。可是，上帝都看見了
  nightRoom(CENTRE, { mood: 'hold', bed: 40, lamp: at(-1.6, -3.4) - CENTRE, dim: 0.8, extras: false }); new Actor('beastmural', at(1.4, 2.4), -3.3, { y: 1.4, scale: fit(0.62, 0.86), sink: 0, shadow: false }); const seer = role('以西結', [-0.8, -1.8], { pose: 'side' }), elders = shades([['elder', at(0.8, 1), -1.4], ['elder', at(1.7, 2.6), -1.6], ['elder', at(2.6, 4.2), -1.4], ['elder', at(3.5, 5.8), -1.6], ['elder', at(4.4, 7.4), -1.4]], { colour: '#4c3c4c' }), smoke = elders.map((person, index) => { inHands(person, 'censer', { scale: 0.34 }); return smokeColumn(person.p.x + 0.4, person.p.z, { rate: 4, strength: 0, size: 0.045, colour: '#8c8088', height: 0.26, y: 1.7 + index % 2 * 0.1 }); }); elders.forEach(person => person.face('up')); await arrive(CENTRE, '走進黑黑的屋子');
  await tell(10, 11, { '爬物和可憎的走獸': () => { glint(at(1.4, 2.4), 3.6, -3, '#ffb070', 40); play('low'); }, '七十個長老': () => { elders.forEach((person, index) => later(index * 0.2, () => person.face('side', index % 2 === 1))); play('breath'); }, '煙雲的香氣': () => { smoke.forEach(plume => plume.to(1, 1.6)); play('wind'); } });
  await tell(12, 13, { '暗中': () => { tweenEnv({ hemiI: 0.3, keyI: 0.2 }, 2); play('low'); }, '看不見我們': () => { elders[2].face('side', true); play('word'); }, '已經離棄這地': 'word', '你還要看見': () => { heaven(seer.p.x, { rest: 0.4 }).pulse(2.2); seer.face('glum'); play('light'); } }, { endHold: 3 }); await close();
}

async function turnedAwayFromTheTemple() {
  // 殿門口，有婦女坐著，為外國的假神搭模斯哭。裡面的院子，更奇怪，二十五個人背對著聖殿，向著東邊拜太陽。上帝造了太陽，他們卻只拜太陽，不要上帝
  templeCourt(SKY.dawn, { stage: 4, centre: CENTRE, pillars: true, mood: 'grief' }); const women = folk(['woman', [0.6, 1], -0.6, 'plum'], ['widow', [1.6, 2.6], -0.8, 'dim'], ['maid', [2.6, 4.2], -0.6, 'teal']); women.forEach(person => person.face('sit')); const seer = role('以西結', [-1, -2.4], { pose: 'side' }); await arrive(CENTRE, '走到聖殿的院子');
  await tell(14, 15, { '搭模斯哭泣': () => { women.forEach((person, index) => later(index * 0.3, () => weep(person, 4))); play('flute'); }, '你看見了嗎': () => { seer.face('up'); play('breath'); }, '更可憎的事': 'low' });
  await tell(16, 18, { '二十五個人': () => { women.forEach(person => person.leave(0.8)); }, '面向東方': () => { sunrise(3.4, { across: 0.3, high: 0.14 }); const crowd = shades(Array.from({ length: fit(4, 7) }, (_, index) => ['man', at(1 + index * 1, 1 + index * 1.3), -0.7 - index % 2 * 0.3]), { colour: '#5c4850' }); crowd.forEach(person => person.face('pray')); play('low'); }, '還算為小嗎': 'drum', '手拿枝條': () => { thing('branch', [1.4, 1.6], -0.3, { scale: 0.3, y: 2 }); play('creak'); }, '大聲呼求': () => { skyTo('storm', 3); play('thunder'); }, '我還是不聽': () => { setMood('silent'); seer.face('bow'); play('breath'); brickMark(8, { y: 0.8 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [betweenEarthAndHeaven, aHoleInTheWall, theRoomOfPictures, turnedAwayFromTheTemple];
