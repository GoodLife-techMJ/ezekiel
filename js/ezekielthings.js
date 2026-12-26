// 以西結書的東西（一）：四活物、輪中套輪、水晶的穹蒼、藍寶石的寶座、刻著城的泥磚、挖破的牆、抹白灰的牆、泰爾的大船、插入雲中的香柏樹、枯骨、新殿和活水
import { C, E, P, PLUG, paint, rng } from './art.js';

const flat = { noInk: 1 }, TAU = Math.PI * 2;
const BRONZE = ['#6c3410', '#b0641c', '#f0a83c', '#ffe89c'], FIRE = ['#c83c10', '#f07c20', '#ffc04c', '#fff4b8'], GOLD = ['#7c4c10', '#b87c1c', '#e8b83c', '#fff0a0'], SAPPHIRE = ['#10246c', '#2050b0', '#4c8ce8', '#b4dcff'], BERYL = ['#1c6458', '#38a088', '#7cdcb4', '#e4ffe0'], CRYSTAL = ['#7cb0d8', '#b4dcf0', '#e4f8ff', '#ffffff'];
const FEATHER = ['#a89c90', '#d8d0c4', '#f8f0e0', '#ffffff'], SKIN = ['#8c5434', '#c08050', '#e8b080'], LION = ['#7c4818', '#b47828', '#e0a848'], OX = ['#4c3024', '#7c5038', '#a87450'], DARK = ['#0c0808', '#1c1412'];
const CLAY = ['#6c4028', '#9c6440', '#c48c5c', '#e4b888'], MUD = ['#5c4430', '#8c6c4c', '#b8946c', '#dcbc90'], STONE = ['#5c5048', '#8c7c6c', '#b8a890', '#e0d4b8'], PALE = ['#a89c84', '#d0c4a8', '#f0e8cc', '#fffcec'], WOOD = ['#33211f', '#573a2c', '#80573a', '#ac7e50'], IRON = ['#1c2028', '#383e4a', '#5c6474', '#949cac'], RUST = ['#4c1c10', '#8c3818', '#c05c28', '#e09050'];
const LEAF = ['#143c2c', '#245c38', '#3c8444', '#74b054'], WATER = ['#1c4c74', '#3080ac', '#6cbcd8', '#d0f4fc'], LINEN = ['#a8a090', '#d8d0bc', '#f8f0dc', '#ffffff'], PURPLE = ['#3c1c54', '#6c3888', '#a064b8'], BONE = ['#8c8474', '#c4bca4', '#ece4cc', '#fffcf0'], ROYAL = ['#1c3c7c', '#3468b4', '#74a8e0'], RED = ['#7c1c18', '#b43428', '#e06c50'];
const ring = (cx, cy, rx, ry, thick, colours, steps = 40) => Array.from({ length: steps }, (_, i) => { const a = i / steps * TAU, b = (i + 1) / steps * TAU; return C(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, cx + Math.cos(b) * rx, cy + Math.sin(b) * ry, thick, thick, colours); });
const block = (x, y, w, h, colours, ink = flat) => P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], colours, ink);
const bricks = (x, y, w, h, colours, size = 9, tall = 5) => { const out = []; for (let row = 0; row * tall < h; row++) for (let cut = x + (row % 2 ? size / 2 : 0); cut < x + w; cut += size) { if (cut > x) out.push(C(cut, y + row * tall, cut, Math.min(y + h, y + (row + 1) * tall), 0.35, 0.35, colours.slice(0, 1), flat)); } for (let line = y + tall; line < y + h; line += tall) out.push(C(x + 1, line, x + w - 1, line, 0.35, 0.35, colours.slice(0, 1), flat)); return out; };

