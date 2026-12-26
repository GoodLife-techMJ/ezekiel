// 以西結書第十一章：城是鍋；暫作聖所；石心換肉心；榮耀離開
import { bg, fire, glint, glow, later, petals, play, setMood, tween, wind } from './kit.js';
import { ALL, brickMark, fourWinds, theGlory } from './ezekielstage.js';
import { ache } from './lamentationsstage.js';
import { robeOfLight } from './isaiahstage.js';
import { babylonCanal, exiles } from './isaiahlands.js';
import { CENTRE, at, fit, folk, land, role, thing, words } from './proverbstage.js';
import { skyTo } from './psalmthings.js';
import { weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { davidsGate, oliveMount } from './citadel.js';

async function theCityIsAPot() {
  // 門口有二十五個首領，他們說：這座城像一口鍋子，我們是裡面的肉，有鍋子保護，很安全。上帝說：不對，這口鍋保護不了你們，我會把你們帶出去
  davidsGate({ ...SKY.morning }, { mood: 'hold', centre: CENTRE + fit(3, 7) }); const pot = thing('cauldron', [0.9, 1.4], -0.6, { scale: 0.62, hidden: true }), leaders = folk(['wealthy', [2.2, 3.6], -0.8, 'plum'], ['officer', [3.1, 5.2], -0.9, 'crimson'], ['wealthy', [4, 6.8], -0.8, 'saffron']), seer = role('以西結', [-0.8, -2], { pose: 'side' }); leaders.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到城的東門');
  await tell(1, 4, { '向東的東門': 'wind', '二十五個人': () => { leaders.forEach(person => glint(person.p.x, 1.8, 0, '#ffe0a0', 6)); play('chime'); }, '設惡謀': () => { words(leaders[1], leaders[0], 'false', { count: 22 }); play('low'); }, '這城是鍋': () => { pot.show(0.8, 'clang'); }, '說預言攻擊他們': () => { seer.face('up'); play('horn'); } });
  await tell(5, 8, { '我都知道': () => { heaven(seer.p.x, { rest: 0.4 }).pulse(2); leaders.forEach(person => person.face('down')); play('light'); }, '充滿街道': 'flute', '這城就是鍋': () => { fire(pot.p.x, -0.4, 0.7, 0.8, 0.8); play('fire'); }, '你們怕刀劍': 'clang' });
  await tell(9, 12, { '帶出你們去': () => { leaders.forEach((person, index) => later(index * 0.3, () => person.face('glum'))); play('drum'); }, '必不作你們的鍋': () => { pot.tip(1.3, 1); play('crash'); }, '境界審判你們': 'low', '列國的惡規': () => { skyTo('storm', 3); play('thunder'); } }, { endHold: 3 }); await close();
}

async function aSmallSanctuary() {
  // 留在耶路撒冷的人說：被抓走的人離上帝好遠好遠，這塊地是我們的了。上帝說：才不是。他們在哪裡，我就在哪裡，我自己做他們的聖所
  land('night', 'steppe', 'grief', { hill: 0.6, grass: 520, flowers: 0.1, trees: ['poplar', 'poplar'], stars: 2 }); const seer = role('以西結', [-0.4, -0.8], { pose: 'side' }), lost = folk(['father', [1.4, 2.2], -0.8, 'clay'], ['mother', [2.2, 3.5], -1, 'rose'], ['girl', [2.9, 4.6], -0.8, 'sun'], ['elder', [3.7, 6], -1, 'wool']); lost.forEach(person => person.face('sit')); const tent = { k: 0 }; glow(at(2.5, 4), 3, 0.4, () => tent.k, { c: '#ffd890', dist: 12, k: 20 }); await arrive(CENTRE, '走到遠方的草原');
  await tell(13, 13, { '我俯伏在地': () => { seer.face('bow'); play('breath'); }, '大聲呼叫說': () => { ache(seer); play('heart'); }, '滅絕淨盡嗎': () => { weep(seer, 4); play('flute'); } });
  await tell(14, 16, { '你的弟兄': 'chime', '你們遠離耶和華吧': () => { play('word'); lost.forEach(person => person.face('glum')); }, '遠遠遷移': 'wind', '暫作他們的聖所': () => { setMood('light'); bg(tween(3, t => { tent.k = t; })); robeOfLight(at(2.5, 4), { wide: fit(5, 8), high: fit(6, 6) }).to?.(0.8, 3); heaven(at(2.5, 4), { rest: 0.7, width: 1.4 }).pulse(1.6); lost.forEach((person, index) => later(index * 0.3, () => person.face('up'))); play('light'); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function aHeartOfFlesh() {
  // 有的人心硬得像石頭，敲起來叩叩響，什麼都感覺不到。上帝說：我要把石頭心拿走，換一顆軟軟的、會跳的心給你們，再把新的靈放在裡面
  land('morning', 'vineland', 'strings', { hill: 1.2, grass: 620, flowers: 0.6, trees: ['olive', 'fig', 'pomegranate'] }); const crowd = folk(['father', [0.4, 0.4], -0.6, 'dim'], ['mother', [1.7, 2.4], -0.8, 'sack'], ['youth', [3, 4.4], -0.6, 'dim'], ['elder', [4.2, 6.4], -0.8, 'sack']); crowd.forEach(person => person.face('glum')); const hearts = crowd.map((person, index) => thing('heartstone:0', [[0.4, 1.7, 3, 4.2][index], [0.4, 2.4, 4.4, 6.4][index]], person.p.z + 0.1, { scale: 0.34, y: 2.8, hidden: true })); await arrive(CENTRE, '走到早晨的山坡');
  await tell(17, 18, { '招聚你們': () => { crowd.forEach((person, index) => later(index * 0.2, () => person.face('side', index > 1))); play('horn'); }, '以色列地賜給你們': 'chime', '除掉一切可憎': () => { play('wind'); wind(40, 12); } });
  await tell(19, 21, { '合一的心': 'harp', '將新靈放在': () => { fourWinds(at(2.2, 3.4), 2.6); }, '除掉石心': () => { hearts.forEach((item, index) => later(index * 0.2, () => item.show(0.4, 'thud'))); }, '賜給他們肉心': () => { hearts.forEach((item, index) => later(index * 0.45, () => { item.setArt('heartstone:1'); play('heart'); glint(item.p.x, 3.2, 0, '#ff9a9a', 24); crowd[index].face('up'); crowd[index].wear(['ochre', 'rose', 'moss', 'azure'][index]); })); setMood('light'); }, '他們要作我的子民': () => { petals(36, at(2.2, 3.4), 12, ['#ffc0c8', '#ffe8a0', '#ffffff']); play('light'); }, '報應在他們頭上': 'low' }, { endHold: 3.4 }); await close();
}

async function theGloryGoesUp() {
  // 上帝的榮耀離開了耶路撒冷，停在城東邊的橄欖山上，好像還回頭看了一眼。然後就不見了。以西結又回到巴比倫，把看見的一切說給大家聽
  oliveMount({ ...SKY.dusk }, { mood: 'grief', town: at(-3, -6), start: 0 }); const glory = theGlory([-1.4, -5], { z: -9, y: 5, scale: fit(0.3, 0.4), shown: ALL }), seer = role('以西結', [0.2, 0.4], { pose: 'side', left: true }); await arrive(CENTRE, '走到城東邊的山上');
  await tell(22, 23, { '展開翅膀': () => { glory.fly(); seer.face('up'); }, '從城中上升': () => { glory.move(fit(2.6, 7), 1, 5); play('rise'); }, '停在城東的那座山上': () => { later(1.5, () => glory.stand()); play('flute'); seer.face('pray'); } });
  const canal = await changeScene(() => { babylonCanal(SKY.night, { mood: 'still' }); const prophet = role('以西結', [0.2, 0.2], { pose: 'side' }), listeners = exiles([[1.7, 2.6], [2.5, 4], [3.3, 5.4]], { z: -0.8 }); listeners.forEach(person => person.face('sit')); const far = theGlory([1.6, 3], { z: -12, y: 5.6, scale: fit(0.2, 0.26), shown: ALL }); standBy(CENTRE); return { prophet, listeners, far }; });
  await tell(24, 25, { '帶進迦勒底地': 'wind', '離我上升去了': () => { canal.far.move(1, 4, 5); canal.far.fade(5); canal.prophet.face('up'); play('flute'); }, '說給被擄的人聽': () => { canal.prophet.face('side'); words(canal.prophet, canal.listeners[1], 'good', { count: 30 }); canal.listeners.forEach(person => person.face('up')); play('chime'); brickMark(11); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [theCityIsAPot, aSmallSanctuary, aHeartOfFlesh, theGloryGoesUp];
