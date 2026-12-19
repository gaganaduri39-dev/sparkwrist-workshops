// Renders a sheet of the shared drawings on a slide colour so the marker texture can be checked up close.
// node preview.js [out.png] [day|sunset|night]
const D = require('./draw.js');
const { chromium } = require(require.resolve('playwright', { paths: ['/opt/node22/lib/node_modules'] }));
const themeName = process.argv[3] || 'day';
const BG = { day: '#EAF2FF', sunset: '#FF6B57', night: '#13294B', daymid: '#BFD6FF', nightdeep: '#0F2140' }[themeName];
(async () => {
  const items = D.withTheme(themeName, () => [
    [D.kidFront(D.KID_A), 560, 560], [D.kidFront(D.KID_B), 560, 560], [D.kidFront(D.KID_C), 560, 560],
    [D.kidBack(), 500, 550], [D.laptopFront(), 420, 285], [D.laptopBack({ spark: true }), 380, 262],
    [D.canBoxArt(), 420, 352], [D.cansArt(), 260, 307], [D.wristbandArt(), 300, 176], [D.shieldArt(), 260, 300],
    [D.clipboardArt(), 240, 313], [D.phoneArt(), 150, 269], [D.flyerArt(), 230, 298], [D.mugArt(), 160, 218], [D.booksArt(), 300, 143], [D.pencilArt(), 300, 58],
    [D.windowArt(), 400, 361], [D.clockArt(), 200, 200], [D.sunArt(300), 240, 240], [D.moonArt(), 200, 200], [D.twinkleArt(), 80, 80], [D.cloudArt(), 300, 141],
    [D.bubbleArt(460, 260, { tail: [90, 252] }), 460, 260], [D.arrowArt(300, 200, [[20, 160], [140, 30], [270, 120]]), 300, 200],
    [D.bracketArt(80, 240), 80, 240], [D.ringArt(260, 140), 260, 140], [D.starArt(), 64, 64], [D.checkArt(), 60, 60],
    [D.desk(), 1960, 159]
  ]);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2000, height: 1400 } });
  await p.setContent(`<body style="margin:0;background:${BG};display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end">` + items.map(([s, w, h]) => s.replace('<svg ', `<svg width="${w}" height="${h}" `)).join('') + '</body>');
  await p.screenshot({ path: process.argv[2] || 'preview.png', fullPage: true }); await b.close();
})();
