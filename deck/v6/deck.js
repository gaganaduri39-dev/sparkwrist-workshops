/* SparkWrist Workshops: the FBLA Event Planning slides, the final copy, 13 slides.
 *
 * One slide for the opening, then the eight rows of the judges' rating sheet in the sheet's own order (two slides each
 * for Event Overview, Execution Summary and Evaluation & Reflection), and one to close. Each title is the row's name and
 * the line under it is the sheet's wording, so a judge can tick each item as it goes by.
 *
 * What changed from the fifth version: titles are pictures, so they survive a Canva import; the stacks of identical
 * boxes are gone; the room layout, the arrival route, the minute-by-minute plan and the goal bars are real diagrams.
 *
 * SAMPLES: a slide with a yellow "Sample" tag on the bottom strip holds made-up numbers, and anything in [brackets] is
 * a prompt for the team's own words. Both are listed in SAMPLES-TO-REPLACE.md. Everything else is a fact from
 * js/content.js, design/FACTS.md or the team's own permission form. */
const K = require('./kit.js');
const { C, F, T, W, GY, text, width, sticker, place, doodle, swoop, ground, sky, scene, box, block, frame, list, logoMark, heading, wordmark, rule, spot, polaroid, tag, bubble, paper, cssText, RNRUN, hash } = K;
const N = C.navy, B = C.blue, Y = C.yellow, WH = C.white, SOFT = '4A5B78', MIST = 'C9D9F8', ICE = 'C6DAFE';

const slides = [];
const add = (mode, items, notes) => slides.push({ bg: T[mode].bg, items: items.flat(Infinity).filter(Boolean), notes, mode });
const card = (x, y, w, h, mode = 'day', o = {}) => [block(x, y, w, h, mode, { fill: o.blockFill }), box(x, y, w, h, mode, o.box || {})];
// arrows: a fat solid one, and a thin pen one. rot 0 points right.
const fat = (cx, cy, size, color = B, rot = 0) => doodle('arrow-28', cx - size / 2, cy - size / 2, size, { rot: 45 + rot, color, name: 'Hand-drawn arrow' });
const pen = (cx, cy, size, color = N, rot = 0) => doodle('arrow-38', cx - size / 2, cy - size / 2, size, { rot: 45 + rot, color, fat: 2.6, name: 'Hand-drawn arrow' });
const mid = (t, x, y, w, h, o = {}) => text(t, x, y, w, h, Object.assign({ align: 'center', valign: 'middle', lineH: 1 }, o));
// a sticker, a heading and a line or two, straight on the background
const row = (mode, pic, x, y, w, headT, words, o = {}) => { const s = o.s || 128, tx = x + s + 28; return [
  sticker(pic, x, y + (o.dy || 0), s, { rot: o.rot || 0, name: 'Sticker: ' + headT }),
  text(headT, tx, y, w - s - 28, 56, { size: o.hs || 45, font: F.black, color: T[mode].accent, valign: 'middle', spacing: -0.8, lineH: 1, name: headT }),
  text(words, tx, y + 58, w - s - 28, o.wh || 98, { size: o.ws || 35, font: F.medium, color: T[mode].body, lineH: 1.06, name: headT + ': words' })
]; };
// The logo as a tilted sticker: plain shapes, so it stays editable.
const logoTile = (x, y, size, rot) => [
  { rect: true, x: x + 12, y: y + 12, w: size, h: size, fill: B, radius: 22, rot, name: 'Logo tile shadow' },
  { rect: true, x, y, w: size, h: size, fill: WH, line: N, lineW: 6, radius: 22, rot, name: 'Logo tile' },
  Object.assign(logoMark(x + size * 0.17, y + size * 0.17, size * 0.66), { rot })
];

/* 1. Title ------------------------------------------------------------------------------------------------- */
// The approved title scene: three centred lines that grow, the names under them, 3 canned goods on the strip.
const TITLE = (() => {
  const w = 1320, h = 448, X = (W - w) / 2, L = (t, cy, size, font, color, sp) => { const ww = width(t, font, size, sp); return [ww, cssText(t, (w - ww) / 2, cy - size / 2, size, font, color, sp)]; };
  const [, a] = L('FBLA EVENT PLANNING', 64, 60, F.head, N, 1.1), [, b] = L('SPARKWRIST', 162, 100, F.black, B, -0.8), [wc, c] = L('WORKSHOPS', 318, 180, F.black, N, -1.8);
  return { name: 'Title: SparkWrist Workshops', alt: 'FBLA Event Planning. SparkWrist Workshops', x: X, y: 84, w, h, html: `<div style="position:relative;width:${w}px;height:${h}px"><div id="t" style="position:absolute;left:${(w - wc) / 2 - 22}px;top:${318 - 80}px;width:${wc + 44}px;height:172px"></div>${a}${b}${c}</div>` + RNRUN(hash('WORKSHOPS'), ['t'], { type: 'highlight', animate: false, color: '#' + Y, padding: 0 }) };
})();
add('day', [
  ground('day'),
  sticker('spark', 1640, -74, 370, { rot: 10, name: 'Corner sticker' }),
  sticker('spark', 150, 84, 120, { rot: -12, name: 'Small spark' }), sticker('spark', 64, 196, 64, { rot: 10, name: 'Small spark' }),
  TITLE,
  text([['Gagan Aduri', N, { breakLine: true }], ['Krishay Kondapalli', N, { breakLine: true }], ['Woody Liu', N]], 560, 532, 800, 172, { size: 43, font: F.title, align: 'center', valign: 'middle', lineH: 1.1, name: 'Names' }),
  mid('Bridgeland High School', 560, 712, 800, 48, { size: 33, font: F.head }),
  place('laptop', 128, GY + 5, { h: 300 }),
  place('shield', 1718, GY + 5, { h: 400 }),
  place('can', 824, GY + 5, { h: 178 }), place('can', 960, GY + 5, { h: 194 }), place('can', 1096, GY + 5, { h: 178 }),
  text([['Still running', B, { font: F.black, breakLine: true }], ['every Monday and Tuesday', B]], 56, 496, 500, 100, { size: 36, font: F.title, lineH: 1.06, name: 'Note' }),
  doodle('curve-31', 172, 610, 44, { color: B, name: 'Hand-drawn arrow' })
], { title: 'Title', seconds: 10, covers: 'Introduction: the event, the team, the school', who: 'All three', say: 'Gagan: Hi, judges. I\'m Gagan. Krishay: I\'m Krishay. Woody: And I\'m Woody. We\'re from Bridgeland High School, and this is SparkWrist Workshops.' });

