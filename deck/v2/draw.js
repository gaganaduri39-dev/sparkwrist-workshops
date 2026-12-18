/* Marker drawings for the SparkWrist deck.
 *
 * Everything here is drawn with roughjs so it looks done by hand with fat markers on paper: wobbly outlines,
 * colouring-in that misses or overshoots the outline, line weights that change from shape to shape.
 * Every function returns an SVG string with a viewBox. Put it on a slide as { art: <svg>, x, y, w, h }
 * with w / h in the same proportions as the viewBox (each function's size is written next to it).
 *
 * THIS FILE IS SHARED AND FROZEN. Draw new things inside your own slide file, using svg, mk, line, tube, rnd
 * and the colours exported at the bottom. See STYLE.md.
 *
 * Night and sunset: wrap a call in withTheme('night', () => D.kidFront(D.KID_A)) so outlines and the
 * paper under the hatching switch to that sky. Faces stay white with navy features in every theme.
 */
const rough = require('roughjs');
const L = require('./lib.js');
const gen = rough.generator();
const { C } = L;
const hex = (c) => '#' + c;
const NAVY = hex(C.navy), DEEP = hex(C.navyDeep), BLUE = hex(C.blue), BLUED = hex(C.blueDark), YEL = hex(C.yellow), YELD = hex(C.yellowDark),
  CORAL = hex(C.coral), SKY = hex(C.sky), SKYM = hex(C.skyMid), WHITE = '#FFFFFF';

/* ---------- themes: the outline colour and the "paper" that shows between hatch lines ---------- */
const THEMES = {
  day: { ink: NAVY, under: SKY, name: 'day' },
  daymid: { ink: NAVY, under: SKYM, name: 'daymid' },   // a slide on mid sky BFD6FF
  sunset: { ink: NAVY, under: CORAL, name: 'sunset' },
  night: { ink: SKY, under: NAVY, name: 'night' },
  nightdeep: { ink: SKY, under: DEEP, name: 'nightdeep' }
};
let T = THEMES.day;
function withTheme(name, fn) { const prev = T; T = typeof name === 'string' ? THEMES[name] : name; try { return fn(); } finally { T = prev; } }
const theme = () => T;

