/* SparkWrist Workshops: the FBLA Event Planning slides, fifth version.
 *
 * LAYOUT: the slide types of a deck that placed 2nd at the 2026 FBLA nationals, in its order of moves (problem number,
 * the solution in three steps, one titled slide per rating-sheet row with a subtitle that changes, builds, full-screen
 * title cards, sources, thank you). CONTENT: the eight rows of the Event Planning rating sheet, in the sheet's order
 * and in its own words. See kit.js for where each element comes from.
 *
 * SAMPLES: every slide that carries a small dashed "Sample" flag still holds made-up numbers, and anything in
 * [brackets] is a prompt for the team's own words. Both are listed in SAMPLES-TO-REPLACE.md. Everything else comes
 * from design/FACTS.md. */
const K = require('./kit.js');
const { C, F, T, W, GY, text, width, mark, hl, title, sub, head, sticker, doodle, ground, sky, scene, box, block, frame, photo, list, tab, sample, logoMark, chartLook } = K;
const N = C.navy, B = C.blue, Y = C.yellow, WH = C.white, SOFT = '4A5B78', MIST = 'C9D9F8', DEEP = '1B3766';

const slides = [];
const add = (mode, items, notes) => slides.push({ bg: T[mode].bg, items: items.flat(Infinity).filter(Boolean), notes, mode });
// a sticker standing on the strip: its foot sits on the strip's top edge
const stand = (name, x, size, o = {}) => sticker(name, x, GY - Math.round(size * 0.9), size, o);
// a card with its flat colour block behind
const card = (x, y, w, h, mode = 'day', o = {}) => [o.block === false ? null : block(x, y, w, h, mode, { fill: o.blockFill }), box(x, y, w, h, mode, o.box || {})];
// a hand-drawn arrow pointing right
const go = (x, y, size = 80, color = N, o = {}) => doodle('arrow-38', x, y, size, Object.assign({ rot: 45, color, fat: 2.2, name: 'Hand-drawn arrow' }, o));
const white = { fill: WH, line: WH };

/* 1. Title (studied slide 1) ------------------------------------------------------------------------- */
// The logo as a tilted sticker, and a tilted tag: both are plain shapes and real text, so they stay editable.
const logoTile = (x, y, size, rot) => [
  { rect: true, x: x + 12, y: y + 12, w: size, h: size, fill: B, radius: 22, rot, name: 'Logo tile shadow' },
  { rect: true, x, y, w: size, h: size, fill: WH, line: N, lineW: 6, radius: 22, rot, name: 'Logo tile' },
  Object.assign(logoMark(x + size * 0.17, y + size * 0.17, size * 0.66), { rot })
];
const runningTag = (x, y, rot) => [
  { rect: true, x: x + 12, y: y + 14, w: 640, h: 150, fill: N, radius: 26, rot, name: 'Tag shadow' },
  { rect: true, x, y, w: 640, h: 150, fill: B, line: WH, lineW: 8, radius: 26, rot, name: 'Tag' },
  text([['STILL RUNNING', Y, { font: F.black, size: 64, breakLine: true }], ['every Monday and Tuesday', WH, { font: F.title, size: 33 }]], x, y, 640, 150, { align: 'center', valign: 'middle', lineH: 1.0, rot, name: 'Tag words' })
];
add('day', [
  ground('day'),
  sticker('spark', 1640, -74, 370, { rot: 10, name: 'Corner sticker' }),
  logoTile(70, 54, 190, -8),
  stand('laptop', 22, 340, { rot: -6 }),
  stand('shield', 1562, 350, { rot: 8 }),
  text('FBLA EVENT PLANNING', 360, 62, 1200, 70, { size: 50, font: F.title, color: N, align: 'center', valign: 'middle', spacing: 1.5 }),
  text('SPARKWRIST', 260, 118, 1400, 220, { size: 190, font: F.black, color: B, align: 'center', valign: 'middle', spacing: -3.8, lineH: 1, name: 'Title' }),
  hl('WORKSHOPS', 960, 312, 190, { name: 'Title (marked word)' }),
  sticker('spark', 250, 396, 96, { rot: -12, name: 'Small spark' }),
  text('Learn to code. Stay safe online.', 360, 548, 1200, 76, { size: 58, font: F.title, color: N, align: 'center', valign: 'middle', spacing: -0.5 }),
  text('Gagan Aduri', 380, 642, 380, 56, { size: 38, font: F.title, color: '24447A', align: 'center', valign: 'middle' }),
  text('Krishay Kondapalli', 760, 642, 400, 56, { size: 38, font: F.title, color: '24447A', align: 'center', valign: 'middle' }),
  text('Woody Liu', 1160, 642, 380, 56, { size: 38, font: F.title, color: '24447A', align: 'center', valign: 'middle' }),
  text('Bridgeland High School', 560, 700, 800, 46, { size: 30, font: F.head, color: SOFT, align: 'center', valign: 'middle' }),
  runningTag(640, 806, -3),
  sticker('rocket', 1232, 724, 170, { rot: 10 })
], { title: 'Title', seconds: 8, covers: 'Introduction: the event, the team, the school', who: 'All three', say: 'Hi judges. We are Gagan Aduri, Krishay Kondapalli and Woody Liu from Bridgeland High School. This is SparkWrist Workshops.' });

/* 2. The problem (studied slide 2) --------------------------------------------------------------------- */
add('day', [
  scene('day'),
  stand('phone', -40, 400, { rot: -8 }),
  text('WE NOTICED A PROBLEM...', 84, 92, 1300, 110, { size: 84, font: F.title, color: B, valign: 'middle', spacing: -1.5 }),
  doodle('underline-30', 486, 506, 570, { h: 104, color: Y, name: 'Marker strokes under the number' }),
  text('37%', 440, 216, 660, 330, { size: 300, font: F.black, color: N, align: 'center', valign: 'middle', spacing: -8 }),
  text('OF U.S. PUBLIC\nMIDDLE SCHOOLS', 1110, 250, 760, 250, { size: 92, font: F.black, color: B, valign: 'middle', spacing: -2, lineH: 1.0 }),
  text('REPORTED CYBERBULLYING AMONG STUDENTS\nAT LEAST ONCE A WEEK', 420, 650, 1440, 160, { size: 60, font: F.black, color: N, align: 'center', valign: 'middle', spacing: -1, lineH: 1.1 }),
  text('SOURCE: NATIONAL CENTER FOR EDUCATION STATISTICS,\nSCHOOL SURVEY ON CRIME AND SAFETY, 2021 TO 2022 (NCES 2024-043)', 420, 872, 1400, 84, { size: 28, font: F.title, color: '24447A', align: 'center', valign: 'middle', lineH: 1.2 })
], { title: 'The problem', seconds: 13, covers: 'Event Overview: why the event was needed', who: 'Gagan', say: 'We noticed a problem. 37 percent of U.S. public middle schools reported cyberbullying among students at least once a week. Middle schoolers are online, and it is not always safe.' });

