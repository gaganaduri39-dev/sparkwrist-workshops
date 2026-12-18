/* Slide 6: LOGISTICS. Sunset (coral sky, big low yellow sun on the LEFT, half hidden behind the whiteboard).
 * The title is centred across the top with the venue tucked under it. The hero is a classroom whiteboard on a stand,
 * spilling off the left edge, with Room 2008 drawn on it in marker: [6] pods of [4], the teachers' desk, the door and
 * the walk out. Staffing is the big type on the right; the vendor is a note with an arrow to the wristband on the desk.
 * (Pick-up and the safety plan are told on slide 8, not here.) */
const L = require('../lib.js');
const D = require('../draw.js');
const { C, F } = L;

const on = (x, h, lift = 6) => D.deskTopAt(x).front - lift - h;

const BOARD = { x: -64, y: 300, w: 840, h: 756 };   // the whiteboard art; its bottom (the legs) goes behind the desk

// the whiteboard with Room 2008 drawn on it (1000 x 900)
function boardArt() {
  const s = 6000;
  let b = '';
  // legs of the stand (behind the board), feet hidden behind the desk
  b += D.tube([[150, 760], [140, 900]], 20, D.BLUED, { seed: s + 1 });
  b += D.tube([[850, 760], [862, 900]], 20, D.BLUED, { seed: s + 2 });
  // the board: thick dark-blue frame, white face
  b += D.mk('polygon', [[[22, 30], [978, 18], [984, 760], [16, 772]]], { fill: D.BLUED, fs: 'solid', sw: 9, r: 1.2, seed: s + 3 });
  b += D.mk('polygon', [[[52, 58], [950, 48], [954, 730], [48, 740]]], { fill: D.WHITE, fs: 'solid', sw: 6, r: 1, seed: s + 4 });
  // the marker tray along the bottom with two markers lying in it
  b += D.mk('polygon', [[[60, 764], [940, 754], [944, 792], [58, 800]]], { fill: D.SKYM, fs: 'solid', sw: 7, r: 1.1, seed: s + 5 });
  b += D.mk('polygon', [[[620, 744], [760, 740], [762, 762], [622, 766]]], { fill: D.CORAL, fs: 'solid', sw: 5, r: 0.8, seed: s + 6 });
  b += D.mk('polygon', [[[780, 742], [884, 738], [886, 760], [782, 762]]], { fill: D.NAVY, fs: 'solid', sw: 5, r: 0.8, seed: s + 7 });

  // ROOM 2008 on the board, drawn in navy marker: straight walls, with a gap for the door at the bottom right
  const wall = (pts, seed) => D.mk('linearPath', [pts], { stroke: D.NAVY, sw: 8, r: 1.1, bow: 0.8, seed });
  b += wall([[690, 642], [112, 648], [118, 150], [902, 142], [898, 642], [846, 642]], s + 10);
  // the door, swung open into the room
  b += D.line([[846, 642], [838, 556]], { stroke: D.NAVY, sw: 7, r: 0.6, seed: s + 11, single: true });
  // the teachers' desk at the front of the room
  b += D.mk('polygon', [[[300, 176], [560, 172], [562, 222], [302, 226]]], { fill: D.YELD, fs: 'hachure', fw: 7, gap: 10, ang: 10, sw: 6, r: 1.1, under: D.WHITE, seed: s + 13 });
  // six pods of four, placed by hand: not a grid
  const pods = [[232, 336, 1], [478, 362, 0.92], [736, 322, 1.04], [212, 526, 0.96], [452, 552, 1.02], [690, 508, 0.92]];
  pods.forEach(([cx, cy, k], i) => {
    const ps = s + 20 + i * 10;
    [[-64, -42], [60, -48], [-62, 46], [64, 42]].forEach(([dx, dy], j) => {
      b += D.mk('circle', [cx + dx * k, cy + dy * k, 36 * k], { fill: (i + j) % 2 ? D.BLUE : D.CORAL, fs: (i + j) % 3 ? 'solid' : 'hachure', fw: 6, gap: 7, ang: 40 + j * 30, sw: 4, r: 1, under: D.WHITE, seed: ps + j, single: true });
    });
    b += D.mk('polygon', [[[cx - 52 * k, cy - 34 * k], [cx + 50 * k, cy - 37 * k], [cx + 53 * k, cy + 33 * k], [cx - 50 * k, cy + 36 * k]]], { fill: D.YEL, fs: i % 2 ? 'zigzag' : 'hachure', fw: 7, gap: 9, ang: -30 + i * 17, sw: 6, r: 1.2, under: D.WHITE, off: [3, 2], seed: ps + 5 });
  });
  // the pick-up walk: from the pods, out of the door
  b += D.line([[520, 600], [620, 606], [720, 596], [768, 640], [772, 716]], { stroke: D.CORAL, sw: 7, r: 0.8, seed: s + 90, single: true });
  b += D.line([[772, 716], [748, 690]], { stroke: D.CORAL, sw: 7, r: 0.6, seed: s + 91, single: true }) + D.line([[772, 716], [796, 688]], { stroke: D.CORAL, sw: 7, r: 0.6, seed: s + 92, single: true });
  return D.svg(1000, 900, b);
}

