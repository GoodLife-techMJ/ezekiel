// 以西結書的舞臺：每章刻一格的泥磚、耶和華榮耀的形像（四活物、輪子、穹蒼、寶座上只有光）、平原上的枯骨、四方的風、拿竿量殿的人、高山上的新殿、活水
import { TABLET, tabletSpot } from './ezekielthings.js';
import { Actor, G, R, bg, field, glint, glow, later, lerp, onUpdate, plant, play, setMood, tween } from './kit.js';
import { CENTRE, at, fit, folk, role, sparks } from './proverbstage.js';
import { S } from './story.js';
import { groundAt, rainbow } from './world.js';
import { holding } from './actors.js';
import { quake } from './battle.js';
import { riverside } from './citadel.js';
import { greatSea } from './wonders.js';
import { goldenHall } from './temple.js';
import { way } from './psalmland.js';
import { SKY } from './skies.js';

const place = spot => Array.isArray(spot) ? at(...spot) : CENTRE + spot, smooth = t => t * t * (3 - 2 * t);

// ── 刻著城的泥磚（4:1）：每章最後多刻一格城牆，四格就是一個門，四十八章刻完十二個門，整座城發光（48:35） ──
export function brickMark(chapter = S.ch?.num || 1, { spot = [-2.6, -7], z = -2.4, scale = fit(0.5, 0.6), y } = {}) {
  const x = place(spot), base = y ?? groundAt(x, z), last = chapter === TABLET.total, tablet = new Actor(`claytablet:${chapter - 1}:none`, x, z, { y: base, scale, sink: 0, shadow: false, birth: 0.001 }), mark = tabletSpot(chapter), nib = { x: x + (mark.x - TABLET.size / 2) / 16 * scale, y: base + (TABLET.size - mark.y) / 16 * scale };
  tablet.u.uLit.value = 0.16; play('rise'); bg(tablet.birth(1.1));
  later(1.1, () => {
    const pen = new Actor('reedpen', nib.x, z + 0.14, { y: nib.y, scale: 0.5, sink: 0, shadow: false }); play('scribble'); bg(tween(1.3, t => { pen.p.set(nib.x + 0.44 + Math.sin(t * 30) * 0.05, nib.y - 0.02 + Math.abs(Math.sin(t * 24)) * 0.08, z + 0.14); if (R() < 0.4) sparks().emit({ x: nib.x, y: nib.y, z: z + 0.16, vx: (R() - 0.5) * 0.6, vy: 0.3 + R() * 0.5, g: 2, life: 0.7, size: 0.05, color: '#e4b888', bright: 1.1 }); }, t => t).then(() => {
      pen.remove(); tablet.setArt(`claytablet:${chapter}${last ? ':all' : ''}`); play(mark.gate ? 'chime' : 'pop'); if (last) play('light'); glint(nib.x, nib.y, z + 0.2, '#ffe48c', last ? 90 : mark.gate ? 34 : 18); bg(tween(last ? 3 : 1.2, t => { tablet.u.uLit.value = 0.16 + Math.sin(t * Math.PI) * (last ? 0.5 : 0.24); }));
    }));
  }); return tablet;
}

