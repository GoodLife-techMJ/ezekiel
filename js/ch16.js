// 以西結書第十六章：丟在田野；穿上繡花衣；忘了從前；街上的高臺；拆毀的高臺；三姊妹；永遠的約
import { G, bg, fire, glint, glow, later, petals, play, setMood, tween, tweenEnv } from './kit.js';
import { bareTrees, brickMark } from './ezekielstage.js';
import { rainbow } from './garden.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, pay, role, thing } from './proverbstage.js';
import { stirDust, sunrise } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown, village } from './town.js';
import { inHands, onHead } from './land.js';
import { openGround } from './kingdom.js';
import { cedarHall } from './citadel.js';
import { quake, smokeColumn } from './battle.js';

async function leftInTheField() {
  // 上帝說了一個故事，故事裡的小女孩就是耶路撒冷。她一出生，就被丟在田裡，沒有人洗她、抱她。上帝走過去，看見了她，對她說：你要活下去！她就活了，一天一天長大
  land('mist', 'fields', 'grief', { hill: 0.8, grass: 620, flowers: 0.2, trees: ['poplar', 'olive'] }); const baby = thing('newborn:0', [1, 1.6], -0.4, { scale: 0.62 }), passers = shades([['man', at(3, 5), -3.6], ['woman', at(3.9, 6.6), -3.8]]); await arrive(CENTRE, '走進有霧的田裡');
  await tell(1, 5, { '在迦南地': 'low', '沒有為你斷臍帶': () => { play('flute'); passers.forEach(person => person.face('side', true)); }, '也沒有用布裹你': 'wind', '扔在田野': () => { passers.forEach(person => person.leave(1.6)); setMood('silent'); play('breath'); } });
  await tell(6, 7, { '我從你旁邊經過': () => { heaven(baby.p.x, { rest: 0.7 }).pulse(2.2); setMood('strings'); play('light'); }, '仍可存活': () => { glint(baby.p.x, 1.2, 0, '#ffd8a0', 30); play('heart'); }, '漸漸長大': () => { skyTo('morning', 4); petals(40, baby.p.x, 12, ['#ffc0d0', '#ffe8a0', '#ffffff']); baby.hide(0.8); const child = folk(['girl', [1, 1.6], -0.4, 'wool'])[0]; child.a.u.uBirth.value = 0.001; bg(child.a.birth(1.2)); child.face('up'); play('chime'); } }, { endHold: 3 }); await close();
}

async function dressedLikeAQueen() {
  // 上帝用自己的衣服把她包起來，說：你是我的。他替她洗乾淨，給她穿繡花的衣服、軟軟的鞋子，戴上手鐲、項鍊、耳環和冠冕。她吃的是細麵、蜂蜜和油，漂亮得像王后
  cedarHall({ dim: false, mood: 'strings', throne: at(4, 8) }); const girl = role('長大的女子', [0.8, 1.2], { pose: 'glum', garb: 'wool' }), maids = folk(['maid', [2.4, 4], -0.9, 'sky'], ['handmaid', [-0.6, -1.4], -0.9, 'rose']); maids.forEach((person, index) => person.face('side', index === 0)); const gifts = [['sandals', 0.5], ['armlet', 0.5], ['goldnecklace', 0.6], ['nosering', 0.5], ['crown', 0.5]].map(([art, scale], index) => thing(art, [-1.2 + index * 1.15, -2 + index * 2], -1.6, { scale, y: fit(4.2, 4), hidden: true, glow: 0.4 })); await arrive(CENTRE, '走進香柏木的屋子');
  await tell(8, 10, { '用衣襟搭在你身上': () => { girl.wear('purple'); heaven(girl.p.x, { rest: 0.5 }).pulse(2.2); play('light'); }, '你就歸於我': () => { heart(girl, { power: 1.2 }).beat(); play('heart'); }, '用水洗你': 'splash', '繡花衣服': () => { girl.wear('coloured'); girl.face('down'); play('harp'); }, '海狗皮鞋': () => gifts[0].show(0.6, 'chime') });
  await tell(11, 14, { '將鐲子戴在你手上': () => gifts[1].show(0.6, 'chime'), '將金鍊戴在你項上': () => gifts[2].show(0.6, 'chime'), '將環子戴在你鼻子上': () => gifts[3].show(0.6, 'chime'), '將華冠戴在你頭上': () => { gifts[4].show(0.4, 'chime'); later(0.7, () => { gifts[4].to(girl.p.x, 2.7, 1); later(1, () => { gifts[4].hide(0.2); onHead(girl, 'crown', { scale: 0.34, dy: 1.78 }); play('light'); }); }); }, '吃的是細麵': 'pop', '王后的尊榮': () => { petals(40, girl.p.x, 9, ['#ffe08a', '#ffc0d0', '#ffffff']); play('horn'); maids.forEach(person => person.face('bow')); } }, { endHold: 3 }); await close();
}

