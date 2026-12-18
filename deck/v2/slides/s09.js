/* Slide 9: WORKSHOP DAY. Night (navy sky, white type, yellow highlights).
 * The title is centred across the top with the day in yellow under it (the Spot the Phish lesson, a Thursday in Room
 * 2008); the moon is cut off by the top-left corner. The Spot the Phish run sheet from our website (exactly 55 minutes)
 * runs down the left, 2:55 PM to pick-up at 3:50 PM, above the laptop (the short quiz at 3:45 is left out for room).
 * Three frames, each its own kind, each with a short hand-placed caption:
 *   a laptop on the desk showing our real Playground (students coding),
 *   a print hanging from a clip on a string with a drawn pile of food cans (the can drive),
 *   a phone standing on the desk with a drawn pick-up scene: a teacher walks a student out to a car at the curb. */
const fs = require('fs');
const path = require('path');
const L = require('../lib.js');
const D = require('../draw.js');
const { C, F } = L;

/* 1. A print hanging from a clip on a string (PR = the whole print; the picture sits inside its white border). */
const PR = { x: 1110, y: 352, w: 506, h: 370 };
const PRPH = { x: PR.x + 30, y: PR.y + 30, w: PR.w - 60, h: PR.h - 96 };
function printBorder(seed) {
  const { w, h } = PR, t = 30;
  // a white border with a see-through middle: four strips, then the outline
  let b = D.mk('polygon', [[[0, 0], [w, -2], [w - 2, t + 2], [2, t]]], { fill: D.WHITE, fs: 'solid', stroke: null, seed });
  b += D.mk('polygon', [[[0, h - 66], [w, h - 68], [w + 2, h], [0, h + 2]]], { fill: D.WHITE, fs: 'solid', stroke: null, seed: seed + 1 });
  b += D.mk('polygon', [[[0, 0], [t, 0], [t + 2, h], [0, h]]], { fill: D.WHITE, fs: 'solid', stroke: null, seed: seed + 2 });
  b += D.mk('polygon', [[[w - t, 0], [w, 0], [w, h], [w - t - 2, h]]], { fill: D.WHITE, fs: 'solid', stroke: null, seed: seed + 3 });
  b += D.mk('polygon', [[[2, 4], [w - 4, 2], [w - 2, h - 4], [4, h - 2]]], { stroke: D.SKY, sw: 6, r: 1.1, seed: seed + 4 });
  return D.svg(w, h, b);
}
// the string across the right side of the slide, and the wooden clip holding the print (both in slide px, 920 x 200)
function stringAndClip(seed) {
  const ox = 1020, oy = 250;   // this art's top-left on the slide
  let b = D.line([[1130 - ox, 302 - oy], [1350 - ox, 346 - oy], [1940 - ox, 306 - oy]], { stroke: D.SKYM, sw: 5, r: 0.8, seed, single: true });
  // the clip: two wooden halves with a spring line
  const cx = 1350 - ox, cy = 342 - oy;
  b += D.mk('polygon', [[[cx - 18, cy - 30], [cx + 2, cy - 32], [cx + 4, cy + 46], [cx - 16, cy + 48]]], { fill: D.YELD, fs: 'solid', sw: 5, r: 0.8, seed: seed + 1 });
  b += D.mk('polygon', [[[cx + 4, cy - 30], [cx + 22, cy - 28], [cx + 20, cy + 48], [cx + 2, cy + 46]]], { fill: D.YEL, fs: 'solid', sw: 5, r: 0.8, seed: seed + 2 });
  b += D.line([[cx - 20, cy + 2], [cx + 24, cy]], { stroke: D.SKY, sw: 4, r: 0.6, seed: seed + 3, single: true });
  return D.svg(920, 200, b);
}
// The picture in the print: a pile of food cans on a table against a blue wall. Drawn 1.5 times bigger than it shows,
// so the marker lines come out thinner than on the big drawings (it is a picture of a pile, seen from further away).
function cansPicture(seed) {
  const k = 1.5, w = PRPH.w * k, h = PRPH.h * k;
  let b = D.mk('polygon', [[[-8, -8], [w + 8, -8], [w + 8, h + 8], [-8, h + 8]]], { fill: D.BLUE, fs: 'zigzag', fw: 18, gap: 26, ang: 28, fr: 2.2, under: D.BLUED, stroke: null, off: [5, -4], seed });
  // the table top, seen from the front
  b += D.mk('polygon', [[[-10, 318], [w + 10, 306], [w + 10, h + 10], [-10, h + 10]]], { fill: D.YELD, fs: 'hachure', fw: 11, gap: 16, ang: 6, fr: 2, under: D.YEL, sw: 6, r: 1, seed: seed + 1 });
  // [x, bottom, w, h, label, mark, colouring-in, hatch angle]: a crooked bottom row, four on top of it, one on top
  // of those, one leaning, and one fallen over on the table
  const cans = [
    [26, 382, 100, 124, D.CORAL, 'dot', 'zigzag', -38],
    [122, 390, 108, 132, D.BLUE, 'lines', 'hachure', 40],
    [226, 378, 96, 120, D.YEL, 'zig', 'solid', 0],
    [318, 386, 106, 128, D.BLUED, 'lines', 'cross-hatch', 22],
    [420, 380, 100, 124, D.CORAL, 'zig', 'hachure', 70],
    [70, 276, 100, 124, D.YEL, 'lines', 'hachure', 64],
    [168, 270, 104, 128, D.CORAL, 'dot', 'solid', 0],
    [270, 278, 98, 120, D.BLUE, 'zig', 'zigzag', -20],
    [368, 274, 102, 126, D.YEL, 'dot', 'zigzag', 50],
    [130, 166, 100, 124, D.BLUE, 'dot', 'hachure', -60]
  ];
  cans.forEach(([x, yb, cw, ch, label, mark, fsx, ang], i) => { b += D.canBody(x, yb - ch, cw, ch, { label, mark, fs: fsx, ang, seed: seed + 10 + i * 7 }); });
  // one more on top, leaning against its neighbour
  b += `<g transform="rotate(14 290 110)">${D.canBody(240, 40, 96, 118, { label: D.CORAL, mark: 'lines', fs: 'hachure', ang: 30, seed: seed + 90 })}</g>`;
  // one fallen over, lying on the table at the right
  b += `<g transform="rotate(-90 612 360)">${D.canBody(566, 290, 92, 136, { label: D.YEL, mark: 'dot', fs: 'solid', seed: seed + 97 })}</g>`;
  return D.svg(w, h, b);
}