// ── 耶和華榮耀的形像（1 章、10 章、43 章）。parts 可以只要其中幾樣：creatures 活物、wheels 輪子、vault 穹蒼、throne 寶座。
// .show(哪一樣, 秒)、.fly() 展開翅膀、.stand() 翅膀垂下、.move(往右, 往上, 秒)、.spin(快慢)、.bow() 出現彩虹、.fade(秒) ──
export function theGlory(spot = [1.4, 2.4], { z = -4.6, scale = fit(0.4, 0.5), y = 1, shown = [] } = {}) {
  const glory = { x: place(spot), y, open: true, turn: 1, fire: 0, k: 0 }, parts = { creatures: [], wheels: [], vault: [], throne: [] };
  const add = (group, name, dx, dy, dz, size = 1) => { const actor = new Actor(name, glory.x + dx * scale, z + dz, { y: y + dy * scale, scale: scale * size, sink: 0, shadow: false, birth: 0.001 }); actor.u.uLit.value = 0.3; Object.assign(actor, { dx: dx * scale, dy: dy * scale, group, own: R() * 6 }); parts[group].push(actor); return actor; };
  add('creatures', 'livingcreature', -1.7, 0.7, -0.5, 0.82); add('creatures', 'livingcreature', 1.7, 0.7, -0.5, 0.82); add('creatures', 'livingcreature', -3.4, 0, 0); add('creatures', 'livingcreature', 3.4, 0, 0);
  [[-6.7, 0, 0.1, 1.05], [6.7, 0, 0.1, 1.05], [-5.1, 0.9, -0.6, 0.8], [5.1, 0.9, -0.6, 0.8]].forEach(([dx, dy, dz, size]) => add('wheels', 'wheelwithin:0', dx, dy, dz, size)); add('vault', 'crystalvault', 0, 6.2, -0.2, 1.06); add('throne', 'sapphirethrone', 0, 8.2, -0.3, 1.1);
  const lamp = glow(glory.x, y + 3 * scale, z + 1.6, () => glory.k * (0.9 + Math.sin(G.time * 5) * 0.1), { c: '#ffd890', dist: 13, k: 9 }); void lamp; let beat = 0;
  onUpdate(dt => {
    beat += dt; const phase = Math.floor(beat * 5 * Math.abs(glory.turn)) % 4; Object.values(parts).flat().forEach(actor => { actor.p.x = glory.x + actor.dx; actor.p.y = glory.y + actor.dy + Math.sin(G.time * 1.3 + (actor.group === 'throne' || actor.group === 'vault' ? 0 : actor.own)) * 0.05; });
    parts.wheels.forEach(wheel => { if (wheel.phase !== phase) { wheel.phase = phase; wheel.setArt('wheelwithin:' + phase); } }); parts.creatures.forEach(creature => { const wing = glory.open && Math.sin(beat * 7 + creature.own) > -0.3 ? '' : ':down'; if (creature.wing !== wing) { creature.wing = wing; creature.setArt('livingcreature' + wing); } });
    for (let n = 34 * glory.fire * dt; n > 0; n--) if (R() < n) sparks().emit({ x: glory.x + (R() - 0.5) * 3.6 * scale, y: glory.y + 0.2 + R() * 3 * scale, z: z - 0.8, vx: (R() - 0.5) * 0.4, vy: 0.6 + R() * 1.8, life: 0.7 + R() * 0.5, size: 0.05 + R() * 0.05, color: ['#ffc860', '#ff9430', '#ff6420', '#ffe8a0'][R() * 4 | 0], bright: 1.15 });
  });
  Object.assign(glory, {
    parts, scale, show(group, seconds = 1.4) { play(group === 'throne' ? 'light' : group === 'vault' ? 'chime' : 'rise'); glory.k = Math.max(glory.k, 0.5); if (group === 'creatures') bg(tween(seconds, t => { glory.fire = t; })); parts[group].forEach((actor, index) => later(index * 0.18, () => bg(actor.birth(seconds)))); glint(glory.x, glory.y + (group === 'throne' ? 11 : 3) * scale, z + 0.4, '#ffe8b0', 16); return glory; },
    fly() { glory.open = true; play('wind'); play('bigsplash'); return glory; }, stand() { glory.open = false; glory.turn = 0.12; return glory; }, spin(speed = 1) { glory.turn = speed; play('rumble'); return glory; },
    move(dx, dy, seconds = 4) { const from = { x: glory.x, y: glory.y }; glory.open = true; play('wind'); return bg(tween(seconds, t => { const k = smooth(t); glory.x = lerp(from.x, from.x + dx, k); glory.y = lerp(from.y, from.y + dy, k); })); },
    bow(seconds = 3) { play('harp'); const arc = rainbow(glory.x, glory.y + 7.4 * scale, z - 0.8, 8.6 * scale, { w: 1.5 * scale, px: 0.1, k: 0.85, base: glory.y + 6.2 * scale }); bg(arc.form(seconds)); return arc; },
    fade(seconds = 2) { bg(tween(seconds, t => { glory.k *= 1 - t; glory.fire *= 1 - t; })); return bg(tween(seconds, t => { Object.values(parts).flat().forEach(actor => { actor.u.uBirth.value = Math.min(actor.u.uBirth.value, Math.max(0.001, 1 - t)); }); })); },
  }); shown.forEach(group => { parts[group].forEach(actor => { actor.u.uBirth.value = 1; }); if (group === 'creatures') glory.fire = 0.7; glory.k = 0.8; }); return glory;
}
export const ALL = ['creatures', 'wheels', 'vault', 'throne'];