/* 2. Event Overview: the problem, then our solution in three steps ------------------------------------------ */
const step = (i, words, pic, fill, o = {}) => { const x = 110 + i * 600, w = 500; return [
  card(x, 738, w, 252, 'day', { blockFill: fill, box: { lineW: 5 } }),
  place(pic, x + w / 2, 806, Object.assign({ h: 156 }, o)),
  mid(`Step #${i + 1}`, x + 20, 806, w - 40, 60, { size: 52, font: F.black, spacing: -1, name: 'Step' }),
  mid(words, x + 14, 866, w - 28, 108, { size: 41, font: F.title, lineH: 1.04, name: 'Step: words' })
]; };
add('day', [
  scene('day'), heading('day', 'EVENT', 'OVERVIEW', 'We noticed a problem...'),
  doodle('underline-30', 116, 452, 500, { h: 60, color: Y, name: 'Marker strokes under the number' }),
  wordmark('31,254', 98, 244, 176, { marker: false }),
  text('internet crime reports', 690, 248, 1080, 78, { size: 62, font: F.black, color: B, valign: 'middle', spacing: -1.2, lineH: 1 }),
  text('to the FBI in 2025 came from people under 20, who lost $67.1 million', 690, 330, 1020, 118, { size: 45, font: F.title, lineH: 1.04 }),
  text('Source: FBI Internet Crime Complaint Center, 2025 Annual Report, page 6', 690, 456, 1100, 44, { size: 27, font: F.head, color: '24447A', lineH: 1.08 }),
  text('Our solution:', 110, 546, 380, 74, { size: 54, font: F.title, valign: 'middle', spacing: -0.8, lineH: 1 }),
  wordmark('SPARKWRIST', 446, 524, 92, { marker: false, color: B }), text('in three steps', 1040, 546, 420, 74, { size: 54, font: F.title, valign: 'middle', spacing: -0.8, lineH: 1 }),
  step(0, [['Bring', N, { breakLine: true }], ['3 canned goods', B, { font: F.black }]], 'can', Y),
  step(1, [['Get a ', N], ['wristband', B, { font: F.black }], [',', N, { breakLine: true }], ['your ticket in', N]], 'ticket', B),
  step(2, [['Learn to code', B, { font: F.black, breakLine: true }], ['and stay safe online', N]], 'laptop', Y),
  fat(666, 866, 54, N), fat(1266, 866, 54, N)
], { title: 'Event Overview: why this event', seconds: 36, covers: 'Event Overview: the rationale, and the event in three steps', who: 'Gagan', say: 'Two of us went to Sprague Middle School, so that\'s where we started. And we noticed a problem. In 2025, the FBI got more than 31,000 internet crime reports from people under 20. They lost more than $67 million. We can\'t stop the scammers, but we can teach middle schoolers how the tricks work. That\'s SparkWrist. You bring 3 canned goods. You get a wristband, your ticket in. Then you learn to code, and stay safe online.', tip: 'Hold up a real wristband when you say "You get a wristband".' });

/* 3. Event Overview ------------------------------------------------------------------------------------------- */
add('day', [
  scene('day'), heading('day', 'EVENT', 'OVERVIEW', 'Purpose, goals, target audience, event type'),
  row('day', 'bulb', 70, 262, 950, 'Purpose', 'Teach middle schoolers real Python by building safety tools, like a password\u00a0checker', { s: 150 }),
  row('day', 'backpack', 70, 448, 950, 'Target audience', '6th to 8th graders, starting with Sprague Middle School, where two of us went', { s: 150 }),
  row('day', 'calendar', 70, 634, 950, 'Event type', 'A free after-school workshop series with a canned goods drive', { s: 150 }),
  row('day', 'trophy', 70, 820, 950, 'Goals', [['Fill ', N], ['15 spots', B, { font: F.black }], [', collect ', N], ['90 canned goods', B, { font: F.black }], [' for MESA Outreach, finish ', N], ['6 projects', B, { font: F.black }]], { s: 150 }),
  frame('site-home.png', 1090, 268, 740, 'day', { name: 'our website, sparkwrist.xyz', blockFill: B }),
  text('We built our own website: sparkwrist.xyz', 1190, 650, 660, 52, { size: 32, font: F.title, color: B, valign: 'middle', lineH: 1 }),
  doodle('arrow-86', 1098, 658, 70, { rot: -20, color: B, fat: 2, name: 'Hand-drawn arrow' }),
  paper(1090, 764, 740, 224, { fill: Y, behind: N, rot: -1, pinSize: 84, pinDx: 296 }),
  text([['Why it fits together', N, { font: F.black, size: 42, breakLine: true }], ['Good habits start early, in middle school.', N, { breakLine: true }], ['A series gives time for real projects.', N, { breakLine: true }], ['Asking for cans, not money, keeps it free.', N]], 1122, 784, 680, 190, { size: 33, font: F.title, lineH: 1.03, rot: -1, name: 'Rationale' })
], { title: 'Event Overview', seconds: 24, covers: 'Event Overview: purpose, goals, target audience, event type, and why they fit together', who: 'Gagan', say: 'We teach 6th to 8th graders real Python by building safety tools, like a password checker. It\'s a series, because nobody learns to code in one day. We set three goals for the school year: fill 15 spots, finish 6 projects, and collect 90 canned goods for MESA Outreach, [what they do, in five words].' });