async function sheForgotTheBeginning() {
  // 她開始只看自己多漂亮，忘記是誰把她抱起來的。她把繡花衣服掛在山上，把金子銀子做成假神，把細麵、油和蜂蜜，都擺在假神前面。上帝的心好痛好痛
  land('harvest', 'highland', 'hold', { hill: 1.5, grass: 420, flowers: 0.2, trees: ['oak', 'oak'] }); const lady = role('長大的女子', [0.2, 0.2], { pose: 'side', garb: 'coloured' }); onHead(lady, 'crown', { scale: 0.34, dy: 1.78 }); const booth = thing('streetbooth:0', [2.2, 3.8], -1.8, { scale: fit(0.46, 0.56) }), image = thing('goldlump', [1.2, 1.8], -0.6, { scale: 0.5 }); await arrive(CENTRE, '走到山上的高處');
  await tell(15, 18, { '仗著自己的美貌': () => { petals(16, lady.p.x, 4, ['#ffe08a', '#ffb0c0']); play('harp'); }, '在高處結彩': () => { glint(booth.p.x, 3, -1.4, '#ff90b0', 30); play('chime'); }, '製造人像': () => { fire(image.p.x, -0.7, 0.75, 0.6, 0.8); play('fire'); later(1.6, () => { image.setArt('idol'); play('clang'); glint(image.p.x, 1.6, 0, '#ffd860', 30); }); }, '繡花衣服給他披上': () => { lady.wear('wool'); play('low'); } });
  await tell(19, 22, { '細麵、油，和蜂蜜': () => { ['bread', 'oiljar', 'honeycomb'].forEach((art, index) => thing(art, [0.7 + index * 0.5, 1 + index * 0.8], -0.1, { scale: 0.26 })); play('pop'); }, '兒女焚獻給他': () => { tweenEnv({ hemiI: 0.26, keyI: 0.16 }, 3); setMood('silent'); play('low'); lady.face('glum'); }, '並未追念': 'flute', '幼年赤身露體': () => { const memory = thing('newborn:0', [0.2, 0.2], -0.8, { scale: 0.6, y: 3.2, hidden: true, glow: 0.6 }); memory.show(1.4, 'heart'); later(4, () => memory.hide(1.6)); } }, { endHold: 3 }); await close();
}

async function towersAtEveryCorner() {
  // 她在每一條街口都蓋了掛花布的高臺，招呼路過的人，還把自己的寶貝一樣一樣送出去。那些人拿了就走，沒有一個真心愛她。她的家裡，燈一直亮著，沒有人回去
  village({ ...SKY.dusk, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'hold', spacing: 6.4, sun: null }); const booths = [[1.8, 3], [5.2, 9.4]].map(spot => thing('streetbooth:0', spot, -2, { scale: fit(0.42, 0.5) })), lady = role('長大的女子', [0.8, 1.2], { pose: 'side', garb: 'coloured' }), strangers = shades([['man', at(2.8, 4.8), -0.8], ['soldier', at(3.7, 6.2), -0.9], ['merchant', at(4.6, 7.6), -0.8]], { colour: '#5c4858' }); void booths; strangers.forEach(person => person.face('side', true)); await arrive(CENTRE, '走進傍晚的街口');
  await tell(23, 27, { '你有禍了': 'thunder', '各街上做了高臺': () => { booths.forEach(booth => glint(booth.p.x, 3, -1.6, '#ff90b0', 20)); play('chime'); }, '埃及人': () => { pay(lady, strangers[0], 5); play('low'); }, '減少你應用的糧食': 'wind', '為你羞恥': 'breath' });
  await tell(28, 31, { '亞述人': () => { pay(lady, strangers[1], 5); }, '迦勒底': () => { pay(lady, strangers[2], 5); }, '何等懦弱': () => { heart(lady, { power: 0.6 }).beat(); play('heart'); }, '藐視賞賜': 'low' });
  await tell(32, 34, { '不接丈夫': () => { const lamp = lampOn([-0.8, -2.4], -2.4, { lit: true, scale: 0.6 }); void lamp; play('flute'); }, '賄賂他們': () => { strangers.forEach(person => person.leave(2)); play('step'); }, '人並不贈送你': () => { skyTo('night', 3); lady.wear('wool'); lady.face('glum'); setMood('grief'); } }, { endHold: 3 }); await close();
}

