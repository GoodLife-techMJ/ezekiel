// 以西結書第四十五章：聖供地；公道的天平；獻上的供物；守節七日
import { Beast, bg, glint, later, petals, play, setMood, tally } from './kit.js';
import { brickMark, measureAlong, measurer, sharedLand, visionCourt, visionGate } from './ezekielstage.js';
import { CENTRE, at, fit, folk, land, market, pay, role, thing } from './proverbstage.js';
import { walkTo } from './troupe.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home } from './town.js';
import { inHands } from './land.js';

async function aHolyPortion() {
  // 分土地的時候，先留一塊給上帝，放在正中間。那裡有聖殿，有祭司的家，有利未人的家，旁邊是大家的城。王也有自己的地，所以上帝說：王不可以再搶別人的
  land('dawn', 'goodland', 'still', { hill: 1.2, grass: 520, flowers: 0.4, trees: ['olive', 'fig'] }); const map = sharedLand([2.4, 4.4], { done: 0 }), guide = measurer([0.6, 1]), prophet = role('年長的以西結', [-0.6, -1.6], { pose: 'side' }); void prophet; await arrive(CENTRE, '走到大大的地圖前面');
  await tell(1, 3, { '聖供地': () => { map.setArt('landmap:8'); glint(map.p.x, 5, -4, '#fff0a0', 60); play('light'); }, '長二萬五千肘': () => { tally('長', 0, 25000, '肘', 3); measureAlong(guide, [1, 1.8], [3.8, 7], { count: 6, seconds: 2.6, y: 2, z: -3.6 }); }, '是至聖的': 'star' });
  await tell(4, 6, { '房屋之地': 'thud', '利未人': 'chime', '屬城的地業': () => { glint(map.p.x, 4, -4, '#c8f0a0', 24); play('pop'); } });
  await tell(7, 8, { '歸王之地': () => { [-1, 1].forEach(side => glint(map.p.x + side * 1.6, 4.6, -4, '#d0a0f0', 24)); play('horn'); }, '必不再欺壓我的民': () => { const king = folk(['goodking', [4.6, 8.8], -0.7, 'purple'])[0]; king.a.u.uBirth.value = 0.001; bg(king.a.birth(0.8)); king.face('side', true); play('harp'); } }, { endHold: 3 }); await close();
}

async function anHonestScale() {
  // 上帝對王說：夠了，不要再搶人家的東西！市場裡，天平要公道，裝麥子的斗、裝油的桶，都要一樣大，不可以偷偷騙人。買的人、賣的人，都笑咪咪的
  market('morning', 'salem', 'city', { stalls: [0, 1, 2, 3], clear: 0 }); const scale = thing('silverscale', [1.6, 2.6], -0.5, { scale: fit(0.6, 0.72) }), seller = folk(['merchant', [2.8, 4.6], -0.7, 'teal'])[0], buyer = folk(['mother', [0.5, 0.6], -0.7, 'rose'])[0], king = folk(['goodking', [4, 7], -0.8, 'purple'])[0], jars = [['grainear', 3.4], ['oiljar', 4.2]].map(([art, x], index) => thing(art, [x, 5.6 + index * 0.8], -0.2, { scale: 0.34 })); void jars; seller.face('side', true); buyer.face('side'); await arrive(CENTRE, '走進熱鬧的市場');
  await tell(9, 9, { '應當知足': () => { heaven(king.p.x, { rest: 0.4 }).pulse(1.2); king.face('up'); play('horn'); }, '施行公平和公義': 'chime' });
  await tell(10, 12, { '公道天平': () => { scale.tip(0.1, 0.5); later(0.8, () => scale.tip(0, 0.8)); glint(scale.p.x, 2.4, 0, '#ffffff', 40); play('clang'); }, '大小要一樣': () => { play('pop'); pay(buyer, seller, 4); }, '為你們的彌那': () => { [buyer, seller].forEach(person => person.face('down')); tally('共', 0, 60, '舍客勒', 2.4); play('harp'); } }, { endHold: 3 }); await close();
}

