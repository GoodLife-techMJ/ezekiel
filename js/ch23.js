// 以西結書第二十三章：兩座城；牆上的畫；從四圍來；很深的杯；忘了安息日
import { Actor, bg, glint, later, play, setMood, tweenEnv } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { northRiders } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, lampOn, role, thing } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { nightRoom, shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown } from './town.js';
import { openGround } from './kingdom.js';
import { cedarHall } from './citadel.js';
import { templeCourt } from './temple.js';
import { army, quake, smokeColumn } from './battle.js';

async function twoSisterCities() {
  // 上帝又說了一個故事，故事裡的兩姊妹就是兩座城：姊姊是撒馬利亞，妹妹是耶路撒冷。她們本來都是上帝的，姊姊卻一直想跟騎馬、穿藍衣服的亞述人好。後來，姊姊的城暗下去了
  openGround({ ...SKY.dusk, place: 'ephraimhills' }, { mood: 'hold', hill: 1.6, grass: 420, flowers: 0.1, sun: null, trees: [[at(-5, -12), -6, 'olive'], [at(6, 14), -6.2, 'fig']] }); const elder = farTown(at(-1.6, -4), -8.4, { scale: fit(0.4, 0.56), wings: 1, houses: 4, seed: 21 }), younger = farTown(at(3.6, 7), -8.4, { scale: fit(0.4, 0.56), wings: 1, houses: 5, seed: 5 }), seer = role('以西結', [0.2, 0.4], { pose: 'up' }); elder.light(0.4); younger.light(0.4); void seer; await arrive(CENTRE, '走到兩座城的中間');
  await tell(1, 4, { '有兩個女子': () => { glint(elder.x, 3, -7.6, '#ffd890', 40); later(0.8, () => glint(younger.x, 3, -7.6, '#ffd890', 40)); play('chime'); }, '在埃及行邪淫': 'low', '姊姊名叫阿荷拉': () => { glint(elder.x, 3, -7.6, '#c8f0a0', 40); play('word'); }, '她們都歸於我': 'heart', '阿荷利巴就是耶路撒冷': () => { glint(younger.x, 3, -7.6, '#ffe08a', 50); play('word'); } });
  await tell(5, 7, { '亞述人': 'horn', '都穿藍衣': () => { const riders = northRiders(fit(3, 5), { spot: [-5, -11], z: -5.4, colour: '#3c5c9c' }); riders.ride?.(fit(3, 6), 5); play('step'); }, '一切偶像': 'low' });
  await tell(8, 10, { '沒有離開': 'flute', '亞述人手中': () => { play('drum'); quake(0.14, 1); }, '擄掠她的兒女': () => { elder.dark(1.6); smokeColumn(elder.x, -8.8, { rate: 14, strength: 0.7, size: 0.1 }); setMood('grief'); }, '施行審判': () => { skyTo('night', 4); play('low'); } }, { endHold: 3 }); await close();
}

async function thePaintedWall() {
  // 妹妹看見姊姊的城暗了，卻沒有學會。她看見牆上畫著巴比倫的軍長，紅紅的、好神氣，就派人去請他們來。上帝說：我的心，和她遠了
  cedarHall({ dim: false, mood: 'hold', throne: at(9, 20) }); const mural = new Actor('paintedmen', at(2, 3), -3.3, { y: 2, scale: fit(0.6, 0.86), sink: 0, shadow: false }), envoy = folk(['messenger', [0.4, 0.4], -0.6, 'teal'])[0]; envoy.face('side'); await arrive(CENTRE, '走進有壁畫的屋子');
  await tell(11, 13, { '卻還貪戀': 'low', '極華美的衣服': 'chime', '同行一路': 'flute' });
  await tell(14, 17, { '人像畫在牆上': () => { [-1, 0, 1].forEach(index => later((index + 1) * 0.5, () => { glint(mural.p.x + index * fit(2, 3), 4, -2.8, '#ff8050', 20); play('pop'); })); }, '軍長的形狀': 'horn', '打發使者': () => { envoy.sp = 2.2; bg(walkTo(envoy, at(-6, -13), -0.6, true)); play('step'); }, '心裡與他們生疏': 'breath' });
  await tell(18, 21, { '我心就與她生疏': () => { tweenEnv({ hemiI: 0.4, keyI: 0.28 }, 3); setMood('grief'); play('heart'); }, '幼年在埃及地': 'flute', '你就想起你幼年': 'low' }, { endHold: 3 }); await close();
}