// ── 四活物（1:5–11）：四個臉、四個翅膀，兩個翅膀往上張開，兩個遮住身體；腿是直的，像光亮的銅 ──
function livingCreature(spread) {
  const parts = [], open = spread === 'down' ? 0.5 : 1, feathers = (side, count, from, reach, turn, sag) => { for (let i = count - 1; i >= 0; i--) { const k = i / (count - 1), a = turn - k * 0.95 * open, long = reach * (1 - k * 0.3); parts.push(C(48 + side * from[0], from[1], 48 + side * (from[0] + Math.cos(a) * long), from[1] - Math.sin(a) * long + sag * k * 8, 3.4 - k, 1.3, FEATHER)); } };
  for (const side of [-1, 1]) feathers(side, 8, [7, 46], 45, 1.32, 1);
  for (const x of [43, 53]) parts.push(C(x, 70, x, 90, 2.6, 2.2, BRONZE), E(x, 92, 3.4, 2.4, BRONZE));
  parts.push(P([[39, 44], [57, 44], [60, 74], [36, 74]], BRONZE), P([[43, 48], [53, 48], [55, 72], [41, 72]], FIRE, flat));
  for (const side of [-1, 1]) for (let i = 0; i < 4; i++) parts.push(C(48 + side * (10 - i), 46 + i, 48 + side * (3 + i * 2.2), 78 - i * 4, 3, 1.4, FEATHER)); // 遮住身體的翅膀
  for (const side of [-1, 1]) parts.push(C(48 + side * 11, 52, 48 + side * 15, 60, 1.8, 1.5, SKIN)); // 翅膀以下有人的手
  // 鷹的臉在後面（上面），獅子在右、牛在左，人的臉在前面
  parts.push(E(48, 22, 6, 6, ['#5c4028', '#8c6840', '#c09860']), P([[45, 24], [51, 24], [48, 30]], ['#c08020', '#f0c040']), E(45.6, 21, 1, 1, DARK, flat), E(50.4, 21, 1, 1, DARK, flat));
  parts.push(E(63, 35, 8, 8, LION), E(63, 36, 4.8, 5, ['#d09838', '#f0c468']), E(61.2, 34.6, 0.9, 1, DARK, flat), E(65, 34.6, 0.9, 1, DARK, flat), E(63, 38, 1.5, 1, DARK, flat));
  parts.push(C(26, 30, 25, 25, 1.2, 0.6, LINEN), C(40, 30, 41, 25, 1.2, 0.6, LINEN), E(33, 35, 7, 7.6, OX), E(33, 39, 4.4, 3, ['#a88468', '#d0ac8c']), E(30.6, 34, 0.9, 1, DARK, flat), E(35.4, 34, 0.9, 1, DARK, flat));
  parts.push(E(48, 36, 8, 8.8, SKIN), P([[40, 35], [41, 28], [48, 26], [55, 28], [56, 35], [52, 31], [44, 31]], ['#4c2c18', '#7c4c28', '#a87040'], flat), E(45, 36.6, 0.9, 1.2, DARK, flat), E(51, 36.6, 0.9, 1.2, DARK, flat), C(46.4, 41, 49.6, 41, 0.5, 0.5, ['#8c4830'], flat)); return paint(96, 96, parts);
}

