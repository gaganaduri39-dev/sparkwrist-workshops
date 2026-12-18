/* Slide 11: RESULTS. Night (navy sky, white type, yellow highlights).
 * Hero: attendance as a real native line chart climbing across the top toward the moon (cut off by the top-right
 * corner), every point labelled Workshop 1 to 4. The satisfaction score hangs off the last point with a drawn arrow.
 * Bottom left: the box of cans on the desk with [192] cans over it and the budget result beside it.
 * The title sits low on the right, right-aligned just above the desk, with its yellow line under it. A pile of parent
 * surveys lies on the desk under the title. */
const L = require('../lib.js');
const D = require('../draw.js');
const { C, F } = L;

// the attendance chart: one native line, labels from the chart itself, no axes, grid or legend.
// The scale starts at 6 (not 0), so the speaker says "grew every week", never "doubled".
const CH = { x: 70, y: 120, w: 1280, h: 450 };
const MIN = 6, MAX = 26;
const VALUES = [14, 18, 21, 24];
// where a point lands on the slide (line charts put each category in the middle of its slot). The value labels on top
// make the renderer inset the plot: it runs from about y 179 to 567 here (measured on the render), not the full box.
const PLOT = { top: 179, h: 388 };
const pt = (i) => [Math.round(CH.x + CH.w * (2 * i + 1) / 8), Math.round(PLOT.top + PLOT.h * (1 - (VALUES[i] - MIN) / (MAX - MIN)))];

const attendance = {
  chart: 'line', name: 'Chart: attendance', alt: 'Attendance: Workshop 1 [14], Workshop 2 [18], Workshop 3 [21], Workshop 4 [24]',
  ...CH,
  data: [{ name: 'Students', labels: ['Workshop 1', 'Workshop 2', 'Workshop 3', 'Workshop 4'], values: VALUES }],
  opts: {
    chartColors: [C.yellow], lineSize: 7, lineDataSymbol: 'circle', lineDataSymbolSize: 22,
    lineDataSymbolLineColor: C.white, lineDataSymbolLineSize: 3,
    valAxisMinVal: MIN, valAxisMaxVal: MAX, valAxisHidden: true, catAxisHidden: true, valAxisLineShow: false, catAxisLineShow: false,
    valGridLine: { style: 'none' }, catGridLine: { style: 'none' }, showLegend: false, showTitle: false,
    showValue: true, dataLabelPosition: 't', dataLabelFormatCode: '"["0"]"', dataLabelColor: C.white,
    dataLabelFontFace: F.title, dataLabelFontSize: 30, shadow: { type: 'none' }, layout: { x: 0, y: 0, w: 1, h: 1 }
  }
};
const P = [0, 1, 2, 3].map(pt);
// each label sits below and to the right of its point, where the line never runs
const wsLabel = (i) => ({ text: `Workshop ${i + 1}`, x: P[i][0] - 34, y: P[i][1] + 30, w: 300, h: 56, size: 40, font: F.head, color: C.skyMid, name: `Workshop ${i + 1} label` });

// a pile of parent surveys lying on the desk (420 x 110): sheets not quite square on each other, star ratings on top
function surveyPile(seed) {
  let b = '';
  [[26, 70, 392, 62], [12, 52, 380, 46], [36, 34, 404, 28]].forEach(([x0, y0, x1, y1], i) => {
    b += D.mk('polygon', [[[x0, y0], [x1, y1], [x1 + 10, y1 + 26], [x0 - 8, y0 + 28]]], { fill: D.WHITE, fs: 'solid', sw: 6, r: 1.1, seed: seed + i * 3 });
  });
  b += D.mk('polygon', [[[56, 14], [396, 6], [410, 60], [66, 70]]], { fill: D.WHITE, fs: 'solid', sw: 6, r: 1.1, seed: seed + 20 });
  // five little stars scribbled on the top sheet, four coloured in
  for (let i = 0; i < 5; i++) {
    const cx = 120 + i * 50 + (i % 2) * 4, cy = 36 - i;
    const pts = []; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 8 : 18; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    b += D.mk('polygon', [pts], i < 4 ? { fill: D.YEL, fs: 'solid', stroke: D.NAVY, sw: 3, r: 0.6, seed: seed + 30 + i } : { stroke: D.NAVY, sw: 3, r: 0.6, seed: seed + 30 + i });
  }
  return D.svg(420, 110, b);
}

