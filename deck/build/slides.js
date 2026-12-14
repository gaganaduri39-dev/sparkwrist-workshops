// The 13 slides. Artwork is drawn with the website's own functions (islands, Sparky, bolt, cans, flag,
// icons) plus new drawings in the same style: flat fills, navy outlines, the website's colours only.
//
// Notes for the PowerPoint export (pptx.js):
//   every piece of text becomes an editable text box        a drawing (svg) becomes a picture
//   data-pptx="shapes" on a drawing: its rectangles, circles, lines and labels become editable shapes
//   data-pptx="shape" on a box: it becomes an editable rounded rectangle
//   data-chart on a box: PowerPoint gets a real chart there, with numbers you can edit
const { UI } = require('./site-ui.js');
const INK = UI.INK, YEL = '#FFD23F', BLUE = '#2F6FEB', CORAL = '#FF6B57', WHITE = '#FFFFFF', SKY = '#EAF2FF';
const LOGO = '<span class="logo-word" aria-hidden="true">spark wr<span class="logo-i">ı<span class="logo-dot"></span></span>st</span><span class="sr">SparkWrist</span>';
const f = (n) => +n.toFixed(1);
const v = (key) => `<span data-v="${key}"></span>`;

/* ---------- drawings shared by more than one slide ---------- */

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
// The little waves from the website's hero, at slide size.
const sea = (list) => `<svg class="sea" viewBox="0 0 1920 1080" width="1920" height="1080" aria-hidden="true">${list.map(([x, y, w = 88]) => `<rect x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="#4C8DFF"/>`).join('')}</svg>`;
// A short arrow, drawn like the website's icons.
const arrow = (x, y, len = 34, w = 4.5) => `<path d="M${x} ${y} h${len} m${-len * 0.32} ${-len * 0.32} l${len * 0.32} ${len * 0.32} l${-len * 0.32} ${len * 0.32}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

/* The wristband: a navy band you can see through, blue inside, with the bolt on the front.
   Returns the drawing without its <svg> wrapper so it can sit inside other drawings. 528 x 300. */
function wristbandParts(id, bg = WHITE) {
  const cx = 264, ty = 100, rx = 222, ry = 78, h = 92, by = ty + h, my = (ty + by) / 2, k = 0.38;
  const at = (deg, cy) => { const t = deg * Math.PI / 180; return [f(cx + rx * Math.cos(t)), f(cy + ry * Math.sin(t))]; };
  const stitch = (cy) => `<path d="M${at(168, cy)} A${rx} ${ry} 0 0 0 ${at(12, cy)}" fill="none" stroke="${WHITE}" stroke-opacity=".3" stroke-width="5" stroke-dasharray="1 13" stroke-linecap="round"/>`;
  const hole = (deg) => { const [x, y] = at(deg, my), t = deg * Math.PI / 180; return `<ellipse cx="${x}" cy="${y}" rx="${f(15 * Math.sin(t))}" ry="15" fill="${WHITE}" fill-opacity=".18"/>`; };
  return `<defs><clipPath id="${id}"><ellipse cx="${cx}" cy="${ty}" rx="${rx}" ry="${ry}"/></clipPath></defs>
    <ellipse cx="${cx}" cy="${ty}" rx="${rx}" ry="${ry}" fill="${BLUE}"/>
    <ellipse cx="${cx}" cy="${by}" rx="${rx}" ry="${ry}" fill="${bg}" stroke="${INK}" stroke-width="7" clip-path="url(#${id})"/>
    <ellipse cx="${cx}" cy="${ty}" rx="${rx}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="7"/>
    <path d="M${cx - rx} ${ty} V${by} A${rx} ${ry} 0 0 0 ${cx + rx} ${by} V${ty} A${rx} ${ry} 0 0 1 ${cx - rx} ${ty} Z" fill="${INK}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    ${stitch(ty + 14)}${stitch(by - 14)}
    ${hole(144)}${hole(122)}${hole(58)}${hole(36)}
    <circle cx="${cx}" cy="${my + ry}" r="36" fill="${YEL}"/>
    <g transform="translate(${f(cx - 101 * k)} ${f(my + ry - 115 * k)}) scale(${k})"><path d="${UI.BOLT}" fill="${INK}"/></g>`;
}
// A box of donated food: two cans and a carton showing over the top of a yellow box.
const foodBox = (x, y) => `${UI.canProp(x + 8, y)}${UI.canProp(x + 46, y - 6)}
    <rect x="${x + 30}" y="${y + 14}" width="24" height="30" rx="5" fill="${BLUE}" stroke="${INK}" stroke-width="3"/>
    <rect x="${x}" y="${y + 30}" width="92" height="50" rx="7" fill="${YEL}" stroke="${INK}" stroke-width="3"/>
    <path d="M${x} ${y + 44} h92" stroke="${INK}" stroke-width="3"/>`;
// An island from the website's map, with one of the website's icons on it.
const SHAPES = [
  [[20, 22], [200, 22], [200, 112], [20, 112]],
  [[20, 22], [140, 22], [140, 48], [200, 48], [200, 112], [20, 112]],
  [[20, 46], [84, 46], [84, 22], [200, 22], [200, 112], [20, 112]]
];
const isle = (i, icon, ix = 84) => `${UI.land(SHAPES[i % 3], { color: i, depth: 22, ring: 16 })}
    <g transform="translate(${ix} 40) scale(2.3)" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${UI.PATHS[icon]}</g>`;

/* ---------- 1. Cover: Sparky and two students at laptops, on one of the website's islands ---------- */
const s1 = `<section class="slide blue s1" data-n="1" data-lit="0" data-nologo data-layout="cover">
  ${sea([[1404, 92], [1496, 148, 62], [1772, 66, 62], [1642, 250, 62], [706, 548], [802, 604, 62], [906, 898, 62], [60, 566, 62]])}
  <h1 data-pptx="pic" data-alt="SparkWrist logo">${LOGO}</h1>
  <p class="word" data-title>Workshops</p>
  <p class="names">Gagan Aduri<br>Krishay Kondapalli<br>Woody Liu</p>
  <p class="from">From Bridgeland High School</p>
  <svg class="scene" viewBox="0 0 446 320" width="892" height="640" role="img" aria-label="Sparky the robot and two students at laptops on an island. One student has a hand up and wears the wristband.">
    ${UI.land([[24, 128], [138, 128], [138, 80], [416, 80], [416, 246], [24, 246]], { depth: 40, r: 26, ring: 26 })}
    ${UI.flagProp(380, 100, 56, WHITE, 'bolt')}
    ${student(213, 99, { hair: INK, shirt: BLUE, raise: true, lidTop: 143 })}
    ${student(333, 99, { hair: CORAL, shirt: WHITE, long: true, lidTop: 143 })}
    ${laptopBack(178, 143)}${laptopBack(298, 143)}
    <rect x="152" y="185" width="262" height="13" rx="4" fill="${WHITE}" stroke="${INK}" stroke-width="3"/>
    <rect x="170" y="198" width="11" height="30" fill="#A9C2EE" stroke="${INK}" stroke-width="3"/><rect x="385" y="198" width="11" height="30" fill="#A9C2EE" stroke="${INK}" stroke-width="3"/>
    ${UI.bot(28, 118, 110)}
  </svg>