// ── 輪中套輪（1:16–18）：水蒼玉的顏色，輪輞周圍滿有眼睛；phase 是裡面那個輪子轉到哪裡 ──
function wheelWithin(phase) {
  const wide = [27, 20, 9, 20][phase], tilt = phase * 0.39, parts = [...ring(32, 32, 28, 28, 3.4, BERYL), ...ring(32, 32, wide, 27, 2.4, BERYL)];
  for (let i = 0; i < 4; i++) { const a = tilt + i * TAU / 8; parts.push(C(32 - Math.cos(a) * 25, 32 - Math.sin(a) * 25, 32 + Math.cos(a) * 25, 32 + Math.sin(a) * 25, 0.8, 0.8, BERYL.slice(1))); }
  parts.push(E(32, 32, 6, 6, BERYL), E(32, 32, 2.8, 2.8, FIRE, flat));
  for (let i = 0; i < 12; i++) { const a = tilt + i / 12 * TAU; parts.push(E(32 + Math.cos(a) * 28, 32 + Math.sin(a) * 28, 2.7, 1.9, ['#ffffff', '#ffffff'], flat), E(32 + Math.cos(a) * 28, 32 + Math.sin(a) * 28, 1.1, 1.1, ['#14243c'], flat)); } return paint(64, 64, parts);
}
// ── 穹蒼：可畏的水晶（1:22），和上面藍寶石的寶座（1:26）。寶座上面只有光 ──
function crystalVault() { const random = rng(122), parts = [P([[4, 26], [30, 14], [70, 8], [110, 6], [150, 8], [190, 14], [216, 26], [200, 34], [160, 36], [110, 38], [60, 36], [20, 34]], CRYSTAL)]; for (let i = 0; i < 34; i++) { const x = 16 + random() * 186, y = 14 + random() * 18; parts.push(P([[x, y - 4 - random() * 3], [x + 4, y], [x, y + 3], [x - 4, y]], i % 3 ? CRYSTAL.slice(1) : ['#a8d0f0', '#d8f0ff'], flat)); } return paint(220, 44, parts); }
function sapphireThrone() { const rays = Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (0.06 + i / 12 * 0.88); return C(44, 40, 44 + Math.cos(a) * 40, 40 - Math.sin(a) * (i % 2 ? 30 : 38), 2.4, 0.6, ['#ffd878', '#fff4c0', '#ffffff'], flat); }); return paint(88, 92, [...rays, P([[18, 88], [18, 44], [25, 36], [30, 44], [58, 44], [63, 36], [70, 44], [70, 88]], SAPPHIRE), block(27, 48, 34, 16, SAPPHIRE.slice(1)), P([[22, 64], [66, 64], [70, 72], [18, 72]], SAPPHIRE.slice(1)), ...[24, 44, 64].map(x => E(x, 80, 3, 3, SAPPHIRE.slice(2), flat)), E(44, 40, 17, 15, ['#ffe49c', '#fff8d8', '#ffffff'], flat), E(44, 40, 10, 9, ['#ffffff'], flat), block(12, 86, 64, 5, SAPPHIRE)]); }

