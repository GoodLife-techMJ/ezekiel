// 以西結書第四十七章：門檻下的水；越走越深；兩岸的樹；葉子治病；地的四界；也分給外人
import { Actor, bg, glint, later, onUpdate, petals, play, setMood, tally, tween } from './kit.js';
import { brickMark, healingRiver, measureAlong, measurer, sharedLand, trickle, visionCourt, wading } from './ezekielstage.js';
import { CENTRE, at, fit, folk, heart, role, thing } from './proverbstage.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { inHands } from './land.js';
import { openGround } from './kingdom.js';
import { riverside } from './citadel.js';
import { farLights } from './battle.js';

async function waterUnderTheThreshold() {
  // 滴答、滴答……聖殿的門檻底下，流出一條細細的水，比手指頭粗一點點，從祭壇旁邊流過去，往東邊流。以西結好奇地跟著它走
  visionCourt('morning', { mood: 'still', where: 'moriah', sun: null }); const temple = new Actor('newtemple:1', at(0.6, 0.4), -5.4, { y: 0.72, scale: fit(0.52, 0.7), sink: 0, shadow: false }), altar = thing('steppedaltar:1', [4.4, 8.4], -4, { scale: fit(0.34, 0.46) }), guide = measurer([1.6, 2.8]), prophet = role('年長的以西結', [-0.8, -2], { pose: 'side' }); void altar; await arrive(CENTRE, '走到聖殿的門口');
  await tell(1, 1, { '門檻下有水': () => { trickle([0.6, 0.4, -4], [1.6, 2.6, -1.6], 3); glint(temple.p.x, 1.2, -3.8, '#c8f4ff', 40); prophet.face('up'); }, '往下流': () => { trickle([1.6, 2.6, -1.6], [7, 15, -0.9], 5, { wide: fit(0.6, 0.9) }); play('splash'); } });
  await tell(2, 2, { '帶我出北門': () => { [guide, prophet].forEach(person => { person.sp = 1.2; bg(walkTo(person, person.p.x + fit(1.4, 2.8), person.p.z)); }); play('step'); }, '從右邊流出': () => { for (let i = 0; i < 10; i++) later(i * 0.15, () => glint(at(1.6 + i * 0.4, 3 + i * 1), 0.9, -1.2, '#e0fbff', 6)); play('chime'); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function deeperAndDeeper() {
  // 走一千肘，水到腳踝。再走一千肘，水到膝蓋。再走一千肘，水到腰。再走一千肘，哇，變成一條大河，腳踩不到地，只能游泳了！
  healingRiver(SKY.noon, { mood: 'strings', near: -0.2, wide: 9, reeds: 3 }); const prophet = role('年長的以西結', [1.2, 1.8], { pose: 'side', z: -1.6 }), guide = measurer([3.2, 5.6], { left: true, z: fit(0.4, 1.1) }), depth = wading(prophet, -0.24), step = (value, cubits) => { tally('走了', cubits - 1000, cubits, '肘', 1.8); measureAlong(guide, [1, 1.4], [4.4, 7.4], { count: 4, seconds: 1.4, y: 1.4, z: 0.6 }); depth.to(value, 1.8); }; await arrive(CENTRE, '走到河邊');
  await tell(3, 4, { '量了一千肘': () => step(0.04, 1000), '水到踝子骨': 'splash', '又量了一千肘': () => step(0.3, 2000), '水就到膝': 'splash', '再量了一千肘': () => step(0.62, 3000), '便到腰': 'splash' });
  await tell(5, 5, { '便成了河': () => { step(0.98, 4000); play('bigsplash'); }, '可洑的水': () => { let clock = 0; const from = prophet.p.x; onUpdate(dt => { clock += dt; prophet.p.x = from + Math.sin(clock * 0.9) * 0.6; }); play('harp'); }, '不可蹚的河': 'chime' }, { endHold: 3.4 }); await close();
}

async function treesOnBothBanks() {
  // 回頭一看，河的兩邊長滿了樹！這條河一直流到鹹鹹的死海，海水就變甜了。本來什麼都沒有的地方，開始有魚游來游去。這條河流到哪裡，哪裡就活過來
  healingRiver(SKY.dawn, { mood: 'strings', near: 2.4, wide: 6, reeds: 5 }); const trees = [[-3.4, -9.4, -8.6], [0.4, 0, -8.8], [3.6, 6.6, -8.6], [6.4, 13, -8.8]].map(([phone, wide, z], index) => new Actor('rivertree:' + index % 4, at(phone, wide), z, { scale: fit(0.62, 0.86), sink: 0.05, shadow: false, birth: 0.001 })), guide = measurer([1.4, 2.4], { z: 0 }), prophet = role('年長的以西結', [0.2, 0.2], { pose: 'side', z: 0 }); void guide; const fish = () => { for (let i = 0; i < 8; i++) later(i * 0.28, () => { const x = at(-3 + i * 1.1, -8 + i * 2.6), actor = new Actor('seafish', x, -2.4 - i % 3 * 0.6, { y: 0, scale: 0.5, sink: 0, shadow: false }); bg(tween(1.1, t => { actor.p.y = Math.sin(t * Math.PI) * 1.5 - 0.2; actor.p.x = x + t * 1.2; actor.mesh.rotation.z = 0.7 - t * 1.4; }).then(() => { actor.mesh.visible = false; play(i % 2 ? 'splash' : 'pop'); })); }); }; await arrive(CENTRE, '走到大河的岸上');
  await tell(6, 7, { '你看見了': () => { prophet.face('up'); play('chime'); }, '極多的樹木': () => { trees.forEach((tree, index) => later(index * 0.4, () => bg(tree.birth(1.6)))); play('rise'); } });
  await tell(8, 9, { '往東方流去': 'splash', '使水變甜': () => { petals(30, at(2, 3), 18, ['#d8f8ff', '#ffffff']); play('harp'); }, '極多的魚': () => { fish(); }, '百物都必生活': () => { heaven(at(2, 3.2), { rest: 0.3 }).pulse(1.1); setMood('light'); play('light'); petals(40, at(2, 3), 18, ['#ffc0d0', '#c8f0a0', '#ffe08a']); } }, { endHold: 3.4 }); await close();
}

async function leavesForHealing() {
  // 海邊站滿了漁夫，忙著撒網、曬網子。岸上的樹，每個月都結新的果子，葉子一直綠綠的，不會乾掉。果子可以吃，葉子可以治病，因為水是從聖殿流出來的
  riverside({ ...SKY.gold, place: 'lakes' }, { mood: 'strings', wide: 400, near: 1.8, place: 'lakes', reeds: 3, grass: 520 }); const tree = new Actor('rivertree:0', at(3.6, 6.4), -0.9, { scale: fit(0.62, 0.86), sink: 0.05 }), fishers = folk(['father', [0.4, 0.4], 0.1, 'teal'], ['youth', [1.4, 2.2], 0, 'ochre']), sick = folk(['needy', [2.6, 4.4], 0.1, 'dim'])[0], helper = folk(['girl', [5, 8.8], 0, 'rose'])[0], net = thing('fishnet', [-0.8, -2], 0, { scale: 0.44 }); void net; fishers.forEach(person => person.face('dig')); sick.face('sit'); helper.face('side', true); await arrive(CENTRE, '走到漁夫的旁邊');
  await tell(10, 11, { '必有漁夫': () => { play('splash'); fishers.forEach(person => person.face('up')); }, '大海的魚甚多': 'pop', '泥濘之地': 'low' });
  await tell(12, 12, { '每月必結新果子': () => { tally('第', 1, 12, '個月', 4); [1, 2, 3, 0].forEach((kind, index) => later(index * 0.9, () => { tree.setArt('rivertree:' + kind); play('pop'); glint(tree.p.x, 3.4, -0.6, '#ffe08a', 16); })); }, '從聖所流出來的': 'harp', '葉子乃為治病': () => { const leaf = inHands(helper, 'healingleaf', { scale: 0.42 }); void leaf; helper.sp = 1.4; bg(walkTo(helper, at(3.2, 5.4), 0.1, true)); later(1.6, () => { sick.face('up'); sick.wear('moss'); glint(sick.p.x, 1.6, 0.3, '#c8ffc8', 40); heart(sick, { power: 1.1 }).beat(); play('heart'); }); } }, { endHold: 4 }); await close();
}

async function theFourBorders() {
  // 上帝把地圖攤開來：北邊到哈馬，東邊是約旦河，南邊到埃及的小河，西邊是大海。這塊地，是好久以前答應給他們祖先的，現在，每一家都分到一樣多
  openGround({ ...SKY.bronze, place: 'highland' }, { mood: 'still', hill: 1.6, grass: 420, flowers: 0.4, sun: null, trees: [[at(-5, -12.4), -6.4, 'olive']] }); const map = sharedLand([2.4, 4.4], { done: 0, scale: fit(0.54, 0.5) }), prophet = role('年長的以西結', [-0.6, -1.6], { pose: 'side' }), guide = measurer([0.5, 0.7]), edge = (dx, dy, name) => { glint(map.p.x + dx * fit(2.2, 2.8), map.p.y + dy * fit(6, 7.6), -4.2, '#fff0a0', 50); measureAlong(guide, [0.7, 1], [0.9, 1.4], { count: 2, seconds: 0.8, y: 2 }); play(name); }; void prophet; await arrive(CENTRE, '走到打開的地圖前面');
  await tell(13, 14, { '十二支派分地': () => { tally('共', 0, 12, '個支派', 2.4); play('horn'); }, '彼此均分': 'chime' });
  await tell(15, 17, { '北界從大海': () => edge(0, 0.96, 'chime'), '這是北界': 'step' });
  await tell(18, 20, { '東界在浩蘭': () => edge(0.7, 0.5, 'splash'), '南界是從他瑪': () => edge(0, 0.1, 'chime'), '西界就是大海': () => { edge(-0.7, 0.5, 'bigsplash'); }, '這是西界': 'harp' }, { endHold: 3 }); await close();
}

async function strangersToo() {
  // 還有一件好棒的事。從外國來、跟他們住在一起的人，也可以抽籤分到土地！上帝說：你們要把他們當成自己家裡的人一樣。大家圍在一起，分著吃麵包
  village({ ...SKY.dusk, place: 'goodland' }, { start: CENTRE - 14, well: null, mood: 'rest', spacing: 6.4, sun: null }); const table = thing('longtable', [2, 3.2], -1.2, { scale: fit(0.5, 0.62) }), family = folk(['father', [0.4, 0.4], -1, 'ochre'], ['mother', [1.4, 2.2], -1.9, 'rose'], ['boy', [2.4, 3.8], -1.9, 'sun']), guests = folk(['stranger', [4.8, 9.6], -0.8, 'plum'], ['cushite', [5.6, 11], -0.9, 'saffron'], ['girl', [6.3, 12.2], -0.7, 'teal']); void table; ['bread', 'cluster', 'bread'].forEach((art, index) => thing(art, [1.4 + index * 0.6, 2.2 + index], -0.9, { scale: 0.24, y: 1.7 })); family.forEach(person => person.face('side')); await arrive(CENTRE, '走到點著燈的村子');
  await tell(21, 22, { '彼此分這地': 'chime', '寄居的外人': () => { guests.forEach((person, index) => { person.sp = 1.6; bg(walkTo(person, at(3.4 + index * 0.7, 5.6 + index * 1.2), person.p.z, true)); }); play('step'); }, '如同以色列人中所生的': () => { family.forEach(person => person.face('up')); [...family, ...guests].forEach((person, index) => later(index * 0.2, () => heart(person, { power: 0.9 }).beat())); play('heart'); setMood('light'); } });
  await tell(23, 23, { '寄居在哪支派中': () => { petals(30, at(2.4, 4), 14, ['#ffe08a', '#ffffff']); play('harp'); }, '這是主耶和華說的': () => { farLights(7); play('star'); brickMark(47); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [waterUnderTheThreshold, deeperAndDeeper, treesOnBothBanks, leavesForHealing, theFourBorders, strangersToo];
