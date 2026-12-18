/* Slide 5: BUDGET. Day sky. Giant right-aligned title with the coral [$18] line under it.
 * Money out (left): the [$70] budget as a pale column inside a dashed marker outline, with what we spent standing in
 * front of it, so the pale strip on top (bracketed) is what was left over. Money in: the [$60] donated column right
 * beside it, with a note and arrow saying it covered more than we spent. Expenses with their amounts, in-kind support,
 * revenue (a bracket) and the box of cans fill the right. The charts are native and editable; each bar is its own
 * chart so each gets its own label. */
const L = require('../lib.js');
const D = require('../draw.js');
const { C, F } = L;

// one native column chart, drawn straight on the background (no frame, grid, axis, legend).
// Labels sit INSIDE the bar end: an outside label makes LibreOffice shrink that chart's plot area, and then charts that
// share a scale no longer line up.
const MAX = 80;   // the same scale for every column on this slide, so heights compare
// cx = centre of the bar on the slide, barW = its width. The chart box is made much wider than the bar (the rest is
// see-through) because LibreOffice wraps a data label to a share of the chart's width.
const GAP = 180;
function column({ name, value, color, label, labelColor = C.navy, cx, barW, y = 330, h = 660 }) {
  const w = barW * (1 + GAP / 100);
  return {
    chart: 'bar', name: `Chart: ${name}`, alt: `${name}: [$${value}]`, x: Math.round(cx - w / 2), y, w: Math.round(w), h,
    data: [{ name, labels: [name], values: [value] }],
    opts: {
      barDir: 'col', chartColors: [color], barGapWidthPct: GAP, valAxisMinVal: 0, valAxisMaxVal: MAX,
      valAxisHidden: true, catAxisHidden: true, valAxisLineShow: false, catAxisLineShow: false,
      valGridLine: { style: 'none' }, catGridLine: { style: 'none' }, showLegend: false, showTitle: false,
      showValue: label != null, dataLabelPosition: 'inEnd', dataLabelFormatCode: label || '0', dataLabelColor: labelColor,
      dataLabelFontFace: F.head, dataLabelFontSize: 22, shadow: { type: 'none' }, layout: { x: 0, y: 0, w: 1, h: 1 }
    }
  };
}
// budget and spent share one bar position, so spent stands exactly in front of budget
const OUT = { cx: 410, barW: 350, y: 330, h: 660 };   // stands on the desk (the desk starts at x 200)
const top = (v) => OUT.y + OUT.h * (1 - v / MAX);   // where a value's bar top lands on the slide
const GAP_Y = Math.round(top(70)), GAP_H = Math.round(top(52) - top(70));
const BX = OUT.cx - OUT.barW / 2;                    // left edge of the money-out bar
const DON = { cx: 772, barW: 210 };                  // donations stand right beside what we spent

// the budget drawn as a dashed marker outline round the whole [$70] column (w x h)
function dashedBox(w, h, seed) {
  const d = D.mk('polygon', [[[6, 8], [w - 8, 5], [w - 5, h + 40], [8, h + 40]]], { sw: 7, r: 1.1, seed, single: true });
  return D.svg(w, h, d.replace(/<path /g, '<path stroke-dasharray="30 18" '));
}