/* 4. Planning Process ----------------------------------------------------------------------------------------- */
// The approved climbing timeline: each stage is taller and a shade stronger, with a hand-drawn arrow to the next.
const SX = 540, SW = 272, SP = 264, TOP = [728, 673, 643, 608, 553], TINT = [WH, 'DCE8FF', 'C6DAFE', 'A9C8FF', Y];
const STAGES = [                                   // the bar | in the words is a line break
  ['Week 1', 'Team roles set', 'hands', { h: 128 }, 'underline-15'],
  ['Weeks 2 to 3', 'Room 2008 and|permission slip', 'door', { h: 152 }, 'underline-17'],
  ['Weeks 4 to 6', '6 lesson plans,|website built', 'laptop', { w: 212 }, 'underline-11'],
  ['Weeks 7 to 8', 'Flyer and email|to the principal', 'megaphone', { w: 214 }, 'underline-15'],
  ['Since [date]', 'Every Monday|and Tuesday', 'rocket', { h: 270, rot: -45 }, 'underline-17']
];
const midOf = (i) => SX + i * SP + SW / 2;
const bars = STAGES.map((st, i) => ({ rect: true, x: SX + i * SP, y: TOP[i], w: SW, h: GY - TOP[i] + 40, fill: TINT[i], line: N, lineW: 4, radius: 18, name: 'Stage ' + (i + 1) }));
const inBars = STAGES.map(([when, what, pic, size, line], i) => { const w = Math.min(230, Math.round(width(when, F.black, 40, -0.7) * 1.1)); return [
  mid(when, SX + i * SP + 6, TOP[i] + 14, SW - 12, 52, { size: 40, font: F.black, spacing: -0.7, name: 'Stage: when' }),
  doodle(line, midOf(i) - w / 2, TOP[i] + 68, w, { h: 15, fat: w < 180 ? 4 : 0, color: i === 4 ? N : B, name: 'Hand-drawn underline' }),
  text(what.split('|').map((ln, k, all) => [ln, N, k < all.length - 1 ? { breakLine: true } : {}]), SX + i * SP + 8, TOP[i] + 88, SW - 16, 82, { size: 31, font: F.title, align: 'center', lineH: 1.06, name: 'Stage: what' }),
  place(pic, midOf(i), GY + 5, size)
]; });
const hop = (i) => { const join = SX + (i + 1) * SP + 4; return swoop('curve-4', [join - 64, TOP[i] - 14], [join + 62, TOP[i + 1] - 14], { color: N, fat: 2 }); };
add('day', [
  sky('day', { right: 'calendar', size: 250 }), heading('day', 'PLANNING', 'PROCESS', 'Timeline, task assignments, planning meetings'),
  bars, ground('day'),
  text('Planning meetings', 60, 268, 440, 56, { size: 42, font: F.black, valign: 'middle', spacing: -0.8, lineH: 1, name: 'Heading: planning meetings' }),
  text([['[8 weekly meetings,', N, { breakLine: true }], ['notes after each one]', N]], 60, 330, 440, 88, { size: 34, font: F.title, lineH: 1.06, name: 'Our meetings' }),
  polaroid('A close-up of one page of our meeting notes', 'Our notes from [date]', 72, 478, 392, 492, { rot: -3, back: Y }),
  text('Task assignments', 540, 268, 700, 56, { size: 42, font: F.black, valign: 'middle', spacing: -0.8, lineH: 1 }),
  list([[['Gagan', true], [': website and lessons', false]], [['Krishay', true], [': room and permission slips', false]], [['Woody', true], [': flyers and outreach', false]]], 552, 340, 860, 'day', { size: 40, gap: 66, iconSize: 58 }),
  text('Timeline', 540, 660, 260, 56, { size: 42, font: F.black, valign: 'middle', spacing: -0.8, lineH: 1 }),
  inBars, [0, 1, 2, 3].map(hop),
  place('flag', 1812, TOP[4] + 5, { h: 150 }),
  text([['Coming up:', N, { breakLine: true }], ['Showcase Day', B, { font: F.black, size: 40 }]], 1380, 380, 344, 100, { size: 34, font: F.title, align: 'right', lineH: 1.02, name: 'What is next' }),
  tag('Sample: put in your own weeks and jobs')
], { title: 'Planning Process', seconds: 29, covers: 'Planning Process: timeline, task assignments, documented planning meetings', who: 'Krishay, then each of you says your own job', say: 'Krishay: We had [8 weekly meetings], with notes after each one. Here\'s a page. I [booked Room 2008 and wrote the permission slip]. Gagan: I [built the website and 6 lesson plans]. Woody: I [made the flyer and emailed the principal]. Krishay: We opened on [date], and now we run every Monday and Tuesday. It ends with Showcase Day, when students present their projects to their families.', tip: 'Put one page of your real meeting notes on the table when you say "Here\'s a page".' });

/* 5. Budget ---------------------------------------------------------------------------------------------------- */
const money = (y, pic, what, more, amt, o = {}) => [
  sticker(pic, 112, y, 96, { edge: false, rot: o.rot || 0 }),
  text(what, 232, y + 2, 400, 48, { size: 38, font: F.black, valign: 'middle', spacing: -0.5, lineH: 1 }),
  text(more, 232, y + 50, 580, 44, { size: 29, font: F.medium, color: SOFT, valign: 'middle', lineH: 1 }),
  text(amt, 640, y + 2, 236, 56, { size: o.size || 44, font: F.black, color: N, align: 'right', valign: 'middle', lineH: 1 })
];
const spent = (i, pic, what, plan, n) => { const y = 366 + i * 63; return [
  sticker(pic, 984, y - 3, 64, { edge: false }),
  text(what, 1066, y, 440, 58, { size: 35, font: F.title, valign: 'middle', lineH: 1 }),
  text('$' + plan, 1520, y, 140, 58, { size: 38, font: F.title, color: SOFT, align: 'right', valign: 'middle', lineH: 1, name: 'Planned' }),
  text('$' + n, 1680, y, 134, 58, { size: 41, font: F.black, align: 'right', valign: 'middle', lineH: 1, name: 'Spent' })
]; };
const sum = (x, w, n, cap, color = N) => [mid(n, x, 800, w, 126, { size: 118, font: F.black, color, spacing: -2.6, name: cap }), mid(cap, x, 924, w, 48, { size: 34, font: F.title, color: SOFT })];
add('day', [
  scene('day', { right: 'money', size: 280 }), heading('day', '', 'BUDGET', 'Full income/expense breakdown: donations, in-kind, revenue', { size: 128 }),
  paper(84, 266, 820, 500, { behind: B, pin: 'clip', pinDx: 340, pinSize: 92, pinRot: 40, pinUp: 0.42 }),
  text('Money in', 116, 276, 500, 60, { size: 46, font: F.black, color: B, valign: 'middle', spacing: -0.8, lineH: 1 }),
  money(346, 'heart', 'Donations', 'from [who donated]', '$130'),
  money(456, 'school', 'In-kind support', 'Room 2008 and teacher supervision', '[$ value]', { size: 40 }),
  money(566, 'ticket', 'Revenue', 'Wristbands are earned, never sold', '$0'),
  rule(116, 690, 756), text('Total cash in', 116, 698, 440, 60, { size: 42, font: F.black, valign: 'middle', lineH: 1 }), text('$130', 600, 698, 276, 60, { size: 50, font: F.black, color: B, align: 'right', valign: 'middle', lineH: 1 }),
  paper(954, 266, 882, 500, { behind: Y, pin: 'clip', pinDx: 372, pinSize: 92, pinRot: 40, pinUp: 0.42 }),
  text('Money out', 984, 276, 400, 60, { size: 46, font: F.black, color: B, valign: 'middle', spacing: -0.8, lineH: 1 }), text('[We kept every receipt]', 1250, 281, 430, 54, { size: 31, font: F.title, color: SOFT, valign: 'middle', lineH: 1, name: 'Receipts' }),
  text('Planned', 1500, 326, 160, 40, { size: 29, font: F.title, color: SOFT, align: 'right', valign: 'middle', lineH: 1 }), text('Spent', 1680, 326, 134, 40, { size: 29, font: F.title, align: 'right', valign: 'middle', lineH: 1 }),
  spent(0, 'pizza', 'Pizza, donuts and drinks', 65, 60), spent(1, 'ticket', 'Wristbands', 28, 24), spent(2, 'laptop', 'Website domain', 12, 12), spent(3, 'megaphone', 'Flyer printing', 15, 10), spent(4, 'pencil', 'Supplies', 10, 6),
  rule(986, 690, 828), text('Total out', 986, 698, 400, 60, { size: 42, font: F.black, valign: 'middle', lineH: 1 }), text('$130', 1500, 698, 160, 60, { size: 42, font: F.title, color: SOFT, align: 'right', valign: 'middle', lineH: 1, name: 'Planned: total' }), text('$112', 1664, 698, 150, 60, { size: 50, font: F.black, color: B, align: 'right', valign: 'middle', lineH: 1 }),
  sum(84, 330, '$130', 'budget'), mid('−', 414, 800, 90, 126, { size: 100, font: F.black, color: B }), sum(504, 320, '$112', 'spent'), mid('=', 824, 800, 100, 126, { size: 100, font: F.black, color: B }),
  mid('$18', 924, 800, 260, 126, { size: 118, font: F.black, spacing: -2.6, name: 'What is left' }),
  wordmark('UNDER BUDGET', 1204, 808, 84), text('so far, and workshops are still running', 1190, 924, 650, 48, { size: 33, font: F.title, color: SOFT, valign: 'middle', lineH: 1 }),
  tag()
], { title: 'Budget', seconds: 33, covers: 'Budget: income and expenses by category, donations, in-kind support, revenue, and the outcome', who: 'Woody', say: 'Here\'s every dollar. We raised $[130], donated by [who]. Our in-kind support is Room 2008 and two supervising teachers, worth about $[value]. Revenue is zero, on purpose. You earn a wristband with canned goods. We never sell one. We planned every line before we bought anything, and the biggest is food: pizza, donuts and drinks. We spent $[112], so we\'re $[18] under budget.', tip: 'Put the folder with your receipts on the table. Skip the line about planning if you didn\'t set the amounts first.' });