// ── 每章刻一格的泥磚（4:1、48:31–34）：四面城牆，一面三個門，一個門四格，四十八章剛好刻完。第四十三章中間亮起來，第四十七章多一條河 ──
export const TABLET = { size: 112, edge: 17, total: 48 };
export function tabletSpot(number) { const index = number - 1, side = Math.floor(index / 12), group = Math.floor(index % 12 / 4), step = [0, 1, 3, 2][index % 4], along = TABLET.edge + (group * 4 + step + 0.5) * 6.5, far = TABLET.size - TABLET.edge; return { side, step, gate: step === 2, x: [along, far, TABLET.size - along, TABLET.edge][side], y: [TABLET.edge, along, far, TABLET.size - along][side] }; }
function clayTablet(done, mode) {
  const parts = [P([[5, 2], [106, 3], [110, 8], [109, 105], [104, 110], [7, 109], [2, 104], [3, 7]], CLAY), P([[9, 7], [103, 7], [105, 10], [104, 102], [101, 105], [10, 104], [7, 101], [8, 10]], CLAY.slice(1), flat)], shining = mode === 'all';
  for (let number = 1; number <= TABLET.total; number++) {
    const { side, step, gate, x, y } = tabletSpot(number), flatWay = side % 2 === 0, carved = number <= done, bright = shining || number === done && mode !== 'none', wide = gate ? 5 : step === 0 ? 6.4 : 6, deep = step === 0 ? 4 : gate ? 6 : 8, w = flatWay ? wide : deep, h = flatWay ? deep : wide;
    if (!carved) { parts.push(block(x - w / 2 + 1, y - h / 2 + 1, w - 2, h - 2, ['#b07c50'], flat)); continue; }
    parts.push(block(x - w / 2, y - h / 2, w, h, gate ? GOLD.slice(1) : bright ? ['#c8882c', '#f4c458', '#fff0b0'] : ['#5c3420', '#7c4c30'], flat)); if (bright && !shining) parts.push(E(x, y, 5.4, 5.4, ['#fff0b0'], flat));
  }
  if (done >= 43) parts.push(P([[49, 62], [49, 52], [56, 45], [63, 52], [63, 62]], GOLD, flat), block(53, 55, 6, 7, ['#fff8d0'], flat)); if (done >= 47) parts.push(C(63, 60, 74, 63, 1.3, 1.6, WATER.slice(1), flat), C(74, 63, 86, 74, 1.8, 2.2, WATER.slice(1), flat), C(86, 74, 91, 88, 2.4, 2.8, WATER.slice(1), flat));
  if (shining) for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; parts.push(C(56 + Math.cos(a) * 14, 54 + Math.sin(a) * 14, 56 + Math.cos(a) * 20, 54 + Math.sin(a) * 20, 0.8, 0.5, ['#fff0a8'], flat)); } return paint(TABLET.size, TABLET.size, parts);
}
// 第四章：軟軟的泥磚，0 空的，1 畫了城，2 四面圍起來
function drawnBrick(stage) { const parts = [P([[4, 6], [68, 3], [72, 46], [7, 50]], CLAY), P([[8, 9], [65, 6.6], [68, 43], [11, 46.6]], CLAY.slice(1), flat)], line = (...points) => { for (let i = 1; i < points.length; i++) parts.push(C(...points[i - 1], ...points[i], 0.7, 0.7, ['#5c3018'], flat)); }; if (stage > 0) { line([22, 38], [22, 24], [26, 24], [26, 21], [30, 21], [30, 24], [36, 24], [36, 17], [41, 13], [46, 17], [46, 24], [53, 23], [53, 37], [22, 38]); line([35, 38], [35, 31], [38, 28.6], [41, 31], [41, 37.6]); line([27, 30], [30, 30]); line([46, 29], [50, 29]); } if (stage > 1) { for (const [x, y] of [[14, 40], [14, 28], [16, 16], [59, 38], [60, 26], [58, 14]]) line([x, y], [x + 3, y - 5], [x + 6, y], [x, y]); } return paint(76, 54, parts); }
const ironPan = () => paint(46, 52, [E(23, 21, 19, 19, IRON), E(23, 21, 15, 15, IRON.slice(0, 2), flat), C(17, 15, 22, 12, 0.8, 0.6, IRON.slice(3), flat), C(23, 40, 23, 50, 2.4, 2, IRON)]);
const hairScale = () => paint(64, 56, [C(32, 8, 32, 48, 1.4, 1.6, BRONZE), block(22, 48, 20, 5, BRONZE), C(8, 12, 56, 12, 1.2, 1.2, BRONZE), ...[8, 56].flatMap(x => [C(x, 12, x - 6, 30, 0.4, 0.4, BRONZE, flat), C(x, 12, x + 6, 30, 0.4, 0.4, BRONZE, flat), P([[x - 8, 30], [x + 8, 30], [x + 5, 35], [x - 5, 35]], BRONZE), ...[-4, -1, 2, 5].map(dx => C(x + dx, 30, x + dx - 2, 25, 0.6, 0.4, ['#1c1410', '#3c2c20'], flat))])]);
const inkCase = () => paint(22, 26, [block(4, 8, 14, 15, WOOD), block(6, 10, 10, 11, WOOD.slice(1)), E(11, 8, 5, 2, DARK), C(8, 8, 5, 0.8, 0.8, 0.5, ['#a08850', '#d8c080']), C(13, 8, 16, 1.4, 0.8, 0.5, ['#a08850', '#d8c080'])]);