/* 2. The laptop on the desk, its screen our real Playground (laptopFront has a see-through screen). */
const LP = { x: 280, y: 0, w: 580, h: 394 };
LP.y = D.deskTopAt(LP.x + LP.w / 2).front - 4 - LP.h;
const LPS = { x: Math.round(LP.x + LP.w * D.LAPTOP_SCREEN.x), y: Math.round(LP.y + LP.h * D.LAPTOP_SCREEN.y), w: Math.round(LP.w * D.LAPTOP_SCREEN.w), h: Math.round(LP.h * D.LAPTOP_SCREEN.h) };
// The real screenshot of the whole editor (2436 x 1379), cropped to the screen's shape: the Playground heading, the
// line under it and the code. Cut here (slides 1 and 3 already show the code-and-output crop in media/shot-code.png).
const EDITOR = path.join(__dirname, '..', 'media', 'shot-editor.png');
function playgroundHtml(w, h) {
  const src = 'data:image/png;base64,' + fs.readFileSync(EDITOR).toString('base64');
  const cropX = 20, cropY = 10, cropW = 1500, s = w / cropW;
  return `<div style="width:${w}px;height:${h}px;overflow:hidden;position:relative;flex:none;background:#fff">` +
    `<img src="${src}" style="position:absolute;display:block;left:${(-cropX * s).toFixed(2)}px;top:${(-cropY * s).toFixed(2)}px;width:${(2436 * s).toFixed(2)}px;height:${(1379 * s).toFixed(2)}px"></div>`;
}

