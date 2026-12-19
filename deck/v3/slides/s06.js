/* Slide 6: LOGISTICS (sunset). The approved cover's look on the sunset sky: flat coral, navy text, title centred at the
 * top in the WORKSHOPS type with the venue under it, a big sun with no outline cut off by the top-left corner, the
 * site's white pill clouds on the right edge.
 * The picture is Room 2008 itself: the site's room plan (screen, 6 pods of 4, door), big, cut off by the left edge,
 * with real-text labels beside it: a bracket on the pods, an arrow to the teacher at the front, the door under the
 * door. Staffing on the right, then the vendor beside the site's wristband. */
const L = require('../lib.js');
const K = require('../siteart.js');
const { C, F } = L;

// the room plan: v1-09 without its drawn word "Door" (the slide labels the door in real text)
const noDoorWord = (s) => s.replace(/<text[^>]*>Door<\/text>/, '');
const ROOM = { x: -60, y: 352, w: 940 };
const k = ROOM.w / 880;
const rx = (u) => Math.round(ROOM.x + u * k), ry = (u) => Math.round(ROOM.y + u * k);

const RX = 1262;   // the staffing column

const items = [
  // scenery: the big sun cut off by the top-left corner (no outline at sunset), white pill clouds on the right edge
  K.sun({ x: -250, y: -290, d: 600, outline: false }),
  K.pills({ x: 1776, y: 96, w: 190, n: 3, fill: C.white }),

  // title and the venue under it
  { text: 'LOGISTICS', x: 160, y: 34, w: 1600, h: 150, size: 120, font: F.title, color: C.navy, align: 'center', name: 'Title' },
  { text: 'ROOM 2008, BRIDGELAND HIGH SCHOOL', x: 360, y: 178, w: 1200, h: 56, size: 42, font: F.head, color: C.navy, align: 'center', name: 'Venue' },

  // the room, cut off by the left edge
  K.artItem('v1-09', { x: ROOM.x, y: ROOM.y, w: ROOM.w, name: 'Room 2008 layout: screen, 6 pods of 4, door (site art)' }, { edit: noDoorWord }),
  K.bracket({ x: rx(880) + 18, y: ry(138), len: ry(486) - ry(138), point: 'right', depth: 34, color: C.navy, sw: 7, name: 'Bracket on the pods' }),
  { text: '6 pods of 4', x: rx(880) + 66, y: Math.round((ry(138) + ry(486)) / 2) - 26, w: 260, h: 52, size: 36, font: F.head, color: C.navy, name: 'Room: pods' },
  { text: 'teachers', x: rx(700), y: 280, w: 200, h: 46, size: 34, font: F.head, color: C.navy, name: 'Room: teachers' },
  K.arrow([[rx(700) - 10, 308], [rx(672), 320], [rx(662) + 4, ry(40) - 32]], { color: C.navy, sw: 7, head: 22, name: 'Arrow to the teacher at the front' }),
  { text: 'door', x: rx(84), y: ry(578) + 8, w: 140, h: 46, size: 34, font: F.head, color: C.navy, name: 'Room: door' },

  // staffing
  { text: 'Every session:', x: RX, y: 312, w: 600, h: 50, size: 36, font: F.head, color: C.navy, name: 'Staffing' },
  K.star({ x: RX, y: 384, d: 40 }),
  { text: [{ text: 'Mr. Rayvan Watson', font: F.head, size: 40, breakLine: true }, { text: 'computer science teacher' }], x: RX + 58, y: 374, w: 560, h: 100, size: 32, bold: true, color: C.navy, lineH: 1.08, name: 'Staffing: Mr. Rayvan Watson' },
  K.star({ x: RX, y: 506, d: 40 }),
  { text: [{ text: 'Mr. Thomas Mosley', font: F.head, size: 40, breakLine: true }, { text: 'FBLA adviser' }], x: RX + 58, y: 496, w: 560, h: 100, size: 32, bold: true, color: C.navy, lineH: 1.08, name: 'Staffing: Mr. Thomas Mosley' },

  // the vendor, beside the site's wristband
  { text: [{ text: 'Vendor: ', font: F.head, size: 36, breakLine: true }, { text: 'a custom wristband maker' }], x: RX, y: 736, w: 560, h: 100, size: 34, bold: true, color: C.navy, lineH: 1.12, name: 'Vendor' },
  K.artItem('v1-05', { x: RX + 4, y: 862, h: 156, name: 'The SparkWrist wristband (site art)' }, { trim: 1, outline: 6 })
];

module.exports = {
  bg: C.coral,
  items,
  notes: {
    title: 'Logistics',
    seconds: 35,
    covers: 'Venue, vendors, staffing, layout diagram',
    say: 'Our venue is Room 2008 at Bridgeland High School, after school on Mondays and Tuesdays, from 3:10 to 4:05 PM. Here is our layout drawing of the room: 6 pods of 4 students. Our vendor is a custom wristband maker, for the wristbands. For staffing, Mr. Rayvan Watson, our computer science teacher, and Mr. Thomas Mosley, our FBLA adviser, supervise every session.'
  }
};
