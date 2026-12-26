// 以西結書第三十八章：北方的歌革；安靜的鄉村；末後的日子；大震動
import { Actor, Beast, bg, later, lerp, onUpdate, petals, play, setMood, tween, tweenEnv, wind } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { northRiders } from './jeremiahstage.js';
import { wander } from './isaiahlands.js';
import { CENTRE, at, fit, folk, land, role, thing } from './proverbstage.js';
import { breathe, stirDust } from './psalmland.js';
import { birdFlight, shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { openGround, rainfall } from './kingdom.js';
import { quake } from './battle.js';

async function gogFromTheNorth() {
  // 在很北、很北的地方，有一個叫歌革的王，召集了好多國家的軍隊，拿著大盾牌、小盾牌，騎著馬。他們像暴風、像黑雲一樣，準備要出發
  openGround({ ...SKY.storm, place: 'aram' }, { mood: 'war', hill: 1.6, grass: 120, flowers: 0, sun: null, trees: [[at(-4.8, -12), -6.4, 'pine']] }); const gog = shades([['prince', at(1.4, 2.2), -0.8]], { colour: '#2c2438' })[0]; gog.a.mesh.scale.setScalar(1.24); const first = northRiders(fit(4, 8), { spot: [3, 5], z: -4.4 }), second = northRiders(fit(4, 9), { spot: [1, 1], z: -7.4, gap: fit(1.5, 2) }), cloud = new Actor('whirlcloud:0', at(2.4, 4), -9, { y: fit(6, 4.6), scale: fit(0.8, 1.2), sink: 0, shadow: false }); void second; breathe(cloud, 0.12, 0.6); gog.face('down'); await arrive(CENTRE, '走到北方的平原');
  await tell(1, 4, { '瑪各地的歌革': () => { gog.face('side', true); play('drum'); }, '鉤子鉤住': 'clang', '成了大隊': () => { first.ride?.(fit(-1, -2), 4); quake(0.16, 1.8); play('rumble'); } });
  await tell(5, 7, { '波斯人': 'horn', '頭上戴盔': 'clang', '作他們的大帥': () => { gog.face('up'); play('drum'); } });
  await tell(8, 9, { '安然居住': 'flute', '如暴風上來': () => { wind(120, 28); play('wind'); play('thunder'); }, '如密雲遮蓋地面': () => { cloud.p.y -= 0; bg(tween(4, t => { cloud.mesh.scale.setScalar(1 + t * 0.6); })); tweenEnv({ hemiI: 0.4, keyI: 0.26 }, 4); } }, { endHold: 3 }); await close();
}

async function theQuietVillage() {
  // 有一個小村子，沒有城牆，沒有大門，也沒有門閂。羊在草地上，小孩在跑，大家安安心心的。歌革遠遠看見了，心裡想：這麼好搶！我去把他們的東西都拿走
  village({ ...SKY.gold, place: 'goodland' }, { start: CENTRE - 14, well: 12, mood: 'rest', spacing: 6.4 }); const kids = folk(['boy', [0.4, 0.6], -0.5, 'sun'], ['girl', [1.6, 2.6], -0.6, 'rose']), adults = folk(['mother', [2.8, 4.6], -0.8, 'teal'], ['elder', [3.8, 6.4], -0.9, 'wool']), sheep = [[-0.8, -2, -1], [4.8, 8.4, -0.6]].map(([phone, wide, z]) => new Beast('sheep', at(phone, wide), z, { s: 0.64 })); wander(sheep, { reach: 0.6 }); adults.forEach(person => person.face('side', true)); let hop = 0; onUpdate(dt => { hop += dt; kids.forEach((person, index) => { if (!person.scared) person.p.x += Math.sin(hop * 1.6 + index * 2) * dt * 1.2; }); }); await arrive(CENTRE, '走進安靜的村子');
  await tell(10, 11, { '圖謀惡計': 'low', '無城牆的鄉村': () => { play('harp'); play('sheep'); }, '無門、無閂': 'chime' });
  await tell(12, 13, { '搶財為擄物': () => { northRiders(fit(3, 6), { spot: [3, 7], z: -11, scale: fit(0.34, 0.42) }); play('drum'); }, '示巴人、底但人': 'word', '奪取金銀': () => { kids.forEach(person => { person.scared = true; person.face('side'); }); adults.forEach(person => person.face('up')); setMood('hold'); skyTo('dusk', 3); play('low'); } }, { endHold: 3 }); await close();
}

async function inTheLastDays() {
  // 黑雲從北邊一直蓋過來，馬蹄聲咚咚咚。可是，上帝早就知道了。他說：很久以前，我就叫先知說過這件事。你來，是我讓你來的，好叫大家認識我
  land('mist', 'gilead', 'hold', { hill: 1.7, grass: 420, flowers: 0.1, trees: ['oak'] }); const cloud = new Actor('whirlcloud:0', at(7, 15), -7, { y: fit(5.4, 4), scale: fit(0.7, 1), sink: 0, shadow: false }), prophet = role('以西結', [0, -0.4], { pose: 'side' }), scroll = thing('openscroll', [1.4, 2.4], -0.8, { scale: fit(0.26, 0.32), y: 2.4, hidden: true, glow: 0.3 }), riders = northRiders(fit(4, 7), { spot: [6, 13], z: -5.4 }); await arrive(CENTRE, '走到高高的山坡上');
  await tell(14, 16, { '豈不知道嗎': () => { prophet.face('up'); play('horn'); }, '都騎著馬': () => { riders.ride?.(fit(-3, -6), 6); play('rumble'); }, '如密雲遮蓋地面': () => { bg(tween(5, t => { cloud.p.x = lerp(at(7, 15), at(2.6, 4.6), t); })); skyTo('storm', 4); play('thunder'); }, '好叫他們認識我': 'chime' });
  await tell(17, 17, { '我在古時': () => { scroll.show(1, 'scribble'); }, '多年預言': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(1.6); play('light'); } }, { endHold: 3.2 }); await close();
}

