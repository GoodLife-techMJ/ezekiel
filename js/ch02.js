// 以西結書第二章：你站起來；不要怕他們；內外都有字
import { bg, glint, later, play, setMood, wind } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { babylonCanal } from './isaiahlands.js';
import { CENTRE, at, fit, heart, land, role, thing } from './proverbstage.js';
import { shades } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';

async function standOnYourFeet() {
  // 以西結還趴在地上，頭都不敢抬。一個聲音說：人子啊，你站起來，我要和你說話。有一股力量從他裡面把他扶起來。他聽清楚了：我要派你去
  land('dawn', 'urland', 'still', { hill: 0.2, grass: 420, flowers: 0.1, trees: ['palm', 'willow'] }); const prophet = role('以西結', [0.6, 0.6], { pose: 'bow' }), people3 = shades([['man', at(3, 5.6), -3.6], ['elder', at(3.8, 7), -3.8], ['man', at(4.5, 8.4), -3.6]]); await arrive(CENTRE, '走到趴在地上的人旁邊');
  await tell(1, 2, { '你站起來': () => { heaven(prophet.p.x, { rest: 0.6 }).pulse(2.4); play('light'); }, '使我站起來': () => { prophet.face('up'); prophet.named(2.4); wind(30, 8); play('rise'); } });
  await tell(3, 5, { '我差你': () => { prophet.face('side'); play('horn'); }, '違背我': () => { people3.forEach(person => person.face('side')); play('low'); }, '面無羞恥': 'drum', '你要對他們說': () => { heart(prophet, { power: 1 }).beat(); play('heart'); }, '有了先知': 'chime' }, { endHold: 3 }); await close();
}

async function amongThornsAndScorpions() {
  // 路的兩邊長滿了刺，地上還有蠍子。上帝說，你要去的地方就像這樣，可是不要怕，不要怕他們，也不要怕他們說的話
  land('dust', 'negev', 'hold', { hill: 1.1, grass: 80, flowers: 0, trees: ['stump', 'acacia'] }); const prophet = role('以西結', [0, -0.6], { pose: 'side' }), thorns = [[1.6, 2.6, -1], [-1.7, -4.4, -1.6], [3, 5.4, -1.8]].map(([phone, wide, z]) => thing('thornhedge', [phone, wide], z, { scale: fit(0.4, 0.5) })), scorpions = [[1, 1.4], [2.4, 4], [-0.8, -2]].map((spot, index) => thing('scorpion', spot, -0.1 - index * 0.2, { scale: 0.42, hidden: true })); await arrive(CENTRE, '走進長滿刺的路');
  await tell(6, 7, { '荊棘和蒺藜': () => { thorns.forEach(bush => glint(bush.p.x, 1.4, -0.8, '#c8a878', 6)); play('creak'); }, '蠍子中間': () => { scorpions.forEach((item, index) => later(index * 0.3, () => item.show(0.5, 'low'))); prophet.face('glum'); }, '總不要怕他們': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(2.4); prophet.face('up'); play('light'); }, '也不要怕他們的話': 'breath', '只管將我的話': () => { prophet.sp = 1; bg(walkTo(prophet, at(1.1, 1.4), -0.7)); play('step'); } });
  await tell(8, 8, { '要聽我': 'chime', '要開口吃': () => { prophet.face('up'); heart(prophet, { power: 1 }).beat(); play('heart'); } }, { endHold: 3 }); await close();
}

async function writtenInsideAndOut() {
  // 光裡面伸過來一卷書，打開來，裡面寫滿了字，外面也寫滿了字。以西結看了看，上面寫的都是哭聲、歎氣和難過的事
  babylonCanal(SKY.night, { mood: 'silent', trees: false }); const prophet = role('以西結', [0, -0.4], { pose: 'side' }), light = heaven(at(1.6, 2.6), { rest: 0.3 }), scroll = thing('openscroll', [1.6, 2.6], -0.9, { scale: 0.26, y: 4.6, hidden: true }); await arrive(CENTRE, '走到夜裡的河邊');
  await tell(9, 9, { '向我伸出來': () => { light.pulse(2.6); prophet.face('up'); play('light'); }, '一書卷': () => { scroll.show(1.2, 'chime'); scroll.to(scroll.p.x, 2.2, 2.6); } });
  await tell(10, 10, { '內外都寫著字': () => { scroll.size(1.25, 1); play('scribble'); prophet.face('side'); }, '哀號': () => { setMood('grief'); play('flute'); prophet.face('glum'); }, '悲痛的話': () => { weep(prophet, 6); brickMark(2); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [standOnYourFeet, amongThornsAndScorpions, writtenInsideAndOut];
