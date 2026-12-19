/* Slide 3: EVENT OVERVIEW (day). The approved cover's look: flat sky, title centred at the top in the WORKSHOPS type,
 * coral line under it (the type of event), the sun cut off by the top-right corner, the site's pill clouds on the left
 * edge, and the site's Sparky-by-the-food-box island cut off by the bottom-right corner (the food drive).
 * The event is the star: purpose and audience top left, the goals as big numbers on the right (60 beside the site's
 * wristband, 180 cans staggered under it). Bottom left, one medium real screenshot of our Playground (the notes name
 * it), framed by a plain navy border, with a caption saying it is our own site, the one students code in. */
const L = require('../lib.js');
const K = require('../siteart.js');
const { C, F } = L;

// the real Playground screen: a short Python program and what it printed (the empty editor lines are cut out)
const SHOT = K.crop('shot-editor.png', [46, 240, 1194, 1050], 's03-playground-code', { cut: [[648, 1040]] });
const S = { x: 148, y: 548, w: 652 };
S.h = Math.round(S.w * SHOT.h / SHOT.w);
const BD = 8;   // the plain navy border

const X = 140;   // left column
const G = 1010;  // the goals

const items = [
  // scenery and the site's art, cut off by the slide's edges
  K.sun({ x: 1676, y: -168, d: 360 }),
  K.pills({ x: -46, y: 196, w: 160, n: 2 }),
  K.artItem('v1-20', { x: 1440, bottom: 1130, h: 356, name: 'Sparky waving by a box of donated food (site art)' }, { trim: 1, outline: 8 }),

  // title, centred, and the type of event under it
  { text: [{ text: 'EVENT ', color: C.navy }, { text: 'OVERVIEW', color: C.blue }], x: 160, y: 34, w: 1600, h: 150, size: 120, font: F.title, align: 'center', name: 'Title' },
  { text: 'AFTER-SCHOOL WORKSHOPS WITH A FOOD DRIVE', x: 260, y: 178, w: 1400, h: 56, size: 42, font: F.head, color: C.coral, align: 'center', name: 'Type of event' },

  // purpose and audience
  { text: [{ text: 'Purpose: ', color: C.blueDark }, { text: 'teach beginner coding', breakLine: true }, { text: 'and online safety.' }], x: X, y: 306, w: 760, h: 90, size: 36, bold: true, color: C.navy, lineH: 1.1, name: 'Purpose' },
  K.star({ x: X + 2, y: 440, d: 38 }),
  { text: 'For Sprague Middle School students', x: X + 58, y: 432, w: 720, h: 48, size: 34, bold: true, color: C.navy, name: 'Target audience' },

  // the goals: 60 beside the wristband, 180 cans staggered under it
  { text: '60', x: G, y: 290, w: 260, h: 180, size: 160, font: F.title, color: C.navy, name: 'Goal: wristbands' },
  { text: 'wristbands', x: G + 252, y: 368, w: 260, h: 48, size: 36, bold: true, color: C.navy, name: 'Goal: wristbands, word' },
  K.artItem('v1-05', { x: G + 520, y: 318, h: 122, name: 'The SparkWrist wristband (site art)' }, { trim: 1, outline: 6 }),

  { text: '180', x: G + 150, y: 492, w: 350, h: 180, size: 160, font: F.title, color: C.blue, name: 'Goal: cans' },
  { text: 'cans of food', x: G + 484, y: 570, w: 260, h: 48, size: 36, bold: true, color: C.navy, name: 'Goal: cans, word' },

  { text: 'our goals', x: G + 336, y: 708, w: 200, h: 46, size: 34, font: F.head, color: C.coral, name: 'Note' },
  K.arrow([[G + 326, 730], [G + 286, 722], [G + 262, 690]], { color: C.coral, sw: 7, head: 24, name: 'Arrow to the goals' }),

  // the real screen: a plain navy border, then the screenshot, then the caption under it
  { rect: true, x: S.x - BD, y: S.y - BD, w: S.w + 2 * BD, h: S.h + 2 * BD, fill: C.navy, name: 'Screenshot border' },
  { img: SHOT.path, x: S.x, y: S.y, w: S.w, h: S.h, name: 'Our Playground (real screenshot)', alt: 'The SparkWrist Playground: a short Python program and its output' },
  { text: [{ text: 'sparkwrist.xyz', color: C.blueDark }, { text: ', our own site: the Playground', breakLine: true }, { text: 'students code in at every workshop' }], x: S.x - BD, y: S.y + S.h + BD + 16, w: 760, h: 70, size: 26, bold: true, color: C.navy, lineH: 1.1, name: 'Screenshot caption' }
];

module.exports = {
  bg: C.sky,
  items,
  notes: {
    title: 'Event overview',
    seconds: 35,
    covers: 'Purpose, goals, target audience, type of event',
    say: 'Our purpose is to teach beginner coding and online safety. Bridgeland High School students teach Sprague Middle School students, who are our target audience. The type of event is a series of after-school workshops with a food drive: Mondays and Tuesdays from 3:10 to 4:05 PM in Room 2008, 55 minutes each. Our goals were 60 wristbands and 180 cans of food. This is a real screen from our Playground, where students write their first Python.'
  }
};
