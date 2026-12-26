// 以西結書第七章：結局到了；開花的杖；拋掉的金銀；華美的殿；求不到平安
import { bg, glint, later, petals, play, setMood, tweenEnv, wind } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { CENTRE, at, fit, folk, land, market, pay, role, thing } from './proverbstage.js';
import { birdFlight, shades, skyTo } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown, village } from './town.js';
import { inHands } from './land.js';
import { cedarHall } from './citadel.js';
import { goldenHall } from './temple.js';
import { blowHorn, quake } from './battle.js';

async function theEndHasCome() {
  // 沙漏裡的沙，一粒一粒往下掉，快要掉完了。太陽也快下山了。上帝說：結局到了。這句話說了好多次，因為很重要，也因為他很捨不得
  land('scorch', 'drycanaan', 'hold', { hill: 0.9, grass: 60, flowers: 0, trees: ['stump', 'stump'] }); const prophet = role('以西結', [-0.8, -2], { pose: 'side' }), glass = thing('hourglass', [1.5, 2.4], -1.4, { scale: fit(0.9, 1.1) }), town = farTown(at(2.6, 6), -11, { scale: fit(0.4, 0.5), wings: 0, seed: 3 }); void town; await arrive(CENTRE, '走到沙漏旁邊');
  await tell(1, 4, { '結局到了': () => { glint(glass.p.x, 2.4, -1, '#ffd070', 30); play('horn'); }, '結局已經臨到': () => { play('drum'); skyTo('ember', 7); }, '必不顧惜': 'low', '你就知道我是耶和華': () => { prophet.face('up'); play('chime'); } });
  await tell(5, 9, { '獨有一災': 'thunder', '看哪，來到了': () => { quake(0.2, 1.4); play('rumble'); }, '日子近了': () => { petals(20, glass.p.x, 0.6, ['#e8c070', '#c89040']); play('rain'); }, '傾在你身上': () => { wind(70, 20); play('wind'); }, '擊打你的': () => { skyTo('night', 4, { stars: 0.6 }); glass.tip(1.4, 1); play('crash'); prophet.face('glum'); } }, { endHold: 3 }); await close();
}

async function theRodHasBlossomed() {
  // 一根棍子開了花，不是好看的花，是驕傲開的花。市場裡，買東西的人不要太高興，賣東西的人也不用太難過，因為很快，這些東西誰都帶不走了
  market('noon', 'salem', 'hold', { stalls: [0, 1], clear: 0 }); const rod = thing('almondtwig', [0.6, 0.8], -0.6, { scale: 0.7, hidden: true }), buyer = folk(['merchant', [2, 3.2], -0.8, 'plum'])[0], seller = folk(['father', [3.2, 5.2], -0.8, 'clay'])[0]; buyer.face('side'); seller.face('side', true); inHands(buyer, 'winebag', { scale: 0.16, dy: 0.6 }); await arrive(CENTRE, '走進市場');
  await tell(10, 11, { '日子快到了': 'horn', '杖已經開花': () => { rod.show(1.2, 'creak'); petals(18, rod.p.x, 1.6, ['#f8d0d8', '#e890a0', '#c04858']); }, '強暴興起': () => { rod.setArt('thornhedge'); rod.size(0.6, 0.6); play('crack'); } , '無一存留': 'low' });
  await tell(12, 13, { '買主不可歡喜': () => { buyer.face('glum'); play('breath'); }, '賣主不可愁煩': () => { seller.face('up'); play('flute'); }, '烈怒': () => { skyTo('storm', 4); play('thunder'); wind(50, 18); }, '再得所賣的': () => { pay(buyer, seller, 4); }, '誰都不得歸回': () => { buyer.leave(1.4); seller.face('glum'); play('low'); } }, { endHold: 3 }); await close();
}

