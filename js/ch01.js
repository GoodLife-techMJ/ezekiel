// 以西結書第一章：迦巴魯河邊；北方來的雲；四個臉面；輪中套輪；水晶的穹蒼；雲中的虹
import { glint, later, play, setMood, wind } from './kit.js';
import { brickMark, eyesGleam, theGlory } from './ezekielstage.js';
import { babylonCanal, exiles } from './isaiahlands.js';
import { CENTRE, fit, heart, land, role, thing } from './proverbstage.js';
import { skyTo } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { pictureRow } from './visions.js';
import { heaven } from './actors.js';
import { quake } from './battle.js';

async function besideTheRiverChebar() {
  // 很遠、很遠的巴比倫，有一條慢慢流的河。被擄來的人坐在河邊，想念耶路撒冷。有一個年輕的祭司，叫以西結，他站起來抬頭看，天好像一扇門那樣，打開了
  babylonCanal(SKY.dusk, { mood: 'grief' }); const prophet = role('以西結', [0.8, 1], { pose: 'glum' }), others = exiles([[2.2, 3.8], [3, 5.2], [-1, -2.6]], { z: -0.9 }); others.forEach(person => person.face('sit')); await arrive(CENTRE, '走到河邊的人那裡');
  await tell(1, 3, { '以西結': () => { prophet.named(2.4); }, '天就開了': () => { prophet.face('up'); skyTo('glory', 4); heaven(prophet.p.x + 1, { rest: 0.7, width: 0.9 }).pulse(2.4); play('light'); setMood('light'); }, '約雅斤王': 'low', '特特臨到': 'chime', '降在他身上': () => { heart(prophet, { power: 1 }).beat(); play('heart'); others.forEach(person => person.face('up')); } }, { endHold: 3 }); await close();
}

async function aCloudFromTheNorth() {
  // 北邊颳來好大的風，吹來一朵大大的雲，雲裡面有火，一閃一閃的，好像燒得很亮的金子。火裡面，慢慢走出四個活物，有臉，有翅膀，腳像銅一樣發光
  land('dusk', 'urland', 'hold', { hill: 0.2, grass: 260, flowers: 0, trees: ['palm', 'willow'] }); const prophet = role('以西結', [-0.9, -2], { pose: 'side' }), glory = theGlory([2, 3.6], { y: 1 }), storm = thing('whirlcloud:0', [5, 10], -6, { scale: fit(0.5, 0.8), y: fit(4.6, 4), hidden: true }); await arrive(CENTRE, '走進從北方來的風裡');
  await tell(4, 5, { '狂風從北方颳來': () => { wind(120, 24); play('wind'); quake(0.16, 2); }, '一朵': () => { storm.show(1.6, 'thunder'); storm.to(glory.x, fit(4.6, 3.6), 4); later(3, () => { storm.setArt('whirlcloud:1'); play('fire'); quake(0.16, 1); }); }, '光耀的精金': () => { glint(glory.x, 4.6, -4, '#ffd070', 40); play('light'); }, '四個活物': () => { glory.show('creatures', 2); prophet.face('up'); } });
  await tell(6, 9, { '四個翅膀': () => glory.fly(), '光明的銅': () => { [-1, 1].forEach(side => glint(glory.x + side * 1.4, 1.4, -4, '#ffc060', 16)); play('chime'); }, '有人的手': 'breath', '直往前行': () => { glory.move(-0.8, 0, 3); storm.to(glory.x, fit(6, 4.6), 2.4); } }, { endHold: 3 }); await close();
}

async function fourFaces() {
  // 每一個活物都有四張臉：前面是人的臉，右邊是獅子，左邊是牛，後面是老鷹。他們不用轉身，想去哪裡就直直地走。中間的火跑上跑下，像閃電一樣
  land('storm', 'shinar', 'hold', { hill: 0.4, grass: 160, flowers: 0, trees: ['palm', 'palm'] }); const glory = theGlory([1.6, 2.6], { y: 1.1, scale: fit(0.46, 0.6), shown: ['creatures'] }), prophet = role('以西結', [-1.2, -2.6], { pose: 'up' }); void prophet; const faces = () => pictureRow(['human:father:down:clay', 'beast:lion', 'beast:ox', 'greateagle'], fit(CENTRE + 0.2, CENTRE + 3.4), fit(6.4, 5.4), { spacing: fit(1.5, 2.1), size: fit(1.2, 1.7) }).show(); await arrive(CENTRE, '走近四個活物');
  await tell(10, 11, { '臉的形像': () => { faces(); play('chime'); }, '獅子的臉': 'roar', '後面各有鷹的臉': 'bird', '兩個翅膀相接': () => glory.fly() });
  await tell(12, 14, { '靈往哪裡去': () => { glory.move(0.9, 0.3, 2.4); }, '燒著火炭': () => { play('fire'); glint(glory.x, 2, -4, '#ff9040', 50); }, '發出閃電': () => { play('thunder'); thing('lightning', [1.6, 2.6], -5, { scale: 0.6, y: 3.4, glow: 1 }).hide(0.8); }, '往來奔走': () => { glory.move(-1.4, 0, 0.7); later(0.8, () => glory.move(1.4, 0, 0.7)); play('wind'); } }, { endHold: 3 }); await close();
}