/* 3. A phone standing on the desk (250 x 470, screen hole x 30..220, y 64..400). */
const PH = { x: 1640, y: 0, w: 250, h: 470 };
PH.y = D.deskTopAt(PH.x + 125).front - 6 - PH.h;
const PHS = { x: PH.x + 30, y: PH.y + 64, w: 190, h: 336 };
function phoneBody(seed) {
  const w = 250, h = 470;
  let b = '';
  // the case: four fat strokes round the hole, so the picture shows through
  b += D.mk('rectangle', [18, 34, 214, 400], { stroke: D.BLUED, sw: 34, r: 0.6, single: true, seed });
  b += D.mk('polygon', [[[2, 16], [w - 6, 12], [w - 2, h - 6], [6, h - 2]]], { sw: 7, r: 1.1, seed: seed + 1 });
  b += D.mk('rectangle', [30, 64, 190, 336], { sw: 4, r: 0.8, single: true, seed: seed + 2 });
  b += D.mk('polygon', [[[4, 18], [w - 8, 14], [w - 6, 64], [6, 66]]], { fill: D.BLUED, fs: 'solid', stroke: null, seed: seed + 3 });
  b += D.mk('polygon', [[[6, 400], [w - 6, 398], [w - 4, h - 8], [8, h - 4]]], { fill: D.BLUED, fs: 'solid', stroke: null, seed: seed + 4 });
  b += D.mk('polygon', [[[2, 16], [w - 6, 12], [w - 2, h - 6], [6, h - 2]]], { sw: 7, r: 1.1, seed: seed + 5 });
  b += D.mk('ellipse', [125, 436, 40, 40], { stroke: D.SKYM, sw: 5, r: 0.8, seed: seed + 6 });
  b += D.line([[98, 40], [152, 39]], { stroke: D.SKYM, sw: 6, r: 0.8, seed: seed + 7, single: true });
  return D.svg(w, h, b);
}
// The picture on the phone: pick-up. The school door on the left, a teacher walking a student out along the
// sidewalk, holding hands, to a coral car waiting at the curb (cut off by the edge of the screen). Drawn 1.5x too.
function pickupPicture(seed) {
  const k = 1.5, w = PHS.w * k, h = PHS.h * k;   // 285 x 504
  let b = '';
  // the afternoon sky over the school
  b += D.mk('polygon', [[[-8, -8], [w + 8, -8], [w + 8, 330], [-8, 330]]], { fill: D.BLUE, fs: 'zigzag', fw: 16, gap: 24, ang: -24, fr: 2.2, under: D.BLUED, stroke: null, off: [4, 3], seed });
  // the school wall and its door
  b += D.mk('polygon', [[[-10, 70], [128, 78], [132, 312], [-10, 316]]], { fill: D.YELD, fs: 'hachure', fw: 10, gap: 15, ang: 82, fr: 2.2, under: D.YEL, off: [3, 2], sw: 6, r: 1.1, seed: seed + 1 });
  b += D.mk('polygon', [[[22, 140], [94, 144], [96, 312], [20, 314]]], { fill: D.SKYM, fs: 'solid', sw: 6, r: 1, seed: seed + 2 });
  b += D.mk('polygon', [[[34, 156], [82, 158], [82, 206], [34, 206]]], { fill: D.WHITE, fs: 'solid', sw: 5, r: 0.8, seed: seed + 3 });
  b += D.mk('circle', [84, 246, 10], { fill: D.YEL, fs: 'solid', stroke: null, seed: seed + 4 });
  // sidewalk, curb, road
  b += D.mk('polygon', [[[-10, 304], [w + 10, 298], [w + 10, 372], [-10, 378]]], { fill: D.WHITE, fs: 'solid', sw: 6, r: 1, seed: seed + 5 });
  b += D.mk('polygon', [[[-10, 378], [w + 10, 372], [w + 10, h + 10], [-10, h + 10]]], { fill: D.BLUED, fs: 'hachure', fw: 12, gap: 16, ang: 12, fr: 2, under: D.DEEP, stroke: null, seed: seed + 6 });
  b += D.line([[-10, 376], [w + 10, 370]], { stroke: D.YEL, sw: 7, r: 0.8, seed: seed + 7, single: true });
  // the teacher (taller, yellow shirt) and the student (coral hoodie, blue backpack), walking right, holding hands
  const walker = (x, top, s, shirt, sd) => {
    let p = '';
    p += D.tube([[x - 7 * s, top + 92 * s], [x - 13 * s, top + 140 * s]], 9 * s, D.BLUED, { seed: sd, ow: 4 });     // back leg
    p += D.tube([[x + 6 * s, top + 92 * s], [x + 16 * s, top + 140 * s]], 9 * s, D.BLUED, { seed: sd + 1, ow: 4 });  // front leg
    p += D.mk('path', [`M ${x - 22 * s} ${top + 100 * s} C ${x - 24 * s} ${top + 60 * s} ${x - 14 * s} ${top + 40 * s} ${x} ${top + 38 * s} C ${x + 16 * s} ${top + 40 * s} ${x + 24 * s} ${top + 60 * s} ${x + 22 * s} ${top + 100 * s} Z`], { fill: shirt, fs: 'solid', sw: 5, r: 0.9, seed: sd + 2 });
    p += D.mk('circle', [x + 2 * s, top + 18 * s, 34 * s], { fill: D.WHITE, fs: 'solid', sw: 5, r: 0.9, seed: sd + 3 });
    p += D.mk('circle', [x + 9 * s, top + 16 * s, 4 * s], { fill: D.NAVY, fs: 'solid', stroke: null, seed: sd + 4 });
    return p;
  };
  // teacher: hair, body; then the student; the joined hands between them
  b += D.mk('path', ['M 38 178 C 36 150 74 146 78 172 C 66 166 50 168 38 178 Z'], { fill: D.CORAL, fs: 'solid', sw: 4, r: 0.8, seed: seed + 20 });
  b += walker(58, 160, 1.05, D.YEL, seed + 30);
  b += D.mk('polygon', [[[86, 240], [106, 236], [110, 272], [88, 276]]], { fill: D.BLUE, fs: 'solid', sw: 4, r: 0.8, seed: seed + 40 });   // backpack
  b += walker(118, 218, 0.78, D.CORAL, seed + 50);
  b += D.tube([[70, 214], [86, 246], [104, 254]], 7, D.WHITE, { seed: seed + 60, ow: 4 });
  // the car at the curb, facing the school, its back cut off by the edge of the screen
  b += D.mk('path', ['M 156 380 C 162 338 178 322 214 320 L 300 318 L 300 384 Z'], { fill: D.SKYM, fs: 'solid', sw: 6, r: 1, seed: seed + 70 });
  b += D.line([[232, 322], [230, 382]], { sw: 5, r: 0.8, seed: seed + 71, single: true });
  b += D.mk('polygon', [[[132, 384], [300, 378], [300, 452], [128, 456]]], { fill: D.CORAL, fs: 'zigzag', fw: 11, gap: 14, ang: 66, fr: 2.4, under: D.WHITE, off: [4, 2], sw: 7, r: 1.1, seed: seed + 72 });
  b += D.mk('circle', [146, 410, 16], { fill: D.YEL, fs: 'solid', sw: 4, r: 0.8, seed: seed + 73 });
  b += D.mk('circle', [180, 458, 46], { fill: D.NAVY, fs: 'solid', sw: 6, r: 0.9, seed: seed + 74 });
  b += D.mk('circle', [180, 458, 16], { fill: D.SKYM, fs: 'solid', stroke: null, seed: seed + 75 });
  b += D.mk('circle', [286, 456, 46], { fill: D.NAVY, fs: 'solid', sw: 6, r: 0.9, seed: seed + 76 });
  return D.svg(w, h, b);
}

