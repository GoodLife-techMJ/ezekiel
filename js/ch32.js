// 以西結書第三十二章：網裡的大魚；星星昏暗；河水澄清；地的深處；都躺下了
import { bg, env, glint, later, petals, play, tween } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { nileRiver, sheolOfKings } from './isaiahlands.js';
import { CENTRE, at, fit, folk, role, thing } from './proverbstage.js';
import { moonByNight } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { inHands } from './land.js';
import { openGround } from './kingdom.js';
import { insideTheCave } from './wild.js';
import { quake } from './battle.js';

async function theBigFishInTheNet() {
  // 法老以為自己像獅子一樣厲害，其實，他像一隻在水裡亂踢的大怪物，把河水踢得好髒。上帝撒下一張大大的網，把他拉上岸來
  nileRiver(SKY.dusk, { mood: 'hold', near: 2.4 }); const beast = thing('nilebeast:0', [2, 3.4], -1.8, { scale: fit(0.5, 0.66), y: -0.3 }), singer = role('以西結', [-0.8, -2], { pose: 'side' }); inHands(singer, 'lyre', { scale: 0.34 }); await arrive(CENTRE, '走到傍晚的河邊');
  await tell(1, 2, { '作哀歌': () => { singer.face('harp'); play('harp'); }, '如同少壯獅子': 'roar', '攪動諸水': () => { play('bigsplash'); [0, 0.4, 0.8].forEach(seconds => later(seconds, () => { beast.tip(seconds % 0.8 ? 0.07 : -0.07, 0.3); petals(18, beast.p.x, 5, ['#8c7050', '#a88c68', '#6c5438']); })); } });
  await tell(3, 6, { '將我的網撒在你身上': () => { const net = thing('huntnet:0', [2, 3.4], -1.5, { scale: fit(0.5, 0.66), y: 6, hidden: true }); net.show(0.3, 'wind'); net.to(net.p.x, 0.9, 0.9); later(1.6, () => { net.to(net.p.x, 2.2, 2); beast.to(beast.p.x, 1.2, 2); play('bigsplash'); }); }, '丟在地上': () => { play('thud'); quake(0.2, 1); }, '空中的飛鳥': 'bird', '河道都必充滿': () => { skyTo('ember', 3); play('low'); } }, { endHold: 3 }); await close();
}

async function theStarsGoDark() {
  // 天上的星星，一顆一顆暗下去，月亮也躲到雲後面。很遠的國家聽見消息，都害怕得發抖，因為他們想：那我呢？
  openGround({ ...SKY.night, place: 'steppe', stars: 2.4 }, { mood: 'silent', hill: 0.8, grass: 200, flowers: 0, sun: null, trees: [] }); moonByNight(0.2, 0.3); const watchers = folk(['oldking', [1.4, 2.2], -0.8, 'purple'], ['prince', [2.6, 4.2], -1, 'azure'], ['stranger', [3.8, 6.4], -0.8, 'saffron']); await arrive(CENTRE, '走到滿天星星底下');
  await tell(7, 8, { '使眾星昏暗': () => { bg(tween(6, t => { env.stars = 2.4 * (1 - t); })); play('star'); }, '月亮也不放光': () => { skyTo('deepnight', 4, { stars: 0 }); play('low'); }, '使你的地上黑暗': 'breath' });
  await tell(9, 10, { '心因你愁煩': () => { watchers.forEach(person => person.face('glum')); play('flute'); }, '掄我的刀': () => { play('clang'); glint(at(2.4, 4), 5, -3, '#ffffff', 60); }, '時刻戰兢': () => { watchers.forEach(person => person.face('sit')); play('heart'); } }, { endHold: 3 }); await close();
}

async function waterClearAsOil() {
  // 後來，沒有人、也沒有動物再去踩髒河水。河水慢慢變得好清、好清，像油一樣，靜靜地流過去。女人們在河邊，輕輕唱著難過的歌
  nileRiver(SKY.mist, { mood: 'still', near: 2.6 }); const singers = folk(['woman', [1.2, 1.8], 0, 'linen'], ['widow', [2.2, 3.4], -0.1, 'dim'], ['maid', [3.2, 5.2], 0, 'teal']); singers.forEach(person => person.face('sit')); await arrive(CENTRE, '走到安靜的河邊');
  await tell(11, 13, { '埃及的驕傲': 'low', '不再攪渾這水': () => { play('breath'); } });
  await tell(14, 16, { '使埃及河澄清': () => { skyTo('dawn', 5); for (let i = 0; i < 14; i++) later(i * 0.25, () => glint(at(-4 + (i * 7 % 10), -10 + (i * 7 % 24)), 0.3, -2 - i % 3 * 0.6, '#e8ffff', 6)); play('harp'); }, '像油緩流': 'splash', '荒廢淒涼': 'wind', '用這哀歌去哀哭': () => { singers.forEach((person, index) => later(index * 0.3, () => weep(person, 4))); play('flute'); } }, { endHold: 3 }); await close();
}

async function inTheDepthsOfTheEarth() {
  // 這一段說到很深、很暗的地方，我們只看遠遠的影子。以前很兇、很多人怕的大國，亞述、以攔，都在這裡，一動也不動。沒有誰比誰厲害
  const kings = sheolOfKings(); await arrive(CENTRE, '走進很深的地方');
  await tell(17, 21, { '為埃及群眾哀號': 'flute', '美麗勝過誰呢': 'word', '強盛的勇士': () => { kings.rise(); } });
  await tell(22, 25, { '亞述和她的眾民': () => { glint(kings[0].p.x, 2, -2, '#a8b0d8', 20); play('low'); }, '坑中極深之處': 'breath', '以攔也在那裡': () => { glint(kings[2].p.x, 2, -2, '#a8b0d8', 20); play('low'); }, '擔當羞辱': () => { kings.forEach(person => person.face('sit')); } }, { endHold: 3 }); await close();
}

async function allLaidDown() {
  // 盾牌和刀，都放在地上，生鏽了。米設、土巴、以東、北方的王子，一個一個都安靜了。再有力氣的人，也不能永遠站著。只有上帝，一直都在
  insideTheCave({ mouth: at(7, 15), mood: 'silent', light: 1.1 }); const heaps = [[0.4, 0.2], [1.8, 2.8], [3.2, 5.4], [4.6, 8]].map((spot, index) => thing(index % 2 ? 'bigshield' : 'weaponheap', spot, -1 - index % 2 * 0.4, { scale: index % 2 ? 0.56 : 0.46 })), pharaoh = shades([['prince', at(2.5, 4.2), -0.4]], { colour: '#7078a0' })[0]; pharaoh.face('sit'); await arrive(CENTRE, '走到放滿盾牌的地方');
  await tell(26, 28, { '米設、土巴': () => { glint(heaps[0].p.x, 1.4, -0.6, '#a8b0d8', 16); play('low'); }, '頭枕刀劍': 'clang', '法老啊': () => { pharaoh.face('down'); play('horn'); } });
  await tell(29, 32, { '以東也在那裡': () => { glint(heaps[1].p.x, 1.8, -0.8, '#a8b0d8', 16); play('low'); }, '北方的眾王子': () => { glint(heaps[2].p.x, 1.4, -0.6, '#a8b0d8', 16); play('low'); }, '受安慰': 'flute', '我任憑法老': () => { pharaoh.face('sit'); heaven(at(2.5, 4.2), { rest: 0.3 }).pulse(1.4); play('breath'); brickMark(32, { y: 0.8 }); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [theBigFishInTheNet, theStarsGoDark, waterClearAsOil, inTheDepthsOfTheEarth, allLaidDown];
