/* Slide 2: THE PROBLEM AND OUR ANSWER (day). The approved cover's look: flat sky, title centred at the top in the
 * WORKSHOPS type, the site's art cut off by the slide's edges, crisp scenery in its own spots.
 * Top band, the problem: a coral 37% with its sentence beside it and the NCES source under it.
 * Bottom band, our answer, which is the event itself in three steps, each over its own picture from the site:
 * 1 the cans and 2 the wristband (the site's cans -> wristband drawing, its own arrow between them), then an arrow
 * on to 3, the site's shield with a padlock (learn to code and stay safe online). The pictures rise out of the
 * bottom edge. Scenery: the sun cut off by the top-left corner, the site's pill clouds cut off by the right edge, and
 * the site's star card (in its yellow island colours) cut off by the top-right corner. */
const L = require('../lib.js');
const K = require('../siteart.js');
const { C, F } = L;

const X = 250;                                             // left edge of the problem block
const CANS = { x: 196, w: 980 };                           // v1-02: cans (x 4 to 446 of it), arrow, wristband (x 636 to 979)
const SHIELD = { x: 1356, h: 300 };                        // v1-11, step 3

const step = (n, color, x, y) => ({ text: String(n), x, y, w: 110, h: 150, size: 120, font: F.title, color, name: `Step ${n}: number` });

const items = [
  // scenery: the sun cut off by the top-left corner, the site's pill clouds cut off by the right edge,
  // and the site's star card cut off by the top-right corner, in the site's yellow island colours (slide 4 has it in blue)
  K.sun({ x: -150, y: -170, d: 380 }),
  K.pills({ x: 1784, y: 300, w: 170, n: 3 }),
  K.artItem('food-01', { x: 1600, y: -30, h: 236, name: 'Star card with a check flag (site art)' }, { trim: 1, fill: { '#BFD6FF': '#FFD23F', '#7FA6EE': '#D9A300' } }),

  // the problem
  { text: 'THE PROBLEM', x: 160, y: 34, w: 1600, h: 150, size: 120, font: F.title, color: C.navy, align: 'center', name: 'Title' },
  { text: '37%', x: X, y: 190, w: 420, h: 200, size: 170, font: F.title, color: C.coral, name: 'The problem: 37%' },
  { text: [{ text: 'of U.S. public middle schools reported', breakLine: true }, { text: 'cyberbullying among their students at', breakLine: true }, { text: 'least once a week (2021\u201322).' }],
    x: 690, y: 212, w: 820, h: 132, size: 36, bold: true, color: C.navy, lineH: 1.05, name: 'The problem: the rest of the sentence' },
  { text: [{ text: 'Source: National Center for Education Statistics, School Survey', breakLine: true }, { text: 'on Crime and Safety, 2021\u201322 (NCES 2024-043, Table 5)' }],
    x: 690, y: 360, w: 960, h: 70, size: 26, bold: true, color: C.blueDark, lineH: 1.08, name: 'Source of the statistic' },

  // our answer: the event, in three steps
  { text: 'OUR ANSWER', x: 160, y: 468, w: 1600, h: 140, size: 112, font: F.title, color: C.blue, align: 'center', name: 'Our answer' },

  step(1, C.coral, 236, 640),
  { text: 'Bring 3 cans', x: 322, y: 712, w: 300, h: 48, size: 36, bold: true, color: C.navy, name: 'Step 1' },
  step(2, C.blue, 836, 640),
  { text: [{ text: 'Get a', breakLine: true }, { text: 'wristband' }], x: 944, y: 690, w: 300, h: 90, size: 36, bold: true, color: C.navy, lineH: 1.05, name: 'Step 2' },
  step(3, C.navy, 1300, 640),
  { text: [{ text: 'Learn to code', breakLine: true }, { text: 'and stay safe online' }], x: 1412, y: 690, w: 420, h: 90, size: 36, bold: true, color: C.navy, lineH: 1.05, name: 'Step 3' },

  // the site's pictures of each step, rising out of the bottom edge
  K.artItem('v1-02', { x: CANS.x, bottom: 1104, w: CANS.w, name: 'Steps 1 and 2: cans of food, then the wristband (site art)' }, { trim: 1, outline: 8 }),
  K.arrow([[CANS.x + CANS.w + 30, 992], [SHIELD.x - 26, 992]], { color: C.navy, sw: 11, head: 30, name: 'Arrow from step 2 to step 3' }),
  K.artItem('v1-11', { x: SHIELD.x, bottom: 1130, h: SHIELD.h, name: 'Step 3: shield with a padlock, staying safe online (site art)' }, { trim: 1, outline: 8 })
];

module.exports = {
  bg: C.sky,
  items,
  notes: {
    title: 'The problem and our answer',
    seconds: 35,
    covers: 'The problem (statistic), our answer in three steps',
    say: 'Here is the problem: 37% of U.S. public middle schools reported cyberbullying among their students at least once a week in the 2021–22 school year. It comes from the National Center for Education Statistics’ School Survey on Crime and Safety. Our answer is SparkWrist, and it works in three steps. One: a Sprague Middle School student brings 3 cans of food for our food drive. Two: they get a wristband, and the wristband is their ticket in. Three: Bridgeland High School students teach them beginner coding and how to stay safe online.'
  }
};