/* 3. The solution in three steps (studied slide 4) ------------------------------------------------------ */
const stepBox = (x, n, words, pic, o = {}) => [
  card(x, 372, 460, 520, 'day', { blockFill: o.block || Y, box: { lineW: 5 } }),
  text(`Step #${n}`, x + 30, 392, 400, 96, { size: 70, font: F.black, color: N, align: 'center', valign: 'middle', spacing: -1.5 }),
  text(words, x + 30, 500, 400, 170, { size: 46, font: F.title, color: N, align: 'center', valign: 'middle', lineH: 1.12 }),
  sticker(pic, x + 140, 682, 180, { rot: o.rot || 0, edge: false })
];
add('day', [
  ground('day'),
  block(84, 56, 262, 262, 'day', { fill: B, dx: 14, dy: 14 }),
  { rect: true, x: 84, y: 56, w: 262, h: 262, fill: WH, line: N, lineW: 6, radius: 22, name: 'Logo tile' },
  logoMark(128, 100, 174),
  text('The Solution...', 436, 44, 900, 104, { size: 78, font: F.title, color: N, valign: 'middle', spacing: -1 }),
  text('SPARKWRIST', 420, 112, 1480, 240, { size: 204, font: F.black, color: B, valign: 'middle', spacing: -6, name: 'Title' }),
  stepBox(150, 1, [['Bring', N, { breakLine: true }], ['3 canned goods', B, { font: F.black }]], 'can'),
  go(636, 600, 84),
  stepBox(730, 2, [['Get a ', N], ['wristband', B, { font: F.black }], [': your ticket in', N]], 'ticket', { rot: -8, block: B }),
  go(1216, 600, 84),
  stepBox(1310, 3, [['Learn to code', B, { font: F.black }], [' and stay safe online', N]], 'laptop'),
  text('Free workshops in Python and online safety: strong passwords, secret codes, spotting phishing', 50, 926, 1820, 62, { size: 39, font: F.title, color: N, align: 'center', valign: 'middle' })
], { title: 'The solution', seconds: 18, covers: 'Event Overview: event type and purpose', who: 'Gagan', say: 'We cannot fix that alone, but we can teach students to protect themselves. Our solution is SparkWrist Workshops, in three steps: bring 3 canned goods for MESA Outreach, get a wristband as your ticket in, then learn to code and stay safe online.' });

/* 4. Event Overview: purpose and goals (studied slide 5, "LOGIN") ------------------------------------------- */
add('day', [
  scene('day'), head('day', 'EVENT', 'OVERVIEW', 'Purpose and goals'),
  text('Our purpose', 96, 300, 700, 66, { size: 56, font: F.black, color: N, valign: 'middle', spacing: -1 }),
  text('Teach middle schoolers real Python and how to stay safe online.', 96, 374, 720, 120, { size: 40, font: F.medium, color: N, lineH: 1.2 }),
  text('Our goals', 96, 520, 700, 66, { size: 56, font: F.black, color: N, valign: 'middle', spacing: -1 }),
  list([[['Fill all ', false], ['15 spots', true]], [['90 canned goods', true], [' for MESA Outreach', false]], [['6 projects', true], [', ending with Showcase Day', false]]], 110, 612, 770, 'day', { size: 37, gap: 96 }),
  frame('home-hero.png', 900, 300, 880, 'day', { name: 'our website, sparkwrist.xyz' }),
  frame('tracker-left.png', 900, 664, 372, 'day', { name: 'the food drive goal on our website', blockFill: B }),
  doodle('arrow-86', 1296, 700, 120, { flip: true, rot: -50, color: B, fat: 1.6, name: 'Hand-drawn arrow' }),
  text('Both live on our own website, sparkwrist.xyz', 1340, 812, 460, 130, { size: 40, font: F.title, color: B, lineH: 1.16 })
], { title: 'Event Overview: purpose and goals', seconds: 16, covers: 'Event Overview: purpose, goals', who: 'Gagan', say: 'Our purpose is to teach middle schoolers real Python and how to stay safe online. We set three goals: fill all 15 spots, collect 90 canned goods for MESA Outreach, and finish 6 projects ending with Showcase Day.' });

/* 5. Event Overview: target audience and event type (studied slide 7, three cards) --------------------------- */
const trio = (x, pic, headT, words, fill, o = {}) => [
  card(x, 296, 540, 500, 'day', { blockFill: fill }),
  sticker(pic, x + 185, 308, 170, { edge: false, rot: o.rot || 0 }),
  text(headT, x + 30, 486, 480, 62, { size: 48, font: F.black, color: B, align: 'center', valign: 'middle', spacing: -0.8 }),
  text(words, x + 40, 560, 460, 220, { size: 37, font: F.medium, color: N, align: 'center', lineH: 1.2 })
];
add('day', [
  scene('day'), head('day', 'EVENT', 'OVERVIEW', 'Target audience and event type'),
  trio(110, 'backpack', 'Target audience', '6th to 8th graders,\nstarting with Sprague\nMiddle School', Y),
  trio(690, 'calendar', 'Event type', 'A free after-school workshop series with a canned goods drive', B),
  trio(1270, 'bulb', 'Why they fit', 'The wristband gets them in the door. A series gives time for real projects.', Y),
  text('Two of us went to Sprague Middle School, so that is where we started.', 100, 856, 1720, 80, { size: 42, font: F.title, color: N, align: 'center', valign: 'middle' })
], { title: 'Event Overview: target audience and event type', seconds: 17, covers: 'Event Overview: target audience, event type, rationale', who: 'Gagan', say: 'Our target audience is 6th to 8th graders, starting with Sprague Middle School, which two of us attended. The event type is a free after-school workshop series with a canned goods drive. A series gives time for real projects.' });

/* 6. Planning Process: timeline (studied slide 11, level 1 to 2 to 3) -------------------------------------- */
const stop = (i, when, what, pic, now) => { const x = 64 + i * 368; return [
  card(x, 318, 290, 440, 'day', { blockFill: now ? B : Y, box: now ? { fill: Y } : {} }),
  sticker(pic, x + 80, 334, 130, { edge: !!now }),
  text(when, x + 8, 474, 274, 56, { size: 39, font: F.black, color: now ? N : B, align: 'center', valign: 'middle', spacing: -0.5 }),
  text(what, x + 16, 542, 258, 200, { size: 32, font: F.title, color: N, align: 'center', lineH: 1.16 }),
  i < 4 ? go(x + 296, 494, 62) : null
]; };
add('day', [
  scene('day', { right: 'calendar', size: 280 }), head('day', 'PLANNING', 'PROCESS', 'Timeline'),
  stop(0, 'Week 1', 'Team roles set', 'hands'),
  stop(1, 'Weeks 2 to 3', 'Room 2008 booked, permission slip made', 'door'),
  stop(2, 'Weeks 4 to 6', 'Lessons and website built', 'laptop'),
  stop(3, 'Weeks 7 to 8', 'Flyer made, principal emailed', 'megaphone'),
  stop(4, 'Now', 'Workshops every Monday and Tuesday', 'rocket', true),
  text([['8 weeks', B, { font: F.black }], [' from our first meeting to our first workshop. Next: ', N], ['Showcase Day', B, { font: F.black }]], 100, 832, 1720, 80, { size: 42, font: F.title, align: 'center', valign: 'middle' }),
  sample()
], { title: 'Planning Process: timeline', seconds: 16, covers: 'Planning Process: timeline', who: 'Krishay', say: 'Here is our timeline. [Week one]: team roles. Then we booked Room 2008, made the permission slip, built the lessons and the website, and sent our flyer to the Sprague principal. Now workshops run every Monday and Tuesday.' });

