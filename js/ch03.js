// 以西結書第三章：甜如蜜；額像金鋼鑽；靜坐七日；守望的人；關上門
import { Actor, bg, glint, later, petals, play, setMood, tally, wind } from './kit.js';
import { ALL, brickMark, theGlory } from './ezekielstage.js';
import { babylonCanal, exiles } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { daysGoBy } from './psalmland.js';
import { nightRoom, shades } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { blowHorn, quake } from './battle.js';

async function sweetAsHoney() {
  // 上帝說：把這卷書吃下去。以西結就張開嘴，吃了。上面寫的明明是難過的話，可是放進嘴裡，像蜂蜜一樣甜
  babylonCanal(SKY.morning, { mood: 'strings' }); const prophet = role('以西結', [0.6, 0.6], { pose: 'side' }), scroll = thing('openscroll', [1.7, 2.8], -0.4, { scale: 0.26, y: 2 }); await arrive(CENTRE, '走到拿著書卷的人旁邊');
  await tell(1, 3, { '要吃這書卷': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(2.2); play('light'); }, '使我吃這書卷': () => { scroll.size(0.4, 1.4); scroll.to(prophet.p.x + 0.2, 1.9, 1.4); later(1.4, () => { scroll.hide(0.4); play('pop'); }); }, '充滿你的肚腹': () => { heart(prophet, { power: 1.2 }).beat(); play('heart'); }, '甜如蜜': () => { prophet.face('up'); petals(26, prophet.p.x, 4, ['#ffc840', '#ffe08a', '#e8a020']); play('harp'); play('bees'); } }, { endHold: 3.2 }); await close();
}

async function aForeheadLikeDiamond() {
  // 上帝說：我不是派你去說外國話的地方，是去你自己的同胞那裡。可是他們的頭很硬、心也很硬。不要怕，我讓你的額頭更硬，像鑽石一樣
  village({ ...SKY.dust, place: 'urland' }, { start: CENTRE - 14, well: null, mood: 'hold', spacing: 5.8 }); const prophet = role('以西結', [0, -0.6], { pose: 'side' }), crowd = folk(['elder', [1.9, 3], -0.8, 'plum'], ['man', [2.8, 4.6], -1, 'clay'], ['father', [3.6, 6], -0.8, 'moss']); crowd.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到同胞住的地方');
  await tell(4, 7, { '將我的話': () => { words(prophet, crowd[0], 'good', { count: 24 }); play('chime'); }, '言語難懂': 'breath', '卻不肯聽從你': () => { crowd.forEach((person, index) => later(index * 0.2, () => person.face('up'))); play('low'); }, '額堅心硬': 'clang' });
  await tell(8, 11, { '像金鋼鑽': () => { const gem = thing('jewel:2', [0, -0.6], -0.2, { scale: 0.4, y: 2.9, hidden: true }); gem.show(0.6, 'chime'); glint(prophet.p.x, 2.2, 0, '#e8f8ff', 60); later(4, () => gem.hide(0.8)); prophet.face('side'); }, '不要怕他們': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(2); play('light'); }, '心裡領會': () => { heart(prophet, { power: 1 }).beat(); play('heart'); }, '或不聽': 'breath' }, { endHold: 2.8 }); await close();
}

async function sevenDaysInSilence() {
  // 背後轟隆隆響，是翅膀和輪子的聲音。靈把他舉起來，帶他走。他來到提勒‧亞畢，坐在被擄的人中間，心裡好苦，整整七天，一句話也說不出來
  babylonCanal(SKY.dusk, { mood: 'hold' }); const prophet = role('以西結', [-2.4, -6], { pose: 'side' }), others = exiles([[1.6, 2.4], [2.5, 4.2], [3.4, 6]], { z: -0.8 }); others.forEach(person => person.face('sit')); const glory = theGlory([-3.4, -7.6], { z: -7, y: 3.4, scale: fit(0.24, 0.3), shown: ALL }); await arrive(CENTRE, '走到提勒‧亞畢');
  await tell(12, 14, { '震動轟轟的聲音': () => { quake(0.24, 2.4); play('rumble'); glory.spin(1.6); }, '是該稱頌的': 'horn', '翅膀相碰': () => { glory.fly(); play('bigsplash'); }, '帶我而去': () => { prophet.sp = 2; bg(walkTo(prophet, at(0.4, 0.4), -0.6)); glory.move(-3, 3, 6); glory.fade(6); wind(50, 14); play('wind'); }, '心中甚苦': () => { prophet.face('glum'); play('low'); } });
  await tell(15, 15, { '憂憂悶悶': () => { prophet.face('sit'); setMood('silent'); play('flute'); }, '坐了七日': () => { bg(daysGoBy([SKY.night, SKY.dawn, SKY.dusk, SKY.night], 1.3)); tally('第', 1, 7, '日', 4); } }, { endHold: 3 }); await close();
}