const items = [
  { art: D.windowArt({ sun: null, cloud: [170, 318], seed: 67 }), x: -80, y: -170, w: 420, h: 380, name: 'Classroom window, cut off by the corner' },

  { text: 'BUDGET', x: 700, y: -14, w: 1190, h: 290, size: 236, font: F.title, color: C.navy, align: 'right', name: 'Title' },
  { text: '[$18] UNDER BUDGET', x: 900, y: 262, w: 984, h: 80, size: 62, font: F.head, color: C.coral, align: 'right', name: 'Under budget line' },

  // money out: what we spent, standing in front of what we had
  { text: '[$70] budget', x: BX - 40, y: GAP_Y - 72, w: OUT.barW + 80, h: 62, size: 46, font: F.head, color: C.navy, align: 'center', name: 'Budget label' },
  column({ name: 'Budget', value: 70, color: C.skyMid, label: null, ...OUT }),   // its label is the text above the outline
  column({ name: 'Spent', value: 52, color: C.coral, label: '"[$"0"] spent"', ...OUT }),
  { art: dashedBox(OUT.barW + 22, 1000 - GAP_Y + 6, 805), x: BX - 11, y: GAP_Y - 6, w: OUT.barW + 22, h: 1000 - GAP_Y + 6, name: 'Budget outline' },
  { text: [{ text: '[$18]', breakLine: true }, { text: 'left' }], x: 18, y: GAP_Y + GAP_H / 2 - 50, w: 150, h: 100, size: 40, font: F.head, color: C.coral, align: 'right', lineH: 1.0, name: 'Left over' },
  { art: D.bracketArt(56, GAP_H, { color: D.CORAL, sw: 8, seed: 803, flip: true }), x: BX - 70, y: GAP_Y, w: 56, h: GAP_H, name: 'Bracket on the [$18] left over' },

  // money in: donations, beside what we spent
  column({ name: 'Donations', value: 60, color: C.navy, label: '"[$"0"] donated"', labelColor: C.white, ...DON }),
  { text: [{ text: 'covered more', breakLine: true }, { text: 'than we spent' }], x: 700, y: 360, w: 360, h: 110, size: 42, font: F.head, color: C.coral, lineH: 1.0, name: 'Note' },
  { art: D.arrowArt(120, 230, [[96, 12], [52, 36], [26, 90], [20, 196]], { color: D.CORAL, seed: 641, head: 24, sw: 7 }), x: 590, y: 398, w: 120, h: 230, name: 'Arrow from the note to the spent column' },

  { text: [{ text: 'We bought:', breakLine: true }, { text: '[first item] [$__]', color: C.blueDark, breakLine: true }, { text: '[second item] [$__]', color: C.blueDark, breakLine: true }, { text: '= [$52]' }],
    x: 960, y: 560, w: 560, h: 230, size: 44, bold: true, color: C.navy, lineH: 1.08, name: 'Expenses' },
  { text: [{ text: 'In-kind: ', color: C.blueDark }, { text: 'Room 2008 at Bridgeland High School', color: C.navy }],
    x: 960, y: 806, w: 520, h: 110, size: 42, bold: true, lineH: 1.08, name: 'In-kind support' },

  { text: [{ text: 'Revenue: [revenue]', breakLine: true, color: C.navy, font: F.head, size: 48 }, { text: 'Wristbands are earned with cans, not sold.', color: C.blueDark }],
    x: 1490, y: 394, w: 410, h: 240, size: 40, bold: true, lineH: 1.06, name: 'Revenue' },

  { art: D.desk(), x: D.DESK.x, y: D.DESK.y, w: D.DESK.w, h: D.DESK.h, name: 'Desk (ground)' },
  { rect: true, x: 0, y: 1047, w: 206, h: 40, fill: C.sky, name: 'Floor' },
  { art: D.canBoxArt(365), x: 1540, y: 712, w: 340, h: 285, name: 'Box of collected cans' },
  { art: D.wristbandArt(411), x: 1300, y: 914, w: 170, h: 100, name: 'Wristband' },
  { art: D.pencilArt({ seed: 527 }), x: 700, y: 960, w: 190, h: 37, name: 'Pencil' }
];

module.exports = {
  bg: C.sky,
  items,
  notes: {
    title: 'Budget',
    seconds: 40,
    covers: 'Full income and expenses, donations, in-kind support, revenue',
    say: 'Our budget was [$70] and we spent [$52], so we finished [$18] under budget. The money went on [first item] for [$__] and [second item] for [$__]. On the income side we received [$60] in donations, which covered more than we spent, and Room 2008 at Bridgeland High School was in-kind support. Our revenue was [revenue]: wristbands are earned with cans of food, not sold.'
  }
};