/* 7. Planning Process: task assignments (studied slide 3: a real photo, tilted, with colour blocks) ----------- */
const person = (x, rot, name, did, fill) => [
  photo(name, x, 314, 440, 420, 'day', { blockFill: fill, rot }),
  text(name, x - 40, 768, 520, 64, { size: 48, font: F.black, color: N, align: 'center', valign: 'middle', spacing: -0.8 }),
  text(did, x - 40, 832, 520, 54, { size: 38, font: F.title, color: B, align: 'center', valign: 'middle' })
];
add('day', [
  scene('day', { right: 'calendar', size: 280 }), head('day', 'PLANNING', 'PROCESS', 'Task assignments'),
  person(130, -3, 'Gagan Aduri', 'Website and lessons', Y),
  person(740, 2, 'Krishay Kondapalli', 'Room and permission slips', B),
  person(1350, -2, 'Woody Liu', 'Flyers and outreach', Y),
  sample({ x: 760, y: 918, w: 400, t: 'Sample: confirm who did what' })
], { title: 'Planning Process: task assignments', seconds: 12, covers: 'Planning Process: task assignments', who: 'Each of you, your own line', say: 'Gagan: I led the website and the lessons. Krishay: I handled the room and the permission slips. Woody: I ran the flyers and the outreach.' });

/* 8. Planning Process: planning meetings (studied slide 6: picture, star list, an arrow and a note) ----------- */
add('day', [
  scene('day', { right: 'calendar', size: 280 }), head('day', 'PLANNING', 'PROCESS', 'Planning meetings'),
  photo('A page of our meeting notes', 130, 316, 700, 590, 'day', { rot: -3 }),
  list([[['8', true], [' weekly meetings', false]], [['Notes', true], [' after every meeting', false]], [['Tasks ', false], ['checked off', true], [' each week', false]]], 990, 350, 820, 'day', { size: 50, gap: 118 }),
  doodle('arrow-86', 850, 716, 130, { flip: true, rot: -50, color: B, fat: 1.6, name: 'Hand-drawn arrow' }),
  text('Documented, every week', 1000, 742, 800, 60, { size: 42, font: F.title, color: B, valign: 'middle' }),
  sample({ t: 'Sample: use your own' })
], { title: 'Planning Process: planning meetings', seconds: 12, covers: 'Planning Process: documented planning meetings', who: 'Krishay', say: '[We met once a week, 8 meetings in all. We wrote notes after every meeting and checked off tasks the week they were done.] Here is a page of those notes.' });

/* 9. Budget: income (studied slide 8: four stacked boxes) --------------------------------------------------- */
const money = (i, name, note, amt, o = {}) => { const y = 312 + i * 164; return [
  card(140, y, 1640, 138, 'day', { blockFill: o.block || Y, box: o.box || {} }),
  text(name, 184, y, 560, 138, { size: 52, font: F.black, color: o.ink || B, valign: 'middle', spacing: -1 }),
  text(note, 760, y, 700, 138, { size: 36, font: F.medium, color: N, valign: 'middle', lineH: 1.15 }),
  text(amt, 1380, y, 360, 138, { size: o.amt || 76, font: F.black, color: N, align: 'right', valign: 'middle', spacing: o.amt ? -1 : -2, lineH: 1 })
]; };
add('day', [
  scene('day', { right: 'money', size: 280 }), head('day', '', 'BUDGET', 'Income'),
  money(0, 'Donations', 'From [who donated]', '$60'),
  money(1, 'In-kind support', 'Room 2008 and teacher supervision', 'No charge', { block: B, amt: 50 }),
  money(2, 'Revenue', 'Wristbands are earned, never sold', '$0'),
  money(3, 'Total income', '', '$60', { block: B, box: { fill: Y }, ink: N }),
  sample({ x: 808, y: 958 })
], { title: 'Budget: income', seconds: 14, covers: 'Budget: income, donations, in-kind support, revenue', who: 'Woody', say: 'Our income came three ways. $[60] in donations from [who donated]. Room 2008 and teacher supervision as in-kind support, at no charge. And zero revenue, on purpose: wristbands are earned with canned goods, never sold.' });

/* 10. Budget: expenses (studied slide 9: the boxes shrink into a column and a detail panel appears) ----------- */
const small = (i, name, amt, o = {}) => { const y = 312 + i * 164; return [
  card(1190, y, 600, 138, 'day', { blockFill: o.block || Y, box: o.box || {} }),
  text(name, 1222, y, 380, 138, { size: 38, font: F.black, color: o.ink || B, valign: 'middle', spacing: -0.6 }),
  text(amt, 1520, y, 240, 138, { size: o.amt || 60, font: F.black, color: N, align: 'right', valign: 'middle', spacing: o.amt ? -0.6 : -1.5, lineH: 1 })
]; };
const spend = (i, what, amt, o = {}) => { const y = 418 + i * 76; return [
  text(what, 160, y, 620, 64, { size: o.bold ? 44 : 40, font: o.bold ? F.black : F.medium, color: N, valign: 'middle' }),
  text(amt, 820, y, 240, 64, { size: o.bold ? 52 : 44, font: o.bold ? F.black : F.title, color: o.bold ? B : N, align: 'right', valign: 'middle' })
]; };
add('day', [
  scene('day', { right: 'money', size: 280 }), head('day', '', 'BUDGET', 'Expenses'),
  card(110, 312, 1000, 630, 'day', { blockFill: B }),
  text('Expenses by category', 160, 332, 800, 70, { size: 52, font: F.black, color: B, valign: 'middle', spacing: -1 }),
  spend(0, 'Wristbands', '$24'), spend(1, 'Flyer printing', '$10'), spend(2, 'Website domain', '$12'), spend(3, 'Supplies', '$6'),
  { rule: N, x: 160, y: 734, w: 900, h: 0, lineW: 4, name: 'Total line' },
  spend(4.3, 'Total spent', '$52', { bold: true }), spend(5.3, 'Budget', '$70', { bold: true }),
  small(0, 'Donations', '$60'), small(1, 'In-kind support', 'No charge', { block: B, amt: 36 }), small(2, 'Revenue', '$0'), small(3, 'Total income', '$60', { block: B, box: { fill: Y }, ink: N }),
  sample({ x: 1486, y: 966 })
], { title: 'Budget: expenses', seconds: 12, covers: 'Budget: full expense breakdown by category', who: 'Woody', say: 'Here is every dollar we spent. Wristbands were $[24], flyer printing $[10], the website domain $[12] and supplies $[6]. That is $[52] spent against a budget of $[70].' });