/* 6. Logistics -------------------------------------------------------------------------------------------------- */
// The room, drawn to be read across a table: walls, door, screen, five tables of three, who stands where.
const PX = 84, PY = 262, PW = 1010, PH = 572;
const tbl = (x, y) => [{ rect: true, x: PX + x, y: PY + y, w: 238, h: 72, fill: C.sky, line: B, lineW: 3, radius: 10, name: 'Table' }, [0, 1, 2].map((i) => [sticker('laptop', PX + x + 12 + i * 74, PY + y + 4, 64, { edge: false, name: 'Laptop' }), { rect: true, x: PX + x + 22 + i * 74, y: PY + y + 80, w: 46, h: 36, fill: B, radius: 12, name: 'Student seat' }])];
const dot = (x, y, fill, name) => ({ oval: true, x: PX + x, y: PY + y, w: 46, h: 46, fill, line: N, lineW: 3, name });
const say6 = (t, x, y, w, o = {}) => text(t, PX + x, PY + y, w, 40, Object.assign({ size: 28, font: F.head, valign: 'middle', lineH: 1 }, o));
const R6 = { s: 136, hs: 46, ws: 35, wh: 96 };
const way = (i, pic, size, headT, words, dx = 0) => { const x = 84 + i * 462; return [
  place(pic, x + 62 + dx, GY + 5, size),
  text(headT, x + 142, 872, 260, 52, { size: 38, font: F.black, color: Y, valign: 'middle', spacing: -0.5, lineH: 1, name: headT }),
  text(words, x + 142, 924, 268, 80, { size: 29, font: F.medium, color: WH, lineH: 1.04, name: headT + ': words' })
]; };
add('night', [
  scene('night', { right: 'alarm', size: 270 }), heading('night', '', 'LOGISTICS', 'Venue, vendors, staffing, layout diagrams', { size: 128 }),
  block(PX, PY, PW, PH, 'night', { fill: B, radius: 10 }), { rect: true, x: PX, y: PY, w: PW, h: PH, fill: WH, radius: 10, name: 'Plan sheet' },
  { rect: true, x: PX + 18, y: PY + 18, w: PW - 36, h: PH - 36, fill: 'F6FAFF', line: N, lineW: 5, name: 'The walls of Room 2008' },
  text([['Room 2008', B, { font: F.black, size: 38, breakLine: true }], ['15 seats, 5 tables of 3', N]], PX + 42, PY + 34, 330, 88, { size: 27, font: F.head, lineH: 1.02, name: 'Layout title' }),
  { rect: true, x: PX + 372, y: PY + 30, w: 270, h: 16, fill: N, radius: 6, name: 'Projector screen' }, say6('Projector screen', 372, 48, 270, { align: 'center' }),
  dot(484, 94, Y, 'Leader'), say6('1 leader teaches', 540, 97, 250),
  tbl(60, 176), tbl(386, 176), tbl(712, 176), tbl(239, 346), tbl(533, 346),
  dot(319, 240, Y, 'Leader'), dot(645, 240, Y, 'Leader'), say6('2 leaders help', 558, 296, 220, { align: 'center' }),
  { rect: true, x: PX + 58, y: PY + 356, w: 138, h: 70, fill: Y, line: N, lineW: 3, radius: 10, name: 'Canned goods table' }, [0, 1, 2].map((i) => place('can', PX + 86 + i * 41, PY + 418, { h: 54 })), say6('Canned goods', 25, 430, 204, { align: 'center' }),
  { rect: true, x: PX + 814, y: PY + 356, w: 138, h: 70, fill: Y, line: N, lineW: 3, radius: 10, name: 'Snack table' }, sticker('pizza', PX + 820, PY + 358, 66, { edge: false }), sticker('donut', PX + 882, PY + 360, 60, { edge: false }), say6('Snacks', 814, 430, 138, { align: 'center' }),
  { rect: true, x: PX + 52, y: PY + PH - 26, w: 160, h: 18, fill: Y, line: N, lineW: 3, name: 'Door' }, say6('Door', 52, PH - 68, 160, { align: 'center' }),
  dot(232, PH - 78, N, 'Teacher'), dot(286, PH - 78, N, 'Teacher'), say6('2 teachers supervise', 344, PH - 75, 300),
  row('night', 'school', 1140, 278, 720, 'Venue', 'Room 2008, Bridgeland High\u00a0School', R6),
  row('night', 'clipboard', 1140, 466, 720, 'Staffing', '3 of us teach. Mr.\u00a0Mosley and Mr.\u00a0Watson supervise.', R6),
  row('night', 'bag', 1140, 654, 720, 'Vendors', [['Wristbands: [who]', WH, { breakLine: true }], ['Flyers: [who]', WH, { breakLine: true }], ['Pizza and donuts: [who], by [time]', WH]], Object.assign({}, R6, { wh: 134 })),
  way(0, 'backpack', { h: 116 }, '3:10 PM', 'Drop-off, right after middle school'), way(1, 'door', { h: 120 }, '55 minutes', 'In the room the whole time'), way(2, 'shield', { h: 116 }, '4:05 PM', 'Wait inside, with a\u00a0teacher'), way(3, 'car', { w: 132 }, 'To the car', 'A teacher walks each student out', -20),
  [0, 1, 2].map((i) => pen(84 + (i + 1) * 462 - 38, 898, 56, B)),
  tag('Sample layout')
], { title: 'Logistics', seconds: 28, covers: 'Logistics: venue, vendors, staffing, a layout diagram, and the arrival and pick-up route', who: 'Krishay', say: 'This is Room 2008, with 15 seats, one for every spot. One of us teaches, and two walk around and help. Mr. Mosley and Mr. Watson supervise. Our vendors are [wristband maker], [print shop] and [pizza place]. Along the bottom is every student\'s route: in at 3:10, done at 4:05, and a teacher walks them out to the car.' });