</section>`;

/* ---------- 2. The problem and our answer: one number, then SparkWrist in three steps ---------- */
const s2 = `<section class="slide s2" data-n="2" data-lit="0">
  <h2 class="big" data-title>37%</h2>
  <p class="claim">of middle schools report cyberbullying at least once a week.</p>
  <p class="source">Source: National Center for Education Statistics, School Survey on Crime and Safety, 2021-22 (U.S. public schools).</p>
  <h3 class="answer">Our answer, in three steps</h3>
  <ol class="steps">
    <li>
      <svg viewBox="0 0 250 110" width="500" height="220" role="img" aria-label="Food cans, an arrow, and a wristband">
        ${UI.canProp(4, 44)}${UI.canProp(40, 36)}${UI.canProp(76, 44)}
        ${arrow(124, 68, 22)}
        <g transform="translate(152 36) scale(0.186)">${wristbandParts('wrist-s2')}</g>
      </svg>
      <p><b>Bring ${v('itemsEach')} food items.</b> Get a wristband for all ${v('workshopGoal')} workshops.</p>
    </li>
    <li>
      <svg viewBox="0 0 250 110" width="500" height="220" role="img" aria-label="A laptop showing code, with a shield in front of it">
        ${UI.laptopProp(64, 0)}
        ${UI.shieldProp(20, 38, 0.3)}
      </svg>
      <p><b>Learn real Python</b> and how to stay safe online.</p>
    </li>
    <li>
      <svg viewBox="0 0 250 110" width="500" height="220" role="img" aria-label="A box of food, an arrow, and a house">
        ${foodBox(6, 24)}
        ${arrow(112, 68, 22)}
        <rect x="150" y="58" width="78" height="46" rx="5" fill="${WHITE}" stroke="${INK}" stroke-width="3"/>
        <path d="M140 62 L189 26 L238 62 Z" fill="${BLUE}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="181" y="74" width="17" height="30" rx="3" fill="${YEL}" stroke="${INK}" stroke-width="3"/>
      </svg>
      <p><b>The food helps families.</b> It all goes to ${v('foodBank')}.</p>
    </li>
  </ol>
