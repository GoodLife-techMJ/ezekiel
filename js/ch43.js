// 以西結書第四十三章：從東方來；寶座之地；新的祭壇；七日潔淨
import { Actor, Beast, bg, glint, glow, later, petals, play, setMood, tally, tween } from './kit.js';
import { ALL, brickMark, measureAlong, measurer, theGlory, visionCourt, visionGate } from './ezekielstage.js';
import { CENTRE, at, fit, folk, heart, role, thing } from './proverbstage.js';
import { daysGoBy } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { gloryCloud } from './temple.js';
import { quake } from './battle.js';

async function theGloryComesFromTheEast() {
  // 還記得嗎？好久以前，上帝的榮耀從東門離開了。現在，以西結站在東門，看見東邊的天空越來越亮，聲音像好多好多的水。上帝的榮耀回來了！整塊地都發光，光從東門照進殿裡面
  openGround({ ...SKY.night, place: 'moriah', stars: 1.2 }, { mood: 'silent', hill: 1.6, grass: 520, flowers: 0.6, sun: null, trees: [[at(-5, -12.4), -6.4, 'olive']] }); const gate = visionGate([-1.2, -3.6], { z: -5, scale: fit(0.42, 0.56), open: 1 }), prophet = role('年長的以西結', [0.4, 1], { pose: 'side' }), glory = theGlory([6.6, 14], { z: -5, y: 1.6, scale: fit(0.34, 0.44), shown: ALL }); await arrive(CENTRE, '走到朝東的大門');
  await tell(1, 2, { '就是朝東的門': () => { glint(gate.p.x, 4, -4.4, '#ffe08a', 30); play('chime'); }, '榮光從東而來': () => { glory.move(-fit(4.4, 8.6), 0, 8); skyTo('dawn', 6); prophet.face('up'); play('light'); setMood('light'); }, '如同多水的聲音': () => { play('bigsplash'); play('rumble'); quake(0.14, 2); }, '地就因他的榮耀發光': () => { for (let i = 0; i < 14; i++) later(i * 0.12, () => glint(at(-3 + i * 0.6, -8 + i * 1.5), 1, 0.2 - i % 3 * 0.5, '#fff0b0', 7)); play('star'); } });
  await tell(3, 5, { '在迦巴魯河邊': 'harp', '俯伏在地': () => { prophet.face('bow'); play('breath'); }, '照入殿中': () => { glory.move(-fit(3.4, 8.4), 0.1, 5); glint(gate.p.x, 3, -4.4, '#ffffff', 60); play('horn'); }, '榮光充滿了殿': () => { later(0.4, () => { glory.fade(3); heaven(gate.p.x, { rest: 0.9, z: -5, width: 1.4 }).pulse(2); }); glory.bow?.(2); play('light'); prophet.face('up'); } }, { endHold: 4 }); await close();
}

async function thePlaceOfMyThrone() {
  // 殿裡面亮得看不見柱子。有聲音從裡面說：這是我寶座的地方，我要在這裡住，住在我的孩子中間，一直到永遠。去，把這座殿告訴大家，寫下來給他們看
  visionCourt('dusk', { mood: 'light', where: 'moriah', sun: null }); const temple = new Actor('newtemple:1', at(2, 3.4), -5.2, { y: 0.72, scale: fit(0.56, 0.74), sink: 0, shadow: false }), cloud = gloryCloud(at(2, 3.4), { width: fit(6, 10), high: 5 }), prophet = role('年長的以西結', [0.2, 0.2], { pose: 'up' }), guide = measurer([-0.9, -2.4]), page = thing('openscroll', [0.9, 1.4], -0.6, { scale: 0.24, y: 2.2, hidden: true }); void guide; bg(tween(2, t => { cloud.k = t * 0.08; })); glow(at(2, 3.4), 3, -3, () => 0.8, { c: '#ffe8b0', dist: 14, k: 9 }); await arrive(CENTRE, '走到發亮的殿前面');
  await tell(6, 7, { '從殿中對我說話': () => { heaven(temple.p.x, { rest: 0.4, z: -4.6 }).pulse(1.4); play('light'); }, '這是我寶座之地': () => { glint(temple.p.x, 4, -4.6, '#fff0c0', 60); play('horn'); }, '我要在這裡住': () => { play('heart'); prophet.face('pray'); }, '直到永遠': 'harp' });
  await tell(8, 9, { '僅隔一牆': 'low', '我就住在他們中間': () => { heart(prophet, { power: 1.1 }).beat(); play('heart'); } });
  await tell(10, 12, { '將這殿指示': () => { prophet.face('side', true); play('word'); }, '在他們眼前寫上': () => { page.show(0.8, 'scribble'); prophet.face('smith'); }, '殿在山頂上': () => { glint(temple.p.x, 6, -4.6, '#ffffff', 60); play('star'); }, '要稱為至聖': 'light' }, { endHold: 3 }); await close();
}