/* 7. Marketing & Promotion ---------------------------------------------------------------------------------- */
const voice = (i, pic, to, words) => { const y = 262 + i * 218; return [
  sticker(pic, 700, y + 24, 116), bubble(866, y, 440, 164, { at: 76, line: B }),
  text(to, 892, y + 14, 400, 46, { size: 34, font: F.black, color: B, valign: 'middle', spacing: -0.5, lineH: 1, name: to }),
  text(words, 892, y + 64, 398, 84, { size: 30, font: F.title, lineH: 1.03, name: to + ': the message' })
]; };
const count = (i, n, what) => { const y = 346 + i * 178; return [
  text(n, 1392, y, 210, 104, { size: 96, font: F.black, valign: 'middle', spacing: -2.4, lineH: 1, name: what }),
  text(what, 1606, y, 220, 104, { size: 34, font: F.title, valign: 'middle', lineH: 1.02, name: what }),
  i < 2 ? fat(1452, y + 138, 58, B, 90) : null
]; };
add('night', [
  scene('night', { right: 'megaphone', size: 270 }), heading('night', 'MARKETING &', 'PROMOTION', 'Targeted strategies used to promote the event'),
  frame('flyer.png', 84, 268, 330, 'night', { name: 'our flyer for Sprague families', blockFill: Y, line: WH }).map((el) => el && Object.assign(el, { rot: -4 })),
  frame('site-home.png', 236, 594, 430, 'night', { name: 'our website', blockFill: B, line: WH }).map((el) => el && Object.assign(el, { rot: 3 })),
  text([['3 platforms: ', Y, { font: F.black }], ['a flyer with a QR code, our website, and email', WH]], 84, 896, 590, 96, { size: 33, font: F.title, lineH: 1.06, name: 'Platforms' }),
  voice(0, 'backpack', 'To students', 'Crack secret codes, build a quiz game, get a\u00a0wristband.'),
  voice(1, 'house', 'To parents', "It's free. A teacher walks your child to your\u00a0car."),
  voice(2, 'school', 'To the principal', 'Only 15 spots, for Sprague students, right after school.'),
  paper(1360, 262, 480, 600, { behind: B, rot: 0 }),
  text('How we measured it', 1392, 284, 430, 58, { size: 40, font: F.black, color: B, valign: 'middle', spacing: -0.8, lineH: 1 }),
  count(0, '300', 'flyers given\u00a0out'), count(1, '85', 'QR code scans'), count(2, '15', 'sign-ups: every spot'),
  place('can', 760, GY + 5, { h: 112 }), place('can', 836, GY + 5, { h: 124 }), place('can', 912, GY + 5, { h: 112 }),
  text([['New idea: ', Y, { font: F.black }], ['you earn your ticket with 3 canned goods, and our website counts every can', WH]], 980, 896, 850, 96, { size: 35, font: F.title, lineH: 1.04, name: 'New idea' }),
  tag()
], { title: 'Marketing & Promotion', seconds: 35, covers: 'Marketing & Promotion: tailored messaging, varied platforms, measurable outreach, innovation', who: 'Woody', say: 'We told three groups three different things. Students: crack secret codes and get a wristband. Parents: it\'s free, and a teacher walks your child to your car. The principal: only 15 spots, right after school. We used a flyer with a QR code, our website, and email, and we counted: [300] flyers, [85] scans, [15] sign-ups. The new idea is the ticket. You can\'t buy it. You earn it with 3 canned goods, and our website counts every can.' });