async function giftsForTheFeast() {
  // 大家排隊來送禮物：一點點麥子、一點點油，兩百隻羊裡面選一隻小羊。不用很多，每個人都拿得出來。王把大家的禮物收在一起，在節日獻給上帝
  visionCourt('noon', { mood: 'psalm', where: 'moriah', sun: [0.16, 0.24] }); const gate = visionGate([3.8, 7], { z: -5, scale: fit(0.44, 0.58), open: 1, y: 0.72 }), king = folk(['goodking', [3.2, 5.6], -1, 'purple'])[0], line = folk(['father', [0.2, 0.2], -0.6, 'ochre'], ['mother', [1, 1.5], -0.8, 'rose'], ['youth', [1.8, 2.8], -0.6, 'moss']), lamb = new Beast('sheep', at(-0.8, -1.6), -0.6, { s: 0.5 }); void gate; king.face('side', true); line.forEach((person, index) => { person.face('side'); inHands(person, ['sheaf', 'oiljar', 'basketwide'][index], { scale: [0.34, 0.24, 0.26][index] }); }); await arrive(CENTRE, '走到排隊的人後面');
  await tell(13, 15, { '一賀梅珥麥子': () => { glint(line[0].p.x, 1.7, 0, '#ffe08a', 14); play('pop'); }, '所分定的油': () => { glint(line[1].p.x, 1.7, 0, '#ffd070', 14); play('splash'); }, '一隻羊羔': () => { lamb.sp = 1; bg(lamb.go(at(-0.2, -0.4), -0.5)); play('sheep'); } });
  await tell(16, 17, { '奉上這供物': () => { line.forEach(person => { person.sp = 1; bg(walkTo(person, person.p.x + fit(0.6, 1.2), person.p.z)); }); play('step'); }, '王的本分': () => { king.face('up'); play('horn'); }, '為以色列家贖罪': () => { heaven(king.p.x, { rest: 0.3 }).pulse(1.1); play('light'); play('harp'); } }, { endHold: 3 }); await close();
}

async function keepTheFeastSevenDays() {
  // 正月十四日的晚上，月亮圓圓的，是逾越節。大家吃扁扁的、沒有發酵的餅，一起過節七天。秋天，七月十五日，再過一次節，也是七天
  home({ hemiI: 0.74, keyI: 0.5 }, { centre: CENTRE + fit(1.6, 2.4), table: true, family: false, mood: 'rest', door: 24, lamps: [CENTRE - fit(2.6, 6.6), CENTRE + fit(5, 9)] }); const family = folk(['father', [0.2, 0.2], -0.7, 'ochre'], ['mother', [3.6, 5.8], -0.7, 'rose'], ['boy', [0.9, 1.2], -1.4, 'sun'], ['elder', [2.8, 4.4], -1.5, 'wool']); family.forEach((person, index) => { person.face('sit'); if (index < 2) inHands(person, 'barleycake', { scale: 0.3 }); }); await arrive(CENTRE, '走進過節的家');
  await tell(18, 20, { '潔淨聖所': 'chime', '殿的門柱上': 'step', '為殿贖罪': 'light' });
  await tell(21, 23, { '逾越節': () => { play('horn'); setMood('psalm'); }, '守節七日': () => { tally('第', 1, 7, '日', 4); play('harp'); }, '無酵餅': () => { family.slice(0, 2).forEach(person => glint(person.p.x, 1.6, 0, '#ffe8b0', 12)); play('pop'); } });
  await tell(24, 25, { '加油一欣': 'splash', '七月十五日': () => { play('horn'); petals(24, at(1.6, 2.4), 10, ['#e8a040', '#c86830', '#ffd070']); }, '油的條例一樣': () => { family.forEach(person => person.face('up')); play('harp'); brickMark(45, { y: 0.8 }); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [aHolyPortion, anHonestScale, giftsForTheFeast, keepTheFeastSevenDays];
