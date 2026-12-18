/* Slide 2: THE PROBLEM AND OUR ANSWER. Day sky.
 * The problem is the loudest thing: a giant navy 37% in the top-left corner with the rest of the sentence big and bold
 * beside it, a coral THE PROBLEM tucked under the number, and the source as one small navy line under both.
 * (Statistic: NCES, School Survey on Crime and Safety 2021-22, NCES 2024-043, Table 5.) A sun is cut off by the top-right corner.
 * OUR ANSWER is the title, right-aligned under the sun, and the three steps sit beside their own objects on the desk,
 * at different heights: 1 on top of the cans, 2 low, leaning on the wristband, 3 above the laptop and shield.
 * No people on this slide (the kids from the cover come back only on slides 3 and 10). */
const L = require('../lib.js');
const D = require('../draw.js');
const { C, F } = L;

const on = (x, h, lift = 6) => D.deskTopAt(x).front - lift - h;   // y that stands a thing of height h on the desk at x

const CANS = { x: 232, w: 226, h: 267 };
const BAND = { x: 820, w: 500, h: 294 };
const LAP = { x: 1402, w: 360, h: 248 };
const SHIELD = { x: 1700, w: 250, h: 288 };

const items = [
  { art: D.sunArt(440, { seed: 2005 }), x: 1610, y: -170, w: 440, h: 440, name: 'Sun, cut off by the corner' },

  // the problem, loud: the number is the hero
  { text: '37%', x: 34, y: -56, w: 700, h: 340, size: 280, font: F.title, color: C.navy, name: 'The problem: 37%' },
  { text: [{ text: 'of U.S. public middle schools', breakLine: true }, { text: 'reported cyberbullying among', breakLine: true },
           { text: 'their students at least once', breakLine: true }, { text: 'a week (2021\u201322).' }],
    x: 690, y: 14, w: 940, h: 290, size: 54, font: F.head, color: C.navy, lineH: 0.98, name: 'The problem: the rest of the sentence' },
  { text: 'THE PROBLEM', x: 38, y: 230, w: 600, h: 76, size: 62, font: F.head, color: C.coral, name: 'The problem line' },
  { text: 'Source: National Center for Education Statistics, School Survey on Crime and Safety, 2021\u201322 (NCES 2024-043, Table 5)',
    x: 38, y: 306, w: 1850, h: 44, size: 30, bold: true, color: C.navy, name: 'Source of the statistic' },

  // the answer
  { text: 'OUR ANSWER', x: 640, y: 326, w: 1250, h: 200, size: 160, font: F.title, color: C.blue, align: 'right', name: 'Title' },

  { art: D.desk(), x: D.DESK.x, y: D.DESK.y, w: D.DESK.w, h: D.DESK.h, name: 'Desk (ground)' },
  { rect: true, x: 0, y: 1047, w: 206, h: 40, fill: C.sky, name: 'Floor' },

  // the three steps, each beside its own object
  { art: D.cansArt(2011), x: CANS.x, y: on(CANS.x + 110, CANS.h), w: CANS.w, h: CANS.h, name: 'Step 1: three cans' },
  { text: [{ text: '1 ', color: C.coral, font: F.title, size: 130 }, { text: 'Bring 3 cans' }], x: 70, y: 548, w: 700, h: 170, size: 60, font: F.head, color: C.navy, valign: 'bottom', name: 'Step 1' },

  { art: D.wristbandArt(2021), x: BAND.x, y: on(BAND.x + 250, BAND.h, 2), w: BAND.w, h: BAND.h, name: 'Step 2: wristband' },
  { text: [{ text: '2 ', color: C.blue, font: F.title, size: 130 }, { text: 'Get a', breakLine: true }, { text: 'wristband' }],
    x: 430, y: 730, w: 400, h: 230, size: 60, font: F.head, color: C.navy, lineH: 0.9, align: 'right', name: 'Step 2' },

  { art: D.shieldArt({ seed: 2051, color: D.YEL }), x: SHIELD.x, y: on(SHIELD.x + 120, SHIELD.h, 4), w: SHIELD.w, h: SHIELD.h, name: 'Shield: staying safe online' },
  { art: D.laptopBack({ color: D.SKYM, fs: 'zigzag', ang: 28, spark: true, seed: 2041 }), x: LAP.x, y: on(LAP.x + 180, LAP.h), w: LAP.w, h: LAP.h, name: 'Laptop' },
  { text: [{ text: '3 ', color: C.navy, font: F.title, size: 130 }, { text: 'Learn to code', breakLine: true }, { text: 'and stay safe online', size: 52 }],
    x: 1080, y: 500, w: 820, h: 220, size: 60, font: F.head, color: C.navy, lineH: 0.9, align: 'right', name: 'Step 3' }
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