async function fromEverySide() {
  // 她去請的那些人，真的來了，可是不是來作朋友的。前面、後面、左邊、右邊，都是馬和戰車。城裡的燈一盞一盞滅掉。她走了姊姊走過的路，也要喝姊姊喝過的杯
  openGround({ ...SKY.deepnight, place: 'highland', stars: 0.2, hemiI: 0.46, keyI: 0.36 }, { mood: 'war', hill: 1.2, grass: 120, flowers: 0, sun: null, trees: [] }); const city = farTown(at(1.4, 2.4), -8, { scale: fit(0.54, 0.7), wings: 1, seed: 5 }); city.light(0.4); const left = army('babylon', fit(2, 4), at(-6, -12), { spacing: 1.2, z: -4.4 }), right = army('babylon', fit(3, 5), at(6, 11), { faceLeft: true, spacing: 1.2, z: -4.4 }), seer = role('以西結', [-0.6, -1.8], { pose: 'side' }); await arrive(CENTRE, '走到夜裡的山坡上');
  await tell(22, 24, { '在你四圍攻擊你': () => { play('drum'); [...(left.men || left), ...(right.men || right)].forEach?.(person => { if (person?.go) { person.sp = 0.8; bg(walkTo(person, person.p.x + (person.p.x < at(1.4, 2.4) ? fit(1.6, 3) : -fit(1.6, 3)), person.p.z, person.p.x > at(1.4, 2.4))); } }); }, '都騎著馬': 'step', '兵器、戰車': () => { quake(0.2, 1.8); play('rumble'); }, '頂盔擺陣': 'clang' });
  await tell(25, 27, { '必被火焚燒': () => { city.dark(2); play('fire'); smokeColumn(at(2, 3.4), -8.4, { rate: 16, strength: 0.8, size: 0.12 }); }, '奪取你華美的寶器': 'clang', '止息了': () => { setMood('grief'); play('breath'); } });
  await tell(28, 31, { '所恨惡的人': 'low', '從外邦人': 'flute', '姊姊所走的路': () => { seer.face('glum'); }, '她的杯交在你手中': () => { const cup = thing('wrathcup', [1.4, 2.4], -2, { scale: 0.6, y: 6, hidden: true, glow: 0.4 }); cup.show(0.8, 'chime'); cup.to(cup.p.x, 3, 2.6); play('low'); } }, { endHold: 3 }); await close();
}

async function theDeepWideCup() {
  // 空空的大廳裡，只有一個杯子，又深又寬，裝滿了難過。喝到最後，杯子破了。上帝說：這是因為你忘記我，把我丟在背後
  nightRoom(CENTRE, { mood: 'grief', bed: 40, lamp: at(-1.4, -4) - CENTRE, dim: 0.8, extras: false }); const table = thing('stonetable', [1.4, 2.2], -0.9, { scale: 0.5 }), cup = thing('greatcup', [1.4, 2.2], -0.6, { scale: 0.62, y: 1.9 }); void table; await arrive(CENTRE, '走到桌上的杯子前面');
  await tell(32, 33, { '又深又廣': () => { cup.size(1.5, 2); glint(cup.p.x, 3, -0.2, '#c890ff', 26); play('low'); }, '滿有愁苦': 'flute', '令人驚駭淒涼': () => { tweenEnv({ hemiI: 0.4, keyI: 0.28 }, 2); play('drum'); } });
  await tell(34, 35, { '以致喝盡': () => { cup.tip(1.1, 1.2); play('splash'); }, '杯破': () => { cup.hide(0.3); play('crash'); [0, 1, 2, 3].forEach(index => thing('potsherd', [0.8 + index * 0.45, 1.4 + index * 0.6], -0.1, { scale: 0.3 })); stirDust(cup.p.x, 14, 1.4); }, '因你忘記我': () => { setMood('silent'); play('heart'); heaven(at(1.4, 2.2), { rest: 0.3 }).pulse(1.6); } }, { endHold: 3 }); await close();
}

async function theForgottenSabbath() {
  // 安息日的晚上，聖殿的燈點著，等人來。可是大家早上去拜假神，下午又跑來聖殿，吵吵鬧鬧的，把上帝的香料擺在自己的桌上。後來，聲音停了，桌子也空了
  templeCourt(SKY.dusk, { stage: 4, centre: CENTRE, pillars: true, mood: 'city', fireOn: false }); const table = thing('longtable', [2.8, 4.8], -0.9, { scale: fit(0.5, 0.62) }), dishes = [['oiljar', 2.2, 3.8], ['spicejars', 2.9, 4.9], ['goldbowl', 3.6, 6]].map(([art, phone, wide]) => thing(art, [phone, wide], -0.7, { scale: 0.26, y: 1.7 })), crowd = shades([['man', at(1.6, 2.6), -1.6], ['woman', at(2.6, 4.2), -1.8], ['man', at(3.6, 5.8), -1.6], ['woman', at(4.6, 7.6), -1.8]], { colour: '#5c4450' }), seer = role('以西結', [-1, -2.4], { pose: 'side' }), lamps = [[-0.2, -0.6], [0.8, 1.2]].map(spot => lampOn(spot, -3.2, { lit: true, scale: 0.56, main: false })); void lamps; void table; await arrive(CENTRE, '走到傍晚的聖殿院子');
  await tell(36, 39, { '要審問阿荷拉': () => { seer.face('up'); play('horn'); }, '經火燒給偶像': 'low', '干犯我的安息日': () => { play('flute'); }, '將聖所褻瀆了': () => { crowd.forEach(person => person.face('up')); play('cymbal'); } });
  await tell(40, 44, { '去請遠方人': 'step', '我的香料膏油': () => { dishes.forEach((dish, index) => later(index * 0.3, () => { glint(dish.p.x, 2.2, -0.4, '#ffe08a', 12); play('pop'); })); }, '安逸歡樂的聲音': () => { play('cymbal'); play('drum'); crowd.forEach((person, index) => later(index * 0.1, () => person.face('side', index % 2 === 0))); }, '衰老的婦人': 'low' });
  await tell(45, 49, { '必有義人': 'chime', '多人來攻擊': () => { play('drum'); quake(0.16, 1.2); crowd.forEach((person, index) => later(index * 0.2, () => person.leave(1.2))); }, '焚燒她們的房屋': () => { dishes.forEach(dish => dish.tip(1.2, 0.5)); play('crash'); skyTo('night', 4); }, '從境內止息': () => { setMood('silent'); play('breath'); seer.face('bow'); }, '就知道我是主耶和華': () => { heaven(at(0.4, 0.6), { rest: 0.4, z: -3 }).pulse(2); play('light'); brickMark(23, { y: 0.8 }); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [twoSisterCities, thePaintedWall, fromEverySide, theDeepWideCup, theForgottenSabbath];
