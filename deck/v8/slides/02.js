/* The problem, then our answer in three steps. The number rolls up like a counter; the answer waits for one press of the key. */
module.exports = ({ C, F, N, BL, Y, WH, X, B, T, rows, corners, card, go, L }) => { const items = [], P = 330, top = 236, win = 268, pitch = 330;
  // each figure is a strip of numbers that rolls up and stops on the right one; two plain blocks hide the rest of the strip
  let x = 124; [...'31,254'].forEach((d, i) => { if (d === ',') { x += 104; return; } const w = 212, n = 4 + i * 2, list = Array.from({ length: n }, (_, k) => (((+d - n + 1 + k) % 10) + 10) % 10);
    items.push({ name: 'Rolling number', alt: d, whole: true, html: list.map((v, k) => `<div style="position:absolute;left:0;top:${k * pitch}px;width:${w}px;height:${pitch}px;font:${P}px/${win}px 'Archivo Black';text-align:center;color:#${N}">${v}</div>`).join(''), x, y: top - (n - 1) * pitch, w, h: n * pitch, k: 2, fx: [{ do: 'fade', at: 400, ms: 120 }, { do: 'path', start: [0, (n - 1) * pitch], to: [[0, 0]], at: 400, ms: 1100 + i * 260, land: 1 }] }); x += w; });
  items.push({ box: true, name: 'Cover', x: 0, y: 0, w: 1400, h: top - 4, fill: C.sky }, { box: true, name: 'Cover', x: 0, y: top + win, w: 1400, h: 1080 - top - win, fill: C.sky }, ...corners('day', { band: false }),
    X(',', 124 + 424, top - 45, 130, 420, { size: P, track: 0, name: 'Comma', fx: { do: 'fade', at: 400, ms: 120 } }),
    B('EVENT OVERVIEW', 460, 34, 1000, 52, { size: 44, align: 'center', track: 1, fx: { do: 'fade', at: 0, ms: 300 } }),
    X('WE NOTICED A PROBLEM...', 150, 82, 1620, 114, { size: 98, color: BL, align: 'center', track: -1.2, name: 'Title', fx: { do: 'fade', at: 100, ms: 350 } }),
    X(rows('internet crime', 'reports to the FBI'), 1336, 246, 540, 120, { size: 47, color: BL, fx: { do: 'fade', at: 2300, ms: 350 } }),
    B(rows('in 2025 came from', 'people under 20.', 'They lost $67.1 million.'), 1336, 362, 540, 150, { size: 41, lh: 1.04, fx: { do: 'fade', at: 2600, ms: 350 } }),
    T('Source: FBI Internet Crime Report 2025, page 6', 722, 524, 700, 34, { size: 26, fx: { do: 'fade', at: 2900, ms: 300 } }));
  const go1 = (at, ms, how = 'fade', more = {}) => ({ do: how, at, ms, press: 1, ...more });
  items.push(B('The solution...', 395, 604, 430, 64, { size: 56, align: 'right', fx: go1(0, 300) }), X('SPARKWRIST', 849, 584, 700, 96, { size: 88, color: BL, track: -1, fx: go1(200, 450, 'fly', { from: 'right' }) }));
  [['1', rows('Bring 3', 'canned goods')], ['2', rows('Get a wristband,', 'your ticket in')], ['3', rows('Learn to code and', 'stay safe online')]].forEach(([n, words], i) => { const cx = 96 + i * 604, g = 'Step ' + n, at = 700 + i * 700;
    items.push(...card(cx, 716, 508, 264, 'day', { g, block: i === 1 ? BL : Y }).map((c, k) => (k ? c : { ...c, fx: go1(at, 450, 'fly', { from: 'bottom' }) })), X('Step ' + n, cx + 20, 742, 468, 60, { size: 50, color: BL, align: 'center', g }), X(words, cx + 14, 822, 480, 120, { size: 46, align: 'center', lh: 1.04, g }));
    if (i) items.push(go(cx - 63, 823, 43, { fat: 3.6, fx: go1(at - 250, 300, 'wipe', { from: 'left' }) })); });
  return { bg: C.sky, change: 'push', wait: 1600, items }; };
