/* The answer: the slanted panels open up into three tall ones, and each one holds a goal. */
module.exports = ({ N, BL, Y, WH, P2, X, B, panels, head }) => { const y = 300, h = 780, mid = y + h / 2, lean = (at) => (mid - at) * .53, w = 600, top = (c) => c - w / 2 + h * .265;
  const items = [...panels({ band: [top(330), w, P2, { y, h }], 'blue 2': [top(960), w, BL, { y, h }], blue: [top(1590), w, N, { y, h }], yellow: [-420, 60, Y], 'yellow 2': [2420, 60, Y], 'band 2': [2600, 250, WH] }), ...head('day', 'EVENT', 'OVERVIEW'),
    B('Free workshops for 6th to 8th graders', 260, 176, 1400, 74, { size: 60, align: 'center', fx: { do: 'fade', at: 0, ms: 350 } })];
  [['15', 'students', 330, N], ['90', 'canned goods', 960, WH], ['6', 'projects', 1590, Y]].forEach(([n, what, c, ink], i) => { const at = 200 + i * 350;
    items.push(X(n, c - 250 + 24, 440, 500, 330, { size: 300, color: ink, align: 'center', track: -6, fx: { do: 'rise', from: 'bottom', at, ms: 500 } }), X(what, c - 250 - 46, 786, 500, 72, { size: 56, color: i === 2 ? WH : ink, align: 'center', fx: { do: 'fade', at: at + 250, ms: 350 } })); });
  return { bg: WH, change: 'morph', items }; };
