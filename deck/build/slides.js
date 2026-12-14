// The slides. Artwork is drawn with the website's own functions (islands, Sparky, bolt, cans, flag)
// plus new drawings in the same style: flat fills, navy outlines, the website's colours only.
const { UI } = require('./site-ui.js');
const INK = UI.INK, YEL = '#FFD23F', BLUE = '#2F6FEB', CORAL = '#FF6B57', WHITE = '#FFFFFF';
const LOGO = '<span class="logo-word" aria-hidden="true">spark wr<span class="logo-i">ı<span class="logo-dot"></span></span>st</span><span class="sr">SparkWrist</span>';
const f = (n) => +n.toFixed(1);

/* A student, seen from the front, sitting behind a laptop. Drawn in the website's units
   (the same scale as its island scenes), with a face like Sparky's: two dots and a smile. */
function student(cx, hy, o) {
  const r = 17, top = hy + r + 5, lid = o.lidTop;
  let s = '';
  if (o.long) s += `<rect x="${cx - 21.5}" y="${hy - 21}" width="43" height="52" rx="20" fill="${o.hair}" stroke="${INK}" stroke-width="3"/>`;
  if (o.raise) {
    const ax = cx - 39; // a hand up, wearing the wristband (tucked under the shoulder so it joins the body)
    s += `<rect x="${ax}" y="${hy - 12}" width="13" height="${top + 12 - (hy - 12)}" rx="6.5" fill="${o.shirt}" stroke="${INK}" stroke-width="3"/>
      <rect x="${ax + 1.5}" y="${hy - 47}" width="10" height="39" rx="5" fill="${WHITE}" stroke="${INK}" stroke-width="3"/>
      <circle cx="${ax + 6.5}" cy="${hy - 51}" r="8" fill="${WHITE}" stroke="${INK}" stroke-width="3"/>
      <rect x="${ax - 2}" y="${hy - 37}" width="17" height="11" rx="4" fill="${INK}"/><circle cx="${ax + 6.5}" cy="${hy - 31.5}" r="2.8" fill="${YEL}"/>`;
  }
  s += `<rect x="${cx - 5.5}" y="${hy + r - 4}" width="11" height="13" fill="${WHITE}" stroke="${INK}" stroke-width="3"/>
    <path d="M${cx - 30} ${lid + 10} V${top + 15} Q${cx - 30} ${top} ${cx - 15} ${top} H${cx + 15} Q${cx + 30} ${top} ${cx + 30} ${top + 15} V${lid + 10} Z" fill="${o.shirt}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="${cx}" cy="${hy}" r="${r}" fill="${WHITE}" stroke="${INK}" stroke-width="3"/>`;
  s += o.long
    ? `<path d="M${cx - 17} ${hy - 2} A17 17 0 0 1 ${cx + 17} ${hy - 2} Q${cx + 3} ${hy - 13} ${cx - 17} ${hy - 2} Z" fill="${o.hair}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`
    : `<path d="M${cx - 17} ${hy - 1} A17 17 0 0 1 ${cx + 17} ${hy - 1} Q${cx + 9} ${hy - 10} ${cx} ${hy - 7} Q${cx - 9} ${hy - 4} ${cx - 17} ${hy - 1} Z" fill="${o.hair}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  s += `<circle cx="${cx - 6}" cy="${hy + 3}" r="2.3" fill="${INK}"/><circle cx="${cx + 6}" cy="${hy + 3}" r="2.3" fill="${INK}"/>
    <path d="M${cx - 5.5} ${hy + 9} Q${cx} ${hy + 13.5} ${cx + 5.5} ${hy + 9}" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
  return s;
}
// The back of a laptop lid, with the bolt on it.
function laptopBack(x, y) {
  const k = 0.13;
  return `<rect x="${x}" y="${y}" width="70" height="42" rx="6" fill="#BFD6FF" stroke="${INK}" stroke-width="3"/>
    <g transform="translate(${f(x + 35 - 101 * k)} ${f(y + 21 - 115 * k)}) scale(${k})"><path d="${UI.BOLT}" fill="${YEL}" stroke="${INK}" stroke-width="${f(2 / k)}" stroke-linejoin="round"/></g>
    <rect x="${x - 8}" y="${y + 40}" width="86" height="7" rx="3.5" fill="${WHITE}" stroke="${INK}" stroke-width="3"/>`;
}

/* ---------- 1. Cover: Sparky and two students at laptops, on one of the website's islands ---------- */
function coverScene() {
  return `<svg class="scene" viewBox="0 0 446 320" width="892" height="640" aria-hidden="true">
    ${UI.land([[24, 128], [138, 128], [138, 80], [416, 80], [416, 246], [24, 246]], { depth: 40, r: 26, ring: 26 })}
    ${UI.flagProp(380, 100, 56, WHITE, 'bolt')}
    ${student(213, 99, { hair: INK, shirt: BLUE, raise: true, lidTop: 143 })}
    ${student(333, 99, { hair: CORAL, shirt: WHITE, long: true, lidTop: 143 })}
    ${laptopBack(178, 143)}${laptopBack(298, 143)}
    <rect x="152" y="185" width="262" height="13" rx="4" fill="${WHITE}" stroke="${INK}" stroke-width="3"/>
    <rect x="170" y="198" width="11" height="30" fill="#A9C2EE" stroke="${INK}" stroke-width="3"/><rect x="385" y="198" width="11" height="30" fill="#A9C2EE" stroke="${INK}" stroke-width="3"/>
    ${UI.bot(28, 118, 110)}
  </svg>`;
}
// The little waves from the website's hero, at slide size.
const sea = (list) => `<svg class="sea" viewBox="0 0 1920 1080" width="1920" height="1080" aria-hidden="true">${list.map(([x, y, w = 88]) => `<rect x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="#4C8DFF"/>`).join('')}</svg>`;

