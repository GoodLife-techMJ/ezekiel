// 以西結書第二十五章：駱駝場；摩押的邊界；以東；非利士海邊
import { Actor, Beast, bg, later, petals, play, setMood, wind } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { northRiders } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, land, role, thing, words } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown } from './town.js';
import { openGround } from './kingdom.js';
import { riverside } from './citadel.js';
import { quake } from './battle.js';

async function aFieldForCamels() {
  // 耶路撒冷難過的時候，隔壁的亞捫人在旁邊拍手，說：啊哈！上帝說：不可以笑別人的難過。你們的大城拉巴，會變成駱駝睡覺的地方，羊也躺在那裡
  land('gold', 'gilead', 'land', { hill: 1.5, grass: 420, flowers: 0.1, trees: ['oak', 'acacia'] }); const town = farTown(at(2.4, 4.4), -9.4, { scale: fit(0.46, 0.6), wings: 1, seed: 8 }), clappers = folk(['man', [1, 1.6], -0.7, 'saffron'], ['woman', [2, 3.2], -0.8, 'plum']), seer = role('以西結', [-0.8, -2], { pose: 'side' }); clappers.forEach(person => person.face('up')); void seer; await arrive(CENTRE, '走到亞捫人的山上');
  await tell(1, 3, { '面向亞捫人': 'horn', '以色列地變荒涼': 'flute', '阿哈': () => { [0, 0.35, 0.7].forEach(seconds => later(seconds, () => { play('step'); clappers.forEach(person => person.face(seconds === 0.35 ? 'side' : 'up')); })); play('word'); } });
  await tell(4, 7, { '安營居住': () => { const tents = [[3.4, 6.4, -3], [5, 9.4, -3.6]].map(([phone, wide, z]) => thing('goattent', [phone, wide], z, { scale: fit(0.4, 0.5), hidden: true })); tents.forEach((tent, index) => later(index * 0.5, () => tent.show(0.8, 'thud'))); }, '使拉巴為駱駝場': () => { town.dark(1); [[1.6, 2.6, -1.6], [3.2, 5.4, -1.2]].forEach(([phone, wide, z], index) => { const camel = new Beast('camel', at(phone, wide) + fit(6, 10), z, { s: 0.9, flip: true }); camel.sp = 2; bg(camel.go(at(phone, wide), z)); void index; }); play('step'); }, '拍手頓足': () => { clappers.forEach(person => person.face('glum')); play('low'); }, '你就知道我是耶和華': () => { heaven(at(1.6, 2.6), { rest: 0.4 }).pulse(1.2); play('light'); } }, { endHold: 3 }); await close();
}

async function theBorderOfMoab() {
  // 摩押人說：猶大也沒有什麼特別嘛，跟別人一樣。上帝聽見了。摩押邊界上那些高高的城，本來是他們最驕傲的，門要一扇一扇打開來了
  openGround({ ...SKY.noon, place: 'moabhills' }, { mood: 'hold', hill: 1.8, grass: 260, flowers: 0, sun: [0.16, 0.24], trees: [[at(-4.6, -11), -6, 'acacia']] }); const gates = [[0.8, 0.8, -4.6], [3.6, 6.4, -5]].map(([phone, wide, z]) => new Actor('gatetower', at(phone, wide), z, { scale: fit(0.5, 0.66), sink: 0.05, shadow: false })), talkers = folk(['elder', [1.8, 3], -0.8, 'wool'], ['merchant', [2.7, 4.6], -0.9, 'teal']); talkers.forEach((person, index) => person.face('side', index === 1)); await arrive(CENTRE, '走到摩押的邊界');
  await tell(8, 9, { '與列國無異': () => { words(talkers[0], talkers[1], 'false', { count: 18 }); play('word'); }, '摩押邊界上的城邑': () => { gates.forEach((gate, index) => later(index * 0.6, () => { quake(0.2, 0.6); play('crack'); stirDust(gate.p.x, 30, 4); })); }, '伯‧耶西末': 'low' });
  await tell(10, 11, { '東方人來攻擊': () => { const riders = northRiders(fit(3, 5), { spot: [5, 11], z: -6.6 }); riders.dust?.(); play('drum'); }, '施行審判': () => { skyTo('dust', 3); talkers.forEach(person => person.face('glum')); play('thunder'); }, '他們就知道我是耶和華': 'chime' }, { endHold: 3 }); await close();
}

async function theRedLandOfEdom() {
  // 以東人和以色列人，本來是兄弟的後代。可是以東記恨了好多好多年，一有機會就報仇。上帝說：報仇的事，交給我。紅色的山谷裡，靜悄悄的
  land('ember', 'seir', 'hold', { hill: 1.8, grass: 60, flowers: 0, trees: ['acacia'] }); const guard = shades([['soldier', at(1.6, 2.6), -1], ['soldier', at(2.8, 4.8), -1.2], ['prince', at(4, 7), -1]], { colour: '#4c2424' }), seer = role('以西結', [-0.8, -2], { pose: 'side' }); guard.forEach(person => person.face('side', true)); await arrive(CENTRE, '走進紅色的山谷');
  await tell(12, 14, { '報仇雪恨': () => { play('clang'); guard.forEach(person => person.face('up')); }, '伸手攻擊以東': () => { play('thunder'); quake(0.2, 1.4); }, '從提幔起': () => { wind(80, 24); play('wind'); guard.forEach((person, index) => later(index * 0.5, () => person.leave(1.4))); }, '以東人就知道': () => { seer.face('up'); setMood('silent'); play('breath'); } }, { endHold: 3 }); await close();
}

async function thePhilistineShore() {
  // 海邊的非利士人，心裡一直裝著仇恨，好重好重。海浪一陣一陣打上來。上帝說：他們會知道，我是耶和華
  riverside({ ...SKY.storm, place: 'philistia' }, { mood: 'sea', wide: 400, near: 1.6, place: 'coast', reeds: 0, grass: 160 }); const town = farTown(at(-3, -7.4), -2.6, { scale: fit(0.3, 0.36), wings: 0, houses: 3, seed: 14 }), sailors = shades([['soldier', at(2, 3.4), 0.2], ['man', at(3, 5.2), 0.1]], { colour: '#2c3448' }), seer = role('以西結', [0, -0.2], { pose: 'side' }); void town; await arrive(CENTRE, '走到海邊');
  await tell(15, 17, { '非利士人向猶大人報仇': () => { sailors.forEach(person => person.face('up')); play('drum'); }, '永懷仇恨': 'low', '沿海剩下的居民': () => { play('bigsplash'); play('rumble'); petals(40, at(2, 3), 14, ['#d8f0ff', '#ffffff', '#a8d0e8']); quake(0.16, 1.6); sailors.forEach((person, index) => later(index * 0.4, () => person.leave(1.6))); }, '他們就知道我是耶和華': () => { seer.face('up'); skyTo('mist', 5); play('chime'); brickMark(25); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [aFieldForCamels, theBorderOfMoab, theRedLandOfEdom, thePhilistineShore];