// ── 泥磚牆上的洞（8:8、12:7）：0 完整，1 小窟窿，2 可以鑽過去 ──
function dugWall(stage) { const parts = [block(2, 6, 148, 100, MUD, undefined), ...bricks(3, 8, 146, 96, MUD, 13, 7), block(0, 2, 152, 6, WOOD)]; if (stage) { const r = stage === 1 ? 9 : 24, cy = stage === 1 ? 66 : 80; parts.push(P(Array.from({ length: 14 }, (_, i) => { const a = i / 14 * TAU, k = i % 2 ? 1 : 0.82; return [76 + Math.cos(a) * r * k, Math.min(105, cy + Math.sin(a) * r * 1.08 * k)]; }), DARK)); for (let i = 0; i < stage * 5; i++) parts.push(P([[52 + i * 5, 106], [54 + i * 5, 101 - i % 3], [59 + i * 5, 102], [60 + i * 5, 106]], MUD)); } return paint(152, 108, parts); }
// ── 牆上畫滿爬物和走獸（8:10） ──
function beastMural() {
  const parts = [block(2, 2, 196, 92, MUD, undefined), ...bricks(3, 3, 194, 90, ['#7c5c40'], 16, 9), block(2, 90, 196, 5, WOOD)], ink = ['#7c2c18', '#a84428'], snake = (x, y) => { for (let i = 0; i < 7; i++) parts.push(C(x + i * 4, y + Math.sin(i) * 4, x + i * 4 + 4, y + Math.sin(i + 1) * 4, 1.3, 1.2, ink, flat)); parts.push(E(x + 30, y + 2, 2.4, 1.8, ink, flat)); }, lizard = (x, y) => { parts.push(E(x, y, 7, 3, ink, flat), E(x + 9, y, 3, 2.4, ink, flat), C(x - 7, y, x - 16, y + 3, 1.4, 0.5, ink, flat)); for (const dx of [-4, 4]) for (const s of [-1, 1]) parts.push(C(x + dx, y, x + dx + 3, y + s * 7, 0.8, 0.6, ink, flat)); }, bull = (x, y) => { parts.push(E(x, y, 11, 6, ink, flat), E(x + 13, y - 3, 4, 4, ink, flat), C(x + 12, y - 6, x + 9, y - 11, 0.8, 0.5, ink, flat), C(x + 15, y - 6, x + 18, y - 11, 0.8, 0.5, ink, flat)); for (const dx of [-8, -3, 4, 8]) parts.push(C(x + dx, y + 4, x + dx, y + 13, 1.2, 1, ink, flat)); }, scorpion = (x, y) => { parts.push(E(x, y, 6, 4, ink, flat)); for (let i = 0; i < 5; i++) parts.push(C(x - 6 - i * 2, y - i * i * 0.7, x - 8 - i * 1.6, y - (i + 1) * (i + 1) * 0.7, 1.1, 0.9, ink, flat)); for (const s of [-1, 1]) parts.push(C(x + 5, y, x + 12, y + s * 6, 0.9, 1.4, ink, flat)); };
  snake(14, 24); lizard(74, 24); bull(116, 26); scorpion(172, 26); lizard(30, 62); bull(76, 62); snake(112, 66); scorpion(172, 68); return paint(200, 98, parts);
}
// ── 用沒泡透的灰抹的牆（13:10–14）：0 很白，1 灰掉下來，2 裂開，3 倒了 ──
function whiteWall(stage) {
  const random = rng(13), parts = []; if (stage === 3) { for (let i = 0; i < 40; i++) { const x = 6 + random() * 138, high = 26 * Math.exp(-(((x - 75) / 46) ** 2)), y = 104 - random() * high; parts.push(P([[x - 6, y], [x - 4, y - 6], [x + 5, y - 5], [x + 6, y + 1]], i % 3 ? MUD : PALE)); } return paint(150, 108, parts); }
  parts.push(block(4, 6, 142, 100, MUD, undefined), ...bricks(5, 7, 140, 98, MUD, 12, 7)); if (stage === 0) parts.push(block(5, 7, 140, 97, PALE)); else for (let i = 0; i < (stage === 1 ? 11 : 5); i++) { const x = 14 + i * (stage === 1 ? 12 : 27), long = 26 + random() * (stage === 1 ? 60 : 26); parts.push(P([[x - 9, 7], [x + 9, 7], [x + 7, 7 + long * 0.7], [x + 2, 7 + long], [x - 6, 7 + long * 0.8]], PALE, flat)); }
  if (stage === 2) for (const [x, turn] of [[40, 1], [78, -1], [116, 1]]) { let px = x, py = 6; for (let i = 0; i < 9; i++) { const nx = px + turn * (random() * 9 - 3), ny = py + 11; parts.push(C(px, py, nx, ny, 1.3, 1.3, DARK, flat)); px = nx; py = ny; } } return paint(150, 108, parts);
}
const vineWood = burnt => paint(74, 26, [C(6, 18, 24, 13, 2.4, 2.2, burnt ? DARK : WOOD), C(24, 13, 44, 15, 2.2, 2, WOOD), C(44, 15, 68, 8, 2, 1.4, burnt ? DARK : WOOD), C(30, 13, 36, 4, 1, 0.6, WOOD), ...(burnt ? [E(8, 17, 3, 2.2, FIRE, flat), E(66, 9, 2.6, 2, FIRE, flat)] : [E(38, 5, 4, 3, LEAF), E(52, 9, 3.4, 2.6, LEAF)])]);