const s1 = `<section class="slide blue s1" data-n="1" data-lit="0" data-nologo>
  ${sea([[1404, 92], [1496, 148, 62], [1772, 66, 62], [1642, 250, 62], [706, 548], [802, 604, 62], [906, 898, 62], [60, 566, 62]])}
  <h1>${LOGO.replace('logo-word', 'logo-word abs')}</h1>
  <p class="word">Workshops</p>
  <p class="names">Gagan Aduri<br>Krishay Kondapalli<br>Woody Liu</p>
  <p class="from">From Bridgeland High School</p>
  ${coverScene()}
</section>`;

/* ---------- 3. Event overview: the wristband itself ---------- */
function wristband(bg = WHITE) {
  const cx = 264, ty = 100, rx = 222, ry = 78, h = 92, by = ty + h, my = (ty + by) / 2, k = 0.38;
  const at = (deg, cy) => { const t = deg * Math.PI / 180; return [f(cx + rx * Math.cos(t)), f(cy + ry * Math.sin(t))]; };
  const stitch = (cy) => `<path d="M${at(168, cy)} A${rx} ${ry} 0 0 0 ${at(12, cy)}" fill="none" stroke="${WHITE}" stroke-opacity=".3" stroke-width="5" stroke-dasharray="1 13" stroke-linecap="round"/>`;
  const hole = (deg) => { const [x, y] = at(deg, my), t = deg * Math.PI / 180; return `<ellipse cx="${x}" cy="${y}" rx="${f(15 * Math.sin(t))}" ry="15" fill="${WHITE}" fill-opacity=".18"/>`; };
  return `<svg class="wrist" viewBox="0 0 528 300" width="528" height="300" role="img" aria-label="The SparkWrist wristband">
    <defs><clipPath id="wrist-in"><ellipse cx="${cx}" cy="${ty}" rx="${rx}" ry="${ry}"/></clipPath></defs>
    <ellipse cx="${cx}" cy="${ty}" rx="${rx}" ry="${ry}" fill="${BLUE}"/>
    <ellipse cx="${cx}" cy="${by}" rx="${rx}" ry="${ry}" fill="${bg}" stroke="${INK}" stroke-width="7" clip-path="url(#wrist-in)"/>
    <ellipse cx="${cx}" cy="${ty}" rx="${rx}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="7"/>
    <path d="M${cx - rx} ${ty} V${by} A${rx} ${ry} 0 0 0 ${cx + rx} ${by} V${ty} A${rx} ${ry} 0 0 1 ${cx - rx} ${ty} Z" fill="${INK}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    ${stitch(ty + 14)}${stitch(by - 14)}
    ${hole(144)}${hole(122)}${hole(58)}${hole(36)}
    <circle cx="${cx}" cy="${my + ry}" r="36" fill="${YEL}"/>
    <g transform="translate(${f(cx - 101 * k)} ${f(my + ry - 115 * k)}) scale(${k})"><path d="${UI.BOLT}" fill="${INK}"/></g>
  </svg>`;
}
const s3 = `<section class="slide s3" data-n="3" data-lit="1" data-new>
  <h2 class="title">Event overview</h2>
  ${wristband()}
  <dl>
    <div><dt>Purpose</dt><dd>Teach middle schoolers <b>real Python and online safety</b>, and collect food for <b data-v="foodBank"></b>.</dd></div>
    <div><dt>Goals</dt><dd><b><span data-v="wristbandGoal"></span> wristbands</b> earned. <b><span data-v="workshopGoal"></span> workshops</b> run.</dd></div>
    <div><dt>Target audience</dt><dd><b>6th to 8th graders</b> who are new to coding.</dd></div>
    <div><dt>Type of event</dt><dd>A <b>free after-school workshop series</b> with a <b>food drive</b>, at Bridgeland High School.</dd></div>
  </dl>
</section>`;

/* ---------- 5. Budget: one bar chart, drawn from the numbers at the top of the file ---------- */
const cans = `<svg class="cans" viewBox="0 0 106 66" width="160" aria-hidden="true">
    ${UI.canProp(3, 16)}${UI.canProp(37, 10)}
    <rect x="71" y="28" width="32" height="34" rx="6" fill="${BLUE}" stroke="${INK}" stroke-width="3"/><path d="M71 41 h32" stroke="${INK}" stroke-width="3"/>
  </svg>`;
const s5 = `<section class="slide s5" data-n="5" data-lit="3" data-new>
  <h2 class="title">Budget</h2>
  <p class="sum">We spent <b data-v="spent"></b> of our <b data-v="budget"></b> budget.</p>
  <div class="chart" id="chart-budget"></div>
  <div class="cols">
    <div><h3>Donations</h3><p><span data-v="donations"></span> in cash from [partner clubs / sponsors]. <span data-v="donationNote"></span></p></div>
    <div><h3>In-kind support</h3><p>A classroom at Bridgeland High School [at no cost], and [loaner laptops].</p></div>
    <div><h3>Revenue</h3><p>$0. A wristband is earned with food. It is never sold.</p></div>
  </div>
  <p class="food">All <span data-v="foodItems"></span> food items go to <span data-v="foodBank"></span>. Cash is [held by Mr. Mosely through the school's finances].</p>
  ${cans}
</section>`;

module.exports = [s1, s3, s5];