async function theNewAltar() {
  // 院子裡有一座新的祭壇，一層一層往上疊，越上面越小，好像階梯。四個角上，各有一個尖尖的角。那個人一層一層地量：一肘、兩肘、四肘、四肘
  visionCourt('noon', { mood: 'still', where: 'salem', sun: [0.16, 0.24] }); const altar = new Actor('steppedaltar:0', at(2, 3.4), -3, { y: 0.72, scale: fit(0.7, 0.94), sink: 0, shadow: false }), guide = measurer([0, -0.2]), prophet = role('年長的以西結', [-1, -2.4], { pose: 'side' }), level = (height, count) => { glint(altar.p.x, 1 + height * fit(0.7, 1), -2.4, '#ffe08a', 36); tally('高', 0, count, '肘', 1.4); play('pop'); }; void prophet; await arrive(CENTRE, '走到新的祭壇前面');
  await tell(13, 15, { '底座高一肘': () => level(0.2, 1), '高二肘': () => level(1.2, 2), '到大磴臺，高四肘': () => level(2.6, 4), '高四肘。': () => level(4, 4), '都有角': () => { [-1, 1].forEach(side => glint(altar.p.x + side * fit(1.3, 1.8), fit(4.6, 6), -2.6, '#ffd040', 30)); play('chime'); } });
  await tell(16, 17, { '四面見方': () => { measureAlong(guide, [0.6, 0.8], [3.6, 6.2], { count: 6, seconds: 2.4, y: 2, z: -2 }); tally('長寬', 0, 12, '肘', 2); }, '臺階朝東': () => { guide.sp = 1.4; bg(walkTo(guide, at(0.8, 1.2), -1.4)); play('step'); } }, { endHold: 3 }); await close();
}

async function sevenDaysOfCleansing() {
  // 七天的時間，祭司每天都來預備祭壇，把它潔淨。撒上鹽，點起火。到了第八天，上帝說：從今天起，你們可以來了，我好高興接納你們！
  visionCourt('dawn', { mood: 'psalm', where: 'moriah', sun: null }); const altar = thing('steppedaltar:0', [2, 3.4], -3, { scale: fit(0.62, 0.84) }), priests = folk(['priest', [0.2, 0.2], -0.8, 'linen'], ['priestb', [4, 7], -0.9, 'linen']), animals = [new Beast('ox', at(-1.4, -3.4), -1, { s: 0.7 }), new Beast('goat', at(5.2, 9.4), -0.8, { s: 0.7, flip: true })], shining = { k: 0 }; void animals; glow(at(2, 3.4), 4, -1.4, () => shining.k, { c: '#ffa850', dist: 14, k: 9 }); priests[1].face('side', true); priests[0].face('side'); await arrive(CENTRE, '走到祭壇旁邊');
  await tell(18, 21, { '建造祭壇': 'chime', '撒督的後裔': () => { priests.forEach(person => glint(person.p.x, 1.8, 0, '#ffffff', 10)); play('pop'); }, '潔淨壇': () => { petals(24, altar.p.x, 4, ['#ffffff', '#d8f0ff']); play('splash'); } });
  await tell(22, 24, { '次日': () => { skyTo('morning', 2); play('chime'); }, '撒鹽在其上': () => { petals(30, altar.p.x, 3, ['#ffffff', '#f0f8ff']); priests[0].face('up'); play('rain'); }, '為燔祭': () => { altar.setArt('steppedaltar:1'); bg(tween(1.4, t => { shining.k = t; })); play('fire'); } });
  await tell(25, 27, { '七日內': () => { tally('第', 1, 7, '日', 4.6); bg(daysGoBy([SKY.dusk, SKY.dawn, SKY.dusk, SKY.dawn], 1.1)); play('step'); }, '分別為聖': 'light', '自八日以後': () => { skyTo('gold', 3); play('horn'); setMood('light'); }, '我必悅納你們': () => { heaven(at(2, 3.4), { rest: 0.4, z: -3 }).pulse(1.3); priests.forEach(person => person.face('pray')); play('harp'); petals(36, at(2, 3), 14, ['#ffe08a', '#ffffff']); brickMark(43, { y: 0.8 }); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [theGloryComesFromTheEast, thePlaceOfMyThrone, theNewAltar, sevenDaysOfCleansing];
