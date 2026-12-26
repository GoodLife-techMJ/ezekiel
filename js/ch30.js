// 以西結書第三十章：密雲之日；河乾了；打折的膀臂
import { Actor, bg, glint, later, play, wind } from './kit.js';
import { brickMark, sail } from './ezekielstage.js';
import { northRiders } from './jeremiahstage.js';
import { nileRiver } from './isaiahlands.js';
import { CENTRE, at, collapse, fit, folk, land, role, thing } from './proverbstage.js';
import { breathe, stirDust } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { crackInGround } from './psalmstage.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { quake, smokeColumn } from './battle.js';

async function theDayOfClouds() {
  // 那一天，天上全都是厚厚的黑雲。跟埃及作朋友的國家，古實、弗、路德，也一起害怕。有人坐著船，急急忙忙去通知大家：那一天快到了
  nileRiver({ ...SKY.storm }, { mood: 'hold', near: 2.4 }); [[1, 1.6, 6.4], [-2.4, -7, 6.8], [4.4, 9.4, 6.6]].forEach(([phone, wide, high], index) => { const cloud = new Actor('whirlcloud:0', at(phone, wide), -8 - index * 0.2, { y: fit(high + 0.6, high - 0.8), scale: fit(0.5, 0.7), sink: 0, shadow: false }); breathe(cloud, 0.1, 0.6); }); const allies = folk(['cushite', [1.4, 2.2], -0.1, 'saffron'], ['cushite', [2.3, 3.8], -0.2, 'teal'], ['stranger', [3.2, 5.4], -0.1, 'plum']); allies.forEach((person, index) => person.face('side', index % 2 === 0)); await arrive(CENTRE, '走到黑雲底下的河邊');
  await tell(1, 5, { '哀哉這日': () => { play('low'); allies.forEach(person => person.face('glum')); }, '密雲之日': () => { play('thunder'); quake(0.16, 1.4); }, '古實人就有痛苦': 'flute', '同盟之地': 'drum' });
  await tell(6, 9, { '驕傲必降低微': () => { allies.forEach(person => person.face('sit')); play('breath'); }, '使火著起': () => { glint(at(4, 8), 2, -5, '#ff8030', 60); play('fire'); }, '必有使者坐船': () => { sail('papyrusboat', [-6, -13], [7, 14], 9, { z: -1.8, scale: fit(0.5, 0.6) }); play('splash'); }, '這事臨近了': 'horn' }, { endHold: 3 }); await close();
}

async function theRiverRunsDry() {
  // 大河的水沒有了，河底裂成一片一片，船擱在泥巴上。埃及的假神，一個一個倒下來。白天的太陽也不見了
  land('bronze', 'egyptfarm', 'grief', { hill: 0.4, grass: 20, flowers: 0, trees: ['palm'] }); crackInGround(at(0.4, 0.4), 0.3); crackInGround(at(3.4, 6.2), -0.3, { scale: fit(0.5, 0.7) }); const boat = thing('papyrusboat', [0.8, 1], -1, { scale: 0.6 }), gods = [['obelisk', 2.2, 3.6, 0.46], ['idol', 3.2, 5.6, 0.6], ['obelisk', 4.2, 7.8, 0.46]].map(([art, phone, wide, scale]) => thing(art, [phone, wide], -2, { scale })); boat.tip(0.14, 0.1); await arrive(CENTRE, '走進乾掉的大河');
  await tell(10, 12, { '巴比倫王尼布甲尼撒的手': () => { northRiders(fit(3, 6), { spot: [5, 11], z: -7 }); play('drum'); }, '拔刀攻擊': 'clang', '使江河乾涸': () => { stirDust(at(1, 1.6), 50, 14); wind(60, 20); play('wind'); play('crack'); } });
  await tell(13, 16, { '必毀滅偶像': () => { gods.forEach((god, index) => later(index * 0.6, () => { bg(collapse(god, 1, index % 2 ? -0.2 : 0.2)); })); }, '使火著起': () => { smokeColumn(at(3.6, 7), -5, { rate: 14, strength: 0.8, size: 0.12 }); play('fire'); }, '挪必被攻破': 'crash' });
  await tell(17, 19, { '人必被擄掠': 'low', '折斷埃及的諸軛': () => { const yoke = thing('woodyoke', [1.8, 2.8], -0.4, { scale: 0.5, y: 2, hidden: true }); yoke.show(0.4, 'pop'); later(1, () => { yoke.tip(0.8, 0.3); yoke.to(yoke.p.x, 0.8, 0.5); play('crack'); }); }, '日光必退去': () => { skyTo('night', 3, { stars: 0 }); play('low'); }, '他們就知道我是耶和華': 'chime' }, { endHold: 3 }); await close();
}

async function theBrokenArm() {
  // 法老的手臂斷了，沒有人幫他包起來，刀也拿不住，噹啷一聲，掉在地上。上帝把力氣給了巴比倫王的手。誰的手有力氣，原來是上帝決定的
  land('dust', 'steppe', 'war', { hill: 0.6, grass: 80, flowers: 0, trees: ['acacia'] }); const pharaoh = role('法老', [0.8, 1.2], { pose: 'side' }), king = role('巴比倫王', [4, 7], { pose: 'side', left: true }), blade = thing('bigsword', [1.4, 2], -0.4, { scale: 0.5, y: 1.4 }); await arrive(CENTRE, '走到兩個國王中間');
  await tell(20, 22, { '埃及王法老的膀臂': () => { pharaoh.named(2.2); pharaoh.face('glum'); play('low'); }, '沒有敷藥': 'flute', '從他手中墜落': () => { blade.tip(1.5, 0.6); blade.to(blade.p.x + 0.3, 0.8, 0.6); later(0.5, () => { play('clang'); stirDust(blade.p.x, 14, 1.6); }); } });
  await tell(23, 25, { '分散在列國': () => { wind(60, 20); play('wind'); }, '巴比倫王的膀臂有力': () => { king.named(2.2); glint(king.p.x, 1.6, 0, '#ffd870', 40); play('horn'); }, '交在他手中': () => { blade.tip(0, 0.6); blade.to(king.p.x - 0.6, 1.4, 1.6); play('light'); }, '法老的膀臂卻要下垂': () => { pharaoh.face('sit'); play('breath'); } });
  await tell(26, 26, { '分散在列國': 'wind', '他們就知道我是耶和華': () => { heaven(at(2.4, 4), { rest: 0.4 }).pulse(1.4); play('chime'); brickMark(30); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [theDayOfClouds, theRiverRunsDry, theBrokenArm];