// ── 平原上的枯骨（37 章）：.rattle() 響起來、.join() 骨與骨聯絡、.flesh() 長了肉還沒有氣息、.breathe() 活過來 ──
export function boneValley(spots, { kinds = [['father', 'ochre'], ['mother', 'teal'], ['youth', 'moss'], ['elder', 'wool'], ['woman', 'plum'], ['man', 'clay'], ['maid', 'rose'], ['soldier', 'azure']], stage = 'bones', far = fit(5, 11) } = {}) {
  const distant = []; for (let i = 0; i < far; i++) distant[i] = new Actor('drybones:' + i % 4, CENTRE + (i - far / 2) * fit(2.2, 2.6) + (i % 3) * 0.5, -4.2 - (i * 7 % 5) * 0.7, { scale: 0.32 + (i % 3) * 0.04, shadow: false });
  const bones = spots.map(([phone, wide, z], index) => new Actor('drybones:' + index % 4, at(phone, wide), z, { scale: 0.5, shadow: false })), frames = spots.map(([phone, wide, z]) => new Actor('boneman:0', at(phone, wide), z, { scale: 0.62, shadow: false, birth: 0.001 })), living = folk(...spots.map(([phone, wide, z], index) => { const [kind, garb] = kinds[index % kinds.length]; return [kind, [phone, wide], z, garb]; })); living.forEach(person => { person.a.u.uBirth.value = 0.001; person.a.mesh.visible = false; }); const shaking = { k: 0 }; if (stage === 'flesh') { bones.forEach(bone => { bone.u.uBirth.value = 0.001; }); frames.forEach(frame => { frame.setArt('boneman:1'); frame.u.uBirth.value = 1; }); }
  onUpdate(() => { if (shaking.k > 0) bones.forEach((bone, index) => { bone.mesh.rotation.z = Math.sin(G.time * 34 + index * 2) * 0.09 * shaking.k; bone.p.y = groundAt(bone.p.x, bone.p.z) + Math.abs(Math.sin(G.time * 21 + index)) * 0.12 * shaking.k; }); });
  return { bones, frames, living, rattle(power = 1) { shaking.k = power; play('crackle'); play('rumble'); quake(0.16, 1.6); },
    join() { frames.forEach((frame, index) => later(index * 0.16, () => { play(index % 2 ? 'pop' : 'step'); glint(frame.p.x, 1.4, frame.p.z + 0.2, '#fff4d8', 6); bg(frame.birth(0.6)); bg(tween(0.5, t => { bones[index].u.uBirth.value = Math.max(0.001, 1 - t); })); })); later(1, () => { shaking.k = 0; }); distant.forEach((bone, index) => later(0.4 + index * 0.1, () => { bg(tween(0.8, t => { bone.u.uBirth.value = Math.max(0.001, 1 - t); })); })); },
    flesh() { frames.forEach((frame, index) => later(index * 0.12, () => { frame.setArt('boneman:1'); play('breath'); })); },
    breathe() { play('wind'); living.forEach((person, index) => later(index * 0.18, () => { person.a.mesh.visible = true; person.appear(0.8); person.face('up'); bg(tween(0.7, t => { frames[index].u.uBirth.value = Math.max(0.001, 1 - t); })); glint(person.p.x, 1.5, person.p.z + 0.3, '#ffe8a8', 12); play(index % 3 ? 'pop' : 'chime'); })); } };
}
// ── 風從四方吹來（37:9） ──
export function fourWinds(x = CENTRE, seconds = 3.4, { colour = ['#e8f4ff', '#c8e0f8', '#fff4d0'], high = 1.6 } = {}) {
  play('wind'); let left = seconds; onUpdate(dt => { left -= dt; if (left < 0) return; for (let n = 90 * dt; n > 0; n--) if (R() < n) { const from = [[-11, 0], [11, 0], [0, 7], [-7, 5], [7, 5]][R() * 5 | 0], life = 1 + R() * 0.5, sx = x + from[0] + (R() - 0.5) * 2, sy = high + from[1] + (R() - 0.5) * 1.6; sparks().emit({ x: sx, y: sy, z: -0.4 - R() * 2, vx: (x + (R() - 0.5) * 5 - sx) / life, vy: (high + (R() - 0.5) - sy) / life, life, size: 0.05 + R() * 0.05, color: colour[R() * colour.length | 0], bright: 1.5 }); } });
}