// ── 從北方來的大雲（1:4）：雲裡面有火一直閃，四圍有光；inside 0 只有雲，1 裡面亮著火 ──
function whirlCloud(inside) {
  const random = rng(29), parts = [], STORM = ['#1c1830', '#332c4c', '#54486c', '#80709c'], RIM = ['#544468', '#8c6c84', '#d09c78', '#ffd898'];
  for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, r = 1 + (random() - 0.5) * 0.12; parts.push(E(100 + Math.cos(a) * 66 * r, 52 + Math.sin(a) * 27 * r, 19 + random() * 8, 12 + random() * 6, inside && random() < 0.4 ? RIM : STORM, { ...flat, bias: (random() - 0.5) * 0.12 })); }
  for (let i = 0; i < 20; i++) { const a = i / 20 * TAU, r = 0.62 + random() * 0.14; parts.push(E(100 + Math.cos(a) * 60 * r, 53 + Math.sin(a) * 26 * r, 14 + random() * 6, 8 + random() * 4, inside ? RIM : STORM, flat)); }
  if (inside) { parts.push(E(100, 53, 34, 13, FIRE.slice(0, 3), flat), E(100, 53, 25, 9, FIRE.slice(1), flat), E(100, 53, 14, 5, ['#fff4c0', '#ffffff'], flat)); for (let i = 0; i < 9; i++) { const x = 72 + i * 7, high = 7 + random() * 9; parts.push(C(x, 52, x + (random() - 0.5) * 6, 52 - high, 2.4, 0.6, FIRE.slice(1), flat)); } }
  else for (let i = 0; i < 10; i++) parts.push(E(74 + i * 6, 50 + random() * 8, 12, 8, STORM, flat)); return paint(200, 106, parts);
}
// ── 網站的圖示：輪子裡還有輪子，中間有火 ──
function wheelIcon() { const parts = [E(32, 32, 31, 31, ['#141c44', '#1c2c5c', '#2c4478'], flat), ...ring(32, 32, 24, 24, 3.6, BERYL), ...ring(32, 32, 9, 23, 2.8, GOLD), ...ring(32, 32, 23, 9, 2.8, GOLD)]; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; parts.push(E(32 + Math.cos(a) * 24, 32 + Math.sin(a) * 24, 2.4, 2.4, LINEN, flat), E(32 + Math.cos(a) * 24, 32 + Math.sin(a) * 24, 1, 1, DARK, flat)); } parts.push(E(32, 33, 6.6, 6.6, FIRE, flat), P([[26, 33], [30, 22], [33, 27], [36, 20], [38.6, 33]], FIRE.slice(1), flat), E(32, 34, 3.2, 3.6, ['#fff4c0', '#ffffff'], flat)); return paint(64, 64, parts); }

