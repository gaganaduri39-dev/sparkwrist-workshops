/* Slide 3: EVENT OVERVIEW. Day sky. Centred two-colour title, with the type of event as the coral line tucked under.
 * Left: purpose as one sentence, the goals as the loud part (giant [60] and [180], set at different x, beside a drawn
 * wristband and cans), and the audience as one star line. Right: the real Playground screen in a heavy marker frame
 * running off the edge, with KID_B seen from behind at the right edge, his finger under line 4 of the code, clear of
 * the OUTPUT lines. */
const path = require('path');
const L = require('../lib.js');
const D = require('../draw.js');
const { C, F } = L;

const CODE = path.join(__dirname, '..', 'media', 'shot-code.png');   // 1220 x 678
const SCR = { x: 1004, y: 300, w: 952, h: 529 };                       // the picture; the frame sits 22px outside it

const items = [
  { art: D.clockArt(83), x: -96, y: -86, w: 236, h: 236, name: 'Wall clock at 2:55, cut off by the corner' },

  { text: [{ text: 'EVENT ', color: C.navy }, { text: 'OVERVIEW', color: C.blue }], x: 40, y: 6, w: 1880, h: 196, size: 164, font: F.title, align: 'center', name: 'Title' },
  { text: 'AFTER-SCHOOL WORKSHOPS WITH A FOOD DRIVE', x: 200, y: 194, w: 1560, h: 66, size: 50, font: F.head, color: C.coral, align: 'center', name: 'Type of event' },

  // purpose, as one sentence
  { text: [{ text: 'Purpose: ', color: C.blueDark }, { text: 'teach beginner coding and online safety.' }], x: 70, y: 292, w: 840, h: 130, size: 50, bold: true, color: C.navy, lineH: 1.02, name: 'Purpose' },

  // the goals, loud
  { text: '[60]', x: 62, y: 410, w: 400, h: 196, size: 172, font: F.title, color: C.navy, name: 'Goal: wristbands' },
  { art: D.wristbandArt(405), x: 446, y: 470, w: 200, h: 118, name: 'Wristband' },
  { text: 'wristbands', x: 656, y: 510, w: 300, h: 60, size: 44, bold: true, color: C.navy, name: 'Goal: wristbands, word' },
  { art: D.cansArt(318), x: 150, y: 618, w: 142, h: 168, name: 'Cans of food' },
  { text: '[180]', x: 298, y: 596, w: 470, h: 196, size: 172, font: F.title, color: C.blue, name: 'Goal: cans' },
  { text: [{ text: 'cans', breakLine: true }, { text: 'of food' }], x: 768, y: 650, w: 210, h: 110, lineH: 1.0, size: 44, bold: true, color: C.navy, name: 'Goal: cans, word' },
  { text: 'our goals', x: 690, y: 380, w: 240, h: 56, size: 42, font: F.head, color: C.coral, name: 'Note' },
  { art: D.arrowArt(150, 120, [[120, 20], [70, 34], [34, 62], [18, 100]], { color: D.CORAL, seed: 633, head: 24, sw: 7 }), x: 560, y: 384, w: 150, h: 120, name: 'Arrow to the goals' },

  // target audience, one line, with room above it
  { art: D.starArt(D.YEL, 721), x: 150, y: 846, w: 50, h: 50, name: 'Star' },
  { text: 'For Sprague Middle School students', x: 214, y: 838, w: 820, h: 60, size: 46, bold: true, color: C.navy, name: 'Target audience' },

  // the real screen
  { img: CODE, ...SCR, name: 'Our Playground (real screenshot)', alt: 'The SparkWrist Playground: a short Python program and its output' },
  { art: D.frameArt(SCR.w + 44, SCR.h + 44, { t: 30, color: D.YEL, seed: 262 }), x: SCR.x - 22, y: SCR.y - 22, w: SCR.w + 44, h: SCR.h + 44, name: 'Screen frame' },
  { art: D.kidBack({ seed: 503 }), x: 1517, y: 522, w: 530, h: 583, name: 'Student B from behind, pointing at the code' },

  { art: D.desk(), x: D.DESK.x, y: D.DESK.y, w: D.DESK.w, h: D.DESK.h, name: 'Desk (ground)' },
  { rect: true, x: 0, y: 1047, w: 206, h: 40, fill: C.sky, name: 'Floor' },
  { art: D.booksArt(), x: 1262, y: 870, w: 250, h: 119, name: 'Books' },
  { art: D.mugArt({ color: D.YEL }), x: 1092, y: 814, w: 124, h: 169, name: 'Mug of pencils' }
];

module.exports = {
  bg: C.sky,
  items,
  notes: {
    title: 'Event overview',
    seconds: 35,
    covers: 'Purpose, goals, target audience, type of event',
    say: 'Our purpose is to teach beginner coding and online safety. Bridgeland High School students teach Sprague Middle School students, who are our target audience. The type of event is a series of after-school workshops with a food drive: Thursdays at 2:55 PM in Room 2008, 55 minutes each. Our goals were [60] wristbands and [180] cans of food. This is a real screen from our Playground, where students write their first Python.'
  }
};