async function theTowersComeDown() {
  // 她送禮物的那些人，反過來搶她。高臺倒了，花布破了，漂亮的東西都被拿走。這一幕，我們只看倒下來的高臺。最後，上帝說：我要安靜下來，不再生氣了
  openGround({ ...SKY.deepnight, place: 'salem', stars: 0, hemiI: 0.46, keyI: 0.36 }, { mood: 'war', hill: 1, grass: 80, flowers: 0, sun: null, trees: [] }); const booths = [[0.6, 0.6], [2.8, 4.8], [5, 9]].map((spot, index) => thing('streetbooth:0', spot, -2 - index * 0.3, { scale: fit(0.44, 0.54) })), torches = [[3.8, 7], [4.8, 9], [6, 11]].map(spot => glow(at(...spot), 2.6, -4.6, () => 0.7 + Math.sin(G.time * 9 + spot[0]) * 0.1, { c: '#ff8038', dist: 7, k: 10 })); void torches; bareTrees([-4.4, -10]); const seer = role('以西結', [-1.2, -3], { pose: 'side' }); await arrive(CENTRE, '走到黑暗的街上');
  await tell(35, 38, { '要聽耶和華的話': () => { heaven(seer.p.x, { rest: 0.3 }).pulse(1.8); play('horn'); }, '從四圍攻擊你': () => { play('drum'); quake(0.14, 1.4); shades([['soldier', at(6, 11), -3.4], ['soldier', at(7, 12.6), -3.6], ['raider', at(7.8, 14), -3.4]]).forEach(person => { person.sp = 1.4; bg(walkTo(person, person.p.x - fit(2, 4), person.p.z, true)); }); }, '好像官長審判': 'low' });
  await tell(39, 43, { '拆毀你的圓頂花樓': () => { booths.forEach((booth, index) => later(index * 0.7, () => { booth.setArt('streetbooth:1'); play('crash'); stirDust(booth.p.x, 30, 4); quake(0.2, 0.5); })); }, '用火焚燒你的房屋': () => { const smoke = smokeColumn(at(3.4, 6), -4, { rate: 16, strength: 0.8, size: 0.12 }); void smoke; play('fire'); }, '我要安靜不再惱怒': () => { setMood('silent'); play('breath'); skyTo('mist', 5); seer.face('bow'); }, '幼年的日子': 'flute' }, { endHold: 3 }); await close();
}

async function threeSisters() {
  // 上帝說，耶路撒冷有兩個姊妹：左邊是撒馬利亞，右邊是所多瑪。所多瑪的人吃得飽飽的，卻不肯幫助窮人。耶路撒冷做的，比她們兩個還糟糕呢
  openGround({ ...SKY.bronze, place: 'moabhighland' }, { mood: 'hold', hill: 1.1, grass: 300, flowers: 0, sun: null, trees: [] }); const towns = [[-3, -7.6, 0.4, 21], [1, 1.2, 0.56, 5], [4.6, 9.8, 0.4, 13]].map(([phone, wide, size, seed]) => farTown(at(phone, wide), -8.6, { scale: size * fit(0.8, 1.05), wings: 0, seed })), women = [role('長大的女子', [1, 1.2], { garb: 'coloured', z: -0.8 }), ...folk(['woman', [-0.6, -2.6], -0.9, 'moss'], ['woman', [2.8, 5.4], -0.9, 'saffron'])], poor = folk(['orphan', [3.8, 7], -0.5, 'sack'])[0]; void towns; poor.face('sit'); await arrive(CENTRE, '走到三座城的中間');
  await tell(44, 47, { '母親怎樣，女兒也怎樣': () => { women.forEach(person => glint(person.p.x, 2, 0, '#ffe0a0', 8)); play('word'); }, '你的姊姊是撒馬利亞': () => { glint(at(-3, -7.6), 2.4, -8, '#c0f0a0', 40); women[1].face('side'); play('chime'); }, '你的妹妹是所多瑪': () => { glint(at(4.6, 9.8), 2.4, -8, '#ffe08a', 40); women[2].face('side', true); play('chime'); }, '比她們更壞': () => { women[0].face('glum'); play('low'); } });
  await tell(48, 52, { '糧食飽足': () => { inHands(women[2], 'basketwide', { scale: 0.3 }); play('pop'); }, '扶助困苦和窮乏人': () => { poor.face('pray'); play('flute'); women[2].face('down'); }, '將她們除掉': 'thunder', '擔當自己的羞辱': () => { women[0].face('bow'); play('breath'); skyTo('dusk', 3); } }, { endHold: 3 }); await close();
}

