/* Slide 8: LEGAL AND RISK MANAGEMENT (sunset). The approved cover's look on the flat coral sunset sky: the title
 * centred at the top in the WORKSHOPS type with a navy line under it (white on coral is too faint), the sun setting
 * into the bottom-left corner (no outline; slide 6's sun is now cut by the top-left corner and slide 7's by the
 * top-right corner, so this is the deck's only low sun), the site's pill clouds in white by the top edge, right of
 * the title.
 * Left, read first (as the notes go): the paperwork, as check lines: contracts, insurance, permits.
 * Right, the loud line: our safety plan, "No one waits outside.", with how pick-up works under it, and below it the
 * site's own safety art: Sparky with the shield (cut off by the bottom edge) and the lock card (cut off by the right
 * edge). No clipboard drawing, no screenshot. */
const L = require('../lib.js');
const K = require('../siteart.js');
const { C, F } = L;

const LX = 140;   // the check lines
const RX = 960;   // the safety plan

// one check line: a white check, the label in the heavy type, the rest in bold body type
const line = (y, label, rest, name) => [
  K.check({ x: LX, y: y + 6, d: 40, color: C.white, name: 'Check' }),
  { text: [{ text: label, font: F.head }, ...rest], x: LX + 62, y, w: 700, h: 46 * (rest.filter((r) => r.breakLine).length + 1), size: 34, bold: true, color: C.navy, lineH: 1.1, name }
];

const items = [
  // scenery: the sun setting into the bottom-left corner; the site's pill clouds by the top edge, right of the title
  K.sun({ x: -250, y: 806, d: 620, outline: false, name: 'Low sun, cut off by the bottom-left corner' }),
  K.pills({ x: 1530, y: 84, w: 176, n: 2, fill: C.white, name: 'Clouds' }),

  // title, centred, and the line under it
  { text: 'LEGAL & RISK', x: 160, y: 34, w: 1600, h: 150, size: 120, font: F.title, color: C.navy, align: 'center', name: 'Title' },
  { text: 'MANAGEMENT', x: 560, y: 178, w: 800, h: 56, size: 42, font: F.head, color: C.navy, align: 'center', name: 'Title, last word' },

  // the paperwork
  ...line(326, 'Contracts: ', [{ text: 'signed parent permission', breakLine: true }, { text: 'for every student (Google Form)' }], 'Contracts'),
  ...line(496, 'Insurance: ', [{ text: 'held at school,', breakLine: true }, { text: 'two teachers supervising' }], 'Insurance'),
  ...line(666, 'Permits: ', [{ text: 'Room 2008,', breakLine: true }, { text: 'Mondays and Tuesdays after school' }], 'Permits'),

  // the safety plan, the loud line
  { text: [{ text: 'No one waits', breakLine: true }, { text: 'outside.' }], x: RX, y: 300, w: 900, h: 270, size: 128, font: F.title, color: C.navy, lineH: 0.92, name: 'Safety plan, the loud line' },
  { text: [{ text: 'A teacher walks every student', breakLine: true }, { text: 'to the parent\u2019s car.' }], x: RX + 6, y: 590, w: 760, h: 96, size: 36, bold: true, color: C.navy, lineH: 1.1, name: 'Safety plan' },

  // the site's safety art: Sparky with the shield, cut off by the bottom edge; the lock card, cut off by the right edge
  K.artItem('parents-00', { x: 1036, bottom: 1172, h: 384, name: 'Sparky with the shield card (site art)' }, { trim: 1 }),
  K.artItem('parents-01', { x: 1680, y: 574, h: 236, name: 'Lock card with a check flag (site art)' }, { trim: 1 })
];

module.exports = {
  bg: C.coral,
  items,
  notes: {
    title: 'Legal and risk management',
    seconds: 35,
    covers: 'Contracts, insurance, permits, safety plan',
    say: 'Contracts: every parent signed a permission form, which we collected with a Google Form. Insurance: the workshops are held at school, with two teachers supervising every session. Permits: we use Room 2008 at Bridgeland High School, after school on Mondays and Tuesdays. Our safety plan comes down to one rule: no one waits outside. Students wait inside, and at pick-up a teacher walks every student out to the parent\u2019s car.'
  }
};