/* 8. Legal & Risk Management ------------------------------------------------------------------------------- */
const ifs = (i, pic, bad, good) => { const y = 316 + i * 106; return [
  sticker(pic, 900, y, 92), text(bad, 1016, y - 2, 830, 48, { size: 35, font: F.black, color: WH, valign: 'middle', spacing: -0.4, lineH: 1, name: 'If: ' + bad }),
  text(good, 1016, y + 44, 850, 50, { size: 36, font: F.title, color: Y, valign: 'middle', lineH: 1, name: 'Then: ' + good }), i < 4 ? rule(1016, y + 96, 820, '2F4F86', 3) : null
]; };
const TICKS = ['Emergency contact', 'Adults allowed to pick up', 'Allergies and medical needs', 'Yes or no to photos', "Parent's signature"];
add('night', [
  scene('night', { right: 'shield', size: 270 }), heading('night', 'LEGAL & RISK', 'MANAGEMENT', 'Contracts, insurance, permits, safety plans'),
  paper(92, 268, 700, 350, { behind: B, rot: -1.2 }),
  text('Contract: the permission slip', 130, 288, 640, 56, { size: 41, font: F.black, color: B, valign: 'middle', spacing: -0.7, lineH: 1, rot: -1.2 }),
  TICKS.map((t, i) => [sticker('check', 128 + i * 0.9, 353 + i * 50, 42, { edge: false, rot: -1.2, name: 'Tick' }), text(t, 188 + i, 349 + i * 50, 560, 48, { size: 33, font: F.title, valign: 'middle', lineH: 1, rot: -1.2 })]),
  row('night', 'umbrella', 92, 654, 730, 'Insurance', '[What covers the sessions]', { s: 92, hs: 40, ws: 32, wh: 48 }),
  row('night', 'idcard', 92, 758, 730, 'Permits', '[Who approved the room, and when]', { s: 92, hs: 40, ws: 32, wh: 48 }),
  text('Our risk plan: if this happens...', 900, 250, 900, 58, { size: 43, font: F.black, color: WH, valign: 'middle', spacing: -0.7, lineH: 1 }),
  ifs(0, 'alarm', 'A parent is late', 'The student waits inside with a teacher'),
  ifs(1, 'door', 'Someone not on the slip comes', 'The student stays with us'),
  ifs(2, 'bandage', 'A student is hurt or sick', 'Teachers call the parent, and 911 if needed'),
  ifs(3, 'pizza', 'A student has a food allergy', 'Their slip tells us before we serve food'),
  ifs(4, 'phone', 'A student overshares online', 'Made-up nicknames only, never real names'),
  { rect: true, x: 92, y: 872, w: 1748, h: 126, fill: Y, radius: 14, name: 'Safety plan' }, place('shield', 190, 989, { h: 108 }),
  text([['Safety plan: no one waits outside', N, { font: F.black, size: 44, breakLine: true }], ['A teacher walks each student to an adult named on the slip', N]], 290, 874, 1530, 122, { size: 38, font: F.title, valign: 'middle', lineH: 1.03, name: 'Safety plan: words' })
], { title: 'Legal & Risk Management', seconds: 35, covers: 'Legal & Risk Management: contracts, insurance, permits, safety plan, documentation, risk scenarios', who: 'Krishay', say: 'Our contract is the permission slip, signed by a parent for every student. For insurance, [say what covers the sessions]. For permits, [say who approved the room, and when]. Then we asked: what could go wrong? If someone who isn\'t on the slip shows up, the student stays with us. If a student gets hurt, a teacher calls the parent. Student accounts never ask for a real name or an email. And nobody ever waits outside.', tip: 'Lay a blank permission slip and the room approval on the table when you say "Our contract".' });

/* 9. Execution Summary: the date, the photos, and one session minute by minute ------------------------------ */
// The real run sheet of the first workshop, drawn to scale: 32 px for each minute.
const RUN = [[5, 'Cans in', Y, N], [4, 'Log in', ICE, N], [21, 'Learn: guess what the code|does, run it, change it', B, WH], [12, 'Code lab:|fix real bugs', ICE, N], [9, 'Build a|codename maker', B, WH], [4, 'Quiz', Y, N]];
let at9 = 0;
const runBar = RUN.map(([m, words, fill, ink], i) => { const x = 80 + at9 * 32, w = m * 32; at9 += m; return [
  { rect: true, x, y: 800, w: w - 6, h: 84, fill, radius: 10, name: 'Minutes: ' + words.replace(/\|/g, ' ') },
  mid(i === 0 || m > 8 ? `${m} min` : `${m}`, x, 800, w - 6, 84, { size: 38, font: F.black, color: ink, name: 'Minutes' }),
  text(words.split('|').map((ln, k, all) => [ln, WH, k < all.length - 1 ? { breakLine: true } : {}]), x - (m < 6 ? 6 : 0), 896, w + (m < 6 ? 12 : -6), 100, { size: 32, font: F.title, color: WH, align: 'center', lineH: 1.02, name: 'What happens' })
]; });
add('night', [
  scene('night', { right: 'camera', size: 270 }), heading('night', 'EXECUTION', 'SUMMARY', 'Date of event, and photos'),
  polaroid('One of you teaching, students at their laptops. Only students whose slip says yes to photos.', '[Name] teaching in Room 2008', 92, 290, 660, 410, { rot: -1.5, back: Y }),
  polaroid('The canned goods table, filling up', 'Cans for MESA Outreach', 810, 292, 480, 410, { rot: 1.5, back: B }),
  polaroid('A teacher walking a student out', 'Pick-up at 4:05 PM', 1344, 290, 480, 410, { rot: -1.5, back: Y }),
  text([['First workshop: [date]. ', Y, { font: F.black }], ['[N] so far. Here is day one, minute by minute:', WH]], 80, 734, 1700, 56, { size: 39, font: F.title, valign: 'middle', lineH: 1, name: 'One session' }),
  runBar
], { title: 'Execution Summary: the day', seconds: 24, covers: 'Execution Summary: date of the event, photo evidence, how it ran', who: 'Gagan', say: 'Our first workshop was on [date], and we\'ve run [N] so far. Here\'s [name], teaching. [One true moment from that day: something a student made, asked or said.] This bar is day one, minute by minute. 42 of the 55 minutes are spent on code.', tip: 'Don\'t say any student\'s name.' });

/* 10. Execution Summary: challenges ------------------------------------------------------------------------ */
// Three we caught while planning, and one solved live: the wide column, because the sheet asks for real-time problem solving.
const COLS = [[80, 372, -1.2], [478, 372, 0.9], [876, 372, -0.7], [1274, 566, 0.8]];
const hurdle = (i, pic, bad, good, learned) => { const [x, w, rot] = COLS[i], big = i === 3 ? 42 : 36; return [
  box(x, 326, w, 160, 'night', { lineW: 4 }), sticker(pic, x + w - 84, 266, 104, { rot: 7 }),
  text(bad, x + 26, 336, w - 44, 140, { size: big, font: F.black, color: WH, valign: 'middle', spacing: -0.4, lineH: 1.04, name: 'Challenge' }),
  fat(x + w / 2, 532, 54, Y, 90),
  { rect: true, x: x + 12, y: 588, w, h: 160, fill: B, radius: 6, rot, name: 'Note, behind' }, { rect: true, x, y: 576, w, h: 160, fill: Y, radius: 6, rot, name: 'Note' },
  text(good, x + 26, 586, w - 44, 140, { size: big, font: F.black, valign: 'middle', spacing: -0.4, lineH: 1.04, rot, name: 'What we did' }),
  sticker('bulb', x - 8, 784, 104), text('We learned', x + 98, 790, 300, 40, { size: 30, font: F.title, color: Y, valign: 'middle', lineH: 1 }),
  text(learned, x + 98, 834, w - 98, 130, { size: 36, font: F.title, color: WH, lineH: 1.06, name: 'What we learned' })
]; };
add('night', [
  scene('night', { right: 'camera', size: 270 }), heading('night', 'EXECUTION', 'SUMMARY', 'Challenges and how they were handled'),
  text('Before day one', 80, 260, 700, 52, { size: 40, font: F.title, color: MIST, valign: 'middle', lineH: 1 }), text('During a workshop', 1274, 260, 440, 52, { size: 40, font: F.title, color: MIST, valign: 'middle', lineH: 1 }),
  hurdle(0, 'alarm', 'Drop-off was too\u00a0early', 'We moved it to 3:10\u00a0PM', 'Check their bell schedule\u00a0first'),
  hurdle(1, 'can', 'Donated food could\u00a0spoil', 'Every flyer now says canned\u00a0goods', 'Say exactly what to\u00a0bring'),
  hurdle(2, 'laptop', 'Beginners had nothing\u00a0installed', 'Python runs in the\u00a0browser', 'Make the first step\u00a0easy'),
  hurdle(3, 'warning', '[Something that went wrong in a\u00a0session]', '[What you did on the\u00a0spot]', '[What you changed\u00a0after]')
], { title: 'Execution Summary: challenges', seconds: 37, covers: 'Execution Summary: challenges, how they were handled, and what we learned', who: 'Gagan, then whoever fixed the last one', say: 'Not everything went to plan. Drop-off was before middle school even lets out, so we moved it. We asked for food, but food can spoil, so now we say canned goods. And beginners had nothing installed, so our website runs Python in the browser. The one who fixed it: Then in one workshop, [what went wrong]. So I [what you did on the spot]. Now we [what you do every time].', tip: 'Spend the most time on the last one. The rating sheet asks for real-time problem solving.' });