async function aWheelWithinAWheel() {
  // 地上有四個好高、好高的輪子，顏色像水蒼玉，綠綠的、亮亮的。輪子裡面還有一個輪子，往哪邊都能走。輪子的邊邊上，滿滿都是眼睛
  land('gold', 'urland', 'still', { hill: 0.1, grass: 200, flowers: 0, trees: ['palm', 'palm', 'willow'] }); const glory = theGlory([1.8, 3], { y: 1, scale: fit(0.42, 0.56), shown: ['creatures'] }), prophet = role('以西結', [-1.2, -2.8], { pose: 'side' }); void prophet; await arrive(CENTRE, '走到輪子旁邊');
  await tell(15, 18, { '各有一輪': () => { glory.show('wheels', 1.6); glory.stand(); }, '輪中套輪': () => { glory.spin(1); play('chime'); }, '並不掉轉': () => { glory.move(-0.7, 0, 1.6); later(1.7, () => glory.move(0.9, 0, 1.6)); }, '滿有眼睛': () => { eyesGleam(glory, 5); play('star'); } });
  await tell(19, 21, { '活物行走': () => { glory.move(-0.8, 0, 2.4); glory.spin(1.4); }, '輪也都上升': () => { glory.move(0.4, 1.5, 3); play('rise'); }, '那些站住': () => { glory.stand(); play('breath'); }, '輪也在旁邊上升': () => { glory.move(0.4, 0.8, 2.6); glory.spin(1.2); play('light'); } }, { endHold: 3 }); await close();
}

async function aVaultLikeCrystal() {
  // 活物的頭上面，鋪著一大片天空，像冰、像水晶，看了讓人不敢出聲。翅膀拍起來，像大水沖下來，也像好多好多軍隊。他們停下來的時候，翅膀垂下去，好安靜。上面有聲音
  land('mist', 'shinar', 'hold', { hill: 0.3, grass: 120, flowers: 0, trees: ['palm', 'stump'] }); const glory = theGlory([1.4, 2.4], { y: 0.9, shown: ['creatures', 'wheels'] }), prophet = role('以西結', [-1.4, -3.2], { pose: 'up' }); await arrive(CENTRE, '走到水晶的天空底下');
  await tell(22, 23, { '穹蒼的形像': () => { glory.show('vault', 2); }, '可畏的水晶': () => { glint(glory.x, glory.y + 7 * glory.scale, -4, '#d8f4ff', 60); play('star'); }, '翅膀直張': () => glory.fly() });
  await tell(24, 25, { '翅膀的響聲': () => { play('bigsplash'); play('wind'); quake(0.2, 2.4); }, '全能者的聲音': 'thunder', '軍隊': 'drum', '活物站住': () => { glory.stand(); setMood('silent'); play('breath'); }, '之上有聲音': () => { prophet.face('pray'); heaven(glory.x, { rest: 0.4 }).pulse(2.2); play('light'); } }, { endHold: 3.2 }); await close();
}

async function theBowInTheCloud() {
  // 最上面，有一個藍寶石的寶座，寶座上面好亮、好亮，亮得看不清楚，只看見火和光。光的四周圍著一道彩虹，像下過雨那一天。以西結趴在地上，然後他聽見有人對他說話
  land('night', 'urland', 'silent', { hill: 0.2, grass: 220, flowers: 0, trees: ['palm', 'willow'], stars: 1.8 }); const glory = theGlory([1.5, 2.8], { y: 0.9, shown: ['creatures', 'wheels', 'vault'] }), prophet = role('以西結', [-1, -2.2], { pose: 'up' }); await arrive(CENTRE, '走到有光的地方');
  await tell(26, 27, { '寶座的形像': () => { glory.show('throne', 2.4); setMood('light'); }, '周圍都有火': () => { play('fire'); glint(glory.x, glory.y + 10 * glory.scale, -4, '#ffc860', 60); }, '周圍也有光輝': 'chime' });
  await tell(28, 28, { '雲中虹的形狀': () => glory.bow(4), '耶和華': () => { play('light'); }, '俯伏在地': () => { prophet.face('bow'); play('breath'); }, '說話的聲音': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(2); play('star'); brickMark(1); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [besideTheRiverChebar, aCloudFromTheNorth, fourFaces, aWheelWithinAWheel, aVaultLikeCrystal, theBowInTheCloud];
