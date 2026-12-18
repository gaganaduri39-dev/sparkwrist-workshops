/* Slide 1: COVER. Day sky. Giant logo + WORKSHOPS filling the top left, the team under it, and the three middle
 * schoolers at the desk as the hero. KID_A has turned her laptop round to show us real code from our Playground. */
const path = require('path');
const L = require('../lib.js');
const D = require('../draw.js');
const { C, F } = L;

const CODE = path.join(__dirname, '..', 'media', 'shot-code.png');   // real Playground screen, cropped (1220 x 678)

// the laptop facing us, and the screenshot sitting in its screen hole
const LAP = { x: 812, y: 698, w: 440, h: 299 };
const S = D.LAPTOP_SCREEN;

// a school backpack slumped on the floor (180 x 200)
function backpackArt(seed) {
  let b = '';
  b += D.mk('path', ['M 58 52 C 54 18 120 14 122 50'], { sw: 9, r: 1, seed: seed + 1 });                                   // the handle loop
  b += D.mk('path', ['M 28 70 C 30 40 150 36 156 70 L 168 186 C 120 200 50 200 16 188 Z'], { fill: D.BLUED, fs: 'zigzag', fw: 12, gap: 15, ang: 64, off: [6, 3], sw: 8, r: 1.3, seed });
  b += D.mk('path', ['M 42 120 C 70 110 120 110 146 122 L 150 176 C 110 186 70 186 38 178 Z'], { fill: D.YEL, fs: 'solid', sw: 7, r: 1.2, seed: seed + 2 });
  b += D.line([[46, 132], [96, 126], [144, 134]], { sw: 5, r: 1, seed: seed + 3, single: true });                         // the pocket zip
  b += D.mk('circle', [100, 82, 16], { fill: D.CORAL, fs: 'solid', sw: 4, r: 0.8, seed: seed + 4 });
  return D.svg(180, 200, b);
}

const items = [
  // scenery: a window on the wall behind the end of WORKSHOPS, cut off by the top and right edges
  { art: D.windowArt({ sun: [150, 150], cloud: [372, 300], seed: 61 }), x: 1532, y: -128, w: 560, h: 506, name: 'Classroom window' },

  { html: L.logoHtml(196, '#' + C.navy), x: 40, y: 18, w: 1440, h: 226, align: 'flex-start', name: 'SparkWrist logo', alt: 'SPARKWRIST' },
  { text: 'WORKSHOPS', x: 44, y: 196, w: 1560, h: 250, size: 200, font: F.title, color: C.blue, name: 'Title' },

  { text: [{ text: 'Gagan Aduri', breakLine: true }, { text: 'Krishay Kondapalli', breakLine: true }, { text: 'Woody Liu' }],
    x: 58, y: 462, w: 640, h: 236, size: 64, bold: true, color: C.navy, lineH: 1.04, name: 'Team names' },
  { text: 'From Bridgeland High School', x: 58, y: 700, w: 780, h: 64, size: 46, font: F.head, color: C.blueDark, name: 'School line' },

  // the three middle schoolers: B squints at his screen, C leans in and talks to him, A shows us her code
  { art: D.kidFront(D.KID_B), x: 1196, y: 404, w: 590, h: 590, name: 'Student B (cap, concentrating)' },
  { art: D.kidFront(D.KID_C), x: 1572, y: 366, w: 650, h: 650, name: 'Student C (talking to B)' },
  { art: D.kidFront(D.KID_A), x: 766, y: 302, w: 680, h: 680, name: 'Student A (wristband up)' },

  { art: D.desk(), x: D.DESK.x, y: D.DESK.y, w: D.DESK.w, h: D.DESK.h, name: 'Desk (ground)' },

  { art: D.laptopBack({ color: D.BLUE, spark: true, seed: 201, ang: 62 }), x: 1306, y: 772, w: 320, h: 221, name: 'Laptop B' },
  { art: D.laptopBack({ color: D.YEL, fs: 'zigzag', seed: 227, ang: -24 }), x: 1640, y: 748, w: 350, h: 241, name: 'Laptop C' },
  { img: CODE, x: LAP.x + LAP.w * S.x, y: LAP.y + LAP.h * S.y, w: LAP.w * S.w, h: LAP.h * S.h, name: 'Our Playground (real screenshot)', alt: 'The SparkWrist Playground: a short Python program and its output' },
  { art: D.laptopFront({ seed: 241, color: D.BLUED }), ...LAP, name: 'Laptop A, turned to face us' },

  { art: D.cansArt(301), x: 300, y: 770, w: 192, h: 227, name: 'Three cans of food' },
  { art: D.wristbandArt(401), x: 446, y: 906, w: 190, h: 112, name: 'Wristband' },
  { art: D.pencilArt(), x: 652, y: 958, w: 150, h: 29, name: 'Pencil' },

  // the floor past the end of the desk: a backpack dropped there (covers the desk drawing's floor shading)
  { rect: true, x: 0, y: 1047, w: 206, h: 40, fill: C.sky, name: 'Floor' },
  { art: backpackArt(1051), x: 8, y: 874, w: 186, h: 206, name: 'Backpack on the floor' }
];

module.exports = {
  bg: C.sky,
  items,
  notes: {
    title: 'Cover',
    seconds: 15,
    covers: 'Introduction: event name, team, school',
    say: 'Hi, we are Gagan Aduri, Krishay Kondapalli and Woody Liu from Bridgeland High School. This is SparkWrist Workshops: after-school coding and online safety workshops where the ticket in is three cans of food.'
  }
};
