// 以西結書第二十一章：出鞘的刀；磨快擦亮；兩條路；摘下冠冕；收刀入鞘
import { bg, fire, glint, glow, later, onUpdate, play, setMood, tween, tweenEnv, wind } from './kit.js';
import { bareTrees, brickMark } from './ezekielstage.js';
import { ache } from './lamentationsstage.js';
import { CENTRE, at, fit, folk, land, role, sparks, thing } from './proverbstage.js';
import { way } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown } from './town.js';
import { inHands } from './land.js';
import { openGround } from './kingdom.js';
import { insideTheCave } from './wild.js';
import { cedarHall } from './citadel.js';
import { army, quake } from './battle.js';

async function theSwordIsDrawn() {
  // 天空中，一把好大的刀從刀鞘裡拔出來，亮得像閃電。以西結彎著腰，一直歎氣。大家問：你為什麼歎氣？他說：因為有很難過的消息要來了
  openGround({ ...SKY.deepnight, place: 'salem', stars: 0.4, hemiI: 0.46, keyI: 0.36 }, { mood: 'hold', hill: 1.3, grass: 160, flowers: 0, sun: null, trees: [] }); farTown(at(3, 6), -10, { scale: fit(0.5, 0.66), wings: 1, seed: 5 }); const blade = thing('brightsword:0', [1.8, 3], -3, { scale: fit(0.7, 0.9), y: fit(5, 4.4), glow: 0.2 }), prophet = role('以西結', [0, -0.4], { pose: 'side' }), askers = folk(['mother', [1.4, 2.2], -0.7, 'rose'], ['elder', [2.3, 3.7], -0.9, 'wool']); askers.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到夜裡的山坡');
  await tell(1, 5, { '滴下預言': () => { prophet.face('up'); play('horn'); }, '拔刀出鞘': () => { blade.setArt('brightsword:1'); play('clang'); glint(blade.p.x, 5.4, -2.6, '#ffffff', 80); }, '自南至北': () => { wind(60, 20); play('wind'); }, '必不再入鞘': 'thunder' });
  await tell(6, 7, { '彎著腰': () => { prophet.face('glum'); play('breath'); }, '為何歎息呢': () => { askers.forEach(person => person.face('pray')); play('word'); }, '膝弱如水': () => { askers.forEach(person => person.face('sit')); play('splash'); }, '必然成就': 'drum' }, { endHold: 3 }); await close();
}

async function sharpenedAndPolished() {
  // 打鐵舖裡，火花一直飛。刀磨得好快，擦得好亮，像閃電一樣。上帝說：這不是開心的事。以西結又是哭，又是拍大腿，因為這把刀要去的地方，是他自己的家
  insideTheCave({ mouth: -3, mood: 'war', warm: at(2.4, 4), light: 1.5 }); const smith = folk(['mason', [0.9, 1.4], -0.7, 'saffron'])[0], stone = thing('grindstone', [1.8, 2.8], -0.6, { scale: 0.62 }), blade = thing('brightsword:1', [1.8, 2.8], -0.4, { scale: 0.34, y: 1.7 }); thing('anvil', [3.4, 5.6], -0.9, { scale: 0.6 }); fire(at(2.6, 4.2), -1.8, 0.85, 1.1, 1); glow(at(2.6, 4.2), 2, -0.6, () => 1, { c: '#ff8a40', dist: 11, k: 20 }); smith.face('smith'); const prophet = role('以西結', [-0.8, -2], { pose: 'side' }), spray = (count = 18) => { play('clang'); sparks().burst(count, (index, random) => ({ x: stone.p.x, y: 1.6, z: 0, vx: -1 + random() * 3, vy: 1 + random() * 2.4, g: 5, life: 0.9, size: 0.05, color: ['#ffe08a', '#ffa040', '#fff8d0'][index % 3], bright: 1.7 })); }; void blade; await arrive(CENTRE, '走進打鐵的地方');
  await tell(8, 12, { '磨快擦亮': () => { [0, 0.6, 1.2].forEach(seconds => later(seconds, () => spray())); }, '要像閃電': () => { glint(blade.p.x, 2, 0, '#ffffff', 60); play('thunder'); }, '交給人擦亮': () => spray(26), '呼喊哀號': () => { prophet.face('pray'); play('flute'); }, '拍腿歎息': () => { prophet.face('glum'); play('step'); later(0.4, () => play('step')); ache(prophet); } });
  await tell(13, 17, { '有試驗的事': 'low', '你要拍掌預言': () => { prophet.face('up'); [0, 0.4, 0.8].forEach(seconds => later(seconds, () => play('step'))); }, '一切城門': () => { quake(0.18, 1); play('drum'); }, '造得像閃電': () => { spray(30); play('thunder'); }, '忿怒止息': () => { setMood('silent'); tweenEnv({ hemiI: 0.4, keyI: 0.26 }, 3); play('breath'); } }, { endHold: 3 }); await close();
}

