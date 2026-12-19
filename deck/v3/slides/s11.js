/* Slide 11: RESULTS (night). The approved cover's look: a flat sky, the title centred at the top in the WORKSHOPS type,
 * a yellow line under it, crisp scenery (moon and twinkles in the top-right corner, the site's pill clouds on the
 * lower right edge) and the site's art cut off by the left edge.
 * The hero is the attendance at the four workshops: a native, editable line chart climbing across the slide toward
 * the moon, every point labelled. The other results sit by hand in the space the line leaves: the parents' 4.8 above
 * the low end of the line, the 192 cans beside the site's food box going to a house (the cans going to MESA Outreach)
 * at the bottom, and the $18 under the high end of the line. */
const L = require('../lib.js');
const K = require('../siteart.js');
const { C, F } = L;

const INK = '#BFD6FF';   // the art's navy outlines vanish on the night sky: light blue instead

// the attendance chart: one native line, value labels from the chart itself, no axes, grid or legend.
// The scale starts at 6 (not 0), so the speaker says "grew every week", never "doubled".
const CH = { x: 150, y: 300, w: 1640, h: 560 };
const MIN = 6, MAX = 26;
const VALUES = [14, 18, 21, 24];
// where a point lands on the slide (a line chart puts each category in the middle of its slot). The value labels on
// top make the renderer inset the plot from the top of the box: PLOT is measured on the render.
const PLOT = { top: 329, h: 532 };
const pt = (i) => [Math.round(CH.x + CH.w * (2 * i + 1) / 8), Math.round(PLOT.top + PLOT.h * (1 - (VALUES[i] - MIN) / (MAX - MIN)))];
const P = [0, 1, 2, 3].map(pt);

const attendance = {
  chart: 'line', name: 'Chart: attendance', alt: 'Attendance: 14 students at Workshop 1, 18 at Workshop 2, 21 at Workshop 3, 24 at Workshop 4',
  ...CH,
  data: [{ name: 'Students', labels: ['Workshop 1', 'Workshop 2', 'Workshop 3', 'Workshop 4'], values: VALUES }],
  opts: {
    chartColors: [C.yellow], lineSize: 8, lineDataSymbol: 'circle', lineDataSymbolSize: 26,
    lineDataSymbolLineColor: C.white, lineDataSymbolLineSize: 3,
    valAxisMinVal: MIN, valAxisMaxVal: MAX, valAxisHidden: true, catAxisHidden: true, valAxisLineShow: false, catAxisLineShow: false,
    valGridLine: { style: 'none' }, catGridLine: { style: 'none' }, showLegend: false, showTitle: false,
    showValue: true, dataLabelPosition: 't', dataLabelFormatCode: '0', dataLabelColor: C.white,
    dataLabelFontFace: F.title, dataLabelFontSize: 22, shadow: { type: 'none' }, layout: { x: 0, y: 0, w: 1, h: 1 }
  }
};
// each label sits under its point, a little to the right, where the line never runs
const wsLabel = (i) => ({ text: `Workshop ${i + 1}`, x: P[i][0] - 22, y: P[i][1] + 42, w: 260, h: 44, size: 30, font: F.head, color: C.skyMid, name: `Workshop ${i + 1} label` });

const items = [
  // scenery: the moon cut off by the top-right corner with twinkles round it; the site's pill clouds on the lower right edge
  K.moon({ x: 1668, y: -128, d: 320, phase: 0.5, name: 'Moon, cut off by the corner' }),
  K.twinkle({ x: 1560, y: 56, d: 40 }),
  K.twinkle({ x: 1870, y: 236, d: 28, fill: C.white }),
  K.twinkle({ x: 1474, y: 176, d: 24, fill: C.skyMid }),
  K.pills({ x: 1752, y: 880, w: 190, n: 3, fill: C.blueDark, name: 'Clouds' }),

  // title, centred, and the yellow line under it
  { text: 'RESULTS', x: 160, y: 34, w: 1600, h: 150, size: 120, font: F.title, color: C.white, align: 'center', name: 'Title' },
  { text: 'MORE STUDENTS AT EVERY WORKSHOP', x: 360, y: 178, w: 1200, h: 56, size: 42, font: F.head, color: C.yellow, align: 'center', name: 'Accent line' },

  // the hero: attendance climbing toward the moon
  attendance,
  ...[0, 1, 2, 3].map(wsLabel),

  // the parents' score, above the low end of the line
  { text: '4.8', x: 150, y: 270, w: 300, h: 170, size: 150, font: F.title, color: C.yellow, name: 'Satisfaction score' },
  { text: [{ text: 'out of 5,', font: F.head, size: 40, breakLine: true }, { text: 'from 22 parent surveys' }], x: 452, y: 318, w: 440, h: 100, size: 32, bold: true, color: C.white, lineH: 1.08, name: 'Satisfaction, words' },

  // the cans, beside the site's food box going to a house, the box just cut off by the left edge
  K.artItem('v1-04', { x: -30, y: 850, h: 186, name: 'A box of food going to a house (site art)' }, { trim: 1, ink: INK, outline: 6 }),
  { text: [{ text: '192', font: F.title, size: 150 }, { text: ' cans', font: F.head, size: 44, breakLine: true }, { text: 'for MESA Outreach (goal: 180)', color: C.white, size: 32, bold: true }],
    x: 530, y: 790, w: 620, h: 240, color: C.yellow, lineH: 0.98, name: 'Cans collected' },

  // the budget, under the high end of the line
  { text: [{ text: '$18', font: F.title, size: 130, color: C.yellow }, { text: '  under budget', font: F.head, size: 40, color: C.white }],
    x: 1153, y: 690, w: 660, h: 160, lineH: 1.0, name: 'Under budget' }
];

module.exports = {
  bg: C.navy,
  items,
  notes: {
    title: 'Results',
    seconds: 35,
    covers: 'Attendance, satisfaction, budget result, cans collected',
    say: 'Attendance grew at every workshop: 14 students at Workshop 1, then 18, 21, and 24 at Workshop 4. Parents rated us 4.8 out of 5 across 22 surveys. We collected 192 cans of food for MESA Outreach, past our goal of 180, and we finished $18 under budget.'
  }
};
