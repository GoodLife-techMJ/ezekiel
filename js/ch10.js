// 以西結書第十章：兩手的火炭；輪子的眼睛；停在東門口
import { Actor, bg, glint, later, play, setMood, tween } from './kit.js';
import { brickMark, eyesGleam, theGlory, visionCourt } from './ezekielstage.js';
import { CENTRE, at, fit, land, role } from './proverbstage.js';
import { walkTo } from './troupe.js';
import { arrive, close, tell } from './narrate.js';
import { pictureRow } from './visions.js';
import { heaven } from './actors.js';
import { inHands } from './land.js';
import { gloryCloud } from './temple.js';
import { quake } from './battle.js';

async function handsFullOfFire() {
  // 院子裡滿滿都是發亮的雲。上帝叫穿細麻衣的人走到輪子中間，去拿燒紅的火炭。有一個基路伯伸出手，把火放在他兩隻手上，他就捧著火走出去了
  visionCourt('dusk', { mood: 'hold', where: 'salem', sun: null }); const glory = theGlory([2, 3.4], { y: 1, shown: ['creatures', 'wheels', 'vault'] }), cloud = gloryCloud(at(2, 3.4), { width: fit(8, 16), high: 5 }), servant = role('穿細麻衣的人', [-0.2, -0.6], { pose: 'side', z: -0.6 }), seer = role('以西結', [-1.4, -3.4], { pose: 'up' }); void seer; glory.stand(); await arrive(CENTRE, '走進滿是雲的院子');
  await tell(1, 3, { '藍寶石的形狀': () => { glory.show('throne', 1.6); }, '取滿兩手': () => { play('horn'); servant.face('up'); }, '我就見他進去': () => { servant.sp = 1.8; bg(walkTo(servant, at(1.2, 2), -1.6)); play('step'); }, '雲彩充滿了內院': () => { bg(tween(2, t => { cloud.k = t * 0.3; })); play('wind'); } });
  await tell(4, 7, { '停在門檻以上': () => { heaven(at(2, 3.4), { rest: 0.6, z: -5 }).pulse(2); play('light'); }, '翅膀的響聲': () => { glory.fly(); quake(0.14, 1.4); }, '站在一個輪子旁邊': () => { servant.face('up'); glory.spin(1.4); }, '伸手': () => { inHands(servant, 'livecoal', { scale: 0.42, dx: 0.1, dy: 0.86 }); glint(servant.p.x, 1.8, -1, '#ff8030', 40); play('fire'); }, '拿出去了': () => { servant.sp = 1.6; bg(walkTo(servant, at(-0.4, -1), -0.4, true)); play('crackle'); } }, { endHold: 3 }); await close();
}

async function eyesOnTheWheels() {
  // 輪子裡有輪子，全身上下、手和翅膀都有好多眼睛，什麼都看得見。它們轉呀轉，往哪邊走都不用轉彎。每一個基路伯，都有四張臉
  land('mist', 'moriah', 'still', { hill: 1.2, grass: 120, flowers: 0, trees: ['cedar', 'cedar'] }); const glory = theGlory([1.5, 2.6], { y: 1, scale: fit(0.46, 0.66), shown: ['creatures', 'wheels'] }), seer = role('以西結', [-1.4, -3.4], { pose: 'side' }); void seer; await arrive(CENTRE, '走到輪子旁邊');
  await tell(8, 11, { '有人手的樣式': 'breath', '彷彿水蒼玉': () => { glory.parts.wheels.forEach((wheel, index) => later(index * 0.2, () => glint(wheel.p.x, wheel.p.y + 1.4, -4, '#a0ffe0', 16))); play('chime'); }, '輪中套輪': () => glory.spin(1.2), '並不掉轉': () => { glory.move(-0.6, 0, 1.6); later(1.7, () => glory.move(0.7, 0, 1.6)); } });
  await tell(12, 14, { '都滿了眼睛': () => { eyesGleam(glory, 6); play('star'); }, '旋轉的': () => glory.spin(2.4), '各有四臉': () => { pictureRow(['human:father:down:clay', 'beast:lion', 'greateagle'], fit(CENTRE + 0.4, CENTRE + 2.6), fit(6.4, 5.6), { spacing: fit(1.7, 2.3), size: fit(1.3, 1.7) }).show(); play('harp'); }, '獅子的臉': 'roar', '鷹的臉': 'bird' }, { endHold: 3 }); await close();
}

async function stoppedAtTheEastGate() {
  // 上帝的榮耀離開了殿的門檻，慢慢地、慢慢地往外走，停在東門口。它走得好慢，好像捨不得離開。以西結認出來了：這就是他在河邊看過的
  visionCourt('dawn', { mood: 'grief', where: 'moriah', trees: [[-3.4, -9, 'olive']] }); new Actor('templegate', at(3.4, 6.4), -5.8, { y: 0.7, scale: fit(0.6, 0.82), sink: 0, shadow: false }); const glory = theGlory([0.4, -0.6], { y: 1, scale: fit(0.36, 0.46), shown: ['creatures', 'wheels', 'vault'] }), seer = role('以西結', [-1.6, -4.6], { pose: 'side' }); await arrive(CENTRE, '走到東門旁邊');
  await tell(15, 17, { '升上去了': () => { glory.move(0, 0.9, 3); play('rise'); }, '迦巴魯河邊': () => { seer.face('up'); play('chime'); }, '離地上升': () => { glory.move(0.4, 0.5, 2.4); }, '那些站住': () => { glory.stand(); play('breath'); }, '活物的靈在輪中': () => { glory.spin(1.4); play('star'); } });
  await tell(18, 22, { '從殿的門檻那裡出去': () => { glory.show('throne', 1.6); setMood('strings'); }, '展開翅膀': () => { glory.move(fit(1.4, 4.4), 0.2, 5); }, '耶和華殿的東門口': () => { glory.stand(); glint(glory.x, 4, -4, '#ffe8b0', 40); play('light'); }, '我就知道他們是基路伯': () => { seer.face('pray'); play('harp'); }, '四個翅膀': () => glory.fly(), '直往前行': () => { glory.move(0.3, 0, 3); play('flute'); brickMark(10); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [handsFullOfFire, eyesOnTheWheels, stoppedAtTheEastGate];
