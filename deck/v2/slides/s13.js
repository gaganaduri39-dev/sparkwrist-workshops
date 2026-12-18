/* Slide 13: IMPACT AND THANK YOU. Day sky again (the day statement slide).
 * Two big lines and the cans, nothing else. 192 CANS across the top with one sentence under it; THANK YOU lower and
 * a little indented, ending just short of the heap, with the questions line under it. Hero: a messy heap of cans
 * on the right of the desk, some standing, some lying, with the box they came in; one can has rolled off onto the floor.
 * The sources are a four-line note (40 px) in the bottom-left corner, broken by hand so it stays clear of the heap,
 * the lone can and the wristband.
 * The sun is cut off by the top-right corner. */
const L = require('../lib.js');
const D = require('../draw.js');
const { C, F } = L;

// a can lying on its side (w x h box), the lid facing us on the left or right
function lyingCan(x, y, w, h, { label = D.CORAL, seed = 13000, lidLeft = true, fs = 'hachure', ang = 20 } = {}) {
  const e = h * 0.2;      // how wide the lid ellipse is
  const x0 = x + e, x1 = x + w - e, yb = y + h;
  let b = '';
  b += D.mk('path', [`M ${x0} ${y} L ${x1} ${y} C ${x1 + e * 1.1} ${y} ${x1 + e * 1.1} ${yb} ${x1} ${yb} L ${x0} ${yb} C ${x0 - e * 1.1} ${yb} ${x0 - e * 1.1} ${y} ${x0} ${y} Z`], { fill: D.WHITE, fs: 'solid', sw: 7, r: 1.2, seed });
  const l0 = x0 + (x1 - x0) * 0.22, l1 = x0 + (x1 - x0) * 0.8;
  b += D.mk('path', [`M ${l0} ${y} L ${l1} ${y} C ${l1 + e} ${y + h * 0.3} ${l1 + e} ${yb - h * 0.3} ${l1} ${yb} L ${l0} ${yb} C ${l0 + e} ${yb - h * 0.3} ${l0 + e} ${y + h * 0.3} ${l0} ${y} Z`], { fill: label, fs, fw: 10, gap: fs === 'solid' ? 0 : 12, ang, off: [3, 2], sw: 6, r: 1.2, seed: seed + 1 });
  const lx = lidLeft ? x0 : x1;
  b += D.mk('ellipse', [lx, y + h / 2, e * 2, h], { fill: D.SKYM, fs: 'solid', sw: 7, r: 1.1, seed: seed + 2 });
  b += D.mk('ellipse', [lx, y + h / 2, e * 1.2, h * 0.66], { sw: 4, r: 1, seed: seed + 3, single: true });
  return b;
}

// the heap (900 x 600): not in rows, sizes all different
function canHeap(seed) {
  let b = '';
  const can = (x, y, w, h, o) => D.canBody(x, y, w, h, Object.assign({ seed: seed + Math.round(x + y) }, o));
  // the back row, partly hidden
  b += can(170, 196, 140, 176, { label: D.BLUE, mark: 'lines', ang: 50 });
  b += can(470, 160, 150, 196, { label: D.YEL, mark: 'zig', fs: 'solid' });
  b += can(616, 236, 128, 160, { label: D.CORAL, mark: 'dot', fs: 'zigzag', ang: -60 });
  // the front, on the desk
  b += can(60, 330, 156, 206, { label: D.CORAL, mark: 'dot', fs: 'zigzag', ang: -30 });
  b += can(214, 360, 136, 176, { label: D.YEL, mark: 'lines', ang: 70, fs: 'cross-hatch' });
  b += can(352, 300, 170, 236, { label: D.BLUED, mark: 'lines', ang: -20 });
  b += can(524, 344, 148, 192, { label: D.BLUE, mark: 'zig', fs: 'solid' });
  b += can(676, 386, 124, 150, { label: D.YEL, mark: 'dot', ang: 30 });
  // lying on top of the others
  b += lyingCan(270, 196, 230, 112, { label: D.CORAL, seed: seed + 400, lidLeft: false, fs: 'solid' });
  b += lyingCan(420, 64, 220, 104, { label: D.BLUE, seed: seed + 420, fs: 'zigzag', ang: 70 });
  b += can(250, 20, 132, 172, { label: D.YEL, mark: 'zig', ang: -40, fs: 'hachure' });
  return D.svg(900, 560, b);
}