// ── 街上的圓頂花樓（16:24）：掛滿花布的高臺；fallen 拆掉了 ──
function streetBooth(fallen) {
  const parts = [], CLOTH = [['#8c1c3c', '#c43c5c', '#ec7c8c'], ['#3c1c6c', '#6c44a8', '#a88cd8'], ['#a86c10', '#e0a830', '#ffe07c']]; if (fallen) { const random = rng(5); for (let i = 0; i < 22; i++) { const x = 10 + random() * 88; parts.push(P([[x - 8, 78], [x - 5, 70 - random() * 10], [x + 7, 72 - random() * 8], [x + 9, 78]], i % 3 ? STONE : WOOD)); } for (let i = 0; i < 5; i++) parts.push(C(12 + i * 18, 72, 26 + i * 18, 76, 2.6, 1.4, CLOTH[i % 3], flat)); return paint(108, 82, parts); }
  parts.push(block(6, 96, 96, 14, STONE, undefined), block(16, 84, 76, 13, STONE, undefined), ...bricks(7, 97, 94, 12, STONE, 12, 6)); for (const x of [22, 82]) parts.push(C(x, 38, x, 84, 2.6, 2.6, WOOD)); parts.push(P([[14, 40], [20, 26], [36, 14], [52, 10], [68, 14], [84, 26], [92, 40]], ['#6c2c4c', '#a84c70', '#dc84a0', '#f8c4d0'])); for (let i = 0; i < 6; i++) parts.push(C(20 + i * 13, 40, 52, 10, 0.7, 0.5, ['#7c3454'], flat)); for (let i = 0; i < 9; i++) parts.push(P([[14 + i * 8.6, 40], [22.6 + i * 8.6, 40], [18.3 + i * 8.6, 49]], CLOTH[i % 3], flat)); for (const [x, side] of [[24, 1], [80, -1]]) parts.push(P([[x, 42], [x + side * 16, 42], [x + side * 5, 62], [x + side * 8, 82], [x, 82]], CLOTH[side > 0 ? 0 : 1])); parts.push(E(52, 8, 3, 3, GOLD, flat)); return paint(108, 112, parts);
}
// ── 剛出生就沒有人要的小寶寶（16:4–8）：0 只有一塊破布，1 用溫暖的衣襟包起來 ──
const newborn = wrapped => paint(34, 22, wrapped ? [E(18, 13, 14, 7.6, ['#5c1c4c', '#943c78', '#cc78ac', '#f4c0dc']), C(8, 16, 28, 11, 1.4, 1.2, GOLD, flat), C(8, 10, 27, 17, 1.2, 1, GOLD, flat), E(8, 10, 5.4, 5.2, SKIN), E(7, 7.4, 4.4, 2.6, ['#4c2c18', '#7c4c28'], flat), C(6, 11, 7.4, 11, 0.4, 0.4, DARK, flat)] : [E(19, 16, 12, 4.4, ['#7c705c', '#a4967c', '#c8bca0']), E(9, 11, 5, 4.8, SKIN), E(8, 8.6, 4, 2.2, ['#4c2c18', '#7c4c28'], flat), C(14, 13, 17, 8, 1.5, 1.2, SKIN), C(7, 12, 8.4, 12, 0.4, 0.4, DARK, flat)]);

// ── 牆上用丹色畫的迦勒底人（23:14–15）：腰間繫著帶子，頭上有下垂的裹頭巾 ──
function paintedMen() {
  const parts = [block(0, 0, 220, 92, ['#8c7450', '#b89c70', '#dcc498'], undefined), block(0, 0, 220, 6, WOOD), block(0, 86, 220, 6, WOOD)], INK = ['#8c2414', '#c04428', '#e87850'], TRIM = ['#1c3c6c', '#3468a8'];
  for (let i = 0; i < 7; i++) { const x = 18 + i * 31, y = 14; parts.push(E(x, y + 9, 5, 5.6, INK, flat), P([[x - 6, y + 6], [x - 4, y - 1], [x + 4, y - 1], [x + 6, y + 6]], TRIM, flat), C(x - 5, y + 5, x - 9, y + 17, 1.6, 0.8, TRIM, flat), P([[x + 1, y + 11], [x + 6, y + 12], [x + 4, y + 20], [x, y + 18]], [INK[0]], flat), P([[x - 7, y + 16], [x + 7, y + 16], [x + 9, y + 58], [x - 9, y + 58]], INK, flat), block(x - 8, y + 33, 16, 4, TRIM, flat), C(x + 6, y + 21, x + 12, y + 32, 1.8, 1.4, INK, flat), C(x + 12, y - 6, x + 12, y + 62, 0.9, 0.9, [INK[0]], flat), P([[x + 10, y - 4], [x + 14, y - 4], [x + 12, y - 11]], [INK[0]], flat), C(x - 4, y + 58, x - 4, y + 66, 2, 1.8, INK, flat), C(x + 4, y + 58, x + 5, y + 66, 2, 1.8, INK, flat)); }
  return paint(220, 92, parts);
}

