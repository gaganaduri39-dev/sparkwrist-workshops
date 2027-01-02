/* The end: every panel glides back to where it was on the title slide. */
module.exports = ({ N, BL, Y, WH, SKY, C, X, B, T, panels, rows }) => ({ bg: WH, change: 'morph', items: [...panels({ blue: [-240, 420, BL], yellow: [222, 60, Y], band: [324, 250, SKY], 'blue 2': [2140, 520, BL], 'yellow 2': [2038, 60, Y], 'band 2': [1746, 250, SKY] }),
  B('AND WE ARE', 460, 150, 1000, 54, { size: 46, align: 'center', track: 1, fx: { do: 'fade', at: 100, ms: 350 } }),
  X('STILL', 260, 208, 1400, 136, { size: 132, color: BL, align: 'center', track: -1.5, fx: { do: 'rise', from: 'top', at: 250, ms: 450 } }), X('RUNNING', 110, 326, 1700, 200, { size: 200, align: 'center', track: -3, fx: { do: 'rise', from: 'bottom', at: 400, ms: 450 } }),
  B('Every Monday and Tuesday', 360, 562, 1200, 76, { size: 62, align: 'center', fx: { do: 'fade', at: 850, ms: 400 } }),
  X('Thank you. Questions?', 360, 700, 1200, 100, { size: 76, color: BL, align: 'center', fx: { do: 'rise', from: 'bottom', at: 1300, ms: 450 } }),
  T(rows('Sources: FBI Internet Crime Report 2025, CSTA, Python.org, CISA,', 'Google Be Internet Awesome, Common Sense Education. Font: Archivo.', 'Website, flyers and slides: our team, with help from [AI tool, and for what].'), 420, 922, 1080, 110, { size: 27, align: 'center', lh: 1.14, fx: { do: 'fade', at: 1700, ms: 400 } })] });