/* 11. Budget: outcome (studied slide 19: a chart, ticks, a callout) ------------------------------------------ */
add('day', [
  scene('day', { right: 'money', size: 280 }), head('day', '', 'BUDGET', 'Budget outcome'),
  card(100, 312, 860, 560, 'day', { blockFill: Y }),
  { chart: 'bar', name: 'Budget chart', x: 124, y: 330, w: 812, h: 524, data: [{ name: 'Dollars', labels: ['Budget', 'Spent', 'Donated'], values: [70, 52, 60] }],
    opts: chartLook({ barDir: 'col', chartColors: [B], barGapWidthPct: 55, dataLabelFormatCode: '"$"0', valAxisLabelFormatCode: '"$"0', dataLabelPosition: 'outEnd', valAxisMinVal: 0, valAxisMaxVal: 80, valAxisMajorUnit: 20, catAxisLabelFontSize: 20, dataLabelFontSize: 22 }) },
  text('So far...', 1040, 312, 800, 80, { size: 62, font: F.title, color: B, valign: 'middle', spacing: -1 }),
  text('$18', 1030, 372, 800, 250, { size: 250, font: F.black, color: N, valign: 'middle', spacing: -8, lineH: 1, name: 'The number' }),
  hl('UNDER BUDGET', 1384, 648, 92),
  list([[['Donations', true], [' covered every expense', false]], [['Spent ', false], ['$52', true], [' of a ', false], ['$70', true], [' budget', false]]], 1050, 786, 790, 'day', { icon: 'check', size: 40, gap: 78 }),
  sample({ x: 380, y: 906 })
], { title: 'Budget: outcome', seconds: 11, covers: 'Budget, and Evaluation: budget outcome (under or over)', who: 'Woody', say: 'So how is it going? So far we are $[18] under budget. Donations covered every expense, and we have spent $[52] of a $[70] budget.' });

/* 12. Logistics (studied slide 18, "NAVIGATION": a bar, then six boxes round a picture) ---------------------- */
const lg = (x, y, key, words, o = {}) => [box(x, y, 620, 128, 'night', white), text([[key, B, { font: F.black }], [words, N, { font: F.title }]], x + 14, y, 592, 128, { size: o.size || 40, align: 'center', valign: 'middle', lineH: 1.1 })];
// the bar: a clock, three times and two arrows, spaced evenly and centred
const timeBar = (() => {
  const parts = ['3:10 PM drop-off', '55 minutes', '4:05 PM pick-up'], ws = parts.map((p) => Math.ceil(width(p, F.black, 44, -0.6))), clock = 96, arr = 92, g = 36;
  const w = clock + ws[0] + arr + ws[1] + arr + ws[2] + g * 5 + 76, x0 = Math.round((W - w) / 2), out = [box(x0, 252, w, 108, 'night', white)];
  let x = x0 + 38;
  const word = (t, wd) => { out.push(text(t, x, 252, wd + 14, 108, { size: 44, font: F.black, color: N, valign: 'middle', spacing: -0.6, lineH: 1 })); x += wd + g; };
  const arrow = () => { out.push(go(x + 15, 274, 62, B)); x += arr + g; };
  out.push(sticker('alarm', x, 258, clock, { edge: false })); x += clock + g;
  word(parts[0], ws[0]); arrow(); word(parts[1], ws[1]); arrow(); word(parts[2], ws[2]);
  return out;
})();
add('night', [
  scene('night', { right: 'alarm', size: 270 }), head('night', '', 'LOGISTICS'),
  timeBar,
  sticker('school', 750, 420, 420),
  lg(80, 404, 'Venue: ', 'Room 2008'), lg(80, 568, 'Staff: ', 'Mr. Mosley and Mr. Watson supervise', { size: 35 }), lg(80, 732, 'Staff: ', 'the 3 of us teach'),
  lg(1220, 404, 'Vendor: ', '[wristband maker]'), lg(1220, 568, 'Vendor: ', '[print shop]'), lg(1220, 732, 'Gear: ', 'code in the browser'),
  text('Every Monday and Tuesday at Bridgeland High School', 200, 888, 1520, 70, { size: 42, font: F.title, color: WH, align: 'center', valign: 'middle' })
], { title: 'Logistics: venue, vendors, staffing', seconds: 20, covers: 'Logistics: venue, vendors, staffing', who: 'Krishay', say: 'For logistics, our venue is Room 2008 at Bridgeland High School. Drop-off is 3:10, pick-up is 4:05. Mr. Mosley and Mr. Watson supervise, and the three of us teach. Our vendors were [wristband maker] and [print shop]. Students code in the browser, so nothing to install.' });

/* 13. Logistics: the layout diagram --------------------------------------------------------------------------- */
const R = { x: 90, y: 312, w: 1100, h: 640 };
const table = (x, y) => [{ rect: true, x, y, w: 230, h: 92, fill: C.sky, line: B, lineW: 4, radius: 14, name: 'Table' }, [0, 1, 2].map((i) => ({ oval: true, x: x + 14 + i * 74, y: y + 104, w: 54, h: 54, fill: B, name: 'Student seat' }))];
const lab = (t, x, y, w, o = {}) => text(t, x, y, w, 44, Object.assign({ size: 31, font: F.head, color: N, valign: 'middle', lineH: 1 }, o));
const leader = (x, y) => ({ oval: true, x, y, w: 56, h: 56, fill: Y, line: N, lineW: 4, name: 'Student leader' });
const room = [
  { rect: true, x: 0, y: 0, w: R.w, h: R.h, fill: WH, line: WH, lineW: 5, radius: 22, name: 'Room 2008' },
  { rect: true, x: 350, y: 24, w: 400, h: 24, fill: N, radius: 8, name: 'Projector screen' }, lab('Projector screen', 350, 54, 400, { align: 'center' }),
  leader(522, 108),
  table(110, 196), table(435, 196), table(760, 196), leader(363, 300), leader(688, 300),
  table(272, 396), table(598, 396),
  lab('Canned goods', 28, 404, 230), { rect: true, x: 36, y: 452, w: 150, h: 78, fill: C.sky, line: N, lineW: 4, radius: 10, name: 'Canned goods table' },
  { oval: true, x: 960, y: 412, w: 60, h: 60, fill: N, name: 'Teacher' }, { oval: true, x: 960, y: 486, w: 60, h: 60, fill: N, name: 'Teacher' }, lab('2 teachers', 880, 552, 220, { align: 'center' }),
  { rect: true, x: 60, y: 608, w: 170, h: 26, fill: Y, line: N, lineW: 4, name: 'Door' }, lab('Door: students wait inside', 252, 588, 520),
  text('Key', 30, 16, 200, 40, { size: 31, font: F.black, valign: 'middle', lineH: 1 }),
  { oval: true, x: 32, y: 66, w: 30, h: 30, fill: B, name: 'Key: student' }, lab('Student', 76, 58, 200),
  { oval: true, x: 32, y: 108, w: 30, h: 30, fill: Y, line: N, lineW: 3, name: 'Key: leader' }, lab('Leader', 76, 100, 200),
  { oval: true, x: 32, y: 150, w: 30, h: 30, fill: N, name: 'Key: teacher' }, lab('Teacher', 76, 142, 200)
].flat(Infinity).map((el) => Object.assign({}, el, { x: el.x + R.x, y: el.y + R.y }));
add('night', [
  scene('night', { right: 'alarm', size: 270 }), head('night', '', 'LOGISTICS', 'Layout diagram: Room 2008'),
  block(R.x, R.y, R.w, R.h, 'night', { fill: B }), room,
  list([[['15 seats', true], [': one for each spot', false]], [['One of us', true], [' teaches, two help', false]], [['Canned goods', true], [' by the door', false]], [['Students wait inside', true], [' at pick-up', false]]], 1262, 344, 600, 'night', { icon: 'check', size: 35, gap: 124 }),
  sample({ x: 1262, y: 880, w: 400, t: 'Sample layout: 5 tables of 3' })
], { title: 'Logistics: layout diagram', seconds: 17, covers: 'Logistics: layout diagram', who: 'Krishay', say: 'This is our layout for Room 2008: 15 seats, one for each spot. One of us teaches at the projector and two help at the tables. The canned goods table is by the door, where students wait at pick-up.' });

