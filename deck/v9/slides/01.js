/* Title: words in the middle, colour coming in from both sides, our own three screens standing along the bottom. */
module.exports = ({ N, BL, Y, WH, SKY, X, B, T, panel, screen, rows }) => ({ bg: WH, change: 'fade', items: [
  panel('blue', -240, 420, BL, { fx: { do: 'wipe', from: 'top', at: 0, ms: 600 } }),
  panel('yellow', 222, 60, Y, { fx: { do: 'wipe', from: 'top', at: 200, ms: 700 } }),
  panel('band', 324, 250, SKY, { fx: { do: 'wipe', from: 'top', at: 350, ms: 700 } }),
  panel('blue 2', 2140, 520, BL, { fx: { do: 'wipe', from: 'bottom', at: 0, ms: 600 } }),
  panel('yellow 2', 2038, 60, Y, { fx: { do: 'wipe', from: 'bottom', at: 200, ms: 700 } }),
  panel('band 2', 1746, 250, SKY, { fx: { do: 'wipe', from: 'bottom', at: 350, ms: 700 } }),
  B('FBLA EVENT PLANNING', 460, 62, 1000, 54, { size: 46, align: 'center', track: 1, fx: { do: 'fade', at: 700, ms: 350 } }),
  X('SPARKWRIST', 260, 120, 1400, 136, { size: 132, color: BL, align: 'center', fx: { do: 'rise', from: 'top', at: 850, ms: 450 } }),
  X('WORKSHOPS', 110, 238, 1700, 200, { size: 200, align: 'center', track: -3, fx: { do: 'rise', from: 'bottom', at: 1000, ms: 450 } }),
  B(rows('Gagan Aduri', 'Krishay Kondapalli', 'Woody Liu'), 560, 470, 800, 160, { size: 46, align: 'center', lh: 1.02, fx: { do: 'fade', at: 1450, ms: 350 } }),
  T('Bridgeland High School', 560, 640, 800, 50, { size: 38, align: 'center', fx: { do: 'fade', at: 1600, ms: 350 } }),
  screen('site-code.png', 176, 846, 520, { h: 300, alt: 'The Python editor on our website', fx: { do: 'fly', from: 'bottom', at: 1800, ms: 600 } }),
  screen('site-mail-big.png', 1224, 846, 520, { h: 300, dx: 83, alt: 'The practice inbox on our website', fx: { do: 'fly', from: 'bottom', at: 1950, ms: 600 } }),
  screen('site-home.png', 580, 744, 760, { alt: 'The home page of sparkwrist.xyz', fx: { do: 'fly', from: 'bottom', at: 2150, ms: 650 } }),
] });
