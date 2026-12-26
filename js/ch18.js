// 以西結書第十八章：酸葡萄；公義的父親；兒子的路；回頭的人；新心新靈
import { bg, glint, later, petals, play, setMood } from './kit.js';
import { brickMark, fourWinds } from './ezekielstage.js';
import { CENTRE, at, fit, folk, heart, land, market, words } from './proverbstage.js';
import { stirDust, way } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home } from './town.js';
import { inHands, onHead, vineyard } from './land.js';
import { openGround } from './kingdom.js';

async function sourGrapes() {
  // 大家愛說一句話：爸爸吃了酸葡萄，兒子的牙齒卻酸倒了。意思是，都是爸爸害的，不是我的錯。上帝說：不要再這樣說了，每一個人，都是我的寶貝，我一個一個看
  vineyard({ ...SKY.noon }, { start: CENTRE - 4, from: -8, to: 40, mood: 'land' }); const father = folk(['father', [0.6, 0.8], -0.7, 'clay'])[0], son = folk(['boy', [1.8, 2.6], -0.6, 'sun'])[0], others = folk(['mother', [3, 5], -0.8, 'rose'], ['elder', [3.9, 6.6], -0.9, 'wool']); father.face('side'); son.face('side', true); await arrive(CENTRE, '走進葡萄園');
  await tell(1, 2, { '父親吃了酸葡萄': () => { inHands(father, 'cluster', { scale: 0.3 }); father.face('up'); play('pop'); }, '兒子的牙酸倒了': () => { son.face('glum'); play('creak'); words(father, son, 'harsh', { count: 14 }); } });
  await tell(3, 4, { '必不再有用這俗語': 'drum', '世人都是屬我的': () => { [father, son, ...others].forEach((person, index) => later(index * 0.4, () => { heart(person, { power: 0.9 }).beat(); person.face('up'); glint(person.p.x, 1.8, 0, '#ffe0a0', 10); play('heart'); })); heaven(at(1.8, 2.8), { rest: 0.4 }).pulse(0.9); }, '犯罪的': 'low' }, { endHold: 3 }); await close();
}

async function aGoodFather() {
  // 有一個好爸爸，看到肚子餓的人，就給他麵包；看到沒有衣服的人，就給他衣服；人家欠他的，他也不逼。可是他的兒子長大了，卻去搶別人的東西
  market('morning', 'judea', 'city', { stalls: [0], clear: 0 }); const father = folk(['upright', [0.4, 0.4], -0.6, 'azure'])[0], hungry = folk(['orphan', [1.6, 2.4], -0.6, 'sack'], ['widow', [2.6, 4], -0.8, 'dim']), bad = folk(['raider', [4.6, 8.4], -0.7, 'dim'])[0]; bad.a.u.uBirth.value = 0.001; father.face('side'); hungry.forEach(person => person.face('side', true)); await arrive(CENTRE, '走進早晨的市場');
  await tell(5, 9, { '人若是公義': () => { glint(father.p.x, 1.8, 0, '#ffe08a', 16); play('chime'); }, '當頭還給他': () => { play('step'); inHands(hungry[1], 'cloakpiece', { scale: 0.3 }); }, '食物給飢餓的人吃': () => { inHands(hungry[0], 'bread', { scale: 0.24 }); hungry[0].face('up'); play('pop'); }, '衣服給赤身的人穿': () => { hungry[1].wear('rose'); play('harp'); }, '按至理判斷': 'clang', '必定存活': () => { heart(father, { power: 1.1 }).beat(); play('heart'); petals(18, father.p.x, 5, ['#ffe08a', '#ffffff']); } });
  await tell(10, 13, { '作強盜': () => { bg(bad.a.birth(0.8)); bad.face('side', true); play('low'); }, '虧負困苦和窮乏的人': () => { bad.sp = 2.2; bg(walkTo(bad, at(3.2, 5), -0.7, true)); hungry.forEach(person => person.face('glum')); }, '必不能存活': () => { skyTo('storm', 3); play('thunder'); }, '歸到他身上': () => { bad.face('glum'); play('drum'); } }, { endHold: 3 }); await close();
}

async function theSonsOwnWay() {
  // 這個壞爸爸也有一個兒子。兒子看見爸爸做的壞事，想了想，心裡害怕，就決定：我不要這樣。他把門打開，把麵包分給外面餓肚子的人。爸爸的錯，不會算在他身上
  home({ hemiI: 0.76, keyI: 0.5 }, { centre: CENTRE, table: true, family: false, mood: 'still', door: 18, lamps: [CENTRE - fit(3, 7)] }); const son = folk(['youth', [0.8, 1.2], -0.6, 'moss'])[0], bad = shades([['raider', at(-0.8, -2.4), -1.4]])[0], poor = folk(['orphan', [3.6, 6], -0.6, 'sack'], ['mother', [4.4, 7.4], -0.8, 'dim']); son.face('side', true); bad.face('side', true); poor.forEach(person => person.face('side', true)); await arrive(CENTRE, '走進點著燈的屋子');
  await tell(14, 17, { '便懼怕': () => { son.face('glum'); play('heart'); }, '不照樣去做': () => { son.face('side'); play('chime'); }, '食物給飢餓的人吃': () => { inHands(son, 'bread', { scale: 0.26 }); son.sp = 1.8; bg(walkTo(son, at(2.6, 4.6), -0.6)); }, '衣服給赤身的人穿': () => { poor[1].wear('rose'); play('harp'); }, '定要存活': () => { heart(son, { power: 1.1 }).beat(); play('heart'); } });
  await tell(18, 20, { '至於他父親': () => { bad.leave(1.6); play('low'); }, '兒子為何不擔當': 'word', '父親也不擔當兒子的罪孽': () => { glint(son.p.x, 1.8, 0, '#ffe08a', 24); play('light'); son.face('up'); }, '義人的善果必歸自己': 'chime' }, { endHold: 3 }); await close();
}

