// 以西結書第三十五章：西珥山；都聽見了
import { Actor, later, play, setMood, wind } from './kit.js';
import { brickMark } from './ezekielstage.js';
import { CENTRE, at, fit, folk, land, role, thing, words } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { quake } from './battle.js';

async function mountSeir() {
  // 西珥山是以東人住的地方，紅紅的石頭好高、好陡。他們一直記恨，趁弟弟以色列最難過的時候，還去傷害他。上帝說：我不喜歡這樣。山谷裡，漸漸沒有人走路了
  openGround({ ...SKY.dusk, place: 'seir' }, { mood: 'hold', hill: 2, grass: 30, flowers: 0, sun: null, trees: [[at(-4.4, -10), -5.8, 'acacia']] }); const cliffs = [[3.4, 6.6, 0.9], [-3.4, -8.6, 0.8]].map(([phone, wide, size]) => { const cliff = new Actor('rockface', at(phone, wide), -7, { scale: fit(0.7, 0.9) * size, sink: 0.1, shadow: false }); cliff.mat.color.set('#ffb090'); return cliff; }), passers = shades([['man', at(1, 1.6), -1.2], ['soldier', at(2, 3.2), -1.4], ['man', at(3, 4.8), -1.2]], { colour: '#5c2c28' }), seer = role('以西結', [-0.8, -2.2], { pose: 'side' }); void cliffs; void seer; await arrive(CENTRE, '走進西珥山的山谷');
  await tell(1, 4, { '面向西珥山': 'horn', '伸手攻擊你': () => { quake(0.24, 1.6); play('rumble'); stirDust(at(2, 3.4), 40, 12); }, '成為淒涼': 'wind' });
  await tell(5, 9, { '永懷仇恨': () => { passers.forEach(person => person.face('up')); play('drum'); }, '這罪必追趕你': 'low', '來往經過的人': () => { passers.forEach((person, index) => later(index * 0.5, () => person.leave(1.6))); wind(70, 22); play('wind'); }, '永遠荒涼': () => { skyTo('night', 5); setMood('silent'); play('flute'); } }, { endHold: 3 }); await close();
}

async function iHeardItAll() {
  // 以東人站在界線旁邊，偷偷說：那兩個國家的地，以後都是我們的啦！他們忘了一件事：上帝還在那裡。上帝說：你們說的，我都聽見了
  land('bronze', 'negevfield', 'hold', { hill: 1, grass: 260, flowers: 0, trees: ['acacia'] }); [[1.2, 1.8], [3, 5], [4.8, 8.2]].forEach(spot => thing('helpstone', spot, -1.6, { scale: 0.5 })); const schemers = folk(['elder', [2, 3.4], -0.7, 'crimson'], ['soldier', [3, 5], -0.9, 'saffron'], ['man', [3.9, 6.6], -0.7, 'dim']); schemers.forEach((person, index) => person.face('side', index > 0)); await arrive(CENTRE, '走到田地的界線旁邊');
  await tell(10, 12, { '這二國這二邦': () => { words(schemers[0], schemers[1], 'false', { count: 24 }); play('word'); }, '其實耶和華仍在那裡': () => { heaven(at(0.2, 0.4), { rest: 0.6 }).pulse(1.6); play('light'); }, '歸我們吞滅的': 'low' });
  await tell(13, 15, { '我都聽見了': () => { play('thunder'); quake(0.16, 1); schemers.forEach(person => person.face('down')); }, '全地歡樂的時候': 'harp', '因以色列家的地業': () => { schemers.forEach((person, index) => later(index * 0.4, () => person.leave(1.6))); skyTo('dusk', 4); }, '你們就知道我是耶和華': () => { setMood('silent'); play('breath'); brickMark(35); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [mountSeir, iHeardItAll];