Object.assign(PLUG, {
  jewel: kind => { const HUES = [['#7c1028', '#c42840', '#f06070', '#ffc8d0'], ['#a85c10', '#e89828', '#ffd060', '#fff4c0'], ['#8ca4bc', '#c8dcec', '#f0f8ff', '#ffffff'], ['#1c6454', '#38a084', '#80e0bc', '#e0fff0'], ['#5c2010', '#a84428', '#e08058', '#ffd0b0'], ['#1c5c34', '#3c9450', '#80cc78', '#d8f8c0'], ['#142c80', '#2858c8', '#60a0f0', '#c8e4ff'], ['#0c6c40', '#18a868', '#60e0a0', '#d0ffe8'], ['#701048', '#b82878', '#ec70b0', '#ffd0e8'], ['#8c6010', '#d0a020', '#ffe070', '#fffad0']][+kind % 10]; return paint(26, 26, [P([[8, 3], [18, 3], [24, 10], [13, 24], [2, 10]], HUES), P([[8, 3], [18, 3], [16, 9], [10, 9]], HUES.slice(2), flat), P([[2, 10], [10, 9], [13, 24]], HUES.slice(0, 2), flat), P([[10, 9], [16, 9], [13, 21]], HUES.slice(1), flat)]); }, paintedmen: () => paintedMen(), streetbooth: fallen => streetBooth(fallen === '1'), newborn: wrapped => newborn(wrapped === '1'), hairheap: seed => { const random = rng(7 + (+seed || 0)), HAIR = ['#2c1810', '#54301c', '#84502c', '#b07848'], parts = [E(22, 21, 17, 5, HAIR.slice(0, 2), flat)]; for (let i = 0; i < 34; i++) { const x = 6 + random() * 32, high = 14 * Math.exp(-(((x - 22) / 12) ** 2)), y = 23 - random() * high, turn = random() * 3 - 1.5; parts.push(C(x, y, x + 6 * Math.cos(turn), y - 3 * Math.sin(turn), 0.8, 0.6, HAIR, flat)); } return paint(44, 28, parts); }, tavmark: () => paint(14, 14, [C(3, 3, 11, 11, 1.4, 1.4, ['#c07818', '#ffd860', '#fff6c0'], flat), C(11, 3, 3, 11, 1.4, 1.4, ['#c07818', '#ffd860', '#fff6c0'], flat)]), whirlcloud: inside => whirlCloud(inside === '1'), wheelicon: () => wheelIcon(),
  livingcreature: spread => livingCreature(spread), wheelwithin: phase => wheelWithin(+phase || 0), crystalvault: () => crystalVault(), sapphirethrone: () => sapphireThrone(), claytablet: (done, mode) => clayTablet(+done || 0, mode), drawnbrick: stage => drawnBrick(+stage || 0), ironpan: () => ironPan(), hairscale: () => hairScale(), inkcase: () => inkCase(),
  dugwall: stage => dugWall(+stage || 0), beastmural: () => beastMural(), whitewall: stage => whiteWall(+stage || 0), vinewood: burnt => vineWood(burnt === '1'),
});
export const PALETTE = { flat, TAU, BRONZE, FIRE, GOLD, SAPPHIRE, BERYL, CRYSTAL, FEATHER, DARK, CLAY, MUD, STONE, PALE, WOOD, IRON, RUST, LEAF, WATER, LINEN, PURPLE, BONE, ROYAL, RED, SKIN, LION, ring, block, bricks };