const B = (x, y) => ({ x: BOARD.x + x * BOARD.w / 1000, y: BOARD.y + y * BOARD.h / 900 });   // board px -> slide px

const items = D.withTheme('sunset', () => [
  // the low sun, half hidden behind the board on the left
  { art: D.svg(760, 760, D.mk('circle', [380, 380, 680], { fill: D.YEL, fs: 'solid', fr: 2.2, stroke: null, seed: 6090 }) + D.mk('circle', [380, 380, 680], { fill: D.YEL, fs: 'zigzag', fw: 14, gap: 16, ang: 6, fr: 2.6, stroke: null, off: [8, -6], seed: 6089 })), x: 420, y: 590, w: 760, h: 760, name: 'Low sun' },
  { art: D.cloudArt({ seed: 6091, fill: D.WHITE }), x: 1590, y: -50, w: 420, h: 198, name: 'Cloud, cut off by the corner' },

  // the title, centred at the top
  { text: 'LOGISTICS', x: 0, y: -10, w: 1920, h: 230, size: 196, font: F.title, color: C.navy, align: 'center', name: 'Title' },
  { text: 'ROOM 2008, BRIDGELAND HIGH SCHOOL', x: 260, y: 208, w: 1400, h: 70, size: 50, font: F.head, color: C.navy, align: 'center', name: 'Venue' },

  { art: boardArt(), ...BOARD, name: 'Whiteboard: Room 2008 layout' },
  // words written on the board (real text)
  { text: '[6] pods of [4]', ...B(124, 64), w: 500, h: 70, size: 50, font: F.head, color: C.coral, name: 'Board: pods' },
  { text: 'teachers', ...B(330, 228), w: 200, h: 50, size: 38, font: F.head, color: C.navy, align: 'center', name: 'Board: teachers' },
  { text: 'door', ...B(806, 664), w: 130, h: 50, size: 38, font: F.head, color: C.navy, name: 'Board: door' },

  // staffing, big, on the right
  { text: [{ text: 'Every session:', color: C.navy, font: F.head, size: 50, breakLine: true }, { text: 'Mr. Rayvan Watson', breakLine: true }, { text: 'computer science teacher', size: 42, font: F.body, bold: true, breakLine: true },
    { text: 'Mr. Thomas Mosely', breakLine: true }, { text: 'FBLA adviser', size: 42, font: F.body, bold: true }],
    x: 960, y: 292, w: 920, h: 400, size: 70, font: F.title, color: C.navy, lineH: 1.02, align: 'right', name: 'Staffing' },

  // the vendor, as a note pointing at the wristband on the desk
  { text: [{ text: 'Vendor: ', font: F.head }, { text: '[wristband supplier]' }], x: 1230, y: 672, w: 660, h: 66, size: 46, bold: true, color: C.navy, align: 'right', name: 'Vendor' },

  { art: D.desk(), x: D.DESK.x, y: D.DESK.y, w: D.DESK.w, h: D.DESK.h, name: 'Desk (ground)' },
  { rect: true, x: 0, y: 1047, w: 206, h: 40, fill: C.coral, name: 'Floor' },
  { art: D.wristbandArt(6111), x: 1180, y: on(1300, 150, 2), w: 256, h: 150, name: 'Wristband' },
  { art: D.arrowArt(150, 150, [[132, 12], [96, 26], [62, 58], [42, 112]], { color: D.NAVY, seed: 6141, head: 24, sw: 7 }), x: 1300, y: 724, w: 150, h: 130, name: 'Arrow to the wristband' },
  { art: D.mugArt({ color: D.BLUE, seed: 6121 }), x: 1700, y: on(1770, 212), w: 155, h: 212, name: 'Mug of pencils' },
  { art: D.pencilArt({ seed: 6131 }), x: 1480, y: on(1580, 40, 2), w: 206, h: 40, name: 'Pencil' }
]);

module.exports = {
  bg: C.coral,
  items,
  notes: {
    title: 'Logistics',
    seconds: 35,
    covers: 'Venue, vendors, staffing, layout diagram',
    say: 'Our venue is Room 2008 at Bridgeland High School, after school on Thursdays at 2:55 PM. Here is the layout: [6] pods of [4] students, with the teachers\' desk at the front and one door out. Our vendor is [wristband supplier], for the wristbands. For staffing, Mr. Rayvan Watson, our computer science teacher, and Mr. Thomas Mosely, our FBLA adviser, supervise every session.'
  }
};