/* 11. Evaluation & Reflection: the numbers ------------------------------------------------------------------ */
const came = (i, label, n) => { const h = Math.round(n * 17), x = 176 + i * 172; return [
  { rect: true, x, y: 660 - h, w: 128, h, fill: i === 3 ? Y : B, radius: 10, name: `Bar: ${label}, ${n} students` },
  mid(String(n), x - 10, 660 - h - 62, 148, 60, { size: 50, font: F.black, spacing: -1, name: 'Students at ' + label }),
  mid(label, x - 20, 676, 168, 44, { size: 33, font: F.title, color: SOFT })
]; };
const goalBar = (i, n, g, what) => { const y = 328 + i * 142, w = 868; return [
  text([[String(n), B, { font: F.black, size: 56 }], [` of ${g} `, N, { font: F.black, size: 40 }], [what, N]], 968, y, w, 66, { size: 36, font: F.title, valign: 'middle', lineH: 1, name: 'Goal: ' + what }),
  { rect: true, x: 968, y: y + 70, w, h: 44, fill: WH, line: N, lineW: 4, radius: 12, name: 'Goal bar' },
  { rect: true, x: 972, y: y + 74, w: Math.round((w - 8) * n / g), h: 36, fill: n === g ? Y : B, radius: 9, name: 'Goal bar, filled: ' + what }
]; };
add('day', [
  scene('day', { right: 'trophy', size: 270 }), heading('day', 'EVALUATION &', 'REFLECTION', 'Attendance and satisfaction metrics, budget outcome (under/over)'),
  card(84, 270, 800, 462, 'day', { blockFill: B }),
  text('From 9 to 15 students: [why it grew]', 120, 282, 740, 56, { size: 38, font: F.black, color: B, valign: 'middle', spacing: -0.7, lineH: 1 }),
  [['Day 1', 9], ['Day 2', 12], ['Day 3', 14], ['Day 4', 15]].map(([l, n], i) => came(i, l, n)), rule(140, 660, 688),
  mid('4.8', 84, 774, 280, 150, { size: 146, font: F.black, spacing: -3, name: 'Satisfaction' }),
  [0, 1, 2, 3, 4].map((i) => sticker('star', 384 + i * 98, 762, 98, { name: 'Star' })),
  text([['out of 5 from 15 students', N, { font: F.black, size: 38, breakLine: true }], ['and 4.7 from 12 parents', SOFT]], 392, 868, 540, 112, { size: 34, font: F.title, lineH: 1.04, name: 'Satisfaction: words' }),
  text('Our three goals', 968, 262, 700, 58, { size: 43, font: F.black, color: B, valign: 'middle', spacing: -0.7, lineH: 1 }),
  goalBar(0, 15, 15, 'spots filled'), goalBar(1, 45, 90, 'canned goods so far'), goalBar(2, 3, 6, 'projects, average grade 3.5 of 4'),
  paper(968, 780, 868, 208, { fill: Y, behind: N, rot: -0.8, pinSize: 84, pinDx: 350, pinUp: 0.48 }),
  mid('$18', 996, 792, 280, 180, { size: 138, font: F.black, spacing: -3, rot: -0.8, name: 'Budget outcome' }),
  text([['under budget', N, { font: F.black, size: 52, breakLine: true }], ['$112 spent of $130', N]], 1290, 800, 380, 166, { size: 37, font: F.title, valign: 'middle', lineH: 1.04, rot: -0.8, name: 'Budget outcome: words' }),
  sticker('money', 1662, 812, 150, { rot: 8, edge: false }),
  tag()
], { title: 'Evaluation & Reflection: the numbers', seconds: 33, covers: 'Evaluation & Reflection: attendance and satisfaction metrics, budget outcome, each goal against its result', who: 'Woody', say: 'So, did it work? We went from [9] students to [15], because [the real reason]. Students rated us [4.8] out of 5. Now our goals. All [15] spots are filled. We have [45] of 90 canned goods so far. And [3] of 6 projects are done, with an average grade of [3.5] out of 4, so they\'re really learning it. We\'re also $[18] under budget.', tip: 'Put the filled-in surveys on the table, with no names showing.' });