async function theOneWhoTurnsAround() {
  // 有一個做了好多壞事的人，走在黑黑的路上。他停下來，轉過身，往有光的地方走。上帝說：壞人死掉，我會高興嗎？不會！我最高興的，是看見他回頭，活下去
  openGround({ ...SKY.night, place: 'steppe', stars: 1.2 }, { mood: 'grief', hill: 0.8, grass: 360, flowers: 0.1, sun: null, trees: [[at(-4.6, -11), -6, 'poplar']] }); const path = way(t => [at(-1 + t * 7, -3 + t * 15), -1.2 - t * 2.4], { wide: fit(1.4, 1.8), colour: '#7c6c58', gold: '#ffe0a0', shown: 1 }), traveller2 = folk(['man', [3.4, 6], -1.4, 'dim'])[0], proud = folk(['wealthy', [1, 1.6], -0.7, 'azure'])[0]; traveller2.face('side'); proud.face('side'); await arrive(CENTRE, '走到夜裡的路上');
  await tell(21, 23, { '惡人若回頭': () => { traveller2.face('side', true); play('step'); }, '他必定存活': () => { traveller2.sp = 1; bg(walkTo(traveller2, at(2, 3.2), -1, true)); path.lit(1, 5); play('light'); }, '都不被記念': () => { petals(20, traveller2.p.x, 3, ['#3c3444', '#5c5060']); play('wind'); traveller2.wear('ochre'); }, '豈是我喜悅的嗎': () => { heaven(at(2, 3.2), { rest: 0.6 }).pulse(2.2); play('heart'); setMood('strings'); }, '存活嗎': 'harp' });
  await tell(24, 26, { '義人若轉離': () => { proud.sp = 1; bg(walkTo(proud, at(-1.4, -4), -1.6, true)); proud.wear('dim'); play('low'); }, '主的道不公平': 'word', '我的道豈不公平嗎': 'horn' });
  await tell(27, 29, { '將性命救活了': () => { heart(traveller2, { power: 1.2 }).beat(); play('heart'); skyTo('dawn', 5); }, '因為他思量': () => { traveller2.face('up'); play('chime'); }, '豈不是不公平': 'drum' }, { endHold: 3 }); await close();
}

async function aNewHeartAndSpirit() {
  // 大家把背上重重的東西，一包一包丟掉。上帝張開雙手一樣地叫他們：何必死呢？回來，活下去吧！山坡上開滿了花，每個人心裡都有一顆新的心
  land('morning', 'carmel', 'strings', { hill: 1.4, grass: 760, flowers: 1, trees: ['pomegranate', 'olive', 'fig', 'pomegranate'] }); const crowd = folk(['father', [0.4, 0.4], -0.6, 'dim'], ['mother', [1.6, 2.4], -0.8, 'dim'], ['youth', [2.8, 4.4], -0.6, 'dim'], ['widow', [4, 6.4], -0.8, 'dim']), loads = crowd.map(person => onHead(person, 'sack', { scale: 0.4, dy: 1.5 })); crowd.forEach(person => person.face('glum')); await arrive(CENTRE, '走上開花的山坡');
  await tell(30, 31, { '當回頭離開': () => { crowd.forEach(person => person.face('side', true)); play('horn'); }, '盡行拋棄': () => { loads.forEach((load, index) => later(index * 0.35, () => { load.drop(); play('thud'); stirDust(crowd[index].p.x, 12, 1.2); crowd[index].face('up'); })); }, '一個新心和新靈': () => { fourWinds(at(2, 3), 2.4); crowd.forEach((person, index) => later(index * 0.3, () => { person.wear(['azure', 'rose', 'moss', 'sun'][index]); heart(person, { power: 1.1 }).beat(); play('heart'); })); setMood('light'); }, '何必死亡呢': 'flute' });
  await tell(32, 32, { '我不喜悅': () => { heaven(at(2.2, 3.4), { rest: 0.4 }).pulse(1); play('light'); }, '回頭而存活': () => { petals(60, at(2, 3), 16, ['#ffffff', '#ffc0d0', '#ffe08a', '#c8f0a0']); play('harp'); brickMark(18); } }, { endHold: 6.6 }); await close(2);
}

export const SCENES = [sourGrapes, aGoodFather, theSonsOwnWay, theOneWhoTurnsAround, aNewHeartAndSpirit];