/* Full-screen cards (studied slides 21 and 23): a panel over the top 70%, a sticker each side, one line below.
 * Each is a small line ending in "..." answered by huge words (the studied deck's habit), under the row's name. */
const bigCard = (o, notes) => {
  let sa = 170; while (o.a && width(o.a, F.black, sa, -sa / 50) > 1150) sa -= 4;
  const top = o.a ? (o.label ? 130 : 150) : 226;
  return add('night', [
    { rect: true, x: 0, y: 0, w: W, h: 760, fill: B, name: 'Title panel' }, { rect: true, x: 0, y: 760, w: W, h: 12, fill: WH, name: 'Panel edge' },
    o.label ? text(o.label, 200, 50, 1520, 60, { size: 40, font: F.title, color: 'DCE8FF', align: 'center', valign: 'middle', spacing: 2, lineH: 1, name: 'Rating sheet row' }) : null,
    text(o.small, 200, top, 1520, 100, { size: 76, font: F.title, color: WH, align: 'center', valign: 'middle', spacing: -1, lineH: 1 }),
    o.a ? text(o.a, 160, top + 104, 1600, 200, { size: sa, font: F.black, color: WH, align: 'center', valign: 'middle', spacing: -sa / 50, lineH: 1, name: 'Title' }) : null,
    hl(o.b, 960, o.a ? top + 304 : top + 124, o.a ? 170 : 184, { name: o.a ? 'Title (marked word)' : 'Title' }),
    sticker(o.left, o.a ? 70 : 150, o.a ? 270 : 70, o.a ? 270 : 240, { rot: -13 }), sticker(o.right, o.a ? 1580 : 1530, o.a ? 270 : 70, o.a ? 270 : 240, { rot: 13, flip: o.flipR !== false }),
    text(o.line, 100, 800, 1720, 170, { size: o.lineSize || 52, font: F.title, color: WH, align: 'center', valign: 'middle', lineH: 1.2 }),
    ground('night')
  ], notes);
};

/* 14. Marketing & Promotion: title card ------------------------------------------------------------------------ */
bigCard({ label: 'MARKETING & PROMOTION', small: 'One message...', a: 'TOLD', b: 'THREE WAYS', line: 'To students, to parents and to the principal.', left: 'megaphone', right: 'megaphone' },
  { title: 'Marketing & Promotion', seconds: 5, covers: 'Marketing & Promotion', who: 'Woody', say: 'Next, marketing and promotion. One message, told three ways.' });

/* 15. Marketing & Promotion: tailored messaging (studied slide 24: a list beside real pieces) ---------------- */
const said = (i, to, words) => { const y = 300 + i * 208; return [
  box(960, y, 870, 184, 'night'),
  text(to, 994, y + 12, 800, 58, { size: 42, font: F.black, color: Y, valign: 'middle', spacing: -0.6, lineH: 1 }),
  text(words, 994, y + 72, 806, 104, { size: 34, font: F.medium, color: WH, lineH: 1.18 })
]; };
add('night', [
  scene('night', { right: 'megaphone', size: 270 }), head('night', 'MARKETING &', 'PROMOTION', 'Tailored messaging'),
  frame('flyer.png', 96, 300, 430, 'night', { name: 'our flyer for Sprague families', blockFill: Y, line: WH }).map((el) => el && Object.assign(el, { rot: -4 })),
  frame('handout-1.png', 486, 346, 400, 'night', { name: 'the handout we sent with the flyer', blockFill: B, line: WH }).map((el) => el && Object.assign(el, { rot: 3 })),
  said(0, 'To students', 'Bring 3 canned goods, get a wristband, learn to code.'),
  said(1, 'To parents', 'Free. Two teachers supervise. A teacher walks your child to your car.'),
  said(2, 'To the principal', 'Our flyer and a handout by email: only 15 spots for Sprague students.'),
  text('Our flyer, and the handout we sent with it', 96, 902, 800, 50, { size: 30, font: F.title, color: MIST, align: 'center', valign: 'middle' })
], { title: 'Marketing & Promotion: tailored messaging', seconds: 18, covers: 'Marketing & Promotion: tailored messaging', who: 'Woody', say: 'To students we said: bring 3 canned goods, get a wristband, learn to code. To parents: it is free, two teachers supervise, and a teacher walks your child to your car. To the Sprague principal: our flyer and a handout, and only 15 spots.' });

/* 16. Marketing & Promotion: varied platforms, measured outreach -------------------------------------------- */
const plat = (i, pic, name) => { const y = 300 + i * 178; return [box(80, y, 640, 150, 'night'), sticker(pic, 104, y + 16, 118), text(name, 248, y, 450, 150, { size: 38, font: F.title, color: WH, valign: 'middle', lineH: 1.16 })]; };
const reach = (i, what, n) => { const y = 430 + i * 118, w = Math.max(30, Math.round(n / 300 * 520)); return [
  text(what, 820, y, 290, 80, { size: 34, font: F.title, color: N, align: 'right', valign: 'middle' }),
  { rect: true, x: 1130, y: y + 8, w, h: 64, fill: B, radius: 10, name: `Bar: ${what}` },
  text(String(n), 1130 + w + 18, y, 200, 80, { size: 52, font: F.black, color: N, valign: 'middle', spacing: -1, lineH: 1 })
]; };
add('night', [
  scene('night', { right: 'megaphone', size: 270 }), head('night', 'MARKETING &', 'PROMOTION', 'Varied platforms, measured outreach'),
  plat(0, 'news', 'A flyer with a QR code'), plat(1, 'screen', 'Our website, sparkwrist.xyz'), plat(2, 'mail', 'An email and a handout\nto the Sprague principal'),
  block(790, 300, 1050, 506, 'night', { fill: B }), box(790, 300, 1050, 506, 'night', white),
  text('What we measured', 836, 322, 900, 76, { size: 52, font: F.black, color: B, valign: 'middle', spacing: -1, lineH: 1 }),
  reach(0, 'Flyers given out', 300), reach(1, 'QR code scans', 85), reach(2, 'Sign-ups', 15),
  sample({ x: 1163, y: 862 })
], { title: 'Marketing & Promotion: platforms and measured outreach', seconds: 15, covers: 'Marketing & Promotion: varied platforms, measurable outreach', who: 'Woody', say: 'We used three platforms: a flyer with a QR code, our website, and an email with a handout to the principal. And we measured each step: [300] flyers given out, [85] QR code scans, [15] sign-ups.' });