async function theGreatShaking() {
  // 地震了！山崩了，牆倒了，海裡的魚、天上的鳥都嚇一跳。大雨、冰雹、火，從天上掉下來。那些很兇的軍隊，自己亂成一團，跑掉了。村子，一點事也沒有
  openGround({ ...SKY.storm, place: 'highland', hemiI: 0.6, keyI: 0.4 }, { mood: 'war', hill: 1.6, grass: 200, flowers: 0, sun: null, trees: [[at(-4.8, -12), -6, 'cedar']] }); const peaks = [[1, 1.4, 1], [4.6, 9, 1.2]].map(([phone, wide, size], index) => new Actor('hillrock', at(phone, wide), -11 - index, { y: -0.2, scale: fit(0.6, 0.84) * size, sink: 0, shadow: false })), riders = shades(Array.from({ length: fit(4, 7) }, (_, index) => ['soldier', at(1 + index, 1.6 + index * 1.4), -2.4 - index % 2 * 0.6])), rain = rainfall(), seer = role('以西結', [-1, -2.6], { pose: 'side' }); riders.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到大山前面');
  await tell(18, 19, { '我的怒氣': 'thunder', '必有大震動': () => { quake(0.44, 3); play('rumble'); play('crash'); } });
  await tell(20, 21, { '海中的魚': () => { play('bigsplash'); birdFlight([at(-5, -12), 5, -4], [at(6, 13), 8, -5], { kind: 'stork', seconds: 3, scale: 0.6 }); }, '山嶺必崩裂': () => { quake(0.4, 2); peaks.forEach(peak => { stirDust(peak.p.x, 40, 8); bg(tween(2, t => { peak.mesh.scale.y = 1 - t * 0.4; })); }); play('crash'); }, '殺害弟兄': () => { riders.forEach((person, index) => person.face('side', index % 2 === 0)); play('clang'); } });
  await tell(22, 23, { '暴雨、大雹與火': () => { rain.fall(1, 0.8); play('rain'); petals(50, at(2.6, 4.4), 14, ['#ffffff', '#e0f0ff', '#ffb040', '#ff7a28']); play('thunder'); riders.forEach((person, index) => later(index * 0.3, () => { person.sp = 3; bg(walkTo(person, person.p.x + fit(6, 12), person.p.z)); later(1.6, () => person.leave(0.8)); })); }, '顯為大，顯為聖': () => { rain.fall(0, 2); skyTo('dawn', 4); heaven(at(2, 3.4), { rest: 0.4 }).pulse(1.4); play('light'); setMood('light'); }, '他們就知道我是耶和華': () => { seer.face('pray'); play('horn'); brickMark(38); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [gogFromTheNorth, theQuietVillage, inTheLastDays, theGreatShaking];