// ── 海中央的泰爾（26–28 章）：city 是島上的城，sail 讓船開過去 ──
export function tyreSea(sky = 'morning', { mood = 'sea', ruined = 0, spot = [1.6, 3.2], scale = fit(0.66, 0.9), near = 0.9, city = true } = {}) { const sea = greatSea({ ...(typeof sky === 'string' ? SKY[sky] : sky) }, { centre: CENTRE, mood, near }); sea.waves.forEach(wave => { wave.mesh.visible = false; }); return Object.assign(sea, { city: city ? new Actor('tyrecity:' + ruined, at(...spot), -7.4, { y: 0.1, scale, sink: 0, shadow: false }) : null, showWaves() { sea.waves.forEach(wave => { wave.mesh.visible = true; }); } }); }
export function sail(art, from, to, seconds = 12, { z = -5, scale = fit(0.4, 0.5), rock = 0.03 } = {}) { const ship = new Actor(art, at(...from), z, { y: 0, scale, sink: 0, shadow: false, flip: at(...to) < at(...from) }); ship.sink2 = 0; onUpdate(() => { ship.p.y = Math.sin(G.time * 1.3 + z) * 0.08 - ship.sink2; ship.mesh.rotation.z = Math.sin(G.time + z) * rock + (ship.lean || 0); }); ship.done = seconds ? bg(tween(seconds, t => { ship.p.x = lerp(at(...from), at(...to), t); }, t => t)) : null; return ship; }
// ── 拿著麻繩和竿的人，顏色如銅（40:3） ──
export function measurer(spot, { z = -0.8, left = false, ...options } = {}) { const person = role('量殿的人', spot, { pose: 'side', left, z, ...options }); person.a.mat.color.set('#f0b060'); person.a.u.uLit.value = 0.16; person.reed = holding(person, 'measuringreed', { dx: left ? -0.42 : 0.42, dy: 0.02, scale: 0.44 }); return person; }
// 用竿一下一下量過去：from、to 是 [手機, 寬畫面]
export function measureAlong(person, from, to, { count = 6, seconds = 2.6, y = 0.95, z = 0.2 } = {}) { const start = place(from), end = place(to); for (let i = 0; i <= count; i++) later(i / count * seconds, () => { const x = lerp(start, end, i / count); play(i % 2 ? 'step' : 'pop'); glint(x, y, z, '#ffe48c', 7); if (person) person.reed?.mesh && bg(tween(0.2, t => { person.reed.mesh.rotation.z = -Math.sin(t * Math.PI) * 0.3; })); }); }
// 荒地上的枯樹：spots 是 [手機, 寬畫面, 前後, 大小]
export const bareTrees = (...spots) => spots.map(([phone, wide, z = -5.8, scale = 0.8], index) => new Actor(index % 2 ? 'oldstump' : 'baretree', at(phone, wide), z, { scale, sink: 0.05 }));
// 牆往左右接下去，看起來是一整座城的牆
export function wallOn(centre, z, { gap = fit(3, 4), scale = fit(0.62, 0.8), tone = '#d8b890', count = 2, y } = {}) { const width = 12 * scale; return [-1, 1].flatMap(side => Array.from({ length: count }, (_, i) => { const piece = new Actor('courtwall', centre + side * (gap + width * (i + 0.5)), z, { y: y ?? groundAt(centre, z), scale, sink: 0.02, shadow: false }); piece.mat.color.set(tone); return piece; })); }
// ── 高山上的殿的院子：矮牆、鋪石地，centre 放中間那樣東西 ──
export function visionCourt(sky = 'morning', { mood = 'light', where = 'moriah', wall = true, far = -6, trees = [], sun = [0.14, 0.2], tone } = {}) {
  field({ ...(typeof sky === 'string' ? SKY[sky] : sky), place: where }, { x0: CENTRE - 46, w: 112, hill: 1, n: 0, fl: 0, cr: 0, base: -1, gv: 0.3, sun }); setMood(mood); if (trees.length) plant(trees.map(([phone, wide, kind], index) => [at(phone, wide), far - 1.4 - index * 0.1, kind, 0.8]));
  const size = fit(0.76, 1), walls = wall ? Array.from({ length: 7 }, (_, i) => { const piece = new Actor('courtwall', at(0) + (i - 3) * 11.9 * size, far, { y: 0.72, scale: size, sink: 0, shadow: false }); if (tone) piece.mat.color.set(tone); return piece; }) : []; return { walls };
}
// 新殿裡面的牆（41:18）：一個基路伯、一棵棕樹，一直接下去
export function palmHall({ mood = 'light', light = 1, count = 5 } = {}) {
  goldenHall({ centre: CENTRE + 70, mood, light, furnished: false }); const size = fit(0.62, 0.9), panels = Array.from({ length: count }, (_, i) => new Actor('cherubpanel', at(1) + (i - (count - 1) / 2) * 12.5 * size, -3.4, { y: 1.5, scale: size, sink: 0, shadow: false })); return { panels, gleam(sound = 'chime') { panels.forEach((panel, i) => later(i * 0.3, () => { glint(panel.p.x, 4, -3, '#ffe08a', 26); play(sound); })); } };
}
// 新殿的門：open 是門扇開了
export const visionGate = (spot, { open = 0, z = -4.6, scale = fit(0.5, 0.66), y } = {}) => new Actor('visiongate:' + open, place(spot), z, { scale, sink: y === undefined ? 0.05 : 0, shadow: false, ...(y === undefined ? {} : { y }) });
// 細細的水往外流（47:1）：從 from 流到 to，都是 [手機, 寬畫面, 前後]
export const trickle = (from, to, seconds = 4, { wide = fit(0.5, 0.7) } = {}) => { const [ax, az] = [at(from[0], from[1]), from[2]], [bx, bz] = [at(to[0], to[1]), to[2]]; const water = way(t => [lerp(ax, bx, t) + Math.sin(t * 7) * 0.2, lerp(az, bz, t)], { wide, colour: '#58b0d8', gold: '#d8f8ff', shown: 0 }); play('splash'); water.unroll(1, seconds); water.lit(0.6, seconds); return water; };
// 地圖上的一條地一條地分好（48 章）：.give(到第幾條, 每條幾秒)
export function sharedLand(spot, { done = 0, z = -4.6, scale = fit(0.5, 0.5), y = 1 } = {}) { const map = new Actor('landmap:' + done, place(spot), z, { y, scale, sink: 0, shadow: false }); map.done = done; map.give = (to, gap = 0.8) => { for (let n = map.done + 1; n <= to; n++) later((n - map.done - 1) * gap, () => { map.setArt('landmap:' + n); play(n === 8 ? 'light' : 'pop'); glint(map.p.x + 0.4 * scale, y + (12.4 - n * 0.86) * scale, z + 0.2, n === 8 ? '#fff0a0' : '#ffe0a8', n === 8 ? 40 : 12); }); map.done = to; }; return map; }
// 越走越深的河（47 章）：人站在河裡，.wade(幾成, 秒) 讓水面到人的踝、膝、腰
export function healingRiver(sky = SKY.morning, { mood = 'strings', near = 2.6, wide = 8, reeds = 4 } = {}) { return riverside({ ...sky, place: 'jordanbank', deep: '#1c6c9c', shallow: '#9ce4e8', refl: 0.6 }, { mood, wide, near, place: 'jordanbank', reeds, grass: 520 }); }
// 在水裡站著：深度 0 是岸上，數字越大水越高
export function wading(person, depth = 0.2) { const state = { depth }; onUpdate(() => { person.p.y = 0.62 - state.depth; if (R() < 0.03) sparks().emit({ x: person.p.x + (R() - 0.5) * 0.8, y: 0.62, z: person.p.z + 0.4, vx: (R() - 0.5) * 0.5, vy: 0.4, g: 2, life: 0.6, size: 0.06, color: '#d8f8ff', bright: 1.3 }); }); state.to = (value, seconds = 2) => { const from = state.depth; play('wstep'); return bg(tween(seconds, t => { state.depth = lerp(from, value, t); })); }; return state; }
// 一片一片的眼睛亮起來（1:18）
export const eyesGleam = (glory, seconds = 3) => { let left = seconds; onUpdate(dt => { left -= dt; if (left < 0 || R() > dt * 16) return; const wheel = glory.parts.wheels[R() * 4 | 0], a = R() * 6.283, r = 1.75 * glory.scale; glint(wheel.p.x + Math.cos(a) * r, wheel.p.y + 2 * glory.scale + Math.sin(a) * r, wheel.p.z + 0.2, '#ffffff', 3); }); };
// 一樣東西慢慢沉下去或升起來
export const drift = (item, dx, dy, seconds = 3) => { const from = { x: item.p.x, y: item.p.y }; return bg(tween(seconds, t => { const k = smooth(t); item.p.x = from.x + dx * k; item.p.y = from.y + dy * k; })); };