/* 17. Legal & Risk Management: title card ---------------------------------------------------------------------- */
bigCard({ label: 'LEGAL & RISK MANAGEMENT', small: 'Our one rule...', a: 'NO ONE WAITS', b: 'OUTSIDE', line: 'Students wait inside. A teacher walks each one to the car.', left: 'shield', right: 'lock', flipR: false },
  { title: 'Legal & Risk Management', seconds: 6, covers: 'Legal & Risk Management', who: 'Krishay', say: 'Now legal and risk management. Our safety plan is one rule: no one waits outside.' });

/* 18. Legal & Risk Management: contracts, insurance, permits (studied slide 28: a document, a list and a tab) -- */
const doc = (i, headT, words) => { const y = 300 + i * 196; return [
  box(800, y, 1030, 172, 'night'),
  text(headT, 836, y + 10, 950, 60, { size: 46, font: F.black, color: Y, valign: 'middle', spacing: -0.6, lineH: 1 }),
  text(words, 836, y + 70, 960, 92, { size: 34, font: F.medium, color: WH, lineH: 1.18 })
]; };
add('night', [
  scene('night', { right: 'shield', size: 270 }), head('night', 'LEGAL & RISK', 'MANAGEMENT', 'Contracts, insurance, permits'),
  photo('Our permission slip (a screenshot of the form)', 110, 304, 600, 540, 'night', { rot: -3, blockFill: Y }),
  doc(0, 'Contracts', 'A permission slip from a parent for every student'),
  doc(1, 'Insurance', '[What covers the sessions. Ask Mr. Mosley and say it here.]'),
  doc(2, 'Permits', '[Who approved Room 2008 for after-school use, and when.]'),
  tab('Documentation: the permission slip is a Google Form on sparkwrist.xyz', 'night')
], { title: 'Legal & Risk Management: contracts, insurance, permits', seconds: 15, covers: 'Legal & Risk Management: contracts, insurance, permits, documentation', who: 'Krishay', say: 'For contracts, a parent fills in a permission slip for every student: a Google Form on our website. For insurance, [say what covers the sessions]. For permits, [say who approved Room 2008, and when].' });

/* 19. Legal & Risk Management: safety plan and risk scenarios ------------------------------------------------- */
const risk = (i, ifs, then) => { const y = 380 + i * 144; return [
  text(ifs, 1010, y, 790, 50, { size: 38, font: F.black, color: WH, valign: 'middle', spacing: -0.5, lineH: 1 }),
  text(then, 1010, y + 50, 790, 84, { size: 31, font: F.medium, color: MIST, lineH: 1.18 })
]; };
add('night', [
  scene('night', { right: 'shield', size: 270 }), head('night', 'LEGAL & RISK', 'MANAGEMENT', 'Safety plan and risk scenarios'),
  text('Safety plan', 96, 296, 700, 70, { size: 56, font: F.black, color: WH, valign: 'middle', spacing: -1, lineH: 1 }),
  list([[['Adult supervision', true], [' at every session', false]], [['Students ', false], ['stay in the room', true]], [['At pick-up they ', false], ['wait inside', true]], [['A teacher ', false], ['walks each one', true], [' to the car', false]], [['Released only to a parent', false, { br: true }], ['or someone named on the slip', true]]], 106, 392, 800, 'night', { icon: 'check', size: 37, gap: 104 }),
  box(960, 296, 880, 672, 'night'),
  text('If this happens', 1010, 310, 780, 64, { size: 48, font: F.black, color: Y, valign: 'middle', spacing: -0.8, lineH: 1 }),
  risk(0, 'A parent is late', 'The student waits inside with a teacher.'),
  risk(1, 'Someone not on the slip comes', 'The student is not released to them.'),
  risk(2, 'A student overshares online', 'Accounts use made-up nicknames, never real names.'),
  risk(3, '[A student is hurt or feels sick]', '[What you do. Ask Mr. Mosley.]')
], { title: 'Legal & Risk Management: safety plan and risk scenarios', seconds: 18, covers: 'Legal & Risk Management: safety plans, preparation for risk scenarios', who: 'Krishay', say: 'Our safety plan: adult supervision at every session, students stay in the room, and at pick-up they wait inside until a teacher walks each one to the car. We also planned for a late parent, someone not on the slip, and oversharing online.' });

/* 20. Execution Summary: the date and the photos (one large photo, two beside it) --------------------------- */
add('night', [
  scene('night', { right: 'camera', size: 270 }), head('night', 'EXECUTION', 'SUMMARY', 'First workshop: [date]'),
  photo('Students coding in Room 2008 (no faces, unless the permission slip covers photos)', 96, 312, 1040, 548, 'night', { rot: -1.5, blockFill: Y }),
  photo('The canned goods table', 1232, 300, 590, 266, 'night', { rot: 2, blockFill: B }),
  photo('A teacher walks a student out', 1232, 604, 590, 266, 'night', { rot: -2, blockFill: Y }),
  text([['[N] sessions', Y, { font: F.black }], [' so far, every Monday and Tuesday', WH]], 100, 904, 1720, 70, { size: 44, font: F.title, align: 'center', valign: 'middle' })
], { title: 'Execution Summary: date and photos', seconds: 12, covers: 'Execution Summary: date of the event, photo evidence', who: 'Gagan', say: 'Our first workshop was on [date], with [N] sessions since. Here it is in pictures: students coding, the canned goods table, and a teacher walking a student out.' });

/* 21. Execution Summary: one workshop, start to finish (studied slide 12: a capture beside a list) ----------- */
const beat = (i, when, what) => { const y = 300 + i * 100; return [
  text(when, 96, y, 300, 84, { size: 42, font: F.black, color: Y, valign: 'middle', spacing: -0.6, lineH: 1 }),
  text(what, 410, y, 780, 84, { size: 37, font: F.medium, color: WH, valign: 'middle', lineH: 1.15 })
]; };
add('night', [
  scene('night', { right: 'camera', size: 270 }), head('night', 'EXECUTION', 'SUMMARY', 'One workshop, start to finish'),
  beat(0, '3:10 PM', 'Students arrive and log in with a nickname'),
  beat(1, 'Warm-up', 'A puzzle the whole room works on'),
  beat(2, 'Teach', 'One idea at a time on the projector'),
  beat(3, 'Code lab', 'Students write and run Python'),
  beat(4, 'Project', 'They build their own tool'),
  beat(5, '4:05 PM', 'Pick-up, after a short quiz'),
  frame('student-code.png', 1250, 300, 580, 'night', { name: 'a student project: the code', blockFill: Y, line: WH }),
  frame('student-checks.png', 1250, 700, 580, 'night', { name: 'a student project: every check passed', blockFill: B, line: WH }),
  text('A real project on our site: the code, and its checks passed', 1180, 898, 720, 50, { size: 27, font: F.title, color: MIST, align: 'center', valign: 'middle' })
], { title: 'Execution Summary: one workshop', seconds: 17, covers: 'Execution Summary: how the event ran', who: 'Gagan', say: 'Every session is 55 minutes. Students arrive at 3:10 and log in with a made-up nickname. We warm up, teach one idea, then they write Python and build their own tool. After a short quiz, pick-up is at 4:05.' });