/* 12. Evaluation & Reflection: feedback and lessons --------------------------------------------------------- */
const lesson = (i, rot, fill, headT, words) => { const x = 84 + i * 596, w = 556; return [
  paper(x, 670, w, 312, { fill, behind: i === 1 ? B : N, rot, pin: i === 2 ? 'pushpin' : false, pinDx: 208 }),
  text([[headT, N, { font: F.black, size: 45, breakLine: true }], [words, N]], x + 32, 692, w - 58, 278, { size: 38, font: F.title, lineH: 1.07, rot, name: headT })
]; };
add('day', [
  scene('day', { right: 'trophy', size: 270 }), heading('day', 'EVALUATION &', 'REFLECTION', 'Lessons learned, recommendations, evidence of attendee feedback'),
  polaroid('A screenshot of your survey results', 'Our survey, [date]', 92, 276, 496, 344, { rot: -2, back: B, capSize: 30 }),
  bubble(690, 262, 540, 262, { tail: 'down', at: 60 }), text('["A parent\'s own words from the survey."]', 722, 278, 480, 226, { size: 37, font: F.title, valign: 'middle', lineH: 1.08, name: 'Parent quote' }),
  sticker('house', 660, 534, 96), text('[Parent of a 7th grader]', 776, 558, 460, 50, { size: 34, font: F.head, color: SOFT, valign: 'middle', lineH: 1 }),
  bubble(1290, 262, 540, 262, { tail: 'down', at: 60 }), text('["A student\'s own words."]', 1322, 278, 480, 226, { size: 37, font: F.title, valign: 'middle', lineH: 1.08, name: 'Student quote' }),
  sticker('backpack', 1262, 534, 96), text('[6th grader]', 1378, 558, 460, 50, { size: 34, font: F.head, color: SOFT, valign: 'middle', lineH: 1 }),
  lesson(0, -1.2, Y, 'What worked', '[The trade: 3 canned goods for a wristband. Everyone brought theirs.]'),
  lesson(1, 0.8, WH, 'What did not', '[We reached 45 of 90 cans. One round of 3 each was not enough.]'),
  lesson(2, -0.8, ICE, 'What we will do next', '[A second round of cans: 45 more makes 90. After every workshop: a short survey, and one\u00a0fix.]'),
  tag('Sample: use your own words')
], { title: 'Evaluation & Reflection: feedback and lessons', seconds: 36, covers: 'Evaluation & Reflection: evidence of attendee feedback, lessons learned, improvement recommendations', who: 'Woody, then all three', say: 'Woody: Here\'s what a parent told us. [Read the parent quote.] And a student. [Read the student quote.] Gagan: What worked was [the trade: 3 canned goods for a wristband]. Krishay: What didn\'t work was [one round of cans. It only got us to 45]. Woody: So next, [we\'re running a second round to reach 90. And after every workshop we\'ll do a short survey and fix one thing].' });

/* What a judge may ask, with honest answers. Goes in the notes of the last slide, which stays up for the questions. */
const QA = [
  ['Gagan', 'How do your lessons fix the problem on your second slide?', 'Students build the defenses themselves. They make a password checker and a phishing quiz game, so they learn how the tricks work by coding them.'],
  ['Gagan', 'What were those FBI reports about?', 'The biggest type was extortion, 13,110 reports. Then personal data breaches, 2,601, and phishing, 2,380. We teach students to keep private information private, and to spot a message that\'s trying to trick them.'],
  ['Gagan', 'Did you build all of this yourselves?', '[Say only what is true. For example: we planned the event, the rules and the lessons. We used an AI tool, Claude, to help write the website\'s code and lay out these slides. We can explain how any lesson works.]'],
  ['Woody', '15 students with 3 cans each is 45. How do you get to 90?', '[A second round. 3 more cans each is 45 more, and that makes 90.]'],
  ['Woody', 'Why canned goods and not a fee?', 'It keeps the workshops free for every family, and every can goes to MESA Outreach.'],
  ['Woody', 'You have $18 left. What pays for the rest of the school year?', '[Say who donates next, or what you will stop buying.]'],
  ['Krishay', 'You serve food. What about allergies?', 'The permission slip asks about allergies and medical needs. [Say who reads the slips before the pizza comes out.]'],
  ['Krishay', 'Where do the laptops come from?', 'A student\'s own laptop helps, but it\'s not required. [Say who lends the rest.]'],
  ['Krishay', 'Who is responsible for the students?', 'Mr. Mosley and Mr. Watson supervise. At pick-up a teacher walks each student to the car, and they only leave with someone named on the slip.'],
  ['Krishay', 'What if the Wi-Fi goes down?', '[Say your backup plan.]'],
  ['Gagan', 'What would you change if you started again?', 'We\'d check the middle school\'s bell schedule first. Our first drop-off time was before they let out.'],
  ['Gagan', 'What happens next?', 'We run every Monday and Tuesday through the end of the school year, and it ends with Showcase Day. We may keep going over the summer and next year.']
];

/* 13. Still running, thank you, and the sources -------------------------------------------------------------- */
add('day', [
  ground('day'),
  sticker('spark', 1640, -74, 370, { rot: 10, name: 'Corner sticker' }),
  logoTile(70, 54, 190, -8),
  place('laptop', 118, GY + 5, { h: 270 }),
  place('shield', 1734, GY + 5, { h: 372 }),
  mid('And we are...', 360, 52, 1200, 88, { size: 66, font: F.title, color: B, spacing: -1 }),
  wordmark('STILL RUNNING', 0, 126, 168, { cx: 960 }),
  mid('Every Monday and Tuesday, through the end of the school year. Then Showcase Day.', 160, 346, 1600, 60, { size: 38, font: F.title }),
  wordmark('THANK YOU. WE ARE OPEN TO QUESTIONS.', 0, 418, 62, { cx: 960, marker: false, color: B, spacing: -0.6 }),
  mid('sparkwrist.xyz', 560, 504, 800, 64, { size: 44, font: F.title }),
  card(400, 598, 1120, 372, 'day', { blockFill: Y }),
  text('Sources and credits', 436, 608, 1040, 54, { size: 36, font: F.black, color: B, valign: 'middle', spacing: -0.5, lineH: 1 }),
  text([['Statistic: ', B, { font: F.black }], ['FBI Internet Crime Complaint Center, 2025 Annual Report, page 6', N, { breakLine: true }],
    ['Lessons: ', B, { font: F.black }], ['CSTA K-12 Standards, docs.python.org, CISA Secure Our World, Google Be Internet Awesome, Common Sense Education', N, { breakLine: true }],
    ['Art, recolored: ', B, { font: F.black }], ['OpenMoji (CC BY-SA 4.0), Handy Arrows by DaryaKro and Hero Patterns by Steve Schoger (CC BY 4.0), Rough Notation (MIT)', N, { breakLine: true }],
    ['Made with: ', B, { font: F.black }], ['Figtree font (OFL), Skulpt and CodeMirror (MIT). Screenshots are ours. [AI help: Claude, for website code and slides.]', N]], 436, 666, 1056, 300, { size: 30, font: F.medium, lineH: 1.12, name: 'Sources' })
], { title: 'Still running, thank you', seconds: 20, covers: 'Closing; adherence to guidelines: sources and copyrighted material documented', who: 'All three', say: 'Gagan: And SparkWrist isn\'t over. We\'re back in Room 2008 every Monday and Tuesday until the end of the school year. Krishay: So far, that\'s [15] students, [45] canned goods and [3] projects. Woody: Our sources are on this slide. Thank you. We\'d love your questions.', tip: 'Leave this slide up for the questions. Take everything back with you at the end.', qa: QA });

module.exports = slides;