async function twoRoads() {
  // 路在這裡分成兩條，一條去亞捫，一條去耶路撒冷。路口畫了一隻手，指著方向。巴比倫王站在那裡，不知道走哪一條，就搖籤、問假神。結果，他往耶路撒冷去了
  land('dust', 'steppe', 'hold', { hill: 0.6, grass: 160, flowers: 0, trees: ['acacia'] }); const left = way(t => [at(1.4, 2.2) + t * fit(4, 9), -0.8 - t * 4.4], { wide: fit(1.2, 1.6), colour: '#a88860', gold: '#ffc070', shown: 1 }), right = way(t => [at(1.4, 2.2) + t * fit(6, 14), -0.8 + t * 0.2], { wide: fit(1.2, 1.6), colour: '#a88860', gold: '#ff9a60', shown: 1 }), sign = thing('handsign', [1.2, 1.8], -1.4, { scale: 0.62, hidden: true }), king = role('巴比倫王', [2.6, 4.2], { pose: 'side', z: -0.9 }), troop = army('babylon', fit(3, 5), at(4, 7), { faceLeft: true, spacing: 1.1 }); void troop; await arrive(CENTRE, '走到分岔的路口');
  await tell(18, 20, { '畫出一隻手來': () => sign.show(0.8, 'scribble'), '亞捫人的拉巴': () => { left.lit(1, 2); play('chime'); }, '堅固城耶路撒冷': () => { right.lit(1, 2); play('drum'); } });
  await tell(21, 24, { '站在岔路那裡': () => { king.named(2.4); king.face('down'); }, '他搖籤': () => { inHands(king, 'quiver', { scale: 0.42 }); play('rain'); later(1, () => play('pop')); }, '在右手中拿著': () => { king.face('side'); play('horn'); }, '揚聲吶喊': () => { quake(0.18, 1.4); play('thunder'); }, '虛假的占卜': 'word', '罪孽被記念': () => { skyTo('storm', 4); play('low'); } }, { endHold: 3 }); await close();
}

async function takeOffTheCrown() {
  // 上帝對壞國王說：把冠冕摘下來吧。冠冕掉在地上，滾了好遠。王位空著，一直空著，直到那位應該得到的人來，上帝要親手交給他
  cedarHall({ dim: true, mood: 'grief', throne: at(2, 3.4) }); const king = role('西底家王', [2, 3.4], { pose: 'sit', z: -2.6 }), crown = thing('crown', [2, 3.4], -2.4, { scale: 0.42, y: 2.9 }); await arrive(CENTRE, '走進暗暗的王宮');
  await tell(25, 26, { '行惡的以色列王': () => { king.face('glum'); play('drum'); }, '除掉冠': () => { crown.to(at(0.8, 1.2), 0.9, 1); crown.tip(2.6, 1); later(1, () => { play('clang'); crown.tip(0.4, 0.4); }); }, '使卑者升為高': 'chime', '使高者降為卑': () => { king.face('bow'); play('low'); } });
  await tell(27, 27, { '傾覆，傾覆': () => { [0, 0.8, 1.6].forEach(seconds => later(seconds, () => { quake(0.24, 0.6); play('crash'); })); king.leave(2); }, '等到那應得的人來到': () => { heaven(at(2, 3.4), { rest: 0.9, z: -2.8 }).pulse(2); setMood('light'); play('light'); }, '我就賜給他': () => { crown.tip(0, 0.6); crown.to(at(2, 3.4), 3.4, 2.4); glint(at(2, 3.4), 3.6, -2, '#ffe08a', 40); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function backIntoItsSheath() {
  // 還有一段話是對亞捫人說的，因為他們笑耶路撒冷。最後，上帝說：把刀收回鞘裡吧。火慢慢熄掉，天亮了，地上只剩下風
  openGround({ ...SKY.blaze, place: 'gilead' }, { mood: 'hold', hill: 1.4, grass: 120, flowers: 0, sun: null, trees: [] }); bareTrees([-4.4, -10], [5, 12]); const blade = thing('brightsword:1', [1.8, 3], -2.6, { scale: fit(0.66, 0.84), y: fit(4.6, 4), glow: 0.3 }), flames = [[0.6, 0.6], [3, 5], [4.6, 8]].map(spot => fire(at(...spot), -3, 0.8, 1, 0.9)), seer = role('以西結', [-1, -2.4], { pose: 'side' }), hush = { k: 1 }; onUpdate(() => { flames.forEach(flame => { flame.k = 0.9 * hush.k; }); }); await arrive(CENTRE, '走到亞捫人的山地');
  await tell(28, 29, { '論到亞捫人': () => { seer.face('up'); play('horn'); }, '已經擦亮': () => { glint(blade.p.x, 4.6, -2, '#ffffff', 60); play('clang'); }, '謊詐的占卜': 'word' });
  await tell(30, 32, { '將刀收入鞘': () => { blade.setArt('brightsword:0'); play('clang'); later(0.4, () => play('thud')); }, '烈怒的火': 'fire', '必不再被記念': () => { bg(tween(4, t => { hush.k = 1 - t; })); skyTo('mist', 5); setMood('silent'); play('wind'); blade.hide(2); seer.face('glum'); brickMark(21); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [theSwordIsDrawn, sharpenedAndPolished, twoRoads, takeOffTheCrown, backIntoItsSheath];
