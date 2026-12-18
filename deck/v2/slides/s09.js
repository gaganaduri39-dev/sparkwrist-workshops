/* Slide 9: WORKSHOP DAY. Night (navy sky, white type, yellow highlights).
 * The title is centred across the top with the [date] in yellow under it; the moon is cut off by the top-left corner.
 * Three photo placeholders, each in its own kind of frame, for the students' real photos:
 *   a print hanging from a clip on a string (the can drive), a laptop screen on the desk (students coding),
 *   and a phone standing on the desk (pick-up).
 * The afternoon from 2:55 to pick-up runs down the left, above the laptop. */
const L = require('../lib.js');
const D = require('../draw.js');
const { C, F } = L;

// The picture area: dark blue, coloured in with a marker, not quite square (w x h). The students delete it and
// the prompt on it and put their photo in the same box.
function picture(w, h, { fill = D.BLUED, under = D.DEEP, seed }) {
  return D.svg(w, h, D.mk('polygon', [[[4, 6], [w - 6, 3], [w - 3, h - 5], [6, h - 3]]], { fill, fs: 'zigzag', fw: 18, gap: 24, ang: 22 + seed % 40, fr: 2.2, under, stroke: null, off: [5, -3], seed }));
}
const prompt = (text, x, y, w, h, name, size = 42) => ({ text, x, y: y + h / 2 - size * 1.1, w, h: size * 2.4, size, font: F.head, color: C.white, align: 'center', lineH: 1.0, name });

/* 1. A print hanging from a clip on a string (PR = the whole print; the photo sits inside its white border). */
const PR = { x: 1090, y: 352, w: 520, h: 380 };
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
// the string across the right side of the slide, and the wooden clip holding the print (both in slide px, 900 x 200)
function stringAndClip(seed) {
  const ox = 1020, oy = 250;   // this art's top-left on the slide
  let b = D.line([[1060 - ox, 296 - oy], [1350 - ox, 346 - oy], [1940 - ox, 306 - oy]], { stroke: D.SKYM, sw: 5, r: 0.8, seed, single: true });
  // the clip: two wooden halves with a spring line
  const cx = 1350 - ox, cy = 342 - oy;
  b += D.mk('polygon', [[[cx - 18, cy - 30], [cx + 2, cy - 32], [cx + 4, cy + 46], [cx - 16, cy + 48]]], { fill: D.YELD, fs: 'solid', sw: 5, r: 0.8, seed: seed + 1 });
  b += D.mk('polygon', [[[cx + 4, cy - 30], [cx + 22, cy - 28], [cx + 20, cy + 48], [cx + 2, cy + 46]]], { fill: D.YEL, fs: 'solid', sw: 5, r: 0.8, seed: seed + 2 });
  b += D.line([[cx - 20, cy + 2], [cx + 24, cy]], { stroke: D.SKY, sw: 4, r: 0.6, seed: seed + 3, single: true });
  return D.svg(920, 200, b);
}

/* 2. The laptop on the desk, its screen a placeholder (laptopFront has a see-through screen). */
const LP = { x: 250, y: 0, w: 620, h: 421 };
LP.y = D.deskTopAt(LP.x + LP.w / 2).front - 4 - LP.h;
const LPS = { x: Math.round(LP.x + LP.w * D.LAPTOP_SCREEN.x), y: Math.round(LP.y + LP.h * D.LAPTOP_SCREEN.y), w: Math.round(LP.w * D.LAPTOP_SCREEN.w), h: Math.round(LP.h * D.LAPTOP_SCREEN.h) };