async function goldInTheStreet() {
  // 角吹響了，可是沒有人敢出去。逃到山上的人，像山谷裡的鴿子那樣咕咕地哭。他們把銀子丟在街上，把金子當成髒東西，因為錢救不了他們
  land('mist', 'ridge', 'grief', { hill: 1.8, grass: 300, flowers: 0, trees: ['pine', 'oak'] }); const watchman = folk(['gatekeeper', [-1, -2.4], -0.8, 'teal'])[0], runaway = folk(['man', [1.2, 2], -0.8, 'sack'], ['mother', [2.2, 3.6], -1, 'dim'], ['elder', [3.2, 5.4], -0.8, 'sack']); runaway.forEach(person => person.face('sit')); await arrive(CENTRE, '走到起霧的山上');
  await tell(14, 16, { '他們已經吹角': () => { watchman.face('side'); blowHorn(watchman); }, '無一人出戰': () => { watchman.face('glum'); play('breath'); }, '在外有刀劍': 'clang', '谷中的鴿子哀鳴': () => { birdFlight([at(-5, -11), 5, -5], [at(1.6, 3), 4, -4], { kind: 'dove', seconds: 4, scale: 0.6 }); play('bird'); weep(runaway[1], 5); } });
  const street = await changeScene(() => { village({ ...SKY.dusk, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'grief', spacing: 6, sun: null }); const people3 = folk(['wealthy', [0.6, 1], -0.6, 'plum'], ['queen', [2.4, 4], -0.8, 'crimson']); people3.forEach(person => person.face('side')); standBy(CENTRE); return { people3 }; });
  await tell(17, 19, { '膝弱如水': () => { street.people3[1].face('sit'); play('splash'); }, '用麻布束腰': () => { street.people3.forEach(person => person.wear('sack')); play('low'); }, '銀子拋在街上': () => { for (let i = 0; i < 10; i++) later(i * 0.16, () => { thing(i % 3 ? 'silver' : 'goldlump', [1 + (i % 5) * 0.8, 1.6 + (i % 5) * 1.6], -0.1 + (i % 3) * 0.12, { scale: 0.34 }); play('clang'); }); }, '不能救他們': () => { street.people3[0].face('glum'); play('breath'); }, '絆腳石': () => { skyTo('night', 3); play('thud'); } }, { endHold: 3 }); await close();
}

async function theBeautifulHouse() {
  // 聖殿好漂亮，柱子高高的，亮晶晶的。可是有人在裡面放了假神。上帝說：我要轉過臉去，讓外邦人進來搶。燈一盞一盞地滅了
  goldenHall({ centre: CENTRE, mood: 'hold', light: 0.8 }); const idols = [[-1.6, -4.4], [3, 5.6]].map((spot, index) => thing(index ? 'idol' : 'baal', spot, -1.4, { scale: 0.46, hidden: true })), seer = role('以西結', [0.4, 0.6], { pose: 'side' }); await arrive(CENTRE, '走進華美的殿');
  await tell(20, 22, { '建立得威嚴': () => { glint(at(1, 2), 4, -3, '#ffe08a', 70); play('light'); }, '可憎可厭的偶像': () => { idols.forEach((item, index) => later(index * 0.4, () => item.show(0.6, 'low'))); seer.face('glum'); }, '交付外邦人': () => { play('drum'); shades([['soldier', at(6, 11), -2.4], ['raider', at(6.8, 12.4), -2.6]]).forEach(person => { person.sp = 1.4; bg(walkTo(person, person.p.x - fit(2.6, 5), person.p.z)); }); }, '轉臉不顧': () => { tweenEnv({ hemiI: 0.24, keyI: 0.16 }, 3); setMood('silent'); play('breath'); }, '強盜也必進去': () => { play('crash'); seer.face('bow'); } }, { endHold: 3 }); await close();
}

async function noPeaceToBeFound() {
  // 大家到處找平安，跑去問先知、問祭司、問長老，可是誰也答不出來。國王坐在那裡，好難過。壞事一件接一件，像風聲一陣接一陣
  cedarHall({ dim: true, mood: 'grief', throne: at(1.8, 3.4) }); const king = folk(['oldking', [1.8, 3.4], -2.6, 'dim'])[0], asking = folk(['man', [0.2, 0.4], -0.8, 'clay'], ['priest', [3.4, 6], -0.9, 'linen'], ['elder', [-1.2, -2.6], -0.9, 'wool']); king.face('sit'); asking.forEach((person, index) => person.face('side', index === 1)); await arrive(CENTRE, '走進王坐著的地方');
  await tell(23, 25, { '製造鎖鍊': () => { thing('bronzechain', [0.8, 1.4], -0.3, { scale: 0.5 }); play('clang'); }, '佔據他們的房屋': 'drum', '他們要求平安': () => { asking[0].face('pray'); play('flute'); }, '卻無平安可得': () => { asking[0].face('glum'); play('low'); } });
  await tell(26, 27, { '風聲接連風聲': () => { wind(80, 22); play('wind'); }, '向先知求異象': 'breath', '長老設的謀略': () => { asking.forEach(person => person.face('glum')); }, '君要悲哀': () => { king.face('glum'); weep(king, 5); }, '手都發顫': 'heart', '他們就知道我是耶和華': () => { heaven(at(0.2, 0.4), { rest: 0.4 }).pulse(2); asking[0].face('up'); play('light'); brickMark(7, { y: 0.8 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [theEndHasCome, theRodHasBlossomed, goldInTheStreet, theBeautifulHouse, noPeaceToBeFound];