// one stop of the afternoon: time in yellow, what happens in white
const stop = (y, time, what, n) => [
  { text: time, x: 84, y, w: 216, h: 60, size: 46, font: F.head, color: C.yellow, align: 'right', name: `Timeline ${n}: time` },
  { text: what, x: 320, y: y + 4, w: 860, h: 60, size: 42, bold: true, color: C.white, name: `Timeline ${n}: what happens` }
];
// a short caption by a frame, in yellow marker type
const caption = (text, x, y, w, name, align = 'left') => ({ text, x, y, w, h: 120, size: 44, font: F.head, color: C.yellow, align, lineH: 0.98, name });

const items = D.withTheme('night', () => [
  // scenery: the moon cut off by the top-left corner, a few stars, never in a row
  { art: D.moonArt({ seed: 9001 }), x: -120, y: -156, w: 320, h: 320, name: 'Moon, cut off by the top-left corner' },
  { art: D.twinkleArt({ seed: 9002 }), x: 60, y: 206, w: 64, h: 64, name: 'Star' },
  { art: D.twinkleArt({ seed: 9003, color: D.WHITE }), x: 1000, y: 494, w: 38, h: 38, name: 'Star' },
  { art: D.twinkleArt({ seed: 9004 }), x: 1846, y: 232, w: 46, h: 46, name: 'Star' },
  { art: D.twinkleArt({ seed: 9005, color: D.SKYM }), x: 1806, y: 70, w: 40, h: 40, name: 'Star' },

  // the title, centred, and the day
  { text: 'WORKSHOP DAY', x: 60, y: -6, w: 1800, h: 200, size: 168, font: F.title, color: C.white, align: 'center', name: 'Title' },
  { text: 'SPOT THE PHISH, A THURSDAY IN ROOM 2008', x: 90, y: 184, w: 1740, h: 80, size: 62, font: F.head, color: C.yellow, align: 'center', name: 'The day' },

  // the afternoon, from the Spot the Phish run sheet: 2:55 to pick-up
  { art: D.arrowArt(70, 276, [[40, 8], [22, 80], [46, 150], [26, 214], [34, 266]], { color: D.YEL, seed: 9041, head: 22, sw: 7 }), x: 26, y: 292, w: 70, h: 276, name: 'Arrow down the afternoon' },
  ...stop(274, '2:55 PM', 'wristbands on, warm-up: real or fake?', 1),
  ...stop(333, '3:00 PM', 'online safety: spot the phish', 2),
  ...stop(392, '3:15 PM', 'beginner coding: lists, code lab', 3),
  ...stop(451, '3:25 PM', 'project: a phishing quiz game', 4),
  ...stop(510, '3:50 PM', 'pick-up, walked to the car', 5),

  // 1. the print on the string: the can drive
  { art: cansPicture(9015), ...PRPH, name: 'Print: a pile of food cans (drawing)' },
  { art: printBorder(9012), ...PR, name: 'Print: white border' },
  { art: stringAndClip(9011), x: 1020, y: 250, w: 920, h: 200, name: 'String and clip' },
  caption('the can drive', PR.x + 186, PR.y + PR.h + 12, 340, 'Caption: the can drive'),

  { art: D.desk(), x: D.DESK.x, y: D.DESK.y, w: D.DESK.w, h: D.DESK.h, name: 'Desk (ground)' },
  { rect: true, x: 0, y: 1033, w: 205, h: 50, fill: C.navy, name: 'Floor' },

  // 2. the laptop: the real screenshot first, the laptop on top
  { html: playgroundHtml(LPS.w, LPS.h), ...LPS, name: 'Our Playground (real screenshot)', alt: 'The SparkWrist Playground on our website: write Python and press Run' },
  { art: D.laptopFront({ color: D.BLUED, seed: 9021 }), ...LP, name: 'Laptop' },
  caption([{ text: 'students', breakLine: true }, { text: 'coding' }], LP.x + LP.w + 14, LP.y + 22, 230, 'Caption: students coding'),

  // cans in and a wristband on the desk, between the laptop and the phone
  { art: D.cansArt(9031), x: 1080, y: D.deskTopAt(1170).front - 6 - 236, w: 200, h: 236, name: 'Three cans' },
  { art: D.wristbandArt(9032), x: 1330, y: D.deskTopAt(1420).front - 6 - 112, w: 190, h: 112, name: 'Wristband' },

  // 3. the phone: the picture first, the phone on top
  { art: pickupPicture(9035), ...PHS, name: 'Phone: pick-up at the curb (drawing)' },
  { art: phoneBody(9036), ...PH, name: 'Phone' },
  caption('pick-up', PH.x - 10, PH.y - 66, 260, 'Caption: pick-up', 'center')
]);

module.exports = {
  bg: C.navy,
  items,
  notes: {
    title: 'Workshop day',
    seconds: 30,
    covers: 'The date, pictures of the day, the timeline from 2:55 to pick-up',
    say: 'Here is a workshop day: our Spot the Phish lesson, on a Thursday in Room 2008. At 2:55 PM students arrive with their wristbands on for a warm-up: real or fake? At 3:00 we teach how to spot a phishing message, at 3:15 they code with lists, and at 3:25 they build a phishing quiz game. At 3:50 it is pick-up: a teacher walks each student out to the parent\u2019s car.'
  }
};