</section>`;

/* ---------- 3. Event overview: the wristband itself ---------- */
const s3 = `<section class="slide s3" data-n="3" data-lit="1" data-new>
  <h2 class="title" data-title>Event overview</h2>
  <svg class="wrist" viewBox="0 0 528 300" width="528" height="300" role="img" aria-label="The SparkWrist wristband">${wristbandParts('wrist-s3')}</svg>
  <dl>
    <div><dt>Purpose</dt><dd>Teach middle schoolers <b>real Python and online safety</b>, and collect food for <b data-v="foodBank"></b>.</dd></div>
    <div><dt>Goals</dt><dd><b>${v('wristbandGoal')} wristbands</b> earned. <b>${v('workshopGoal')} workshops</b> run.</dd></div>
    <div><dt>Target audience</dt><dd><b>6th to 8th graders</b> who are new to coding.</dd></div>
    <div><dt>Type of event</dt><dd>A <b>free after-school workshop series</b> with a <b>food drive</b>, at Bridgeland High School.</dd></div>
  </dl>
</section>`;

/* ---------- 4. Planning process: three islands, like the map on the website ---------- */
const s4 = `<section class="slide s4" data-n="4" data-lit="2" data-new>
  <h2 class="title" data-title>Planning process</h2>
  <svg class="map" viewBox="0 0 1680 330" width="1680" height="330" role="img" aria-label="Three islands joined by a dotted route: Plan, Build and Launch. Sparky stands on the last one.">
    <rect width="1680" height="330" rx="44" fill="${BLUE}"/>
    ${[[250, 30], [330, 262, 60], [822, 24, 60], [1420, 268], [1540, 40, 60], [40, 150, 60]].map(([x, y, w = 88]) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="#4C8DFF"/>`).join('')}
    <path d="M430 156 H640 M1010 156 H1220" stroke="${YEL}" stroke-width="9" stroke-dasharray="1 22" stroke-linecap="round"/>
    <g transform="translate(62 22) scale(1.8)">${isle(0, 'calendar')}</g>
    <g transform="translate(642 22) scale(1.8)">${isle(1, 'laptop')}</g>
    <g transform="translate(1222 22) scale(1.8)">${isle(2, 'flag', 126)}${UI.bot(30, 26, 76)}</g>
  </svg>
  <ol class="phases">
    <li><h3>Plan</h3><p class="when">${v('planWhen')}</p><p>${v('planLead')}</p></li>
    <li><h3>Build</h3><p class="when">${v('buildWhen')}</p><p>${v('buildLead')}</p></li>
    <li><h3>Launch</h3><p class="when">${v('launchWhen')}</p><p>${v('launchLead')}</p></li>
  </ol>
  <p class="meet"><b>Planning meetings:</b> ${v('meetings')} weekly meetings over ${v('planWeeks')} weeks of planning.</p>
</section>`;

/* ---------- 5. Budget: one chart, drawn from the numbers at the top of the file ---------- */
const cans = `<svg class="cans" viewBox="0 0 106 66" width="220" height="137" role="img" aria-label="Two food cans and a carton">
    ${UI.canProp(3, 16)}${UI.canProp(37, 10)}
    <rect x="71" y="28" width="32" height="34" rx="6" fill="${BLUE}" stroke="${INK}" stroke-width="3"/><path d="M71 41 h32" stroke="${INK}" stroke-width="3"/>
  </svg>`;
const s5 = `<section class="slide s5" data-n="5" data-lit="3" data-new>
  <h2 class="title" data-title>Budget</h2>
  <p class="sum">We spent <b data-v="spent"></b> of our <b data-v="budget"></b> budget.</p>
  <div class="chart" id="chart-budget" data-chart="budget"></div>
  <div class="cols">
    <div><h3>Donations</h3><p>${v('donations')} in cash from ${v('donors')}. ${v('donationNote')}</p></div>
    <div><h3>In-kind support</h3><p>A classroom at Bridgeland High School [at no cost], and [loaner laptops].</p></div>
    <div><h3>Revenue</h3><p>$0. A wristband is earned with food. It is never sold.</p></div>
  </div>
  <p class="food">All ${v('foodItems')} food items go to ${v('foodBank')}. Cash is [held by Mr. Mosely through the school's finances].</p>
  ${cans}
</section>`;

/* ---------- 6. Logistics: a plan of the room, drawn from the numbers ---------- */
const s6 = `<section class="slide s6" data-n="6" data-lit="4" data-new>
  <h2 class="title" data-title>Logistics</h2>
  <dl>
    <div><dt>Venue</dt><dd>A classroom at <b>Bridgeland High School</b>. Drop-off at <b>2:55 PM</b>, then 55 minutes.</dd></div>
    <div><dt>Vendors</dt><dd>${v('vendors')}</dd></div>
    <div><dt>Staffing</dt><dd><b>${v('leaders')} student leaders</b> teach. <b>Mr. Mosely</b> and a computer science teacher supervise.</dd></div>
  </dl>
  <h3 class="lay">Layout: ${v('pods')} pods of ${v('podSize')}</h3>
  <div class="room" id="room" data-pptx="shapes" data-name="Room plan" role="img" aria-label="A plan of the classroom: a screen at the front, pods of student seats, leaders between the pods, and the door."></div>
  <p class="key"><i class="dot blue" data-pptx="shape"></i><span>Student</span><i class="dot yellow" data-pptx="shape"></i><span>Leader</span></p>
</section>`;

/* ---------- 7. Marketing and promotion: a funnel, drawn from the numbers ---------- */
const s7 = `<section class="slide s7" data-n="7" data-lit="5" data-new>
  <h2 class="title" data-title>Marketing and promotion</h2>
  <div class="msg">
    <h3>Messaging</h3>
    <p><b>To students:</b> ${v('msgStudents')}</p>
    <p><b>To parents:</b> ${v('msgParents')}</p>
    <h3>Platforms</h3>
    <p>A flyer sent to ${v('flyerSchools')}.<br>The SparkWrist website.<br>Partner clubs at our school.</p>
  </div>
  <h3 class="out">Measurable outreach</h3>
  <div class="chart" id="chart-funnel" data-chart="funnel"></div>
</section>`;

/* ---------- 8. Legal and risk management: a shield and a lock ---------- */
const tick = `<svg class="tick" viewBox="0 0 34 34" width="52" height="52" aria-hidden="true"><rect width="34" height="34" rx="9" fill="${BLUE}"/><path d="M9 17.5 l5.5 5.5 L25 11.5" fill="none" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const s8 = `<section class="slide s8" data-n="8" data-lit="6" data-new>
  <h2 class="title" data-title>Legal and risk management</h2>
  <dl>
    <div><dt>Contracts</dt><dd>${v('contracts')}</dd></div>
    <div><dt>Insurance</dt><dd>${v('insurance')}</dd></div>
    <div><dt>Permits</dt><dd>${v('permits')}</dd></div>
  </dl>
  <h3 class="plan">Safety plan</h3>
  <ul class="checks">
    <li>${tick}<p><b>Mr. Mosely</b>, our FBLA adviser, and a computer science teacher supervise.</p></li>
    <li>${tick}<p>Every student has a <b>signed parent permission form</b>.</p></li>
    <li>${tick}<p>At pick-up, students <b>wait inside</b>. A teacher walks each one to the parent's car.</p></li>
    <li>${tick}<p>Online, students use <b>made-up nicknames</b>. No real names or emails.</p></li>
  </ul>
  <svg class="lock" viewBox="-6 -6 212 242" width="330" height="377" role="img" aria-label="A shield with a padlock on it">
    <path d="${UI.SHIELD}" fill="${BLUE}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M74 118 V96 a26 26 0 0 1 52 0 V118" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>
    <rect x="56" y="112" width="88" height="68" rx="13" fill="${YEL}" stroke="${INK}" stroke-width="6"/>
    <circle cx="100" cy="139" r="9" fill="${INK}"/><rect x="95.5" y="142" width="9" height="22" rx="4" fill="${INK}"/>
  </svg>
</section>`;

/* ---------- 9. Workshop day: three photo frames and the afternoon, minute by minute ---------- */
const stops = [['2:55 PM', 'Drop-off'], ['', 'Warm-up'], ['', 'Teach'], ['', 'Code lab'], ['', 'Project'], ['Pick-up', 'right after']];
const s9 = `<section class="slide s9" data-n="9" data-lit="7" data-new>
  <h2 class="title" data-title>Workshop day</h2>
  <p class="date">${v('eventDate')}</p>
  <div class="frame f1" data-pptx="shape"><p>[Photo: students at their laptops]</p></div>
  <div class="frame f2" data-pptx="shape"><p>[Photo: a student shows a project]</p></div>
  <div class="frame f3" data-pptx="shape"><p>[Photo: the food we collected]</p></div>
  <svg class="line" data-pptx="shapes" data-name="Timeline" viewBox="0 0 1680 190" width="1680" height="190" role="img" aria-label="The afternoon: drop-off at 2:55 PM, warm-up, teach, code lab, project, then pick-up right after. 55 minutes in all.">
    <line x1="30" y1="66" x2="1650" y2="66" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
    ${stops.map(([a, b], i) => { const x = 30 + i * 324, end = i === 0 || i === stops.length - 1, anchor = i === 0 ? 'start' : i === stops.length - 1 ? 'end' : 'middle', tx = i === 0 ? 0 : i === stops.length - 1 ? 1680 : x;
      return `<circle cx="${x}" cy="66" r="${end ? 26 : 17}" fill="${end ? YEL : WHITE}" stroke="${INK}" stroke-width="7"/>` +
        (a ? `<text class="t-a" x="${tx}" y="26" text-anchor="${anchor}">${a}</text>` : '') +
        `<text class="${a ? 't-b' : 't-a'}" x="${tx}" y="${a ? 136 : 140}" text-anchor="${anchor}">${b}</text>`; }).join('')}
  </svg>
  <p class="walk">55 minutes. Then students wait inside, and a teacher walks each one to the car.</p>
</section>`;

/* ---------- 10. Challenges: a bug to fix ---------- */
const smallArrow = `<svg class="arr" viewBox="0 0 60 40" width="72" height="48" aria-hidden="true"><path d="M6 20 h44 m-14 -14 l14 14 l-14 14" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const s10 = `<section class="slide s10" data-n="10" data-lit="7">
  <h2 class="ask" data-title>Did everything go as planned?</h2>
  <p class="no">Not even close.</p>
  <ol class="fixes">
    <li><p>${v('challenge1')}</p>${smallArrow}<p>${v('fix1')}</p></li>
    <li><p>${v('challenge2')}</p>${smallArrow}<p>${v('fix2')}</p></li>
    <li><p>${v('challenge3')}</p>${smallArrow}<p>${v('fix3')}</p></li>
  </ol>
  <svg class="bug" viewBox="0 0 240 260" width="300" height="325" role="img" aria-label="A bug, like the ones we fix in code">
    <path d="M92 60 L74 26 M148 60 L166 26" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
    <path d="M70 118 H22 M170 118 H218 M70 164 L30 190 M170 164 L210 190 M74 82 L36 58 M166 82 L204 58" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
    <rect x="66" y="52" width="108" height="176" rx="54" fill="${CORAL}" stroke="${INK}" stroke-width="8"/>
    <path d="M120 100 V226 M68 100 H172" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
    <circle cx="100" cy="78" r="7" fill="${INK}"/><circle cx="140" cy="78" r="7" fill="${INK}"/>
  </svg>
</section>`;

/* ---------- 11. Results: attendance, drawn from the numbers ---------- */
const s11 = `<section class="slide s11" data-n="11" data-lit="8" data-new>
  <h2 class="title" data-title>Results</h2>
  <h3 class="att">Attendance at each workshop</h3>
  <div class="chart" id="chart-attendance" data-chart="attendance"></div>
  <dl>
    <div><dt>Satisfaction</dt><dd><b class="n">${v('surveyScore')}</b><span>out of 5, from ${v('surveyCount')} parent surveys.</span></dd></div>
    <div><dt>Budget</dt><dd><b class="n">${v('under')}</b><span>${v('underWord')} budget.</span></dd></div>
    <div><dt>Donation total</dt><dd><b class="n">${v('foodItems')}</b><span>food items for ${v('foodBank')}.</span></dd></div>
  </dl>
</section>`;

/* ---------- 12. Feedback and lessons: a parent's words ---------- */
const s12 = `<section class="slide s12" data-n="12" data-lit="8">
  <h2 class="title" data-title>Feedback and lessons</h2>
  <svg class="quo" viewBox="0 0 150 110" width="218" height="160" aria-hidden="true">
    <path d="M10 104 V62 C10 30 28 10 62 6 V30 C46 34 40 44 40 58 H62 V104 Z M88 104 V62 C88 30 106 10 140 6 V30 C124 34 118 44 118 58 H140 V104 Z" fill="${YEL}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  </svg>
  <div class="said"><p class="quote">${v('quote')}</p><p class="who">${v('quoteBy')}</p></div>
  <dl>
    <div><dt>What worked</dt><dd>${v('worked')}</dd></div>
    <div><dt>What didn't</dt><dd>${v('didnt')}</dd></div>
    <div><dt>Lesson learned</dt><dd>${v('lesson')}</dd></div>
    <div><dt>Next time</dt><dd>${v('nextTime')}</dd></div>
  </dl>
</section>`;

/* ---------- 13. Impact and thank you: where the food went ---------- */
const s13 = `<section class="slide blue s13" data-n="13" data-lit="8" data-layout="closing">
  ${sea([[1716, 236], [1640, 292, 62], [1150, 262, 62], [860, 610, 62], [930, 800, 62], [1790, 420, 62]])}
  <h2 class="impact" data-title><span class="num">${v('foodItems')}</span> food items</h2>
  <p class="for">for families in our community, through ${v('foodBank')}.</p>
  <p class="thanks">Thank you.</p>
  <p class="open">We are open to questions.</p>
  <p class="sources">Source: National Center for Education Statistics, School Survey on Crime and Safety, 2021-22.</p>
  <svg class="scene" viewBox="0 0 400 300" width="800" height="600" role="img" aria-label="Sparky the robot waving, next to a box of donated food, on an island">
    ${UI.land([[20, 96], [150, 96], [150, 60], [380, 60], [380, 226], [20, 226]], { color: 1, depth: 40, r: 26, ring: 26 })}
    ${UI.flagProp(344, 92, 56, YEL, 'check')}
    <g transform="translate(176 64) scale(1.62)">${foodBox(0, 10)}</g>
    ${UI.bot(34, 86, 124)}
  </svg>
</section>`;

module.exports = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13];