const items = D.withTheme('night', () => [
  { art: D.moonArt({ seed: 11001 }), x: 1650, y: -136, w: 320, h: 320, name: 'Moon, cut off by the corner' },
  { art: D.twinkleArt({ seed: 11002 }), x: 640, y: 40, w: 56, h: 56, name: 'Star' },
  { art: D.twinkleArt({ seed: 11003, color: D.WHITE }), x: 1430, y: 60, w: 34, h: 34, name: 'Star' },
  { art: D.twinkleArt({ seed: 11004 }), x: 80, y: 120, w: 44, h: 44, name: 'Star' },
  { art: D.twinkleArt({ seed: 11005, color: D.SKYM }), x: 770, y: 470, w: 30, h: 30, name: 'Star' },

  // the hero: attendance climbing toward the moon
  attendance,
  ...[0, 1, 2, 3].map(wsLabel),

  // the satisfaction score, hanging off the last point
  { art: D.arrowArt(290, 150, [[14, 26], [140, 8], [236, 40], [262, 120]], { color: D.YEL, sw: 7, head: 24, seed: 11050 }), x: P[3][0] + 20, y: P[3][1] - 22, w: 290, h: 150, name: 'Arrow from the last point to the score' },
  { text: '[4.8]', x: P[3][0] + 96, y: P[3][1] + 82, w: 520, h: 200, size: 186, font: F.title, color: C.yellow, name: 'Satisfaction score' },
  { text: [{ text: 'out of 5,', font: F.head, size: 54, breakLine: true }, { text: 'from [22] parent surveys' }], x: P[3][0] + 108, y: P[3][1] + 280, w: 560, h: 130, size: 42, bold: true, color: C.white, lineH: 1.04, name: 'Satisfaction, words' },

  // cans and budget, together
  { text: [{ text: '[192] cans', color: C.yellow, font: F.title, size: 100, breakLine: true }, { text: 'for MESA Outreach (goal: [180])', color: C.white }], x: 60, y: 540, w: 900, h: 190, size: 42, bold: true, lineH: 1.0, name: 'Cans collected' },
  { text: [{ text: '[$18]', color: C.yellow, font: F.title, size: 64, breakLine: true }, { text: 'under budget', color: C.white, font: F.head }], x: 560, y: 760, w: 360, h: 150, size: 42, lineH: 1.0, name: 'Under budget' },

  // the title, low on the right
  { text: 'RESULTS', x: 760, y: 600, w: 1136, h: 250, size: 214, font: F.title, color: C.white, align: 'right', name: 'Title' },
  { text: 'MORE STUDENTS AT EVERY WORKSHOP', x: 900, y: 838, w: 996, h: 64, size: 44, font: F.head, color: C.yellow, align: 'right', name: 'Accent line' },

  { art: D.desk(), x: D.DESK.x, y: D.DESK.y, w: D.DESK.w, h: D.DESK.h, name: 'Desk (ground)' },
  { rect: true, x: 0, y: 1033, w: 205, h: 50, fill: C.navy, name: 'Floor' },
  { art: D.canBoxArt(11010), x: 232, y: D.deskTopAt(380).front - 6 - 252, w: 300, h: 252, name: 'Box of collected cans' },
  { art: surveyPile(11030), x: 1360, y: D.deskTopAt(1560).front - 4 - 92, w: 368, h: 96, name: 'Pile of parent surveys' }
]);

module.exports = {
  bg: C.navy,
  items,
  notes: {
    title: 'Results',
    seconds: 35,
    covers: 'Attendance, satisfaction, budget result, cans collected',
    say: 'Attendance grew at every workshop: [14] students at Workshop 1, then [18], [21], and [24] at Workshop 4. Parents rated us [4.8] out of 5 across [22] surveys. We collected [192] cans of food for MESA Outreach, past our goal of [180], and we finished [$18] under budget.'
  }
};