/* 3. A phone standing on the desk, its screen a placeholder (250 x 470, screen hole x 30..220, y 64..400). */
const PH = { x: 1640, y: 0, w: 250, h: 470 };
PH.y = D.deskTopAt(PH.x + 125).front - 6 - PH.h;
const PHS = { x: PH.x + 30, y: PH.y + 64, w: 190, h: 336 };
function phoneBody(seed) {
  const w = 250, h = 470;
  let b = '';
  // the case: four fat strokes round the hole, so the photo shows through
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

// one stop of the afternoon: time in yellow, what happens in white
const stop = (y, time, what, n) => [
  { text: time, x: 100, y, w: 210, h: 60, size: 46, font: F.head, color: C.yellow, align: 'right', name: `Timeline ${n}: time` },
  { text: what, x: 332, y: y + 4, w: 640, h: 60, size: 42, bold: true, color: C.white, name: `Timeline ${n}: what happens` }
];

const items = D.withTheme('night', () => [
  // scenery: the moon cut off by the top-right corner, a few stars, never in a row
  { art: D.moonArt({ seed: 9001 }), x: -120, y: -156, w: 320, h: 320, name: 'Moon, cut off by the top-left corner' },
  { art: D.twinkleArt({ seed: 9002 }), x: 70, y: 220, w: 70, h: 70, name: 'Star' },
  { art: D.twinkleArt({ seed: 9003, color: D.WHITE }), x: 1010, y: 560, w: 38, h: 38, name: 'Star' },
  { art: D.twinkleArt({ seed: 9004 }), x: 1676, y: 260, w: 50, h: 50, name: 'Star' },
  { art: D.twinkleArt({ seed: 9005, color: D.SKYM }), x: 1806, y: 70, w: 40, h: 40, name: 'Star' },

  // the title, centred, and the date
  { text: 'WORKSHOP DAY', x: 60, y: -6, w: 1800, h: 200, size: 168, font: F.title, color: C.white, align: 'center', name: 'Title' },
  { text: '[DATE], ROOM 2008', x: 360, y: 184, w: 1200, h: 80, size: 62, font: F.head, color: C.yellow, align: 'center', name: 'The date' },

  // the afternoon, 2:55 to pick-up
  { art: D.arrowArt(70, 250, [[40, 8], [22, 70], [46, 140], [30, 236]], { color: D.YEL, seed: 9041, head: 22, sw: 7 }), x: 36, y: 300, w: 64, h: 230, name: 'Arrow down the afternoon' },
  ...stop(286, '2:55 PM', 'cans in, wristbands on', 1),
  ...stop(346, '[time]', 'beginner coding', 2),
  ...stop(406, '[time]', 'online safety', 3),
  ...stop(466, '3:50 PM', 'pick-up, walked to the car', 4),

  // 1. the print on the string
  { art: picture(PRPH.w, PRPH.h, { fill: D.BLUE, under: D.BLUED, seed: 9015 }), ...PRPH, name: 'Print: photo goes here' },
  prompt('[photo: the can drive]', PRPH.x + 20, PRPH.y, PRPH.w - 40, PRPH.h, 'Print: prompt'),
  { art: printBorder(9012), ...PR, name: 'Print: white border' },
  { art: stringAndClip(9011), x: 1020, y: 250, w: 920, h: 200, name: 'String and clip' },

  { art: D.desk(), x: D.DESK.x, y: D.DESK.y, w: D.DESK.w, h: D.DESK.h, name: 'Desk (ground)' },
  { rect: true, x: 0, y: 1033, w: 205, h: 50, fill: C.navy, name: 'Floor' },

  // 2. the laptop: photo first, the laptop on top
  { art: picture(LPS.w, LPS.h, { seed: 9025 }), ...LPS, name: 'Laptop screen: photo goes here' },
  prompt('[photo: students coding]', LPS.x + 20, LPS.y, LPS.w - 40, LPS.h, 'Laptop screen: prompt', 44),
  { art: D.laptopFront({ color: D.BLUED, seed: 9021 }), ...LP, name: 'Laptop' },

  // cans in and a wristband on the desk, between the laptop and the phone
  { art: D.cansArt(9031), x: 1080, y: D.deskTopAt(1170).front - 6 - 236, w: 200, h: 236, name: 'Three cans' },
  { art: D.wristbandArt(9032), x: 1330, y: D.deskTopAt(1420).front - 6 - 112, w: 190, h: 112, name: 'Wristband' },

  // 3. the phone: photo first, the phone on top
  { art: picture(PHS.w, PHS.h, { fill: D.BLUE, under: D.BLUED, seed: 9035 }), ...PHS, name: 'Phone screen: photo goes here' },
  prompt('[photo: pick-up]', PHS.x + 6, PHS.y, PHS.w - 12, PHS.h, 'Phone screen: prompt', 40),
  { art: phoneBody(9036), ...PH, name: 'Phone' }
]);

module.exports = {
  bg: C.navy,
  items,
  notes: {
    title: 'Workshop day',
    seconds: 30,
    covers: 'The date, photos of the day, the timeline from 2:55 to pick-up',
    say: 'This is a workshop day: [date], in Room 2008 at Bridgeland High School. At 2:55 PM students arrive with their 3 cans and get their wristband. Then comes beginner coding at [time] and online safety at [time]. Each session is 55 minutes, so at 3:50 PM it is pick-up: a teacher walks each student out to the parent\u2019s car. [Describe the photos.]'
  }
};
