// 開場畫面：夜裡的平原遍滿骸骨，以西結自己站著，書名是一塊一塊歪歪的小骨頭。點一下，風從四方吹來，骨頭喀啦喀啦響，一塊一塊排整齊，變成暖暖發亮的字；地上的骨頭也站起來，活了，天亮了（37:9–10）。章節清單出現時，書名移到旁邊
import { T, rig, camera, view, tween, tweenEnv, bg, onUpdate, lerp, flash, abortAll } from './engine.js';
import { shared, stage, texOf } from './world.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R } from './stagecraft.js';
import { play, setMood } from './audio.js';
import { BOOK } from './book.js';
import { art, newCanvas } from './art.js';
import { glint, glow, later } from './kit.js';
import { cast } from './actors.js';
import { letterDots } from './ashheap.js';
import { openGround } from './kingdom.js';
import { SKY } from './skies.js';
import { CENTRE, sparks } from './proverbstage.js';
import { birdFlight } from './psalmthings.js';
import { sunrise } from './psalmland.js';
import { boneValley, fourWinds } from './ezekielstage.js';

const TITLE = BOOK.name, MIDDLE = CENTRE; // 畫面的中間
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: MIDDLE, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); } // 開場沒有字幕，不必替字幕留位置
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ═════════ 骨頭排成的書名 ═════════
const CELL = 20;
// 一個點一塊小骨頭，歪歪的。.stir(秒)：響起來、被風捲起來，再排整齊；.live(秒)：從左邊開始變成暖暖的光
function titleInBones(text) {
  const { dots, width, height } = letterDots([text]), sheet = newCanvas(CELL * 2, CELL), pen = sheet.getContext('2d'); [0, 1].forEach(alive => pen.drawImage(art('titlebone:' + alive), alive * CELL + 1, 1));
  const uniforms = { stirred: { value: 0 }, golden: { value: 0 }, uTime: shared.uTime }, shape = new T.PlaneGeometry(1.42, 1.42), about = new Float32Array(dots.length * 2);
  const material = new T.ShaderMaterial({ uniforms: { ...uniforms, sheet: { value: texOf(sheet, { mip: false }) } }, vertexShader: `attribute vec2 about;uniform float stirred,golden,uTime;varying vec2 vAt;varying float vGold,vSeed;
    void main(){vSeed=about.y;vAt=uv;vec3 home=instanceMatrix[3].xyz;vGold=clamp((golden*1.6-about.x)*4.-.5+(vSeed-.5)*.8,0.,1.);
      float lost=1.-smoothstep(.62,.96,stirred+(vSeed-.5)*.1),shake=smoothstep(0.,.05,stirred)*(1.-smoothstep(.3,.5,stirred)),flight=sin(3.14159*clamp((stirred-.24-vSeed*.12)*1.7,0.,1.));
      float turn=((vSeed-.5)*2.5+floor(fract(vSeed*7.3)*2.)*1.5708)*lost+sin(uTime*44.+vSeed*60.)*.22*shake+flight*(vSeed-.5)*14.,c=cos(turn),s=sin(turn);
      vec3 at=home;at.xy+=vec2(fract(vSeed*13.7)-.5,-fract(vSeed*5.9)*.9)*.62*lost;at.y+=abs(sin(uTime*31.+vSeed*40.))*.34*shake;
      float ring=vSeed*6.283+stirred*9.;at+=vec3(cos(ring)*4.4,sin(ring)*2.6+1.4,1.2)*flight;vec2 p=mat2(c,s,-s,c)*position.xy;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(at+vec3(p,0.),1.);}`,
    fragmentShader: `uniform sampler2D sheet;uniform float uTime;varying vec2 vAt;varying float vGold,vSeed;
    void main(){vec4 bone=texture2D(sheet,vec2(vAt.x*.5,vAt.y)),live=texture2D(sheet,vec2(vAt.x*.5+.5,vAt.y));if((vGold<.5?bone.a:live.a)<.5)discard;
      float beat=.93+.07*sin(uTime*2.2+vSeed*30.);vec3 c=mix(bone.rgb*vec3(.86,.92,1.1),live.rgb*beat*1.24,step(.5,vGold))+vec3(1.,.7,.34)*sin(vGold*3.14159)*.6;gl_FragColor=vec4(c,1.);}` });
  const bones = new T.InstancedMesh(shape, material, dots.length), place = new T.Object3D(), group = new T.Group(); dots.forEach(([dx, dy], index) => { place.position.set(dx, dy, 0); place.updateMatrix(); bones.setMatrixAt(index, place.matrix); about.set([(dx + width / 2) / width, (index * 0.618) % 1], index * 2); }); shape.setAttribute('about', new T.InstancedBufferAttribute(about, 2)); bones.frustumCulled = false; bones.renderOrder = 3; group.add(bones); stage.add(group);
  // 書名後面留一小片還沒有散的夜色，天亮以後，發亮的字才看得清楚
  const shade = new T.Mesh(new T.PlaneGeometry(width * 1.34, height * 3.2), new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vAt;void main(){vAt=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float golden;varying vec2 vAt;void main(){vec2 p=floor(vAt*vec2(60.,18.))/vec2(60.,18.);float a=(1.-smoothstep(.62,1.,abs(p.x)))*(1.-smoothstep(.2,1.,abs(p.y)));gl_FragColor=vec4(.050,.066,.19,a*.72*golden);}' })); shade.position.z = -0.4; shade.renderOrder = 2; group.add(shade);
  const run = key => seconds => bg(tween(seconds, t => { uniforms[key].value = t; }, t => t)); return { group, dots, width, height, uniforms, stir: run('stirred'), live: run('golden') };
}
// 天亮的顏色：最上面還是深深的藍，發亮的書名才看得清楚；靠近地面的地方已經亮了
const DAYBREAK = { top: '#101c4c', mid: '#30488c', bot: '#f4b07c', fog: '#b08c90', stars: 0.4, hemiI: 1.04, keyI: 1.1 };
export function openingScene() {
  start(); const tall = view.portrait, low = view.h < 480, lift = tall ? (view.h < 680 ? 0.095 : 0) : low ? 0.17 : 0.04, FAR = -2; // 螢幕矮的手機，畫面往上移，經文才不會蓋到人
  openGround({ ...SKY.deepnight, place: 'shinar', stars: 1.4 }, { mood: 'silent', hill: 0.4, grass: 60, flowers: 0, sun: null, trees: [] });
  const valley = boneValley([[-0.5, -2.2, -0.9], [1.7, 1.9, -0.7], [2.7, 3.9, -1.1], [3.7, 5.9, -0.7], [1.2, 0.9, -2.3], [2.3, 2.9, -2.6], [3.3, 5, -2.4], [-1.6, -6.4, -1.8], [-0.9, -4.2, -2.5]], { far: tall ? 7 : 13 });
  spawn(MIDDLE - (tall ? 2.6 : 5), 0.6, { bounds: [0, 22, -3, 4] }); face('side'); input.lock = true; cam({ half: tall ? 5.2 : 9.6, dist: 10, pitch: 8, up: tall ? 4.6 : 3, ly: -lift });
  const prophet = cast('以西結', MIDDLE + (tall ? 0.4 : -0.4), { z: 0.1, face: 'side' }), lone = glow(prophet.p.x, 2.2, 1.4, () => lone.k, { c: '#a8c4ff', dist: 8, k: 8 }); lone.k = 0.8;
  // 書名多大、多高：上面留給瀏海，下面不要碰到站起來的人
  const title = titleInBones(TITLE), top = (parseFloat(getComputedStyle($('cover')).paddingTop) || 20) + (tall ? 26 : 8), bottom = spot(3.4, -2.6).py - lift * view.h, room = bottom - top, u = spot(4, FAR).u, unit = Math.min(view.w * (tall ? 0.86 : 0.62) / title.width, room * (tall ? 0.6 : 0.8) / title.height) / u; let y = 4; for (let i = 0; i < 6; i++) y += (spot(y, FAR).py - lift * view.h - (top + room * (tall ? 0.52 : 0.48))) / u; title.group.position.set(MIDDLE, y, FAR); title.group.scale.setScalar(unit); const heights = title.dots.map(([, dy]) => dy); title.group.position.y = y - (Math.min(...heights) + Math.max(...heights)) / 2 * unit;
  const halo = glow(MIDDLE, y, FAR + 2, () => halo.k, { c: '#ffd08c', dist: 18, k: 10 }); halo.k = 0; const life = { k: 0 };
  onUpdate(dt => { for (let n = 22 * life.k * dt; n > 0; n--) if (R() < n) sparks().emit({ x: MIDDLE + (R() - 0.5) * (tall ? 9 : 20), y: 0.9 + R() * 0.5, z: -2.4 + R() * 3.2, vx: 0, vy: 0.5 + R() * 0.5, life: 1.6, size: 0.05 + R() * 0.04, color: ['#fff4c0', '#ffd890', '#ffffff'][R() * 3 | 0], bright: 1.8 }); if (life.k < 0.1 && R() < dt * 3) sparks().emit({ x: MIDDLE + (R() - 0.5) * (tall ? 9 : 20), y: 1 + R(), z: -2 + R() * 2, vx: 0.8, vy: 0.05, life: 1.8, size: 0.04, color: '#8c98b8', bright: 0.8 }); });
  dawn(1.6); later(1, () => play('wind')); let woken = false;
  const reveal = () => { if (woken) return; woken = true; prophet.face('up'); title.stir(4.4); valley.rattle(1); fourWinds(MIDDLE, 4, { high: tall ? 4 : 3 }); play('horn');
    later(1, () => { valley.join(); play('crackle'); }); later(2.2, () => { valley.flesh(); bg(tweenEnv(DAYBREAK, 4)); sunrise(5, { across: tall ? 0.02 : 0.03, high: tall ? 0.006 : -0.03 }); setMood('light'); }); later(3.2, () => { valley.breathe(); bg(tween(2, t => { life.k = t; lone.k = 0.8 * (1 - t); })); play('rise'); });
    later(3.4, () => { title.live(2.2); play('chime'); bg(tween(2.4, t => { halo.k = t; })); }); later(4.4, () => { [0, 1, 2].forEach(index => later(index * 0.4, () => birdFlight([MIDDLE - (tall ? 6 : 12), 4 + index * 0.6, -5], [MIDDLE + (tall ? 7 : 14), 7 + index * 0.5, -8], { seconds: 6, scale: 0.7 }))); play('bird'); });
    later(5, () => { prophet.face('pray'); play('harp'); glint(MIDDLE, y, FAR + 0.6, '#fff0b8', 60); }); };
  return { reveal, enter: () => { reveal(); if (low) bg(tween(0.6, t => { prophet.a.u.uBirth.value = Math.max(0.001, 1 - t); prophet.a.mesh.visible = t < 1; })); return dock({ y: y - title.height * unit * (tall ? 1.5 : 0), z: FAR, w: title.width * unit * 1.12, h: title.height * unit * (tall ? 4.5 : 1.3) }, 1.9); } };
}