async function anEverlastingCovenant() {
  // 故事的最後，上帝沒有把她丟掉。他說：我還記得你小時候，我和你約好的事。我要和你立一個永遠的約。你做錯的，我都赦免了。三座城的燈，又一盞一盞亮起來
  openGround({ ...SKY.night, place: 'moabhighland', stars: 1.6 }, { mood: 'grief', hill: 1.1, grass: 420, flowers: 0.5, sun: null, trees: [[at(-4.6, -11), -6, 'olive'], [at(5.4, 13), -6.4, 'olive']] }); const lamps = [{ k: 0 }, { k: 0 }, { k: 0 }], spots = [[-3, -7.6, 0.4, 21], [1, 1.2, 0.56, 5], [4.6, 9.8, 0.4, 13]], towns = spots.map(([phone, wide, size, seed], index) => { glow(at(phone, wide), 3, -7, () => lamps[index].k, { c: '#ffd890', dist: 10, k: 16 }); return farTown(at(phone, wide), -8.6, { scale: size * fit(0.8, 1.05), wings: 0, seed }); }), lady = role('長大的女子', [0.6, 0.6], { pose: 'glum', garb: 'sack' }); void towns; const light = index => { bg(tween(2, t => { lamps[index].k = t; })); towns[index].light(1.4); towns[index].homes.forEach(house => glint(house.p.x, house.p.y + 0.8, house.p.z + 0.4, '#ffd890', 5)); play('chime'); }; await arrive(CENTRE, '走到坐在夜裡的人旁邊');
  await tell(53, 58, { '叫所多瑪': () => light(2), '撒馬利亞和她的眾女': () => light(0), '所多瑪和她的眾女必歸回原位': 'harp', '你和你的眾女': () => light(1), '你就抱愧': () => { lady.face('bow'); play('breath'); } });
  await tell(59, 61, { '背棄盟約的': 'low', '追念在你幼年時': () => { const memory = thing('newborn:1', [0.6, 0.6], -0.8, { scale: 0.62, y: 3, hidden: true, glow: 0.7 }); memory.show(1.4, 'heart'); later(6, () => memory.hide(1.4)); setMood('strings'); }, '立定永約': () => { heaven(lady.p.x, { rest: 0.7 }).pulse(2.2); lady.face('up'); play('light'); }, '姊姊和你妹妹': 'chime' });
  await tell(62, 63, { '我要堅定與你所立的約': () => { skyTo('dawn', 4); sunrise(5); bg(rainbow(at(1, 1.6), 0.6, -9, fit(6.6, 9.4), { w: fit(1.1, 1.5), px: 0.14, k: 0.7 }).form(4)); setMood('light'); play('harp'); }, '赦免你一切所行的': () => { lady.wear('purple'); weep(lady, 4); heart(lady, { power: 1.1 }).beat(); play('heart'); }, '心裡追念': () => { petals(40, lady.p.x, 14, ['#ffffff', '#ffe0a8', '#ffc0d0']); play('chime'); brickMark(16); } }, { endHold: 6.6 }); await close(2);
}

export const SCENES = [leftInTheField, dressedLikeAQueen, sheForgotTheBeginning, towersAtEveryCorner, theTowersComeDown, threeSisters, anEverlastingCovenant];
