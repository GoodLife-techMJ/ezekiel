// 以西結書第二十六章：波浪湧來；馬蹄和塵土；下位的君王；深水漫過
import { Actor, G, bg, glint, later, onUpdate, petals, play, setMood, tween, wind } from './kit.js';
import { brickMark, sail, tyreSea } from './ezekielstage.js';
import { northRiders } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, land, role, thing } from './proverbstage.js';
import { moonByNight, stirDust } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { farLights, quake } from './battle.js';

async function likeWavesOfTheSea() {
  // 泰爾是一座蓋在小島上的城，做生意賺了好多錢。她聽見耶路撒冷壞掉了，竟然說：啊哈，這下生意都是我的了！上帝說：好多國家會像海浪一樣，一波一波打過來
  const sea = tyreSea('morning'), seer = role('以西結', [-0.8, -2], { pose: 'side' }); void seer; sail('ship', [6.6, 14], [-2, -2], 26, { z: -4.6, scale: fit(0.3, 0.36) }); await arrive(CENTRE, '走到看得見泰爾的海邊');
  await tell(1, 3, { '泰爾向耶路撒冷說': () => { glint(sea.city.p.x, 4, -7, '#ffd890', 60); play('chime'); }, '阿哈': 'word', '如同海使波浪湧上來': () => { sea.showWaves(); sea.rise(0.8, 3); skyTo('storm', 4); play('bigsplash'); } });
  await tell(4, 6, { '拆毀她的城樓': () => { quake(0.24, 1.4); play('crash'); stirDust(sea.city.p.x, 30, 8); }, '淨光的磐石': () => { play('splash'); }, '曬網的地方': () => { sea.rise(0.3, 3); play('flute'); }, '他們就知道我是耶和華': 'chime' }, { endHold: 3 }); await close();
}

async function hoovesAndDust() {
  // 從北方來了好多好多馬，跑得地都在抖，塵土飛起來，把天都遮住了。大大的撞錘撞著城牆。最後，石頭和木頭都掉進海裡，只剩下一塊光光的大石頭，漁夫在上面曬網子
  land('dust', 'coast', 'war', { hill: 0.5, grass: 160, flowers: 0, trees: [] }); const wall = new Actor('babylonwall', at(3, 5.6), -4, { scale: fit(0.5, 0.62), sink: 0.05, shadow: false }), tower = thing('siegetower', [-2.4, -6], -2.2, { scale: fit(0.44, 0.56) }), riders = northRiders(fit(4, 8), { spot: [-5, -12], z: -6.4 }); await arrive(CENTRE, '走到塵土飛起來的地方');
  await tell(7, 9, { '諸王之王': 'horn', '造臺築壘': () => { tower.to(at(0.4, 1), undefined, 5); play('rumble'); }, '安設撞城錘': () => { [0, 0.9, 1.8].forEach(seconds => later(seconds, () => { quake(0.22, 0.4); play('thud'); stirDust(wall.p.x, 18, 3); })); } });
  await tell(10, 11, { '塵土揚起遮蔽你': () => { riders.ride?.(fit(5, 9), 5); stirDust(at(0, 0), 60, 20); wind(90, 24); play('rumble'); }, '震動': () => quake(0.3, 1.6), '堅固的柱子': 'crash' });
  const rock = await changeScene(() => { const sea = tyreSea('dusk', { mood: 'grief', city: false }), net = new Actor('netrock', at(1.6, 3), -4.4, { y: -0.1, scale: fit(0.66, 0.86), sink: 0, shadow: false }), fisher = folk(['father', [0.2, 0.4], 0.2, 'teal'])[0]; standBy(CENTRE); return { sea, net, fisher }; });
  await tell(12, 14, { '都拋在水中': () => { play('bigsplash'); petals(26, rock.net.p.x, 6, ['#d8f0ff', '#c8b898']); }, '彈琴的聲音': () => { setMood('silent'); play('harp'); }, '曬網的地方': () => { glint(rock.net.p.x, 2, -4, '#ffd890', 30); rock.fisher.face('side'); play('flute'); }, '不得再被建造': 'low' }, { endHold: 3 }); await close();
}

async function kingsOnTheGround() {
  // 海島的國王們聽見泰爾倒下的聲音，嚇了一跳。他們從王位上站起來，把漂亮的衣服脫掉，坐在地上發抖，說：那麼有名的城，怎麼會就這樣沒有了呢？
  openGround({ ...SKY.bronze, place: 'coast' }, { mood: 'grief', hill: 0.6, grass: 240, flowers: 0, sun: null, trees: [[at(-4.8, -11), -6, 'palm'], [at(5.6, 13), -6, 'palm']] }); const kings = folk(['oldking', [0.6, 0.6], -0.8, 'purple'], ['youngking', [2, 3.2], -1, 'crimson'], ['queen', [3.4, 5.8], -0.8, 'azure']), seats = [[0.6, 0.6], [2, 3.2], [3.4, 5.8]].map(spot => thing('ivorythrone', spot, -1.8, { scale: fit(0.4, 0.5) })); void seats; kings.forEach(person => person.face('down')); await arrive(CENTRE, '走到靠海的王位前面');
  await tell(15, 16, { '海島豈不都震動': () => { quake(0.3, 2); play('rumble'); kings.forEach(person => person.face('side')); }, '脫下花衣': () => { kings.forEach((person, index) => later(index * 0.4, () => { person.wear('sack'); play('low'); })); }, '坐在地上': () => { kings.forEach(person => person.face('sit')); }, '時刻發抖': () => { let left = 6; onUpdate(dt => { left -= dt; if (left > 0) kings.forEach((person, index) => { person.p.x += Math.sin(G.time * 38 + index) * 0.004; }); }); play('heart'); } });
  await tell(17, 18, { '作起哀歌': () => { play('harp'); play('flute'); }, '有名之城': 'chime', '都必戰兢': 'drum', '都驚惶': () => { skyTo('dusk', 3); play('low'); } }, { endHold: 3 }); await close();
}

async function deepWaterCoversHer() {
  // 夜裡的海，深深的，黑黑的。水慢慢漲上來，蓋過城牆，蓋過塔頂。後來，再也沒有人找得到她。只有星星照在水面上
  const sea = tyreSea({ ...SKY.night, stars: 1.6 }, { mood: 'grief', ruined: 1, spot: [1.6, 3] }), seer = role('以西結', [-0.8, -2], { pose: 'side' }); moonByNight(0.22, 0.3); await arrive(CENTRE, '走到夜裡的海邊');
  await tell(19, 21, { '使深水漫過你': () => { play('bigsplash'); bg(tween(9, t => { sea.city.p.y = 0.1 - t * 6.4 * sea.city.mesh.scale.y; })); }, '下入陰府': 'low', '久已荒涼': 'whale', '在活人之地': () => { heaven(at(1.6, 3), { rest: 0.4, z: -6 }).pulse(1.6); play('light'); }, '永尋不見': () => { setMood('silent'); seer.face('glum'); farLights(5); play('flute'); brickMark(26); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [likeWavesOfTheSea, hoovesAndDust, kingsOnTheGround, deepWaterCoversHer];
