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
const { flat } = require('../flat.js');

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

// the attendance line: the line and dots as one crisp picture, the numbers as editable text boxes above each dot
// (not a chart object, so it imports into Canva and PowerPoint without breaking)
const LINE = (() => {
  const pts = P.map(([x, y]) => [x - CH.x, y - CH.y]);
  const path = pts.map(([x, y], k) => (k ? 'L' : 'M') + x + ' ' + y).join(' ');
  const dots = pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="#${C.yellow}" stroke="#FFFFFF" stroke-width="5"/>`).join('');
  return { art: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CH.w} ${CH.h}"><path d="${path}" fill="none" stroke="#${C.yellow}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>${dots}</svg>`,
    ...CH, name: 'Attendance line', alt: 'Attendance: 14 students at Workshop 1, 18 at Workshop 2, 21 at Workshop 3, 24 at Workshop 4' };
})();
const attendance = [LINE, ...P.map(([x, y], k) => ({ text: String(VALUES[k]), x: x - 80, y: y - 78, w: 160, h: 56, size: 44, font: F.title, color: C.white, align: 'center', name: `Workshop ${k + 1} attendance` }))];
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

  // Attendance graph: one picture, so it cannot come apart in Canva or PowerPoint
  flat('Attendance graph', [
  // the hero: attendance climbing toward the moon
  ...attendance,
  ...[0, 1, 2, 3].map(wsLabel)
  ], 'Attendance graph: 14 students at Workshop 1, 18 at Workshop 2, 21 at Workshop 3 and 24 at Workshop 4.'),

  // the parents' score, above the low end of the line
  { text: '4.8', x: 150, y: 270, w: 300, h: 170, size: 150, font: F.title, color: C.yellow, name: 'Satisfaction score' },
  { text: [{ text: 'out of 5,', font: F.head, size: 40, breakLine: true }, { text: 'from 22 parent surveys' }], x: 452, y: 318, w: 440, h: 100, size: 32, bold: true, color: C.white, lineH: 1.08, name: 'Satisfaction, words' },

  // the cans, beside the site's food box going to a house, the box just cut off by the left edge
  K.artItem('v1-04', { x: -30, y: 850, h: 186, name: 'A box of food going to a house (site art)' }, { trim: 1, ink: INK, outline: 6 }),
  // each size in its own text box (Canva drops a size change inside one line)
  { text: '192', x: 530, y: 809, w: 290, h: 150, size: 150, font: F.title, color: C.yellow, valign: 'bottom', name: 'Cans collected: number' },
  { text: 'cans', x: 806, y: 876, w: 200, h: 60, size: 44, font: F.head, color: C.yellow, valign: 'bottom', name: 'Cans collected: word' },
  { text: 'for MESA Outreach (goal: 180)', x: 530, y: 962, w: 640, h: 46, size: 32, bold: true, color: C.white, name: 'Cans collected: line' },

  // the budget, under the high end of the line
  { text: '$18', x: 1153, y: 714, w: 260, h: 130, size: 130, font: F.title, color: C.yellow, valign: 'bottom', name: 'Under budget: number' },
  { text: 'under budget', x: 1408, y: 765, w: 420, h: 60, size: 40, font: F.head, color: C.white, valign: 'bottom', name: 'Under budget: words' }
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