const items = [
  { art: D.sunArt(420, { seed: 13001 }), x: 1640, y: -170, w: 420, h: 420, name: 'Sun, cut off by the corner' },

  // the one giant line
  { text: [{ text: '192 ', color: C.blue }, { text: 'CANS', color: C.navy }], x: 36, y: 0, w: 1860, h: 350, size: 310, font: F.title, name: 'Title: 192 cans' },
  { text: 'of food, collected for MESA Outreach.', x: 52, y: 362, w: 1500, h: 80, size: 62, bold: true, color: C.navy, name: 'The sentence' },

  { art: D.desk(), x: D.DESK.x, y: D.DESK.y, w: D.DESK.w, h: D.DESK.h, name: 'Desk (ground)' },
  { rect: true, x: 0, y: 1033, w: 205, h: 50, fill: C.sky, name: 'Floor' },
  { art: D.svg(220, 120, lyingCan(10, 8, 200, 96, { label: D.BLUE, seed: 13050, lidLeft: true, fs: 'zigzag', ang: 60 })), x: 14, y: 958, w: 176, h: 96, name: 'A can that rolled onto the floor' },
  { art: D.canBoxArt(13010), x: 1500, y: 600, w: 420, h: 352, name: 'Box the cans came in' },
  { art: canHeap(13100), x: 1000, y: 448, w: 900, h: 560, name: 'Heap of cans' },
  { art: D.canOne({ label: D.CORAL, mark: 'lines', seed: 13020, fs: 'zigzag', ang: 40 }), x: 920, y: 866, w: 92, h: 123, name: 'A can on its own' },
  { art: D.wristbandArt(13030), x: 730, y: 914, w: 180, h: 106, name: 'Wristband' },

  // the second big line, ending just short of the heap, and the questions line
  { text: 'THANK YOU', x: 84, y: 458, w: 1100, h: 190, size: 162, font: F.title, color: C.navy, name: 'Thank you' },
  { text: 'WE ARE OPEN TO QUESTIONS', x: 98, y: 634, w: 1000, h: 70, size: 54, font: F.head, color: C.coral, name: 'Open to questions' },

  // sources in the corner, broken by hand at commas (never mid-name) so the lines step clear of the heap, the lone can
  // and the wristband
  { text: [{ text: 'Sources: ', color: C.blueDark }, { text: 'National Center for Education Statistics,', breakLine: true },
           { text: 'School Survey on Crime and Safety, 2021\u201322.', breakLine: true },
           { text: 'Lessons: ', color: C.blueDark }, { text: 'CSTA K-12 Computer Science Standards,', breakLine: true },
           { text: 'docs.python.org, CISA\u2019s Secure Our World.' }],
    x: 44, y: 706, w: 1040, h: 200, size: 40, bold: true, color: C.navy, lineH: 0.96, name: 'Sources' }
];
module.exports = {
  bg: C.sky,
  items,
  notes: {
    title: 'Impact and thank you',
    seconds: 25,
    covers: 'Community impact, closing, sources',
    say: 'In the end, Sprague Middle School students learned to code and stay safe online, and together they brought 192 cans of food, all of it going to MESA Outreach. Our statistic comes from the National Center for Education Statistics, and our lessons follow the CSTA computer science standards, the official Python tutorial and CISA\u2019s Secure Our World tips. Thank you. We are open to questions.'
  }
};