/* 22. Execution Summary: challenges (studied slide 8: four stacked boxes) ------------------------------------ */
const fix = (i, bad, good) => { const y = 300 + i * 166; return [
  box(90, y, 1740, 142, 'night'),
  text(bad, 130, y, 700, 142, { size: 40, font: F.black, color: WH, valign: 'middle', spacing: -0.5, lineH: 1.1 }),
  go(858, y + 30, 72, Y),
  text(good, 990, y, 800, 142, { size: 38, font: F.title, color: Y, valign: 'middle', lineH: 1.14 })
]; };
add('night', [
  scene('night', { right: 'camera', size: 270 }), head('night', 'EXECUTION', 'SUMMARY', 'Challenges, and how we handled them'),
  fix(0, 'Beginners had nothing installed', 'Python that runs in the browser:\nnothing to install'),
  fix(1, '[Something that went wrong\nduring a session]', '[What you did about it]'),
  fix(2, 'Parents were at another school', 'A flyer with a QR code,\nand an email to the principal'),
  fix(3, 'Pick-up at a busy high school', 'A teacher walks each student\nto the car')
], { title: 'Execution Summary: challenges', seconds: 19, covers: 'Execution Summary: challenges and how they were handled', who: 'Gagan', say: 'Not everything went to plan. Beginners had nothing installed, so we run Python in the browser. [Say what went wrong in a session, and what you did.] Parents were at another school, so we sent a QR flyer. And for pick-up, a teacher walks each student out.' });

/* 23. Evaluation & Reflection: attendance and satisfaction (studied slide 19: a chart and a callout) --------- */
const stat = (y, n, words) => [box(1090, y, 740, 236, 'night'), text(n, 1110, y, 330, 236, { size: 150, font: F.black, color: Y, align: 'center', valign: 'middle', spacing: -4, lineH: 1 }), text(words, 1450, y, 360, 236, { size: 36, font: F.title, color: WH, valign: 'middle', lineH: 1.18 })];
add('night', [
  scene('night', { right: 'trophy', size: 270 }), head('night', 'EVALUATION &', 'REFLECTION', 'Attendance and satisfaction'),
  block(90, 284, 930, 590, 'night', { fill: B }), box(90, 284, 930, 590, 'night', white),
  text('Students at each workshop', 130, 300, 800, 64, { size: 42, font: F.black, color: B, valign: 'middle', spacing: -0.6, lineH: 1 }),
  { chart: 'line', name: 'Attendance chart', x: 104, y: 366, w: 902, h: 494, data: [{ name: 'Students', labels: ['1st', '2nd', '3rd', '4th'], values: [9, 12, 14, 15] }],
    opts: chartLook({ chartColors: [B], lineSize: 5, lineDataSymbolSize: 12, dataLabelPosition: 't', valAxisMinVal: 0, valAxisMaxVal: 18, valAxisMajorUnit: 3, catAxisLabelFontSize: 20, dataLabelFontSize: 22 }) },
  stat(284, '15', 'of 15 spots filled'),
  stat(548, '4.8', 'out of 5, from 12 parent surveys'),
  text('Still running, so more surveys are coming.', 1090, 808, 740, 70, { size: 36, font: F.title, color: MIST, valign: 'middle' }),
  sample({ x: 90, y: 906 })
], { title: 'Evaluation & Reflection: attendance and satisfaction', seconds: 16, covers: 'Evaluation & Reflection: attendance and satisfaction metrics', who: 'Woody', say: 'Our results so far. Attendance grew every workshop, from [9] students to [15], which fills all 15 spots. Parents rated us [4.8] out of 5 across [12] surveys. We are still running, so more surveys are coming.' });

/* 24. Evaluation & Reflection: each goal against its result, and the budget outcome ------------------------- */
const goal = (i, g, n, words) => { const y = 300 + i * 164; return [
  box(90, y, 1740, 140, 'night'),
  text(g, 130, y, 650, 140, { size: 38, font: F.title, color: WH, valign: 'middle', lineH: 1.14 }),
  go(800, y + 28, 72, Y),
  text(n, 920, y, 290, 140, { size: 88, font: F.black, color: Y, align: 'center', valign: 'middle', spacing: -2, lineH: 1 }),
  text(words, 1236, y, 570, 140, { size: 34, font: F.title, color: WH, valign: 'middle', lineH: 1.16 })
]; };
add('night', [
  scene('night', { right: 'trophy', size: 270 }), head('night', 'EVALUATION &', 'REFLECTION', 'Goals, results and budget outcome'),
  goal(0, 'Goal: fill all 15 spots', '15', 'of 15 spots filled'),
  goal(1, 'Goal: collect 90 canned goods', '45', 'so far, for MESA Outreach.\n[How we get from 45 to 90]'),
  goal(2, 'Goal: 6 projects, ending with Showcase Day', '[N]', 'of 6 projects finished so far'),
  goal(3, 'Goal: stay within budget', '$18', 'under budget so far'),
  sample({ x: 90, y: 962 })
], { title: 'Evaluation & Reflection: goals, results and budget outcome', seconds: 17, covers: 'Evaluation & Reflection: budget outcome, each goal against its result', who: 'Woody', say: 'Here is each goal against its result. All 15 spots are filled. Students have donated [45] of our 90 canned goods, [and here is how we reach 90]. They have finished [N] of 6 projects. And we are $[18] under budget so far.' });

/* 25. Evaluation & Reflection: attendee feedback (studied slide 30: the people themselves) ------------------- */
const quote = (y, words, who) => [
  block(90, y, 960, 280, 'night', { fill: B }), box(90, y, 960, 280, 'night', white),
  sticker('bubble', 60, y - 40, 120),
  text(words, 190, y + 30, 820, 164, { size: 42, font: F.title, color: N, lineH: 1.2 }),
  text(who, 190, y + 206, 820, 50, { size: 30, font: F.head, color: SOFT, valign: 'middle' })
];
add('night', [
  scene('night', { right: 'trophy', size: 270 }), head('night', 'EVALUATION &', 'REFLECTION', 'Attendee feedback'),
  quote(300, "[A parent's own words from the survey go here.]", '[Parent of a 7th grader]'),
  quote(650, "[A student's own words go here.]", '[6th grader]'),
  photo('Our survey results (a screenshot)', 1150, 310, 660, 560, 'night', { rot: 2, blockFill: Y })
], { title: 'Evaluation & Reflection: attendee feedback', seconds: 14, covers: 'Evaluation & Reflection: evidence of attendee feedback', who: 'Woody', say: 'Here is what families told us, in their own words. [Read the parent quote.] [Read the student quote.] And these are our survey results.' });

