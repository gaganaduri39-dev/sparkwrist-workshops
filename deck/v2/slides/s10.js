/* Slide 10: CHALLENGES. Deep navy (the night statement slide).
 * KID_A, the girl from the cover, in her cover look (long dark hair, coral top, the raised arm with the wristband),
 * puts her hand up and asks the question in a hand-drawn bubble. The answer owns the right half: NOT EVEN / CLOSE.
 * Under it, smaller and lower, three [challenge] -> [what we did] lines joined by short drawn arrows of different
 * lengths. The moon is cut off by the top edge between the bubble and the answer. One crumpled paper on the desk. */
const L = require('../lib.js');
const D = require('../draw.js');
const { C, F } = L;

// a crumpled ball of paper (w x w): a lumpy white blob with a few crease lines
function paperBall(seed, w = 160) {
  const R = D.rnd(seed), pts = [];
  const n = 11;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + R() * 0.25, r = w * (0.36 + R() * 0.1);
    pts.push([w / 2 + Math.cos(a) * r, w / 2 + Math.sin(a) * r * 0.9]);
  }
  let b = D.mk('path', [D.blob(pts)], { fill: D.WHITE, fs: 'solid', sw: 6, r: 1.2, seed });
  for (let i = 0; i < 4; i++) {
    const x0 = w * (0.22 + R() * 0.5), y0 = w * (0.22 + R() * 0.5);
    b += D.line([[x0, y0], [x0 + w * (R() * 0.3 - 0.1), y0 + w * (0.08 + R() * 0.14)], [x0 + w * (R() * 0.22 - 0.02), y0 + w * (0.2 + R() * 0.1)]], { stroke: D.SKYM, sw: 4, r: 1, seed: seed + 10 + i, single: true });
  }
  return D.svg(w, w, b);
}

// the three challenge lines: [challenge] -> [what we did]. Arrow lengths differ on purpose.
const ROWS = [
  { n: 1, y: 640, arrow: 84, rise: -8 },
  { n: 2, y: 718, arrow: 124, rise: 8 },
  { n: 3, y: 796, arrow: 62, rise: -4 }
];
const X0 = 884, CW = 290;
function row({ n, y, arrow, rise }) {
  const ax = X0 + CW + 4;
  return [
    { text: `[challenge ${n}]`, x: X0, y, w: CW + 20, h: 60, size: 44, bold: true, color: C.white, name: `Challenge ${n}` },
    { art: D.arrowArt(arrow + 30, 46, [[8, 24], [arrow * 0.5, 24 + rise], [arrow + 14, 22]], { color: D.YEL, sw: 6, head: 16, seed: 10600 + n * 7 }), x: ax, y: y + 6, w: arrow + 30, h: 46, name: `Arrow ${n}` },
    { text: '[what we did]', x: ax + arrow + 40, y, w: 360, h: 60, size: 44, bold: true, color: C.yellow, name: `What we did ${n}` }
  ];
}

// KID_A as on the cover. Her hair colour is passed as the same navy written in lower case, so the night theme keeps it
// dark (it would otherwise switch navy hair to blue); the theme's pale outline gives it a light rim on the deep sky.
const KID = { x: 96, y: 350, w: 640, h: 640 };
const kid = D.kidFront(Object.assign({}, D.KID_A, { hairColor: D.NAVY.toLowerCase(), armUp: true, expr: 'wonder', look: 0.35, tilt: -4 }));

const items = D.withTheme('nightdeep', () => [
  { art: D.moonArt({ seed: 10001 }), x: 560, y: -150, w: 290, h: 290, name: 'Moon, cut off by the top edge' },
  { art: D.twinkleArt({ seed: 10002 }), x: 1770, y: 520, w: 60, h: 60, name: 'Star' },
  { art: D.twinkleArt({ seed: 10003, color: D.WHITE }), x: 690, y: 236, w: 36, h: 36, name: 'Star' },
  { art: D.twinkleArt({ seed: 10005, color: D.SKYM }), x: 820, y: 560, w: 30, h: 30, name: 'Star' },

  // the question, from KID_A
  { art: D.bubbleArt(640, 400, { tail: [318, 392], seed: 10010, sw: 9 }), x: 40, y: 26, w: 640, h: 400, name: 'Speech bubble' },
  { text: 'Did everything go as planned?', x: 100, y: 76, w: 520, h: 210, size: 64, font: F.head, color: C.navy, lineH: 1.0, align: 'center', valign: 'middle', name: 'The question' },

  // the answer: the giant line, owning the right half
  { text: [{ text: 'NOT EVEN', breakLine: true }, { text: 'CLOSE.', color: C.yellow, size: 252 }], x: 836, y: 30, w: 1080, h: 500, size: 168, font: F.title, color: C.white, lineH: 0.9, name: 'Title: Not even close' },
  ...ROWS.flatMap(row),

  // KID_A behind the desk, hand up
  { art: kid, ...KID, name: 'Student A asks (from the cover)' },

  { art: D.desk(), x: D.DESK.x, y: D.DESK.y, w: D.DESK.w, h: D.DESK.h, name: 'Desk (ground)' },
  { rect: true, x: 0, y: 1033, w: 205, h: 50, fill: C.navyDeep, name: 'Floor' },
  { art: D.laptopBack({ color: D.BLUE, fs: 'zigzag', ang: -30, spark: true, seed: 10020 }), x: 250, y: D.deskTopAt(400).front - 4 - 207, w: 300, h: 207, name: 'Laptop A' },
  { art: paperBall(10030, 150), x: 1630, y: D.deskTopAt(1690).front - 2 - 120, w: 120, h: 120, name: 'Crumpled paper' }
]);

module.exports = {
  bg: C.navyDeep,
  items,
  notes: {
    title: 'Challenges',
    seconds: 30,
    covers: 'Challenges faced and how we solved them',
    say: 'Did everything go as planned? Not even close. Our first challenge was [challenge 1], so we [what we did]. Then [challenge 2]: we [what we did]. And [challenge 3]: we [what we did].'
  }
};