async function aWatchmanForIsrael() {
  // 城牆上要有人守夜，看見危險，就要吹角，把大家叫醒。上帝說：以西結，我要你做守望的人。你不說，別人受傷了，就是你的責任；你說了，他聽不聽，是他的事
  land('dawn', 'ridge', 'hold', { hill: 1, grass: 300, flowers: 0, trees: ['olive', 'pine'] }); const tower = new Actor('gatetower', at(1.8, 3), -2.8, { scale: fit(0.62, 0.8), shadow: false }), watchman = role('以西結', [0.2, -0.2], { pose: 'side' }), danger = shades([['soldier', at(6, 11), -3], ['soldier', at(6.8, 12.4), -3.2]]), sleeper = folk(['man', [3.4, 6], -0.6, 'ochre'])[0], good = folk(['upright', [-1, -2.6], -0.8, 'azure'])[0]; void tower; sleeper.face('sit'); good.face('side'); await arrive(CENTRE, '走到城樓底下');
  await tell(16, 17, { '守望的人': () => { watchman.named(2.4); heaven(watchman.p.x, { rest: 0.5 }).pulse(2.2); play('light'); }, '警戒他們': () => { blowHorn(watchman); } });
  await tell(18, 19, { '指著惡人說': () => { danger.forEach(person => { person.sp = 1; bg(walkTo(person, person.p.x - fit(1.6, 3), person.p.z)); }); play('drum'); }, '必死在罪孽': 'low', '你警戒惡人': () => { words(watchman, sleeper, 'good', { count: 22 }); sleeper.face('up'); }, '救自己': 'chime' });
  await tell(20, 21, { '絆腳石': () => { thing('rubble', [-0.4, -1.4], -0.4, { scale: 0.24 }); play('thud'); }, '你警戒義人': () => { words(watchman, good, 'good', { count: 20 }); good.face('up'); }, '就必存活': () => { heart(good, { power: 1 }).beat(); play('heart'); danger.leave?.(1); danger.forEach(person => person.leave(1.4)); } }, { endHold: 3 }); await close();
}

async function shutYourselfInside() {
  // 以西結走到平原，那團光又停在那裡。上帝說：現在你先回家，把門關起來，暫時不要說話。等我叫你說的時候，你再開口
  land('ember', 'shinar', 'still', { hill: 0.1, grass: 300, flowers: 0, trees: ['palm', 'palm'] }); const glory = theGlory([2, 3.6], { y: 1, scale: fit(0.34, 0.44), shown: ALL }), seer = role('以西結', [-0.8, -1.8], { pose: 'side' }); await arrive(CENTRE, '走到平原上');
  await tell(22, 23, { '往平原去': 'step', '耶和華的榮耀': () => { glory.fly(); play('light'); }, '俯伏於地': () => { seer.face('bow'); play('breath'); } });
  const house = await changeScene(() => { nightRoom(CENTRE, { mood: 'silent', bed: 40, lamp: at(2.6, 4) - CENTRE, dim: 0.9, extras: false }); const door = new Actor('shutdoor', at(3.6, 6.6), -2.9, { scale: fit(0.5, 0.6), shadow: false }), prophet = role('以西結', [0.6, 0.8], { pose: 'side' }); standBy(CENTRE); return { door, prophet }; });
  await tell(24, 27, { '將門關上': () => { play('creak'); later(0.5, () => play('thud')); glint(house.door.p.x, 2, -2.4, '#8c94ac', 12); }, '繩索捆綁': () => { house.prophet.face('glum'); play('low'); }, '貼住上膛': () => { house.prophet.face('sit'); setMood('silent'); play('breath'); }, '必使你開口': () => { heaven(house.prophet.p.x, { rest: 0.4 }).pulse(2.2); house.prophet.face('up'); play('light'); brickMark(3, { y: 1 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [sweetAsHoney, aForeheadLikeDiamond, sevenDaysInSilence, aWatchmanForIsrael, shutYourselfInside];
