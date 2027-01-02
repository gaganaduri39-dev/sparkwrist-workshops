/* The problem: one number, as big as the slide allows. It rolls up like a counter. */
module.exports = ({ N, BL, Y, WH, N2, SOFT, X, B, T, panels, head }) => { const items = [], P = 480, top = 268, win = 388, pitch = 470, w = 308, gap = 150;
  // each figure is a strip of numbers that rolls up and stops on the right one; two plain blocks hide the rest of the strip
  let x = 114; [...'31,254'].forEach((d, i) => { if (d === ',') { x += gap; return; } const n = 3 + i * 2, list = Array.from({ length: n }, (_, k) => (((+d - n + 1 + k) % 10) + 10) % 10);
    items.push({ name: 'Rolling number', alt: d, whole: true, html: list.map((v, k) => `<div style="position:absolute;left:0;top:${k * pitch}px;width:${w}px;height:${pitch}px;font:${P}px/${win}px 'Archivo Black';text-align:center;color:#fff">${v}</div>`).join(''), x, y: top - (n - 1) * pitch, w, h: n * pitch, k: 1.5, fx: [{ do: 'fade', at: 200, ms: 120 }, { do: 'path', start: [0, (n - 1) * pitch], to: [[0, 0]], at: 200, ms: 1000 + i * 240, land: 1 }] }); x += w; });
  items.push({ box: true, name: 'Cover', x: 0, y: 0, w: 1920, h: top - 2, fill: N }, { box: true, name: 'Cover', x: 0, y: top + win, w: 1920, h: 1080 - top - win, fill: N },
    ...panels({ band: [-190, 300, N2, { h: 560 }], blue: [-420, 400, BL, { h: 560 }], yellow: [-4, 26, Y, { h: 560 }], 'band 2': [2170, 260, N2], 'blue 2': [2420, 520, BL], 'yellow 2': [2370, 30, Y] }), ...head('night', 'EVENT', 'OVERVIEW'),
    X(',', 114 + 2 * w - 18, top - 66, 190, 620, { size: P, track: 0, color: WH, name: 'Comma', fx: { do: 'fade', at: 200, ms: 120 } }),
    B('We noticed a problem.', 460, 172, 1000, 70, { size: 58, color: WH, align: 'center', fx: { do: 'fade', at: 0, ms: 350 } }),
    X([{ text: 'internet crime reports' }, { text: ' from people under 20', color: Y }], 110, 822, 1700, 84, { size: 66, color: WH, align: 'center', fx: { do: 'rise', from: 'bottom', at: 1900, ms: 450 } }),
    T('In 2025. Source: FBI Internet Crime Report 2025, page 6', 460, 926, 1000, 44, { size: 32, color: SOFT, align: 'center', fx: { do: 'fade', at: 2200, ms: 350 } }));
  return { bg: N, change: 'morph', items }; };