/* ---------- the basics ---------- */
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const paths = (d) => gen.toPaths(d).map((p) => `<path d="${p.d}" stroke="${p.stroke || 'none'}" stroke-width="${p.strokeWidth || 0}" fill="${p.fill || 'none'}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
// a small seeded random number source, so a drawing comes out the same every build: const r = rnd(7); r() -> 0..1
function rnd(seed) { let a = seed >>> 0 || 1; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* One marker shape: the colouring-in, then the wobbly outline on top.
 * kind: 'path' | 'polygon' | 'ellipse' | 'circle' | 'rectangle' | 'curve' | 'linearPath' | 'line'  (roughjs generator names)
 * o.fill   colour of the colouring-in (leave out for an outline only)
 * o.fs     'hachure' (default) | 'zigzag' | 'cross-hatch' | 'zigzag-line' | 'dashed' | 'solid'
 * o.fw     marker width of the hatching (6 thin ... 18 fat)        o.gap   space between strokes
 * o.ang    hatch angle in degrees                                  o.fr    roughness of the colouring-in
 * o.off    [dx, dy]: shift the colouring-in so it misses one side and overshoots the other
 * o.under  colour painted under the hatching so the shape is opaque (default: the theme's paper); null = see-through
 * o.stroke outline colour (default: the theme's ink); null = no outline     o.sw outline width   o.r roughness
 * o.single true = one pass of the marker (default: two slightly different passes)   o.seed  any number */
function mk(kind, args, o = {}) {
  const seed = o.seed || 1;
  let out = '';
  if (o.fill) {
    const fs = o.fs || 'hachure', fw = o.fw != null ? o.fw : 9;
    const fillOpts = fs === 'solid'
      ? { stroke: 'none', fill: o.fill, fillStyle: 'solid', roughness: o.fr != null ? o.fr : 1.6, bowing: o.fbow != null ? o.fbow : 1, seed }
      : { stroke: 'none', fill: o.fill, fillStyle: fs, fillWeight: fw, hachureGap: o.gap != null ? o.gap : fw * 1.15, hachureAngle: o.ang != null ? o.ang : -38,
        roughness: o.fr != null ? o.fr : 2.2, bowing: o.fbow != null ? o.fbow : 1.4, seed, zigzagOffset: o.zz != null ? o.zz : -1 };
    if (fs !== 'solid' && o.under !== null) out += paths(gen[kind](...args, { stroke: 'none', fill: o.under || T.under, fillStyle: 'solid', roughness: 0.6, seed: seed + 5 }));
    const off = o.off || [0, 0];
    out += `<g transform="translate(${off[0]} ${off[1]})">${paths(gen[kind](...args, fillOpts))}</g>`;
  }
  if (o.stroke !== null) {
    out += paths(gen[kind](...args, { stroke: o.stroke || T.ink, strokeWidth: o.sw || 7, roughness: o.r != null ? o.r : 1.5, bowing: o.bow != null ? o.bow : 1.3, seed: seed + 11, disableMultiStroke: !!o.single }));
  }
  return out;
}
// A marker line through points (2 points = straight, more = a smooth curve). Same options as mk's outline.
const line = (pts, o = {}) => mk(pts.length > 2 ? 'curve' : 'linearPath', [pts], Object.assign({ fill: null }, o));
// A fat outlined stroke: arms, fingers, legs, table legs. wd = inside width, fill = inside colour.
function tube(pts, wd, fill, o = {}) {
  const seed = o.seed || 1, ow = o.ow != null ? o.ow : 6, kind = pts.length > 2 ? 'curve' : 'linearPath';
  const opt = (stroke, sw) => ({ stroke, strokeWidth: sw, roughness: o.r != null ? o.r : 0.7, bowing: 1, seed, disableMultiStroke: true });
  return paths(gen[kind](pts, opt(o.ink || T.ink, wd + ow * 2))) + paths(gen[kind](pts, opt(fill, wd)));
}

/* ---------- the spark from the logo, as a marker doodle ---------- */
const sparkPts = (cx, cy, s) => L.SPARK_POINTS.split(' ').map((p) => { const [x, y] = p.split(',').map(Number); return [cx + (x - 89.5) * s, cy + (y - 89) * s]; });

/* ================= THE GROUND: two classroom desks pushed together =================
 * The same on every slide: { art: D.desk(), ...D.DESK }  (x 0, y 924, w 1920, h 156).
 * The tabletop's front edge runs at about y 990-1004 on the slide; its back edge rises from y 970 (left) to y 934 (right),
 * so things standing on it put their feet between y 975 and y 1000. The desk ends at x 200 on the left: a leg and the
 * floor show there. Under the tabletop you see the sky colour of the slide between the legs. */
const DESK = { x: 0, y: 924, w: 1920, h: 156 };
const DESK_BACK = [[236, 48], [520, 40], [860, 31], [1024, 27], [1210, 21], [1560, 12], [1945, 4]];
const DESK_FRONT = [[198, 80], [520, 76], [860, 73], [1024, 70], [1210, 68], [1560, 65], [1945, 60]];
/* Where the tabletop is at slide x: { back, front } as slide y. Stand a thing on the desk by putting its bottom
 * between the two, e.g. y = deskTopAt(x).front - 6 - h. Left of x 200 there is no desk, only floor (y ~1042). */
function deskTopAt(x) {
  const at = (pts) => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); } return pts[pts.length - 1][1]; };
  return { back: Math.round(DESK.y + at(DESK_BACK)), front: Math.round(DESK.y + at(DESK_FRONT)) };
}
function desk() {
  const ink = T.ink;
  let b = '';
  // the floor beyond the end of the desk, and a short scuff under it
  b += mk('polygon', [[[-20, 120], [230, 116], [236, 170], [-20, 170]]], { fill: SKYM, fs: 'hachure', fw: 7, gap: 17, ang: 8, fr: 1.8, stroke: null, under: null, seed: 31 });
  b += line([[-20, 121], [110, 117], [232, 119]], { stroke: ink, sw: 5, r: 1.2, seed: 32, single: true });
  b += line([[300, 146], [372, 143]], { stroke: SKYM, sw: 6, r: 1, seed: 33, single: true });
  // legs: the back-left leg (further away, so its foot is higher), then the front-left one; the two legs where the desks meet
  b += tube([[268, 84], [270, 132]], 13, BLUED, { ink, seed: 34 });
  b += tube([[226, 96], [222, 180]], 19, BLUED, { ink, seed: 35 });
  b += tube([[1004, 96], [1000, 180]], 17, BLUED, { ink, seed: 36 });
  b += tube([[1048, 92], [1052, 180]], 17, BLUED, { ink, seed: 37 });
  b += tube([[1086, 80], [1089, 122]], 11, BLUED, { ink, seed: 38 });
  b += line([[230, 128], [268, 112]], { stroke: ink, sw: 5, r: 1, seed: 39, single: true });   // the rail between the left legs
  // the tabletop seen from above: deeper on the right than on the left, the two desks meeting at x ~1024
  const back = DESK_BACK, front = DESK_FRONT.slice().reverse();
  const face = [...front.slice().reverse(), [1945, 92], [1400, 96], [1024, 98], [600, 103], [198, 106]];
  b += mk('polygon', [face], { fill: YELD, fs: 'solid', fr: 1.2, stroke: null, seed: 41 });
  b += mk('polygon', [[...back, ...front]], { fill: YEL, fs: 'zigzag', fw: 13, gap: 15, ang: 84, fr: 2.4, fbow: 2, stroke: null, under: YEL, off: [3, -2], seed: 42 });
  b += mk('polygon', [[[198, 80], [236, 46], [238, 72], [198, 106]]], { fill: YELD, fs: 'hachure', fw: 6, gap: 6, ang: 10, stroke: null, under: YEL, seed: 43 });  // the end of the tabletop
  b += line(back, { stroke: ink, sw: 6, r: 1.1, seed: 44 });
  b += line(front, { stroke: ink, sw: 8, r: 1.1, seed: 45 });
  b += line([[198, 106], [600, 103], [1024, 98], [1400, 96], [1945, 92]], { stroke: ink, sw: 5, r: 1.3, seed: 46, single: true });
  b += line([[198, 80], [236, 46]], { stroke: ink, sw: 6, r: 0.8, seed: 47 });
  b += line([[198, 80], [198, 106]], { stroke: ink, sw: 6, r: 0.6, seed: 48 });
  b += line([[1025, 27], [1022, 70], [1023, 98]], { stroke: ink, sw: 5, r: 0.9, seed: 49, single: true });   // where the two desks meet
  // a few grain strokes and a pencil groove, none alike
  b += line([[360, 60], [430, 57], [470, 62]], { stroke: YELD, sw: 5, r: 1.2, seed: 50, single: true });
  b += line([[1290, 44], [1380, 40]], { stroke: YELD, sw: 6, r: 1.4, seed: 51, single: true });
  b += line([[1660, 36], [1700, 39], [1790, 33]], { stroke: YELD, sw: 4, r: 1.2, seed: 52, single: true });
  b += line([[700, 89], [770, 87]], { stroke: ink, sw: 3, r: 1.3, seed: 53, single: true });
  return svg(DESK.w, DESK.h, b);
}

/* ================= SCENERY ================= */

// Classroom window with sky outside (520 x 470). sun / cloud = [x, y] inside the window or null.
function windowArt({ sun = [150, 150], cloud = [330, 280], seed = 60, sunR = 62, glass = SKYM } = {}) {
  let b = '';
  b += mk('rectangle', [24, 22, 472, 392], { fill: glass, fs: 'zigzag', fw: 14, gap: 26, ang: 62, fr: 2.6, stroke: null, seed });
  if (sun) b += sunBody(sun[0], sun[1], sunR, seed + 1);
  if (cloud) b += cloudBody(cloud[0], cloud[1], 1, seed + 20);
  b += line([[262, 22], [258, 414]], { sw: 10, r: 1.2, seed: seed + 30 });
  b += line([[24, 212], [496, 206]], { sw: 8, r: 1.2, seed: seed + 31 });
  b += mk('rectangle', [24, 22, 472, 392], { sw: 12, r: 1.3, seed: seed + 32 });
  b += mk('polygon', [[[2, 414], [518, 410], [514, 448], [6, 452]]], { fill: WHITE, fs: 'solid', sw: 8, r: 1.2, seed: seed + 33 });
  return svg(520, 470, b);
}
function sunBody(cx, cy, r, seed, { rays = true, ray = YELD } = {}) {
  let b = mk('circle', [cx, cy, r * 2], { fill: YEL, fs: 'zigzag', fw: Math.max(8, r / 6), gap: Math.max(8, r / 5), ang: -20, fr: 2.4, stroke: YELD, sw: Math.max(5, r / 11), off: [r * 0.05, -r * 0.04], seed });
  if (rays) {
    const R = rnd(seed);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + R() * 0.3, r0 = r * 1.25, r1 = r * (1.55 + R() * 0.35);
      b += line([[cx + Math.cos(a) * r0, cy + Math.sin(a) * r0], [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]], { stroke: ray, sw: Math.max(6, r / 8), r: 1, seed: seed + 2 + i, single: true });
    }
  }
  return b;
}
// A sun on its own (s x s). For the sunset slides use a big one with rays: false, sitting low and cut off by the edge.
function sunArt(s = 400, { rays = true, seed = 90 } = {}) { const r = rays ? s / 3.8 : s / 2.1; return svg(s, s, sunBody(s / 2, s / 2, r, seed, { rays })); }
function cloudBody(cx, cy, k, seed, fill = WHITE) {
  const p = (x, y) => `${cx + x * k} ${cy + y * k}`;
  const d = `M ${p(-120, 40)} C ${p(-168, 36)} ${p(-160, -24)} ${p(-104, -18)} C ${p(-100, -72)} ${p(-22, -84)} ${p(0, -40)} C ${p(40, -76)} ${p(112, -50)} ${p(100, -2)} C ${p(152, -2)} ${p(154, 44)} ${p(110, 40)} Z`;
  return mk('path', [d], { fill, fs: 'solid', stroke: BLUE, sw: 6, r: 1.2, off: [6 * k, 4 * k], seed }) + line([[cx - 70 * k, cy + 12 * k], [cx - 20 * k, cy + 18 * k], [cx + 40 * k, cy + 10 * k]], { stroke: SKYM, sw: 7, seed: seed + 1, single: true });
}
// A cloud (340 x 160).
function cloudArt({ seed = 95, fill = WHITE } = {}) { return svg(340, 160, cloudBody(170, 92, 1, seed, fill)); }
// A crescent moon (300 x 300), yellow.
function moonArt({ seed = 110 } = {}) {
  const d = 'M 196 34 C 108 30 40 98 44 176 C 48 250 112 284 176 278 C 228 274 262 246 274 214 C 236 238 170 238 134 196 C 96 150 112 70 196 34 Z';
  return svg(300, 300, mk('path', [d], { fill: YEL, fs: 'zigzag', fw: 12, gap: 13, ang: 40, fr: 2.4, stroke: YELD, sw: 8, r: 1.3, off: [5, 3], seed }));
}
// A four-point twinkle (100 x 100) for night skies. Scatter a few at different sizes, never in a row.
function twinkleArt({ color = YEL, seed = 120 } = {}) {
  const d = 'M 50 4 C 54 38 62 46 96 50 C 62 54 54 62 50 96 C 46 62 38 54 4 50 C 38 46 46 38 50 4 Z';
  return svg(100, 100, mk('path', [d], { fill: color, fs: 'solid', stroke: null, fr: 1.2, seed }));
}
// Wall clock at 2:55 (260 x 260).
function clockArt(seed = 80) {
  let b = '';
  b += mk('circle', [130, 130, 216], { fill: WHITE, fs: 'solid', sw: 10, r: 1.3, seed });
  const ticks = { 0: 20, 90: 16, 180: 22, 270: 15 };
  for (const deg of Object.keys(ticks)) {
    const a = (deg - 90) * Math.PI / 180;
    b += line([[130 + Math.cos(a) * 92, 130 + Math.sin(a) * 92], [130 + Math.cos(a) * (92 - ticks[deg]), 130 + Math.sin(a) * (92 - ticks[deg])]], { stroke: NAVY, sw: 6, r: 0.8, seed: seed + 1 + Number(deg), single: true });
  }
  const hand = (deg, len, sw, s) => { const a = (deg - 90) * Math.PI / 180; return line([[130, 130], [130 + Math.cos(a) * len, 130 + Math.sin(a) * len]], { stroke: NAVY, sw, r: 0.9, seed: s }); };
  b += hand(87.5, 52, 10, seed + 500);    // hour hand: almost 3
  b += hand(330, 80, 6, seed + 501);      // minute hand: on the 11
  b += mk('circle', [130, 130, 20], { fill: CORAL, fs: 'solid', stroke: null, seed: seed + 502 });
  return svg(260, 260, b);
}

/* ================= THE THREE MIDDLE SCHOOLERS =================
 * kidFront(D.KID_A) etc. Each is 660 x 660, seen from the waist up behind a desk; put a laptop or the desk in front
 * of the lower third. KID_A is the recurring character (long hair, wristband, the raised arm on the cover):
 * use kidFront(Object.assign({}, D.KID_A, { armUp: false, expr: 'talk' })) to change only the pose or face.
 * expr: 'grin' | 'squint' (concentrating, tongue out) | 'talk' (mouth open, looking sideways) | 'wonder' (looking up, small mouth)
 * look: -1 (looks to our left) ... 1 (to our right). tilt: head tilt in degrees. */
const KID_A = { head: [300, 288, 108, 120], hair: 'long', hairColor: NAVY, shirt: CORAL, shirtFs: 'zigzag', shirtAng: 58, expr: 'grin', look: 0, tilt: -7, armUp: true, seed: 103 };
const KID_B = { head: [300, 282, 96, 126], hair: 'cap', hairColor: NAVY, cap: CORAL, shirt: SKYM, shirtFs: 'solid', expr: 'squint', look: 0.2, tilt: 6, glasses: true, seed: 117 };
const KID_C = { head: [292, 306, 128, 104], hair: 'puffs', hairColor: NAVY, shirt: BLUE, shirtFs: 'hachure', shirtAng: 30, expr: 'talk', look: -0.7, tilt: -13, cheeks: true, seed: 131 };

function face(hx, hy, rx, ry, k, seed) {
  const look = k.look || 0, fx = hx + look * rx * 0.36, fy = hy + ry * 0.04, ex = rx * 0.37 * (1 - Math.abs(look) * 0.3);
  const F = NAVY;
  let b = '';
  const eyeL = fx - ex, eyeR = fx + ex, my = hy + ry * 0.45;
  if (k.expr === 'grin') {
    b += mk('ellipse', [eyeL, fy, 22, 30], { fill: F, fs: 'solid', stroke: null, seed: seed + 1 });
    b += mk('ellipse', [eyeR, fy - 2, 22, 30], { fill: F, fs: 'solid', stroke: null, seed: seed + 2 });
    b += line([[eyeL - 22, fy - 34], [eyeL, fy - 44], [eyeL + 18, fy - 36]], { stroke: F, sw: 6, seed: seed + 3, single: true });
    b += line([[eyeR - 18, fy - 38], [eyeR + 2, fy - 46], [eyeR + 22, fy - 34]], { stroke: F, sw: 6, seed: seed + 4, single: true });
    b += mk('path', [`M ${fx - 44} ${my - 6} C ${fx - 34} ${my + 52} ${fx + 36} ${my + 50} ${fx + 46} ${my - 10} C ${fx + 10} ${my} ${fx - 14} ${my} ${fx - 44} ${my - 6} Z`], { fill: CORAL, fs: 'solid', stroke: F, sw: 6, r: 1, seed: seed + 5 });
    b += line([[fx - 30, my + 2], [fx + 32, my - 2]], { stroke: WHITE, sw: 9, r: 0.6, seed: seed + 6, single: true });
  } else if (k.expr === 'squint') {
    b += line([[eyeL - 20, fy + 2], [eyeL + 16, fy + 6]], { stroke: F, sw: 8, r: 0.7, seed: seed + 1, single: true });
    b += line([[eyeR - 16, fy + 5], [eyeR + 20, fy]], { stroke: F, sw: 8, r: 0.7, seed: seed + 2, single: true });
    b += line([[eyeL - 24, fy - 30], [eyeL + 18, fy - 18]], { stroke: F, sw: 7, seed: seed + 3, single: true });
    b += line([[eyeR - 18, fy - 17], [eyeR + 24, fy - 32]], { stroke: F, sw: 7, seed: seed + 4, single: true });
    b += line([[fx - 26, my + 4], [fx - 4, my + 8], [fx + 22, my]], { stroke: F, sw: 6, r: 0.8, seed: seed + 5, single: true });
    b += mk('path', [`M ${fx + 10} ${my + 4} C ${fx + 12} ${my + 26} ${fx + 34} ${my + 24} ${fx + 30} ${my + 2} Z`], { fill: CORAL, fs: 'solid', stroke: F, sw: 4, r: 0.8, seed: seed + 6 });
  } else if (k.expr === 'talk' || k.expr === 'wonder') {
    const px = look * 9, py = k.expr === 'wonder' ? -8 : 2;
    b += mk('ellipse', [eyeL, fy, 34, 38], { fill: WHITE, fs: 'solid', stroke: F, sw: 4, r: 0.8, seed: seed + 1 });
    b += mk('ellipse', [eyeR, fy, 32, 36], { fill: WHITE, fs: 'solid', stroke: F, sw: 4, r: 0.8, seed: seed + 2 });
    b += mk('circle', [eyeL + px, fy + py, 17], { fill: F, fs: 'solid', stroke: null, seed: seed + 3 });
    b += mk('circle', [eyeR + px, fy + py, 17], { fill: F, fs: 'solid', stroke: null, seed: seed + 4 });
    b += line([[eyeL - 20, fy - 42], [eyeL + 2, fy - 50], [eyeL + 18, fy - 44]], { stroke: F, sw: 6, seed: seed + 5, single: true });
    b += line([[eyeR - 16, fy - 40], [eyeR + 20, fy - 46]], { stroke: F, sw: 6, seed: seed + 6, single: true });
    if (k.expr === 'talk') {
      const mx = fx + look * 10;
      b += mk('path', [`M ${mx - 26} ${my - 2} C ${mx - 28} ${my + 40} ${mx + 22} ${my + 44} ${mx + 26} ${my} C ${mx + 8} ${my - 10} ${mx - 10} ${my - 10} ${mx - 26} ${my - 2} Z`], { fill: F, fs: 'solid', stroke: F, sw: 5, r: 0.8, seed: seed + 7 });
      b += mk('ellipse', [mx, my + 24, 26, 12], { fill: CORAL, fs: 'solid', stroke: null, seed: seed + 8 });
    } else {
      b += mk('ellipse', [fx, my + 10, 22, 26], { fill: F, fs: 'solid', stroke: null, seed: seed + 7 });
    }
  }
  if (k.glasses) {
    b += mk('rectangle', [eyeL - 34, fy - 28, 66, 56], { stroke: F, sw: 6, r: 1.1, seed: seed + 10 });
    b += mk('rectangle', [eyeR - 32, fy - 28, 66, 56], { stroke: F, sw: 6, r: 1.1, seed: seed + 11 });
    b += line([[eyeL + 32, fy - 6], [eyeR - 32, fy - 8]], { stroke: F, sw: 5, seed: seed + 12, single: true });
  }
  if (k.cheeks) {
    b += mk('ellipse', [eyeL - 14, my - 10, 40, 22], { fill: CORAL, fs: 'hachure', fw: 4, gap: 6, ang: -60, stroke: null, under: null, seed: seed + 13 });
    b += mk('ellipse', [eyeR + 16, my - 12, 40, 22], { fill: CORAL, fs: 'hachure', fw: 4, gap: 6, ang: -60, stroke: null, under: null, seed: seed + 14 });
  }
  return b;
}

// the raised arm with the wristband on and an open hand; sx, sy = shoulder
function raisedArm(sx, sy, shirt, seed, { wave = 0, fs = 'zigzag', ang = 58 } = {}) {
  let b = '';
  const ex = sx + 62, ey = sy - 118, wx = sx + 78 + wave, wy = sy - 300;
  b += tube([[sx - 6, sy + 10], [ex, ey], [wx, wy]], 56, WHITE, { seed: seed + 1, ow: 7 });
  // hand: fingers first, then the palm over their roots
  const hx = wx + 2, hy = wy - 48;
  const fingers = [[[-26, -8], [-44, -70]], [[-6, -16], [-10, -92]], [[14, -14], [24, -88]], [[30, -2], [52, -56]]];
  fingers.forEach(([a, z], i) => { b += tube([[hx + a[0], hy + a[1]], [hx + z[0], hy + z[1]]], 17, WHITE, { seed: seed + 10 + i, ow: 6 }); });
  b += tube([[hx - 30, hy + 22], [hx - 66, hy - 4]], 18, WHITE, { seed: seed + 15, ow: 6 });
  b += mk('path', [`M ${hx - 40} ${hy - 12} C ${hx - 44} ${hy + 34} ${hx + 40} ${hy + 40} ${hx + 40} ${hy - 4} C ${hx + 36} ${hy - 30} ${hx - 34} ${hy - 32} ${hx - 40} ${hy - 12} Z`], { fill: WHITE, fs: 'solid', sw: 6, r: 1, seed: seed + 16 });
  // the wristband, bigger than the wrist, with the spark on it
  const by = wy + 36;
  b += mk('polygon', [[[wx - 52, by - 30], [wx + 48, by - 38], [wx + 52, by + 30], [wx - 48, by + 38]]], { fill: BLUE, fs: 'hachure', fw: 10, gap: 9, ang: 86, sw: 7, r: 1.1, seed: seed + 20 });
  b += mk('polygon', [sparkPts(wx, by, 0.44)], { fill: YEL, fs: 'solid', stroke: NAVY, sw: 3, r: 0.6, seed: seed + 21 });
  // short sleeve over the shoulder
  b += mk('path', [`M ${sx - 70} ${sy + 40} C ${sx - 40} ${sy - 30} ${sx + 10} ${sy - 70} ${sx + 46} ${sy - 74} L ${sx + 86} ${sy - 30} C ${sx + 60} ${sy + 10} ${sx + 30} ${sy + 60} ${sx} ${sy + 96} Z`], { fill: shirt, fs, fw: 13, gap: 16, ang, fr: 2.4, off: [5, 3], sw: 7, r: 1.2, seed: seed + 22 });
  return b;
}

function kidFront(k = KID_A) {
  const seed = k.seed || 100, [hx, hy, rx, ry] = k.head, nx = 300, ny = 430;
  // at night navy hair would vanish into the sky, so it is hatched in dark blue over deep navy instead
  const night = T.under === NAVY || T.under === DEEP;
  const hair = night && k.hairColor === NAVY ? BLUED : k.hairColor, hairUnder = night ? DEEP : undefined;
  let b = '';
  // long hair hangs behind the head and shoulders
  if (k.hair === 'long') b += `<g transform="rotate(${k.tilt || 0} ${nx} ${ny})">` + mk('path', [`M ${hx - rx - 26} ${hy + ry + 74} C ${hx - rx - 62} ${hy - ry * 0.3} ${hx - rx * 0.6} ${hy - ry - 30} ${hx + 6} ${hy - ry - 26} C ${hx + rx * 0.7} ${hy - ry - 30} ${hx + rx + 58} ${hy - ry * 0.3} ${hx + rx + 30} ${hy + ry + 70} C ${hx + 40} ${hy + ry + 40} ${hx - 60} ${hy + ry + 50} ${hx - rx - 26} ${hy + ry + 74} Z`], { fill: hair, under: hairUnder, fs: 'zigzag', fw: 11, gap: 12, ang: 76, fr: 2.6, off: [-4, 6], sw: 7, seed: seed + 1 }) + '</g>';
  if (k.armUp) b += raisedArm(nx + 176, ny + 66, k.shirt, seed + 60, { wave: k.wave || 0, fs: k.shirtFs === 'solid' ? 'solid' : 'zigzag', ang: k.shirtAng != null ? k.shirtAng : -40 });
  // body: shoulders and chest, with the arms reaching forward to the laptop
  b += mk('path', ['M 36 660 C 34 540 80 470 196 448 L 404 448 C 520 470 566 540 564 660 Z'], { fill: k.shirt, fs: k.shirtFs || 'hachure', fw: 13, gap: 16, ang: k.shirtAng != null ? k.shirtAng : -40, fr: 2.4, off: [7, 4], sw: 8, seed: seed + 5 });
  // sleeve hems and the inside line of each arm, reaching forward to the keyboard
  b += line([[58, 566], [118, 584]], { sw: 6, r: 1, seed: seed + 6, single: true }) + line([[118, 584], [132, 628], [160, 664]], { sw: 6, r: 1, seed: seed + 26, single: true });
  if (!k.armUp) b += line([[542, 562], [484, 582]], { sw: 6, r: 1, seed: seed + 7, single: true }) + line([[484, 582], [470, 628], [444, 664]], { sw: 6, r: 1, seed: seed + 27, single: true });
  // neck, short and wide, then the collar over it
  b += tube([[nx, ny - 70], [nx, ny + 22]], 58, WHITE, { seed: seed + 8 });
  b += mk('path', [`M ${nx - 64} ${ny + 18} C ${nx - 30} ${ny + 64} ${nx + 30} ${ny + 64} ${nx + 64} ${ny + 18} C ${nx + 30} ${ny + 40} ${nx - 30} ${ny + 40} ${nx - 64} ${ny + 18} Z`], { fill: WHITE, fs: 'solid', sw: 6, seed: seed + 9 });
  // the head, tilted
  let h = '';
  const look = k.look || 0;
  if (k.hair === 'puffs') {
    h += mk('circle', [hx - rx * 0.92, hy - ry * 0.78, rx * 1.05], { fill: hair, under: hairUnder, fs: 'zigzag', fw: 10, gap: 10, ang: 30, fr: 2.8, sw: 7, seed: seed + 2 });
    h += mk('circle', [hx + rx * 0.9, hy - ry * 0.85, rx * 0.95], { fill: hair, under: hairUnder, fs: 'zigzag', fw: 12, gap: 13, ang: -50, fr: 2.8, sw: 7, seed: seed + 3 });
  }
  if (look > -0.4) h += mk('ellipse', [hx - rx * 0.97 + look * 10, hy + 10, 34, 54], { fill: WHITE, fs: 'solid', sw: 6, seed: seed + 11 });
  if (look < 0.4) h += mk('ellipse', [hx + rx * 0.97 + look * 10, hy + 10, 34, 54], { fill: WHITE, fs: 'solid', sw: 6, seed: seed + 12 });
  h += mk('path', [`M ${hx - rx} ${hy - 6} C ${hx - rx} ${hy - ry * 1.32} ${hx + rx} ${hy - ry * 1.32} ${hx + rx} ${hy - 6} C ${hx + rx} ${hy + ry * 0.7} ${hx + rx * 0.5} ${hy + ry} ${hx} ${hy + ry} C ${hx - rx * 0.5} ${hy + ry} ${hx - rx} ${hy + ry * 0.7} ${hx - rx} ${hy - 6} Z`], { fill: WHITE, fs: 'solid', sw: 8, r: 1.1, seed: seed + 13 });
  if (k.hair === 'long') h += mk('path', [`M ${hx - rx - 6} ${hy + 4} C ${hx - rx * 1.05} ${hy - ry * 1.05} ${hx + rx * 0.7} ${hy - ry * 1.3} ${hx + rx + 6} ${hy - 4} C ${hx + rx * 0.7} ${hy - ry * 0.5} ${hx + rx * 0.1} ${hy - ry * 0.5} ${hx - rx * 0.12} ${hy - ry * 0.8} C ${hx - rx * 0.4} ${hy - ry * 0.42} ${hx - rx * 0.74} ${hy - ry * 0.3} ${hx - rx - 6} ${hy + 4} Z`], { fill: hair, under: hairUnder, fs: 'zigzag', fw: 11, gap: 12, ang: 30, fr: 2.6, off: [3, -3], sw: 7, seed: seed + 14 });
  if (k.hair === 'puffs') h += mk('path', [`M ${hx - rx * 0.98} ${hy - ry * 0.22} C ${hx - rx * 0.9} ${hy - ry * 1.18} ${hx + rx * 0.9} ${hy - ry * 1.2} ${hx + rx * 0.98} ${hy - ry * 0.25} C ${hx + rx * 0.5} ${hy - ry * 0.62} ${hx - rx * 0.4} ${hy - ry * 0.66} ${hx - rx * 0.98} ${hy - ry * 0.22} Z`], { fill: hair, under: hairUnder, fs: 'hachure', fw: 9, gap: 11, ang: -12, fr: 2.4, sw: 7, seed: seed + 15 });
  if (k.hair === 'short') h += mk('path', [`M ${hx - rx * 0.98} ${hy - ry * 0.1} C ${hx - rx * 1.05} ${hy - ry * 1.2} ${hx + rx * 1.0} ${hy - ry * 1.28} ${hx + rx * 0.98} ${hy - ry * 0.12} C ${hx + rx * 0.7} ${hy - ry * 0.6} ${hx + rx * 0.2} ${hy - ry * 0.5} ${hx - rx * 0.1} ${hy - ry * 0.7} C ${hx - rx * 0.4} ${hy - ry * 0.4} ${hx - rx * 0.8} ${hy - ry * 0.5} ${hx - rx * 0.98} ${hy - ry * 0.1} Z`], { fill: hair, under: hairUnder, fs: 'zigzag', fw: 10, gap: 10, ang: 14, sw: 7, seed: seed + 16 });
  if (k.hair === 'cap') {
    h += line([[hx - rx * 0.98, hy - ry * 0.25], [hx - rx * 1.06, hy + ry * 0.05]], { stroke: hair, sw: 12, seed: seed + 17, single: true });
    h += line([[hx + rx * 0.98, hy - ry * 0.25], [hx + rx * 1.04, hy + ry * 0.02]], { stroke: hair, sw: 12, seed: seed + 18, single: true });
    h += mk('path', [`M ${hx - rx * 1.06} ${hy - ry * 0.3} C ${hx - rx * 1.06} ${hy - ry * 1.42} ${hx + rx * 1.06} ${hy - ry * 1.42} ${hx + rx * 1.06} ${hy - ry * 0.3} C ${hx + rx * 0.4} ${hy - ry * 0.44} ${hx - rx * 0.4} ${hy - ry * 0.44} ${hx - rx * 1.06} ${hy - ry * 0.3} Z`], { fill: k.cap || CORAL, fs: 'hachure', fw: 12, gap: 13, ang: -64, fr: 2.2, off: [5, 2], sw: 8, seed: seed + 19 });
    h += mk('path', [`M ${hx - rx * 0.3} ${hy - ry * 0.4} C ${hx + rx * 0.5} ${hy - ry * 0.56} ${hx + rx * 1.5} ${hy - ry * 0.5} ${hx + rx * 1.9} ${hy - ry * 0.26} L ${hx + rx * 1.74} ${hy - ry * 0.12} C ${hx + rx * 1.2} ${hy - ry * 0.3} ${hx + rx * 0.5} ${hy - ry * 0.3} ${hx - rx * 0.3} ${hy - ry * 0.24} Z`], { fill: k.cap || CORAL, fs: 'solid', sw: 7, r: 1.1, seed: seed + 20 });
    h += mk('circle', [hx, hy - ry * 1.12, 18], { fill: NAVY, fs: 'solid', stroke: null, seed: seed + 21 });
  }
  h += face(hx, hy, rx, ry, k, seed + 30);
  b += `<g transform="rotate(${k.tilt || 0} ${nx} ${ny})">${h}</g>`;
  return svg(660, 660, b);
}

// KID_B (the cap) seen from behind, pointing at a screen with the wristband on (600 x 660).
function kidBack({ shirt = SKYM, cap = CORAL, seed = 500 } = {}) {
  let b = '';
  // the pointing arm, reaching up and to the left
  b += tube([[178, 470], [112, 330], [70, 190]], 54, WHITE, { seed: seed + 1, ow: 7 });
  b += tube([[62, 150], [44, 64]], 18, WHITE, { seed: seed + 2, ow: 6 });                     // the pointing finger
  b += tube([[92, 158], [104, 118]], 17, WHITE, { seed: seed + 3, ow: 6 });                    // the folded fingers' knuckle
  b += mk('path', ['M 34 166 C 32 120 104 112 112 150 C 118 190 62 210 40 196 Z'], { fill: WHITE, fs: 'solid', sw: 7, seed: seed + 4 });
  b += mk('polygon', [[[24, 228], [116, 206], [130, 262], [38, 286]]], { fill: BLUE, fs: 'hachure', fw: 9, gap: 8, ang: 76, sw: 7, seed: seed + 5 });
  b += mk('polygon', [sparkPts(77, 246, 0.4)], { fill: YEL, fs: 'solid', stroke: NAVY, sw: 3, r: 0.6, seed: seed + 6 });
  b += mk('path', ['M 126 500 C 120 430 140 380 196 360 L 250 420 C 220 450 204 480 200 520 Z'], { fill: shirt, fs: 'solid', sw: 7, seed: seed + 7 });
  // back and shoulders
  b += mk('path', ['M 70 680 C 60 540 110 450 220 430 L 400 430 C 506 450 550 540 540 680 Z'], { fill: shirt, fs: 'solid', fr: 1.4, off: [10, 6], sw: 9, seed: seed + 9 });
  b += line([[300, 470], [304, 560], [298, 660]], { sw: 5, r: 1.2, seed: seed + 8, single: true });
  b += tube([[310, 330], [310, 448]], 64, WHITE, { seed: seed + 10 });
  b += mk('path', ['M 240 438 C 270 470 350 470 380 438 C 350 452 270 452 240 438 Z'], { fill: shirt, fs: 'solid', sw: 6, seed: seed + 11 });
  b += mk('ellipse', [198, 304, 32, 56], { fill: WHITE, fs: 'solid', sw: 6, seed: seed + 12 });
  b += mk('ellipse', [424, 300, 32, 56], { fill: WHITE, fs: 'solid', sw: 6, seed: seed + 13 });
  // back of the head: hair at the nape, the cap on top with its strap gap
  const night = T.under === NAVY || T.under === DEEP;
  b += mk('path', ['M 208 300 C 212 352 262 372 312 372 C 362 372 410 352 412 300 Z'], { fill: night ? BLUED : NAVY, under: night ? DEEP : undefined, fs: 'zigzag', fw: 11, gap: 10, ang: 80, fr: 2.6, sw: 8, seed: seed + 14 });
  b += mk('path', ['M 198 316 C 186 160 434 160 422 316 C 360 296 260 296 198 316 Z'], { fill: cap, fs: 'hachure', fw: 13, gap: 13, ang: 58, fr: 2.2, off: [4, 3], sw: 8, seed: seed + 15 });
  b += mk('path', ['M 282 306 C 284 276 336 276 338 306 Z'], { fill: NAVY, fs: 'solid', sw: 6, seed: seed + 16 });
  b += line([[262, 306], [358, 304]], { stroke: NAVY, sw: 8, seed: seed + 17, single: true });
  b += mk('circle', [312, 186, 20], { fill: NAVY, fs: 'solid', stroke: null, seed: seed + 18 });
  return svg(600, 660, b);
}

/* ================= THINGS ON THE DESK ================= */

// A laptop seen from behind: the lid faces us (380 x 262). spark: true puts the logo on the lid.
function laptopBack({ color = SKYM, spark = false, seed = 200, fs = 'hachure', ang = 50 } = {}) {
  let b = '';
  b += mk('polygon', [[[30, 16], [352, 10], [360, 224], [22, 228]]], { fill: color, fs, fw: 12, gap: fs === 'solid' ? 0 : 17, ang, fr: 2.4, off: [6, -4], sw: 9, r: 1.2, seed });
  b += mk('polygon', [[[2, 228], [378, 223], [374, 254], [8, 256]]], { fill: NAVY, fs: 'solid', sw: 6, r: 1.2, seed: seed + 1 });
  if (spark) b += mk('polygon', [sparkPts(190, 118, 0.82)], { fill: CORAL, fs: 'solid', sw: 5, r: 1, seed: seed + 2 });
  return svg(380, 262, b);
}
/* A laptop facing us (560 x 380). Its screen is see-through: place the real screenshot { img } FIRST, then this art on
 * top, at the same x, y, w, h. The screen hole is LAPTOP_SCREEN (fractions of the art's box): picture box =
 * x + w*0.092, y + h*0.068, w*0.816, h*0.672. Crop the picture to that shape (about 1.79 : 1). */
const LAPTOP_SCREEN = { x: 0.092, y: 0.068, w: 0.816, h: 0.672 };
function laptopFront({ color = NAVY, seed = 240 } = {}) {
  const sx = 560 * LAPTOP_SCREEN.x, sy = 380 * LAPTOP_SCREEN.y, sw = 560 * LAPTOP_SCREEN.w, sh = 380 * LAPTOP_SCREEN.h;
  let b = '';
  // the bezel: four fat strokes around the hole
  b += mk('rectangle', [sx - 12, sy - 11, sw + 24, sh + 22], { stroke: color, sw: 30, r: 0.7, single: true, seed });
  b += mk('rectangle', [sx - 26, sy - 24, sw + 52, sh + 50], { sw: 7, r: 1.1, seed: seed + 1 });
  b += mk('rectangle', [sx, sy, sw, sh], { sw: 5, r: 0.8, single: true, seed: seed + 2 });
  // the keyboard half, in perspective
  b += mk('polygon', [[[sx - 30, sy + sh + 28], [sx + sw + 30, sy + sh + 26], [552, 366], [8, 370]]], { fill: SKYM, fs: 'zigzag', fw: 9, gap: 16, ang: 4, sw: 7, r: 1.1, seed: seed + 3 });
  b += line([[130, 330], [430, 328]], { sw: 5, r: 1.4, seed: seed + 4, single: true });
  b += line([[100, 346], [470, 345]], { sw: 5, r: 1.4, seed: seed + 5, single: true });
  return svg(560, 380, b);
}
/* A thick hand-drawn frame for a real screenshot or a photo placeholder, with a see-through middle (w x h, any size).
 * Put the { img } first, then this on top at the same box. t = frame thickness. */
function frameArt(w, h, { t = 26, color = NAVY, seed = 260 } = {}) {
  let b = mk('rectangle', [t / 2, t / 2, w - t, h - t], { stroke: color, sw: t, r: 0.8, single: true, seed });
  b += mk('rectangle', [3, 3, w - 6, h - 6], { sw: 6, r: 1.2, seed: seed + 1 });
  b += mk('rectangle', [t, t, w - 2 * t, h - 2 * t], { sw: 4, r: 0.8, single: true, seed: seed + 2 });
  return svg(w, h, b);
}

// A can of food drawn into a bigger picture (the body of cansArt etc.)
function canBody(x, y, w, h, { label = CORAL, seed = 300, ang = -38, mark = 'dot', fs = 'hachure' } = {}) {
  const e = w * 0.16, x2 = x + w, yb = y + h;
  let b = '';
  b += mk('path', [`M ${x} ${y + e} L ${x} ${yb - e} C ${x} ${yb + e * 0.9} ${x2} ${yb + e * 0.9} ${x2} ${yb - e} L ${x2} ${y + e} Z`], { fill: WHITE, fs: 'solid', sw: 7, r: 1.2, seed });
  const l0 = y + h * 0.3, l1 = y + h * 0.78;
  b += mk('path', [`M ${x} ${l0} C ${x} ${l0 + e * 1.5} ${x2} ${l0 + e * 1.5} ${x2} ${l0} L ${x2} ${l1} C ${x2} ${l1 + e * 1.5} ${x} ${l1 + e * 1.5} ${x} ${l1} Z`], { fill: label, fs, fw: 10, gap: fs === 'solid' ? 0 : 12, ang, off: [3, 2], sw: 6, r: 1.2, seed: seed + 1 });
  b += mk('ellipse', [x + w / 2, y + e, w, e * 2], { fill: SKYM, fs: 'solid', sw: 7, r: 1.1, seed: seed + 2 });
  b += line([[x + w * 0.2, y + e * 0.8], [x + w * 0.62, y + e * 1.2]], { stroke: WHITE, sw: 5, seed: seed + 7, single: true });
  const mx = x + w / 2, my = (l0 + l1) / 2 + e * 0.9;
  if (mark === 'dot') b += mk('circle', [mx, my, w * 0.3], { fill: WHITE, fs: 'solid', sw: 5, r: 1.1, seed: seed + 3 });
  if (mark === 'lines') { b += line([[mx - w * 0.26, my - 8], [mx + w * 0.24, my - 11]], { stroke: WHITE, sw: 8, seed: seed + 4, single: true }); b += line([[mx - w * 0.2, my + 14], [mx + w * 0.12, my + 12]], { stroke: WHITE, sw: 8, seed: seed + 5, single: true }); }
  if (mark === 'zig') b += line([[mx - w * 0.28, my + 6], [mx - w * 0.12, my - 12], [mx + w * 0.02, my + 8], [mx + w * 0.16, my - 10], [mx + w * 0.28, my + 6]], { stroke: NAVY, sw: 6, r: 0.6, seed: seed + 6, single: true });
  return b;
}
// three cans: two standing, one sitting on top a little off (330 x 390)
function cansArt(seed = 300) {
  let b = '';
  b += canBody(160, 168, 150, 190, { label: BLUE, seed: seed + 10, ang: 40, mark: 'lines' });
  b += canBody(18, 196, 138, 166, { label: CORAL, seed, ang: -38, mark: 'dot', fs: 'zigzag' });
  b += canBody(74, 30, 132, 150, { label: YEL, seed: seed + 20, ang: -70, mark: 'zig', fs: 'solid' });
  return svg(330, 390, b);
}
function canOne({ label = CORAL, mark = 'dot', seed = 340, ang = -38, fs = 'hachure' } = {}) { return svg(180, 240, canBody(14, 14, 150, 196, { label, seed, ang, mark, fs })); }
// A cardboard box of collected cans, overflowing, with more cans leaning on it (620 x 520).
function canBoxArt(seed = 360) {
  let b = '';
  const lab = [CORAL, BLUE, YEL, BLUED, CORAL, YEL, BLUE];
  const marks = ['dot', 'lines', 'zig', 'lines', 'zig', 'dot', 'lines'];
  const fills = ['zigzag', 'hachure', 'solid', 'cross-hatch', 'hachure', 'zigzag', 'solid'];
  // the cans poking out of the top, not in a row
  [[96, 84, 128, 168], [206, 40, 140, 176], [334, 92, 120, 160], [440, 58, 132, 172]].forEach(([x, y, w, h], i) => { b += canBody(x, y, w, h, { label: lab[i], mark: marks[i], fs: fills[i], ang: 30 + i * 37, seed: seed + i * 10 }); });
  // the box (back flap, front, a flap hanging open)
  b += mk('polygon', [[[60, 236], [578, 220], [566, 504], [74, 512]]], { fill: YELD, fs: 'hachure', fw: 15, gap: 19, ang: 12, fr: 2.6, off: [8, 3], sw: 9, r: 1.3, seed: seed + 90 });
  b += mk('polygon', [[[60, 236], [10, 330], [52, 340], [92, 250]]], { fill: YEL, fs: 'solid', sw: 7, r: 1.2, seed: seed + 91 });
  b += mk('polygon', [[[578, 220], [616, 300], [588, 312], [560, 236]]], { fill: YEL, fs: 'solid', sw: 7, r: 1.2, seed: seed + 92 });
  b += line([[150, 330], [470, 320]], { stroke: NAVY, sw: 6, r: 1.5, seed: seed + 93, single: true });
  b += line([[176, 380], [380, 372]], { stroke: NAVY, sw: 6, r: 1.5, seed: seed + 94, single: true });
  return svg(620, 520, b);
}
// The wristband lying on the desk as a loop (340 x 200).
function wristbandArt(seed = 400) {
  let b = '';
  b += mk('ellipse', [170, 66, 292, 92], { fill: BLUED, fs: 'zigzag', fw: 9, gap: 11, ang: 20, sw: 7, r: 1.1, seed });
  b += mk('ellipse', [170, 76, 236, 58], { fill: T.under, fs: 'solid', sw: 5, r: 1.1, seed: seed + 5 });
  b += mk('path', ['M 24 68 C 30 132 310 132 316 68 L 318 118 C 312 192 28 192 22 118 Z'], { fill: BLUE, fs: 'hachure', fw: 11, gap: 12, ang: 84, off: [4, 2], sw: 8, r: 1.1, seed: seed + 1 });
  b += mk('polygon', [sparkPts(176, 150, 0.46)], { fill: YEL, fs: 'solid', stroke: NAVY, sw: 4, r: 0.7, seed: seed + 2 });
  return svg(340, 200, b);
}
// A shield with a keyhole: online safety (400 x 460).
function shieldArt({ color = YEL, seed = 420 } = {}) {
  let b = '';
  b += mk('path', ['M 200 18 C 260 52 320 62 378 58 C 386 230 330 380 200 444 C 70 380 14 230 22 58 C 80 62 140 52 200 18 Z'], { fill: color, fs: 'zigzag', fw: 15, gap: 17, ang: -32, fr: 2.6, off: [8, 5], sw: 11, r: 1.3, seed });
  b += mk('path', ['M 200 70 C 240 92 282 100 322 98 C 324 224 286 330 200 380'], { stroke: YELD, sw: 9, r: 1.2, seed: seed + 1, single: true });
  b += mk('circle', [200, 196, 82], { fill: NAVY, fs: 'solid', stroke: null, seed: seed + 2 });
  b += mk('polygon', [[[184, 214], [216, 214], [228, 300], [172, 300]]], { fill: NAVY, fs: 'solid', stroke: null, seed: seed + 3 });
  return svg(400, 460, b);
}
// A clipboard with a signed form on it: permission forms (360 x 470).
function clipboardArt({ seed = 440 } = {}) {
  let b = '';
  b += mk('rectangle', [20, 40, 316, 416], { fill: YELD, fs: 'hachure', fw: 12, gap: 15, ang: 70, fr: 2.4, sw: 9, r: 1.2, seed });
  b += mk('polygon', [[[52, 78], [306, 72], [310, 428], [48, 434]]], { fill: WHITE, fs: 'solid', sw: 6, r: 1.1, seed: seed + 1 });
  b += mk('rectangle', [116, 14, 124, 56], { fill: SKYM, fs: 'solid', sw: 7, r: 1, seed: seed + 2 });
  [[118, 266], [150, 236], [178, 280]].forEach(([y, x2], i) => { b += line([[84, y], [x2 + 40, y - 3]], { stroke: SKYM, sw: 9, r: 1.2, seed: seed + 3 + i, single: true }); });
  [210, 262].forEach((y, i) => { b += mk('rectangle', [82, y - 16, 30, 30], { sw: 5, r: 0.9, seed: seed + 10 + i }); b += line([[86, y], [96, y + 12], [118, y - 22]], { stroke: CORAL, sw: 7, r: 0.8, seed: seed + 12 + i }); b += line([[130, y], [270, y - 4]], { stroke: SKYM, sw: 9, r: 1.2, seed: seed + 14 + i, single: true }); });
  b += line([[90, 372], [120, 340], [140, 380], [170, 334], [196, 372], [230, 350], [270, 362]], { stroke: BLUE, sw: 6, r: 0.9, seed: seed + 20, single: true });
  b += line([[84, 398], [282, 392]], { stroke: NAVY, sw: 4, r: 1, seed: seed + 21, single: true });
  return svg(360, 470, b);
}
// A phone showing a QR code: scans (240 x 430).
function phoneArt({ seed = 460 } = {}) {
  let b = '';
  b += mk('rectangle', [14, 12, 212, 404], { fill: NAVY, fs: 'solid', sw: 8, r: 1.1, seed });
  b += mk('rectangle', [34, 52, 172, 300], { fill: WHITE, fs: 'solid', stroke: null, seed: seed + 1 });
  const R = rnd(seed);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if ((i < 2 && j < 2) || (i > 3 && j < 2) || (i < 2 && j > 3) || R() > 0.5) b += mk('rectangle', [54 + i * 22, 120 + j * 22, 20, 20], { fill: NAVY, fs: 'solid', stroke: null, fr: 1.4, seed: seed + 10 + i * 6 + j });
  b += mk('circle', [120, 384, 26], { stroke: SKYM, sw: 4, r: 0.8, seed: seed + 3 });
  return svg(240, 430, b);
}
// A flyer: a sheet of paper with the spark, a title scribble and lines (340 x 440).
function flyerArt({ seed = 480, color = YEL } = {}) {
  let b = '';
  b += mk('polygon', [[[18, 22], [318, 12], [326, 420], [24, 428]]], { fill: WHITE, fs: 'solid', sw: 7, r: 1.2, seed });
  b += mk('polygon', [[[40, 44], [298, 38], [300, 170], [42, 176]]], { fill: color, fs: 'zigzag', fw: 12, gap: 14, ang: 20, under: WHITE, stroke: null, seed: seed + 1 });
  b += mk('polygon', [sparkPts(170, 106, 0.8)], { fill: CORAL, fs: 'solid', stroke: NAVY, sw: 5, r: 0.8, seed: seed + 2 });
  b += line([[52, 214], [280, 208]], { stroke: NAVY, sw: 16, r: 1.2, seed: seed + 3, single: true });
  [[258, 250], [296, 214], [334, 262], [372, 180]].forEach(([y, x2], i) => { b += line([[54, y], [54 + x2, y - 2]], { stroke: SKYM, sw: 9, r: 1.3, seed: seed + 4 + i, single: true }); });
  return svg(340, 440, b);
}
// A pencil lying at an angle (360 x 70). A mug of pencils (220 x 300). A stack of books (420 x 200).
function pencilArt({ seed = 520 } = {}) {
  let b = mk('polygon', [[[60, 22], [330, 12], [332, 46], [62, 56]]], { fill: YEL, fs: 'solid', sw: 6, r: 1, seed });
  b += mk('polygon', [[[60, 22], [10, 42], [62, 56]]], { fill: WHITE, fs: 'solid', sw: 6, r: 0.8, seed: seed + 1 });
  b += mk('polygon', [[[24, 37], [10, 42], [25, 48]]], { fill: NAVY, fs: 'solid', stroke: null, seed: seed + 2 });
  b += mk('rectangle', [330, 12, 26, 35], { fill: CORAL, fs: 'solid', sw: 6, r: 0.8, seed: seed + 3 });
  return svg(360, 70, b);
}
function mugArt({ seed = 540, color = CORAL } = {}) {
  let b = '';
  b += line([[80, 140], [52, 14]], { stroke: YEL, sw: 18, r: 0.6, seed: seed, single: true }) + line([[80, 140], [52, 14]], { stroke: NAVY, sw: 4, r: 0.6, seed: seed + 1, single: true });
  b += line([[120, 140], [150, 34]], { stroke: BLUE, sw: 16, r: 0.6, seed: seed + 2, single: true });
  b += line([[104, 140], [108, 46]], { stroke: CORAL, sw: 14, r: 0.6, seed: seed + 3, single: true });
  b += mk('path', ['M 164 160 C 220 150 222 250 164 244'], { sw: 12, r: 1, seed: seed + 4 });
  b += mk('path', ['M 30 120 L 176 116 L 166 284 C 130 296 70 296 42 286 Z'], { fill: color, fs: 'cross-hatch', fw: 7, gap: 15, ang: 30, sw: 8, r: 1.1, seed: seed + 5 });
  return svg(220, 300, b);
}
function booksArt({ seed = 560 } = {}) {
  let b = '';
  b += mk('polygon', [[[30, 118], [392, 112], [398, 188], [26, 192]]], { fill: BLUE, fs: 'hachure', fw: 11, gap: 14, ang: 80, sw: 7, r: 1.1, seed });
  b += mk('polygon', [[[60, 60], [370, 70], [366, 118], [56, 114]]], { fill: CORAL, fs: 'solid', sw: 7, r: 1.1, seed: seed + 1 });
  b += mk('polygon', [[[90, 14], [330, 26], [328, 64], [86, 60]]], { fill: YEL, fs: 'zigzag', fw: 9, gap: 12, ang: 10, sw: 7, r: 1.1, seed: seed + 2 });
  b += line([[300, 128], [304, 176]], { stroke: WHITE, sw: 6, seed: seed + 3, single: true });
  return svg(420, 200, b);
}

/* ================= MARKS: arrows, notes, ticks, bubbles ================= */

// A curved arrow through the given points (in the item's own px), with a two-stroke head at the last point.
function arrowArt(w, h, pts, { color, sw = 8, seed = 600, head = 34 } = {}) {
  color = color || T.ink;
  let b = line(pts, { stroke: color, sw, r: 0.9, bow: 1, seed });
  const [x1, y1] = pts[pts.length - 1], [x0, y0] = pts[pts.length - 2];
  const a = Math.atan2(y1 - y0, x1 - x0);
  for (const da of [2.55, -2.7]) b += line([[x1, y1], [x1 + Math.cos(a + da) * head, y1 + Math.sin(a + da) * head]], { stroke: color, sw, r: 0.8, seed: seed + 3 + Math.round(da) });
  return svg(w, h, b);
}
function checkArt(color = CORAL, seed = 700) { return svg(60, 60, line([[8, 32], [24, 50], [52, 10]], { stroke: color, sw: 9, r: 1, seed })); }
function starArt(color = YEL, seed = 720) {
  const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5 + (i % 3) * 0.04, r = i % 2 ? 13 : 30 + (i % 4); pts.push([32 + Math.cos(a) * r, 33 + Math.sin(a) * r]); }
  return svg(64, 64, mk('polygon', [pts], { fill: color, fs: 'solid', sw: 5, r: 1, stroke: T.ink === SKY ? DEEP : NAVY, seed }));
}
// A swipe of highlighter to sit behind a line of type (w x h).
function swipeArt(w, h, seed = 740, color = YEL) {
  return svg(w, h, mk('polygon', [[[10, h * 0.2], [w - 14, h * 0.12], [w - 8, h * 0.86], [14, h * 0.9]]], { fill: color, fs: 'zigzag', fw: h * 0.34, gap: h * 0.3, ang: -4, fr: 1.6, fbow: 0.4, stroke: null, under: null, seed }));
}
// A wobbly underline (w x h).
function underlineArt(w, h, seed = 760, color = CORAL, sw = 10) { return svg(w, h, line([[8, h * 0.5], [w * 0.35, h * 0.35], [w * 0.7, h * 0.62], [w - 8, h * 0.4]], { stroke: color, sw, r: 1, seed })); }
// A loose marker ring around something (w x h): the ends overlap and do not meet.
function ringArt(w, h, { color = CORAL, sw = 9, seed = 780 } = {}) {
  const pts = []; for (let i = 0; i <= 26; i++) { const a = -2.2 + i * (Math.PI * 2.15) / 26; const k = 1 + (i > 22 ? 0.06 : 0); pts.push([w / 2 + Math.cos(a) * (w / 2 - 10) * k, h / 2 + Math.sin(a) * (h / 2 - 10) * (2 - k)]); }
  return svg(w, h, line(pts, { stroke: color, sw, r: 0.7, seed }));
}
// A hand-drawn bracket (w x h), opening to the left by default: marks a gap on a chart.
function bracketArt(w, h, { color = CORAL, sw = 9, seed = 800, flip = false } = {}) {
  const x0 = flip ? w - 8 : 8, x1 = flip ? 8 : w - 12, xm = flip ? 4 : w - 4;
  return svg(w, h, line([[x0, 8], [x1, 14], [x1 - (flip ? -4 : 4), h / 2 - 6], [xm, h / 2], [x1 - (flip ? -2 : 2), h / 2 + 6], [x1, h - 14], [x0, h - 8]], { stroke: color, sw, r: 0.6, seed }));
}
// A closed smooth shape through points (Catmull-Rom), as an SVG path d. Handy for blobs, bubbles, hills, puddles.
function blob(pts) {
  const n = pts.length, P = (i) => pts[(i + n) % n];
  let d = `M ${P(0)[0].toFixed(1)} ${P(0)[1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + ' Z';
}
/* A speech bubble (w x h): a lumpy oval with a tail whose tip is at tail = [x, y] in the bubble's own px.
 * Keep the tip inside the w x h box (leave room for it). Text goes on top as a separate { text } item:
 * the oval's usable inside is roughly the middle 76% x 64% of the box. */
function bubbleArt(w, h, { tail = [80, h - 6], fill = WHITE, seed = 820, sw = 9 } = {}) {
  const R = rnd(seed), m = 12;
  // the oval leaves room on the side the tail comes from
  const tb = tail[1] > h * 0.7 ? 0.24 : 0, tt = tail[1] < h * 0.3 ? 0.24 : 0, tl = tail[0] < w * 0.15 ? 0.2 : 0, tr = tail[0] > w * 0.85 ? 0.2 : 0;
  const x0 = m + w * tl, x1 = w - m - w * tr, y0 = m + h * tt, y1 = h - m - h * tb;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2, ry = (y1 - y0) / 2;
  const at = Math.atan2(tail[1] - cy, tail[0] - cx);
  const pts = [];
  const N = 16;
  for (let i = 0; i < N; i++) {
    const a = at + 0.22 + i * (Math.PI * 2 - 0.44) / (N - 1), k = 0.97 + R() * 0.06;
    pts.push([cx + Math.cos(a) * rx * k * (1 + 0.08 * Math.abs(Math.sin(a))), cy + Math.sin(a) * ry * k]);
  }
  pts.push([tail[0], tail[1]]);
  return svg(w, h, mk('path', [blob(pts)], { fill, fs: 'solid', fr: 0.8, sw, r: 1, seed }));
}

module.exports = {
  // basics for drawing your own things
  svg, mk, line, tube, rnd, sparkPts, withTheme, theme, THEMES,
  // the ground
  DESK, desk, deskTopAt,
  // scenery
  windowArt, sunArt, cloudArt, moonArt, twinkleArt, clockArt, sunBody, cloudBody,
  // people
  KID_A, KID_B, KID_C, kidFront, kidBack, raisedArm,
  // things
  laptopBack, laptopFront, LAPTOP_SCREEN, frameArt, canBody, cansArt, canOne, canBoxArt, wristbandArt, shieldArt, clipboardArt, phoneArt, flyerArt, pencilArt, mugArt, booksArt,
  // marks
  arrowArt, checkArt, starArt, swipeArt, underlineArt, ringArt, bracketArt, bubbleArt, blob,
  // colours as #hex
  NAVY, DEEP, BLUE, BLUED, YEL, YELD, CORAL, SKY, SKYM, WHITE
};
