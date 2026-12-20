/* Slide 5: BUDGET (day). The approved cover's look: flat sky, title centred at the top in the WORKSHOPS type, coral line
 * under it, the sun cut off by the top edge with a cloud across it, the site's pill clouds in the top-left corner, and
 * the site's Sparky-and-key card cut off by the bottom-right corner.
 * Built in two bands so it does not echo slide 6 (picture left, list right): first a row of three star facts straight
 * under the title (expenses, in-kind, revenue); then the money, centred under them: the $70 budget as a pale column with
 * what we spent standing in front of it, so the pale strip on top (the coral bracket) is what was left, and the $60
 * donated column beside it, with a note and arrow saying it covered more than we spent. Both rise straight out of the
 * bottom edge. The charts are native and editable; each column is its own chart so each gets its own label. */
const L = require('../lib.js');
const K = require('../siteart.js');
const { C, F } = L;
const { flat } = require('../flat.js');

// one native column chart, drawn straight on the sky (no frame, grid, axis, legend). Every column shares MAX, and every
// chart box runs from Y0 to the bottom edge, so the columns rise out of the slide's bottom edge and their heights compare.
// The label sits INSIDE the bar end: an outside label makes LibreOffice shrink that chart's plot area. The box is much
// wider than the bar (the rest is see-through) because LibreOffice wraps a data label to a share of the chart's width.
const MAX = 80, Y0 = 470, H = 1080 - Y0, GAP = 180;
// a chart number format ('"$"0" spent"', '0" flyers"', '0') applied to a value, as plain text
const fmtNum = (code, v) => code.split('"').map((t, i) => (i % 2 ? t : t.replace('0', String(v)))).join('');
// one column: a plain rectangle rising out of the bottom edge, with its label as a text box inside the top end.
// (Plain shapes, not a chart object, so the slide imports into Canva and PowerPoint without breaking.)
function column({ name, value, color, label, labelColor = C.navy, cx, barW }) {
  const y = top(value), x = Math.round(cx - barW / 2);
  const out = [{ rect: true, x, y, w: Math.round(barW), h: 1080 - y, fill: color, name: `${name} column: $${value}` }];
  if (label != null) out.push({ text: fmtNum(label, value), x, y: y + 14, w: Math.round(barW), h: 40, size: 28, font: F.head, color: labelColor, align: 'center', name: `${name} label` });
  return out;
}
const top = (v) => Math.round(Y0 + H * (1 - v / MAX));   // where a value's bar top lands on the slide
const OUT = { cx: 724, barW: 380 };                        // money out: budget, with spent in front of it
const DON = { cx: 1110, barW: 260 };                       // money in: donations, beside it
const BX = OUT.cx - OUT.barW / 2;                          // left edge of the money-out column
const DR = DON.cx + DON.barW / 2;                          // right edge of the donated column
const T70 = top(70), T52 = top(52), T60 = top(60);
const ROW = 288;                                           // the row of facts under the title

const fact = (x, y) => K.star({ x, y: y + 8, d: 38 });

const items = [
  // scenery: the site's pill clouds top-left; the sun cut off by the top edge, right of the title, a cloud across it
  K.pills({ x: 60, y: 70, w: 170, n: 3 }),
  K.sun({ x: 1390, y: -214, d: 340 }),
  K.cloud({ x: 1500, y: 58, w: 230 }),

  // title, centred, and the line under it
  { text: 'BUDGET', x: 160, y: 34, w: 1600, h: 150, size: 120, font: F.title, color: C.navy, align: 'center', name: 'Title' },
  { text: '$18 UNDER BUDGET', x: 460, y: 178, w: 1000, h: 56, size: 42, font: F.head, color: C.coral, align: 'center', name: 'Under budget line' },

  // expenses, in-kind, revenue: one row of star facts across the slide
  fact(170, ROW),
  { text: [{ text: 'Expenses: ', color: C.blueDark }, { text: '$52', font: F.head }], x: 226, y: ROW, w: 380, h: 48, size: 36, bold: true, color: C.navy, name: 'Expenses' },
  fact(650, ROW),
  { text: [{ text: 'In-kind: ', color: C.blueDark }, { text: 'Room 2008 at', breakLine: true, color: C.navy }, { text: 'Bridgeland High School', color: C.navy }], x: 706, y: ROW, w: 500, h: 90, size: 36, bold: true, lineH: 1.08, name: 'In-kind support' },
  fact(1270, ROW),
  { text: [{ text: 'Revenue: $0', breakLine: true, color: C.navy }, { text: 'Wristbands are earned with', breakLine: true, color: C.blueDark, size: 32 }, { text: 'cans, not sold.', color: C.blueDark, size: 32 }],
    x: 1326, y: ROW, w: 520, h: 130, size: 36, bold: true, lineH: 1.08, name: 'Revenue' },

  // Budget graph: one picture, so it cannot come apart in Canva or PowerPoint
  flat('Budget graph', [
  // money out: what we spent, standing in front of what we had
  { text: '$70 budget', x: BX - 40, y: T70 - 58, w: OUT.barW + 80, h: 50, size: 36, font: F.head, color: C.navy, align: 'center', name: 'Budget label' },
  ...column({ name: 'Budget', value: 70, color: C.skyMid, label: null, ...OUT }),   // its label is the text above it
  ...column({ name: 'Spent', value: 52, color: C.coral, label: '"$"0" spent"', ...OUT }),
  K.bracket({ x: BX - 18, y: T70, len: T52 - T70, point: 'left', depth: 34, color: C.coral, sw: 7, name: 'Bracket on the $18 left over' }),
  { text: [{ text: '$18', breakLine: true, size: 120, font: F.title }, { text: 'left', size: 36, font: F.head }], x: 150, y: T70 - 22, w: BX - 108 - 150, h: 200, color: C.coral, align: 'right', lineH: 0.92, name: 'Left over' },

  // money in: donations, beside what we spent
  ...column({ name: 'Donations', value: 60, color: C.navy, label: '"$"0" donated"', labelColor: C.white, ...DON }),
  { text: [{ text: 'covered more', breakLine: true }, { text: 'than we spent,', breakLine: true }, { text: '$8 to spare' }], x: DR + 92, y: T60 + 10, w: 330, h: 140, size: 34, font: F.head, color: C.coral, lineH: 1.02, name: 'Note' },
  K.arrow([[DR + 80, T60 + 40], [DR + 44, T60 + 22], [DR + 14, T60 + 2]], { color: C.coral, sw: 7, head: 24, name: 'Arrow from the note to the donated column' })
  ], 'Budget graph: a $70 budget, of which $52 was spent, leaving $18. $60 was donated, which covered more than we spent, with $8 to spare.'),

  // the site's art: Sparky and the key card, cut off by the bottom-right corner
  K.artItem('food-00', { x: 1580, y: 808, h: 300, name: 'Sparky with the key card (site art)' }, { trim: 1 })
];

module.exports = {
  bg: C.sky,
  items,
  notes: {
    title: 'Budget',
    seconds: 40,
    covers: 'Full income and expenses, donations, in-kind support, revenue',
    say: 'Our budget was $70 and we spent $52, so we finished $18 under budget. On the income side, we received $60 in donations, which covered everything we spent with $8 to spare, and Room 2008 at Bridgeland High School was in-kind support. Our revenue was $0, because wristbands are earned with cans of food, never sold.'
  }
};