/* 26. Evaluation & Reflection: lessons learned (three notes pinned up, each tilted its own way) --------------- */
const note = (x, rot, fill, headT, words) => [
  { rect: true, x: x + 14, y: 344, w: 520, h: 440, fill: '0C1B36', radius: 6, rot, name: 'Note shadow' },
  { rect: true, x, y: 330, w: 520, h: 440, fill, radius: 6, rot, name: 'Note' },
  text([[headT, N, { font: F.black, size: 50, breakLine: true }], [words, N, { font: F.medium, size: 36 }]], x + 38, 376, 444, 348, { valign: 'top', lineH: 1.22, rot, name: 'Note words' }),
  sticker('pushpin', x + 206, 268, 108, { rot: rot * 3 })
];
add('night', [
  scene('night', { right: 'trophy', size: 270 }), head('night', 'EVALUATION &', 'REFLECTION', 'Lessons learned and recommendations'),
  note(110, -3, Y, 'What worked', '[The trade: 3 canned goods for a wristband.]'),
  note(700, 2, WH, 'What did not', '[More students signed up than came each week.]'),
  note(1290, -2, 'A9C8FF', 'What we will change', '[Text parents a reminder the day before each workshop.]'),
  sample({ x: 780, y: 862, w: 360, t: 'Sample: use your own' })
], { title: 'Evaluation & Reflection: lessons learned', seconds: 15, covers: 'Evaluation & Reflection: lessons learned, improvement recommendations', who: 'Woody', say: 'What did we learn? What worked: [the trade, 3 canned goods for a wristband]. What did not: [more students signed up than came each week]. What we will change: [a reminder to parents the day before].' });

/* 27. Still running: title card ---------------------------------------------------------------------------------- */
bigCard({ small: 'And we are...', b: 'STILL RUNNING', line: 'Every Monday and Tuesday, through the end of the school year.\nNext: Showcase Day.', left: 'rocket', right: 'rocket', lineSize: 46 },
  { title: 'Still running', seconds: 9, covers: 'Closing: the event continues', who: 'Gagan', say: 'And we are not done. SparkWrist is still running every Monday and Tuesday, through the end of the school year, and maybe beyond.' });

/* 28. Sources and credits (studied slide 29, with its tab) ------------------------------------------------------ */
const src = (y, h, headT, lines) => [box(110, y, 1700, h, 'night'), text(headT, 150, y + 14, 800, 60, { size: 44, font: F.black, color: Y, valign: 'middle', lineH: 1 }), text(lines, 150, y + 78, 1620, h - 92, { size: 30, font: F.medium, color: WH, lineH: 1.3 })];
add('night', [
  scene('night', { right: 'books', size: 270 }), head('night', '', 'SOURCES', 'And credits'),
  src(304, 296, 'Sources', 'The statistic: National Center for Education Statistics, School Survey on Crime and Safety, 2021 to 2022 (NCES 2024-043).\nOur lessons follow the CSTA K-12 Computer Science Standards, docs.python.org, CISA Secure Our World, Google Be Internet Awesome and Common Sense Education.'),
  src(626, 290, 'Credits', 'Stickers: OpenMoji, recolored (CC BY-SA 4.0). Arrows: Handy Arrows by DaryaKro, recolored (CC BY 4.0). Pattern: Hero Patterns by Steve Schoger (CC BY 4.0). Font: Figtree (Open Font License).\nOur website runs Python with Skulpt and edits code with CodeMirror, both open source.'),
  tab('Every screenshot is our own website, sparkwrist.xyz', 'night')
], { title: 'Sources and credits', seconds: 5, covers: 'Adherence to guidelines: sources and copyrighted material documented', who: 'Gagan', say: 'Our sources and credits are here. Every screenshot is our own website.' });

/* 29. Thank you (studied slide 31: the title slide again) -------------------------------------------------------- */
add('day', [
  ground('day'),
  sticker('spark', 1640, -74, 370, { rot: 10, name: 'Corner sticker' }),
  logoTile(70, 54, 190, -8),
  stand('laptop', 22, 340, { rot: -6 }),
  stand('shield', 1562, 350, { rot: 8 }),
  text('SPARKWRIST WORKSHOPS', 360, 96, 1200, 70, { size: 50, font: F.title, color: N, align: 'center', valign: 'middle', spacing: 1.5 }),
  hl('THANK YOU', 960, 200, 220, { name: 'Title' }),
  sticker('spark', 236, 300, 96, { rot: -12, name: 'Small spark' }),
  text('WE ARE OPEN TO QUESTIONS', 260, 486, 1400, 100, { size: 76, font: F.black, color: B, align: 'center', valign: 'middle', spacing: -1.5 }),
  text('sparkwrist.xyz', 560, 600, 800, 64, { size: 46, font: F.title, color: N, align: 'center', valign: 'middle' }),
  runningTag(640, 806, -3),
  sticker('rocket', 1232, 724, 170, { rot: 10 })
], { title: 'Thank you', seconds: 4, covers: 'Closing, and the question and answer period', who: 'All three', say: 'Thank you. We are open to questions.' });

/* 30. Backup, shown only if a judge asks: the six projects (from the website's own lesson list) ---------------- */
const proj = (i, name, skill) => { const x = 110 + (i % 3) * 580, y = 304 + Math.floor(i / 3) * 300; return [
  box(x, y, 540, 268, 'night'),
  text(String(i + 1), x + 24, y + 16, 130, 236, { size: 150, font: F.black, color: Y, align: 'center', valign: 'middle', spacing: -4, lineH: 1 }),
  text(name, x + 168, y + 36, 350, 120, { size: 38, font: F.black, color: WH, valign: 'middle', lineH: 1.1, spacing: -0.5 }),
  text(skill, x + 168, y + 158, 350, 90, { size: 29, font: F.medium, color: MIST, lineH: 1.18 })
]; };
add('night', [
  scene('night', { right: 'laptop', size: 270 }), head('night', 'THE 6', 'PROJECTS', 'If a judge asks: what students build'),
  proj(0, 'Codename generator', 'print, input and variables'), proj(1, 'Crack the vault', 'if, else and while loops'), proj(2, 'Caesar cipher machine', 'strings and for loops'),
  proj(3, 'Password strength checker', 'functions'), proj(4, 'Phishing quiz game', 'lists'), proj(5, 'Security toolkit', 'Showcase Day: presented to parents')
], { title: 'Backup: the six projects', seconds: 0, covers: 'Answering questions (shown only if asked)', who: 'Gagan', say: 'Backup slide. Show it only if a judge asks what the students build: a codename generator, a vault to crack, a Caesar cipher machine, a password strength checker, a phishing quiz game, and a security toolkit that they present to parents on Showcase Day.' });

module.exports = slides;
