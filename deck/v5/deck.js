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
add('day', [
  ground('day'),
  sticker('spark', 1640, -74, 370, { rot: 10, name: 'Corner sticker' }),
  sticker('bolt', 34, 36, 220, { rot: -14, name: 'Corner sticker' }),
  stand('laptop', -96, 430, { rot: -6 }),
  stand('shield', 1580, 420, { rot: 8 }),
  text('FBLA EVENT PLANNING', 360, 92, 1200, 70, { size: 50, font: F.title, color: B, align: 'center', valign: 'middle', spacing: 1.5 }),
  text('SPARKWRIST', 360, 156, 1200, 124, { size: 108, font: F.black, color: B, align: 'center', valign: 'middle', spacing: -2 }),
  hl('WORKSHOPS', 960, 262, 200, { name: 'Title' }),
  text('Learn to code. Stay safe online.', 360, 510, 1200, 72, { size: 54, font: F.title, color: N, align: 'center', valign: 'middle' }),
  text('Gagan Aduri\nKrishay Kondapalli\nWoody Liu', 560, 594, 800, 150, { size: 38, font: F.title, color: '24447A', align: 'center', valign: 'middle', lineH: 1.16 }),
  text('Bridgeland High School', 560, 750, 800, 46, { size: 30, font: F.head, color: SOFT, align: 'center', valign: 'middle' }),
  stand('can', 706, 172), stand('ticket', 876, 172, { rot: -8 }), stand('lock', 1046, 172)
], { title: 'Title', seconds: 8, covers: 'Introduction: the event, the team, the school', say: 'Hi judges. We are Gagan Aduri, Krishay Kondapalli and Woody Liu from Bridgeland High School. This is SparkWrist Workshops.' });

/* 2. The problem (studied slide 2) --------------------------------------------------------------------- */
add('day', [
  scene('day'),
  stand('phone', -40, 400, { rot: -8 }),
  text('WE NOTICED A PROBLEM...', 84, 92, 1300, 110, { size: 84, font: F.title, color: B, valign: 'middle', spacing: -1.5 }),
  doodle('underline-30', 486, 506, 570, { h: 104, color: Y, name: 'Marker strokes under the number' }),
  text('37%', 440, 216, 660, 330, { size: 300, font: F.black, color: N, align: 'center', valign: 'middle', spacing: -8 }),
  text('OF U.S. PUBLIC\nMIDDLE SCHOOLS', 1110, 250, 760, 250, { size: 92, font: F.black, color: B, valign: 'middle', spacing: -2, lineH: 1.0 }),
  text('REPORTED CYBERBULLYING AMONG STUDENTS\nAT LEAST ONCE A WEEK', 420, 650, 1440, 160, { size: 60, font: F.black, color: N, align: 'center', valign: 'middle', spacing: -1, lineH: 1.1 }),
  text('SOURCE: NATIONAL CENTER FOR EDUCATION STATISTICS, SCHOOL SURVEY ON CRIME AND SAFETY, 2021 TO 2022 (NCES 2024-043)', 400, 948, 1500, 44, { size: 23, font: F.title, color: '24447A', align: 'center', valign: 'middle' })
], { title: 'The problem', seconds: 12, covers: 'Event Overview: why the event was needed', say: 'We noticed a problem. 37 percent of U.S. public middle schools reported cyberbullying among students at least once a week, according to the National Center for Education Statistics.' });

/* 3. The solution in three steps (studied slide 4) ------------------------------------------------------ */
const stepBox = (x, n, words, pic, o = {}) => [
  card(x, 372, 460, 540, 'day', { blockFill: o.block || Y, box: { lineW: 5 } }),
  text(`Step #${n}`, x + 30, 392, 400, 96, { size: 70, font: F.black, color: N, align: 'center', valign: 'middle', spacing: -1.5 }),
  text(words, x + 30, 500, 400, 170, { size: 46, font: F.title, color: N, align: 'center', valign: 'middle', lineH: 1.12 }),
  sticker(pic, x + 135, 690, 190, { rot: o.rot || 0, edge: false })
];
add('day', [
  ground('day'),
  block(84, 56, 262, 262, 'day', { fill: B, dx: 14, dy: 14 }),
  { rect: true, x: 84, y: 56, w: 262, h: 262, fill: WH, line: N, lineW: 6, radius: 22, name: 'Logo tile' },
  logoMark(128, 100, 174),
  text('The Solution...', 436, 44, 900, 104, { size: 78, font: F.title, color: N, valign: 'middle', spacing: -1 }),
  text('SPARKWRIST', 420, 112, 1480, 240, { size: 204, font: F.black, color: B, valign: 'middle', spacing: -6, name: 'Title' }),
  stepBox(150, 1, [['Bring ', N], ['3 canned goods', B, { font: F.black }]], 'can'),
  go(636, 600, 84),
  stepBox(730, 2, [['Get a ', N], ['wristband', B, { font: F.black }], [': your ticket in', N]], 'ticket', { rot: -8, block: B }),
  go(1216, 600, 84),
  stepBox(1310, 3, [['Learn to code', B, { font: F.black }], [' and stay safe online', N]], 'laptop'),
  text('Free after-school Python and cybersecurity workshops, taught by high schoolers', 60, 942, 1800, 62, { size: 42, font: F.title, color: N, align: 'center', valign: 'middle' })
], { title: 'The solution', seconds: 18, covers: 'Event Overview: event type and purpose', say: 'Our solution is SparkWrist Workshops, in three steps. A student brings 3 canned goods, and every can goes to MESA Outreach. They get a wristband, their ticket in. Then they learn to code and stay safe online, free, taught by us.' });

/* 4. Event Overview: purpose and goals (studied slide 5, "LOGIN") ------------------------------------------- */
add('day', [
  scene('day'), head('day', 'EVENT', 'OVERVIEW', 'Purpose and goals'),
  text('Our purpose', 96, 300, 700, 66, { size: 56, font: F.black, color: N, valign: 'middle', spacing: -1 }),
  text('Teach middle schoolers real Python and how to stay safe online.', 96, 374, 720, 120, { size: 40, font: F.medium, color: N, lineH: 1.2 }),
  text('Our goals', 96, 520, 700, 66, { size: 56, font: F.black, color: N, valign: 'middle', spacing: -1 }),
  list([[['Fill all ', false], ['15 spots', true]], [['Collect ', false], ['90 canned goods', true]], [['6 projects', true], [', then Showcase Day', false]]], 110, 612, 740, 'day', { icon: 'check', size: 42, gap: 92 }),
  frame('home-hero.png', 900, 300, 880, 'day', { name: 'our website, sparkwrist.xyz' }),
  frame('tracker-left.png', 900, 664, 372, 'day', { name: 'the food drive goal on our website', blockFill: B }),
  doodle('arrow-86', 1296, 700, 120, { flip: true, rot: -50, color: B, fat: 1.6, name: 'Hand-drawn arrow' }),
  text('Both live on our own website, sparkwrist.xyz', 1340, 812, 460, 130, { size: 40, font: F.title, color: B, lineH: 1.16 })
], { title: 'Event Overview: purpose and goals', seconds: 16, covers: 'Event Overview: purpose, goals', say: 'Our purpose is to teach middle schoolers real Python and how to stay safe online. We set three goals: fill all 15 spots, collect 90 canned goods for MESA Outreach, and finish 6 projects ending with Showcase Day.' });

/* 5. Event Overview: target audience and event type (studied slide 7, three cards) --------------------------- */
const trio = (x, pic, headT, words, fill, o = {}) => [
  card(x, 296, 540, 500, 'day', { blockFill: fill }),
  sticker(pic, x + 185, 308, 170, { edge: false, rot: o.rot || 0 }),
  text(headT, x + 30, 486, 480, 62, { size: 48, font: F.black, color: B, align: 'center', valign: 'middle', spacing: -0.8 }),
  text(words, x + 40, 560, 460, 220, { size: 37, font: F.medium, color: N, align: 'center', lineH: 1.2 })
];
add('day', [
  scene('day'), head('day', 'EVENT', 'OVERVIEW', 'Target audience and event type'),
  trio(110, 'backpack', 'Target audience', '6th to 8th graders, starting with Sprague Middle School', Y),
  trio(690, 'calendar', 'Event type', 'A free after-school workshop series with a canned goods drive', B),
  trio(1270, 'bulb', 'Why they fit', 'The wristband gets them in the door. A series gives time for real projects.', Y),
  text('Two of us went to Sprague Middle School, so that is where we started.', 100, 856, 1720, 80, { size: 42, font: F.title, color: N, align: 'center', valign: 'middle' })
], { title: 'Event Overview: target audience and event type', seconds: 19, covers: 'Event Overview: target audience, event type, rationale', say: 'Our target audience is 6th to 8th graders, starting with Sprague Middle School, which two of us attended. The event type is a free after-school workshop series with a canned goods drive. The wristband gets students in the door, and a series gives time for real projects.' });

/* 6. Planning Process: timeline (studied slide 11, level 1 to 2 to 3) -------------------------------------- */
const stop = (i, when, what, pic, now) => { const x = 64 + i * 368; return [
  card(x, 318, 290, 440, 'day', { blockFill: now ? B : Y, box: now ? { fill: Y } : {} }),
  sticker(pic, x + 80, 334, 130, { edge: !!now }),
  text(when, x + 8, 474, 274, 56, { size: 39, font: F.black, color: now ? N : B, align: 'center', valign: 'middle', spacing: -0.5 }),
  text(what, x + 16, 542, 258, 200, { size: 32, font: F.title, color: N, align: 'center', lineH: 1.16 }),
  i < 4 ? go(x + 296, 494, 62) : null
]; };
add('day', [
  scene('day'), head('day', 'PLANNING', 'PROCESS', 'Timeline'),
  stop(0, 'Week 1', 'Team roles set', 'hands'),
  stop(1, 'Weeks 2 to 3', 'Room 2008 booked, permission slip made', 'door'),
  stop(2, 'Weeks 4 to 6', 'Lessons and website built', 'laptop'),
  stop(3, 'Weeks 7 to 8', 'Flyer made, principal emailed', 'megaphone'),
  stop(4, 'Now', 'Workshops every Monday and Tuesday', 'rocket', true),
  text([['8 weeks', B, { font: F.black }], [' from our first meeting to our first workshop', N]], 100, 832, 1400, 80, { size: 44, font: F.title, valign: 'middle' }),
  sample()
], { title: 'Planning Process: timeline', seconds: 19, covers: 'Planning Process: timeline', say: 'Here is our timeline. Week one: team roles. Then we booked Room 2008 and made the permission slip, built the lessons and the website, made the flyer and emailed the Sprague principal. Now workshops run every Monday and Tuesday. [8] weeks from first meeting to first workshop.' });

/* 7. Planning Process: task assignments (studied slide 3: a real photo, tilted, with colour blocks) ----------- */
const person = (x, rot, name, did, fill) => [
  photo(name, x, 314, 440, 420, 'day', { blockFill: fill, rot }),
  text(name, x - 40, 768, 520, 64, { size: 48, font: F.black, color: N, align: 'center', valign: 'middle', spacing: -0.8 }),
  text(did, x - 40, 832, 520, 54, { size: 38, font: F.title, color: B, align: 'center', valign: 'middle' })
];
add('day', [
  scene('day'), head('day', 'PLANNING', 'PROCESS', 'Task assignments'),
  person(130, -3, 'Gagan Aduri', 'Website and lessons', Y),
  person(740, 2, 'Krishay Kondapalli', 'Room and permission slips', B),
  person(1350, -2, 'Woody Liu', 'Flyers and outreach', Y)
], { title: 'Planning Process: task assignments', seconds: 12, covers: 'Planning Process: task assignments', say: 'We split the work three ways. Gagan led the website and the lessons. Krishay handled the room and the permission slips. Woody ran the flyers and the outreach.' });

/* 8. Planning Process: planning meetings (studied slide 6: picture, star list, an arrow and a note) ----------- */
add('day', [
  scene('day'), head('day', 'PLANNING', 'PROCESS', 'Planning meetings'),
  photo('A page of our meeting notes', 130, 316, 700, 590, 'day', { rot: -3 }),
  list([[['8', true], [' weekly meetings', false]], [['Notes', true], [' after every meeting', false]], [['Tasks ', false], ['checked off', true], [' each week', false]]], 990, 350, 820, 'day', { size: 50, gap: 118 }),
  doodle('arrow-86', 850, 716, 130, { flip: true, rot: -50, color: B, fat: 1.6, name: 'Hand-drawn arrow' }),
  text('Documented, every week', 1000, 742, 800, 60, { size: 42, font: F.title, color: B, valign: 'middle' }),
  sample({ t: 'Sample: use your own' })
], { title: 'Planning Process: planning meetings', seconds: 13, covers: 'Planning Process: documented planning meetings', say: 'We met once a week, [8] meetings in all. We wrote notes after every meeting and checked off tasks the week they were done. Here is a page of those notes.' });

/* 9. Budget: income (studied slide 8: four stacked boxes) --------------------------------------------------- */
const money = (i, name, note, amt, o = {}) => { const y = 312 + i * 164; return [
  card(140, y, 1640, 138, 'day', { blockFill: o.block || Y, box: o.box || {} }),
  text(name, 184, y, 560, 138, { size: 52, font: F.black, color: o.ink || B, valign: 'middle', spacing: -1 }),
  text(note, 760, y, 700, 138, { size: 36, font: F.medium, color: N, valign: 'middle', lineH: 1.15 }),
  text(amt, 1440, y, 300, 138, { size: 76, font: F.black, color: N, align: 'right', valign: 'middle', spacing: -2 })
]; };
add('day', [
  scene('day'), head('day', '', 'BUDGET', 'Income'),
  money(0, 'Donations', 'Covered everything we spent', '$60'),
  money(1, 'In-kind support', 'Room 2008 and teacher supervision', '$0', { block: B }),
  money(2, 'Revenue', 'Wristbands are earned, never sold', '$0'),
  money(3, 'Total income', '', '$60', { block: B, box: { fill: Y }, ink: N }),
  sample({ x: 808, y: 958 })
], { title: 'Budget: income', seconds: 14, covers: 'Budget: income, donations, in-kind support, revenue', say: 'Our income came three ways. $[60] in donations. Room 2008 and teacher supervision as in-kind support, so the venue cost nothing. And zero revenue, on purpose: wristbands are earned with canned goods, never sold.' });

/* 10. Budget: expenses (studied slide 9: the boxes shrink into a column and a detail panel appears) ----------- */
const small = (i, name, amt, o = {}) => { const y = 312 + i * 164; return [
  card(1190, y, 600, 138, 'day', { blockFill: o.block || Y, box: o.box || {} }),
  text(name, 1222, y, 380, 138, { size: 38, font: F.black, color: o.ink || B, valign: 'middle', spacing: -0.6 }),
  text(amt, 1570, y, 190, 138, { size: 60, font: F.black, color: N, align: 'right', valign: 'middle', spacing: -1.5 })
]; };
const spend = (i, what, amt, o = {}) => { const y = 418 + i * 76; return [
  text(what, 160, y, 620, 64, { size: o.bold ? 44 : 40, font: o.bold ? F.black : F.medium, color: N, valign: 'middle' }),
  text(amt, 820, y, 240, 64, { size: o.bold ? 52 : 44, font: o.bold ? F.black : F.title, color: o.bold ? B : N, align: 'right', valign: 'middle' })
]; };
add('day', [
  scene('day'), head('day', '', 'BUDGET', 'Expenses'),
  card(110, 312, 1000, 630, 'day', { blockFill: B }),
  text('Where the money went', 160, 332, 800, 70, { size: 52, font: F.black, color: B, valign: 'middle', spacing: -1 }),
  spend(0, 'Wristbands', '$24'), spend(1, 'Flyer printing', '$10'), spend(2, 'Website domain', '$12'), spend(3, 'Supplies', '$6'),
  { rule: N, x: 160, y: 734, w: 900, h: 0, lineW: 4, name: 'Total line' },
  spend(4.3, 'Total spent', '$52', { bold: true }), spend(5.3, 'Budget', '$70', { bold: true }),
  small(0, 'Donations', '$60'), small(1, 'In-kind support', '$0', { block: B }), small(2, 'Revenue', '$0'), small(3, 'Total income', '$60', { block: B, box: { fill: Y }, ink: N }),
  sample({ x: 1486, y: 966 })
], { title: 'Budget: expenses', seconds: 12, covers: 'Budget: full expense breakdown by category', say: 'Here is every dollar we spent. Wristbands were $[24], flyer printing $[10], the website domain $[12] and supplies $[6]. That is $[52] spent against a budget of $[70].' });

/* 11. Budget: outcome (studied slide 19: a chart, ticks, a callout) ------------------------------------------ */
add('day', [
  scene('day'), head('day', '', 'BUDGET', 'Budget outcome'),
  card(100, 312, 860, 560, 'day', { blockFill: Y }),
  { chart: 'bar', name: 'Budget chart', x: 124, y: 330, w: 812, h: 524, data: [{ name: 'Dollars', labels: ['Budget', 'Spent', 'Donated'], values: [70, 52, 60] }],
    opts: chartLook({ barDir: 'col', chartColors: [B], barGapWidthPct: 55, dataLabelFormatCode: '"$"0', valAxisLabelFormatCode: '"$"0', dataLabelPosition: 'outEnd', valAxisMinVal: 0, valAxisMaxVal: 80, valAxisMajorUnit: 20, catAxisLabelFontSize: 20, dataLabelFontSize: 22 }) },
  text('We finished...', 1040, 318, 800, 80, { size: 62, font: F.title, color: B, valign: 'middle', spacing: -1 }),
  text('$18', 1030, 384, 800, 250, { size: 250, font: F.black, color: N, valign: 'middle', spacing: -8, name: 'The number' }),
  hl('UNDER BUDGET', 1408, 630, 92),
  list([[['Donations', true], [' covered every expense', false]], [['Spent ', false], ['$52', true], [' of a ', false], ['$70', true], [' budget', false]]], 1050, 786, 790, 'day', { icon: 'check', size: 40, gap: 78 }),
  sample({ x: 380, y: 906 })
], { title: 'Budget: outcome', seconds: 11, covers: 'Budget, and Evaluation: budget outcome (under or over)', say: 'So how did it come out? We finished $[18] under budget. Donations covered every expense, and we spent $[52] of a $[70] budget.' });

/* 12. Logistics (studied slide 18, "NAVIGATION": a bar, then six boxes round a picture) ---------------------- */
const lg = (x, y, key, words) => [box(x, y, 620, 128, 'night', white), text([[key, B, { font: F.black }], [words, N, { font: F.title }]], x + 20, y, 580, 128, { size: 40, align: 'center', valign: 'middle', lineH: 1.1 })];
add('night', [
  scene('night', { right: 'glow', size: 250 }), head('night', '', 'LOGISTICS'),
  box(210, 252, 1500, 108, 'night', white),
  sticker('alarm', 234, 256, 100, { edge: false }),
  text('3:10 PM drop-off', 346, 252, 420, 108, { size: 44, font: F.black, color: N, valign: 'middle', spacing: -0.6 }),
  go(772, 274, 62, B),
  text('55 minutes', 880, 252, 290, 108, { size: 44, font: F.black, color: N, align: 'center', valign: 'middle', spacing: -0.6 }),
  go(1186, 274, 62, B),
  text('4:05 PM pick-up', 1290, 252, 400, 108, { size: 44, font: F.black, color: N, valign: 'middle', spacing: -0.6 }),
  sticker('school', 750, 420, 420),
  lg(80, 404, 'Venue: ', 'Room 2008'), lg(80, 568, 'Staff: ', '2 teachers supervise'), lg(80, 732, 'Staff: ', '3 of us teach'),
  lg(1220, 404, 'Vendor: ', '[wristband maker]'), lg(1220, 568, 'Vendor: ', '[print shop]'), lg(1220, 732, 'Gear: ', 'code in the browser'),
  text('Every Monday and Tuesday at Bridgeland High School', 200, 888, 1520, 70, { size: 42, font: F.title, color: WH, align: 'center', valign: 'middle' })
], { title: 'Logistics: venue, vendors, staffing', seconds: 20, covers: 'Logistics: venue, vendors, staffing', say: 'For logistics, our venue is Room 2008 at Bridgeland High School. Drop-off is 3:10, pick-up is 4:05. Mr. Mosley and Mr. Watson supervise, and the three of us teach. Our vendors were [wristband maker] and [print shop]. Students code in the browser, so nothing to install.' });

/* 13. Logistics: the layout diagram --------------------------------------------------------------------------- */
const pod = (x, y) => [{ rect: true, x, y, w: 200, h: 88, fill: C.sky, line: B, lineW: 3, radius: 14, name: 'Table' }, [0, 1, 2].map((i) => ({ oval: true, x: x + 12 + i * 64, y: y + 100, w: 48, h: 48, fill: B, name: 'Student seat' }))];
const lab = (t, x, y, w, o = {}) => text(t, x, y, w, 44, Object.assign({ size: 28, color: SOFT, valign: 'middle' }, o));
const room = [
  { rect: true, x: 120, y: 262, w: 900, h: 640, fill: WH, line: WH, lineW: 5, radius: 22, name: 'Room 2008 outline' },
  { rect: true, x: 370, y: 286, w: 400, h: 24, fill: N, radius: 8, name: 'Projector screen' }, lab('Projector screen', 370, 316, 400, { align: 'center' }),
  { oval: true, x: 543, y: 372, w: 54, h: 54, fill: Y, line: N, lineW: 4, name: 'Student leader' },
  { oval: true, x: 412, y: 600, w: 46, h: 46, fill: Y, line: N, lineW: 4, name: 'Student leader' }, { oval: true, x: 702, y: 600, w: 46, h: 46, fill: Y, line: N, lineW: 4, name: 'Student leader' },
  { rect: true, x: 150, y: 742, w: 110, h: 64, fill: C.sky, line: N, lineW: 3, radius: 10, name: 'Canned goods table' }, lab('Canned goods', 142, 694, 200),
  pod(180, 470), pod(470, 470), pod(760, 470), pod(350, 668), pod(630, 668),
  text('Key', 150, 280, 200, 40, { size: 28, font: F.title, valign: 'middle' }),
  { oval: true, x: 150, y: 328, w: 28, h: 28, fill: B, name: 'Key: student' }, lab('Student', 190, 322, 190),
  { oval: true, x: 150, y: 370, w: 28, h: 28, fill: Y, line: N, lineW: 2, name: 'Key: leader' }, lab('Leader', 190, 364, 190),
  { oval: true, x: 150, y: 412, w: 28, h: 28, fill: N, name: 'Key: teacher' }, lab('Teacher', 190, 406, 190),
  { oval: true, x: 870, y: 716, w: 54, h: 54, fill: N, name: 'Teacher' }, { oval: true, x: 870, y: 784, w: 54, h: 54, fill: N, name: 'Teacher' }, lab('2 teachers', 800, 842, 194, { align: 'center' }),
  { rect: true, x: 160, y: 872, w: 140, h: 24, fill: Y, line: N, lineW: 4, name: 'Door' }, lab('Door: students wait inside', 316, 860, 400)
].flat(Infinity).map((el) => Object.assign({}, el, { x: el.x - 30, y: el.y + 40 }));
add('night', [
  scene('night', { right: 'glow', size: 250 }), head('night', '', 'LOGISTICS', 'Layout diagram: Room 2008'),
  block(90, 302, 900, 640, 'night', { fill: B }), room,
  list([[['15 seats', true], [': one for each spot', false]], [['One of us', true], [' teaches, two help at the tables', false]], [['Canned goods', true], [' table by the door', false]], [['At pick-up', true], [' students wait inside', false]]], 1070, 330, 790, 'night', { icon: 'check', size: 37, gap: 132 }),
  sample({ x: 1070, y: 880, t: 'Sample layout: 5 tables of 3' })
], { title: 'Logistics: layout diagram', seconds: 18, covers: 'Logistics: layout diagram', say: 'This is our layout for Room 2008: 15 seats, one for each spot, at [5 tables of 3]. One of us teaches at the projector and two help at the tables. The canned goods table is by the door, and students wait inside at pick-up.' });

/* Full-screen title cards (studied slides 21 and 23): a panel over the top 70%, a sticker each side, one line below */
const bigCard = (a, b, line, picL, picR, notes, o = {}) => add('night', [
  { rect: true, x: 0, y: 0, w: W, h: 760, fill: B, name: 'Title panel' }, { rect: true, x: 0, y: 760, w: W, h: 12, fill: WH, name: 'Panel edge' },
  o.small ? text(o.small, 200, 96, 1520, 100, { size: 72, font: F.title, color: WH, align: 'center', valign: 'middle', spacing: -1 }) : null,
  a ? text(a, 160, o.small ? 190 : 132, 1600, 200, { size: 170, font: F.black, color: WH, align: 'center', valign: 'middle', spacing: -3.4, lineH: 1, name: 'Title' }) : null,
  hl(b, 960, a ? (o.small ? 392 : 340) : 300, a ? 170 : 176, { name: a ? 'Title (marked word)' : 'Title' }),
  sticker(picL, 70, 90, 270, { rot: -13 }), sticker(picR, 1580, 90, 270, { rot: 13, flip: o.flipR !== false }),
  text(line, 100, 800, 1720, 170, { size: o.lineSize || 60, font: F.title, color: WH, align: 'center', valign: 'middle', lineH: 1.18 }),
  ground('night')
], notes);

/* 14. Marketing & Promotion: title card ------------------------------------------------------------------------ */
bigCard('MARKETING &', 'PROMOTION', 'One message, told three ways.', 'megaphone', 'megaphone',
  { title: 'Marketing & Promotion', seconds: 5, covers: 'Marketing & Promotion', say: 'Next, marketing and promotion. One message, told three ways.' });

/* 15. Marketing & Promotion: tailored messaging (studied slide 24: a list beside a real capture) -------------- */
const said = (i, to, words) => { const y = 300 + i * 212; return [
  box(690, y, 1140, 184, 'night'),
  text(to, 728, y + 14, 1060, 60, { size: 44, font: F.black, color: Y, valign: 'middle', spacing: -0.6 }),
  text(words, 728, y + 78, 1070, 96, { size: 36, font: F.medium, color: WH, lineH: 1.18 })
]; };
add('night', [
  scene('night', { right: 'glow', size: 250 }), head('night', 'MARKETING &', 'PROMOTION', 'Tailored messaging'),
  frame('flyer.png', 140, 300, 450, 'night', { name: 'our flyer for Sprague families', blockFill: Y, line: WH }).map((el) => el && Object.assign(el, { rot: -3 })),
  said(0, 'To students', 'Bring 3 canned goods, get a wristband, learn to code.'),
  said(1, 'To parents', 'Free. Two teachers supervise. A teacher walks your child to your car.'),
  said(2, 'To the principal', 'An email with our flyer: only 15 spots for Sprague students.')
], { title: 'Marketing & Promotion: tailored messaging', seconds: 18, covers: 'Marketing & Promotion: tailored messaging', say: 'To students we said: bring 3 canned goods, get a wristband, learn to code. To parents: it is free, two teachers supervise, and a teacher walks your child to your car. To the Sprague principal: an email with our flyer, and only 15 spots.' });

/* 16. Marketing & Promotion: varied platforms, measured outreach -------------------------------------------- */
const plat = (i, pic, name) => { const y = 300 + i * 178; return [box(80, y, 640, 150, 'night'), sticker(pic, 104, y + 16, 118), text(name, 248, y, 450, 150, { size: 40, font: F.title, color: WH, valign: 'middle', lineH: 1.14 })]; };
const reach = (i, what, n) => { const y = 430 + i * 118, w = Math.max(30, Math.round(n / 300 * 520)); return [
  text(what, 820, y, 290, 80, { size: 34, font: F.title, color: N, align: 'right', valign: 'middle' }),
  { rect: true, x: 1130, y: y + 8, w, h: 64, fill: B, radius: 10, name: `Bar: ${what}` },
  text(String(n), 1130 + w + 18, y, 200, 80, { size: 52, font: F.black, color: N, valign: 'middle', spacing: -1 })
]; };
add('night', [
  scene('night', { right: 'glow', size: 250 }), head('night', 'MARKETING &', 'PROMOTION', 'Varied platforms, measured outreach'),
  plat(0, 'news', 'A flyer with a QR code'), plat(1, 'screen', 'Our website, sparkwrist.xyz'), plat(2, 'mail', 'An email to the Sprague principal'),
  block(790, 300, 1050, 506, 'night', { fill: B }), box(790, 300, 1050, 506, 'night', white),
  text('What we measured', 836, 322, 900, 76, { size: 52, font: F.black, color: B, valign: 'middle', spacing: -1 }),
  reach(0, 'Flyers given out', 300), reach(1, 'QR code scans', 85), reach(2, 'Sign-ups', 15),
  sample({ x: 1160, y: 862 })
], { title: 'Marketing & Promotion: platforms and measured outreach', seconds: 15, covers: 'Marketing & Promotion: varied platforms, measurable outreach', say: 'We used three platforms: a flyer with a QR code, our website, and an email to the principal. And we measured each step: [300] flyers given out, [85] QR code scans, [15] sign-ups.' });

/* 17. Legal & Risk Management: title card ---------------------------------------------------------------------- */
bigCard('LEGAL & RISK', 'MANAGEMENT', 'One rule: no one waits outside.', 'shield', 'lock',
  { title: 'Legal & Risk Management', seconds: 6, covers: 'Legal & Risk Management', say: 'Now legal and risk management. Our safety plan is one rule: no one waits outside.' }, { flipR: false });

/* 18. Legal & Risk Management: contracts, insurance, permits (studied slide 29: three cards and a tab) -------- */
const three = (x, pic, headT, words, o = {}) => [
  box(x, 300, 540, o.h || 470, 'night'),
  sticker(pic, x + 195, 318, 150, { rot: o.rot || 0 }),
  text(headT, x + 30, 478, 480, 66, { size: 50, font: F.black, color: Y, align: 'center', valign: 'middle', spacing: -0.8 }),
  text(words, x + 40, 556, 460, (o.h || 470) - 270, { size: o.size || 36, font: F.medium, color: WH, align: 'center', lineH: 1.2 })
];
add('night', [
  scene('night', { right: 'glow', size: 250 }), head('night', 'LEGAL & RISK', 'MANAGEMENT', 'Contracts, insurance, permits'),
  three(110, 'memo', 'Contracts', 'A signed permission slip for every student'),
  three(690, 'shield', 'Insurance', '[What covers the sessions. Ask Mr. Mosley and say it here.]'),
  three(1270, 'door', 'Permits', '[Who approved Room 2008 for after-school use, and when.]'),
  tab('Permission slip: a Google Form linked on sparkwrist.xyz', 'night', { w: 1040 })
], { title: 'Legal & Risk Management: contracts, insurance, permits', seconds: 16, covers: 'Legal & Risk Management: contracts, insurance, permits, documentation', say: 'For contracts, every parent signs a permission slip, which is a Google Form linked on our website. For insurance, [say what covers the sessions]. For permits, [say who approved Room 2008 for after-school use, and when].' });

/* 19. Legal & Risk Management: safety plan and risk scenarios ------------------------------------------------- */
const risk = (i, ifs, then) => { const y = 392 + i * 180; return [
  text(ifs, 1010, y, 780, 54, { size: 40, font: F.black, color: WH, valign: 'middle', spacing: -0.5 }),
  text(then, 1010, y + 56, 780, 100, { size: 33, font: F.medium, color: MIST, lineH: 1.2 })
]; };
add('night', [
  scene('night', { right: 'glow', size: 250 }), head('night', 'LEGAL & RISK', 'MANAGEMENT', 'Safety plan and risk scenarios'),
  text('Safety plan', 96, 296, 700, 70, { size: 56, font: F.black, color: WH, valign: 'middle', spacing: -1 }),
  list([[['Adult supervision', true], [' at every session', false]], [['Students ', false], ['stay in the room', true]], [['At pick-up they ', false], ['wait inside', true]], [['A teacher ', false], ['walks each one', true], [' to the car', false]], [['Released only to a ', false], ['parent', true], [' or a name on the slip', false]]], 106, 396, 800, 'night', { icon: 'check', size: 38, gap: 108 }),
  box(960, 296, 880, 650, 'night'),
  text('If this happens', 1010, 312, 780, 70, { size: 50, font: F.black, color: Y, valign: 'middle', spacing: -0.8 }),
  risk(0, 'A parent is late', 'The student waits inside with a teacher.'),
  risk(1, 'Someone not on the slip comes', 'The student is not released to them.'),
  risk(2, 'A student overshares online', 'Accounts use made-up nicknames. The site never asks a student for a real name.')
], { title: 'Legal & Risk Management: safety plan and risk scenarios', seconds: 21, covers: 'Legal & Risk Management: safety plans, preparation for risk scenarios', say: 'Our safety plan: adult supervision at every session, students stay in the room, and at pick-up they wait inside until a teacher walks each one to the car. We also planned for risks: a late parent, someone not on the permission slip, and oversharing online. Each has an answer on this slide.' });

/* 20. Execution Summary: the date and the photos (studied slide 10: a row of pictures) ----------------------- */
const snap = (x, rot, what, fill) => [photo(what, x, 318, 520, 410, 'night', { blockFill: fill, rot }), text(what, x - 20, 760, 560, 56, { size: 36, font: F.title, color: WH, align: 'center', valign: 'middle' })];
add('night', [
  scene('night', { right: 'glow', size: 250 }), head('night', 'EXECUTION', 'SUMMARY', 'First workshop: [date]'),
  snap(100, -3, 'The canned goods table', Y), snap(700, 2, 'Students coding in Room 2008', B), snap(1300, -2, 'A teacher walks a student out', Y),
  text([['[N] sessions', Y, { font: F.black }], [' so far, every Monday and Tuesday', WH]], 100, 858, 1720, 80, { size: 46, font: F.title, align: 'center', valign: 'middle' })
], { title: 'Execution Summary: date and photos', seconds: 14, covers: 'Execution Summary: date of the event, photo evidence', say: 'Our first workshop was on [date], and we have held [N] sessions since, every Monday and Tuesday. Here it is in pictures: the canned goods table, students coding, and a teacher walking a student out.' });

/* 21. Execution Summary: one workshop, start to finish (studied slide 12: a capture beside a list) ----------- */
const beat = (i, when, what) => { const y = 300 + i * 102; return [
  text(when, 96, y, 300, 84, { size: 42, font: F.black, color: Y, valign: 'middle', spacing: -0.6 }),
  text(what, 410, y, 800, 84, { size: 37, font: F.medium, color: WH, valign: 'middle', lineH: 1.15 })
]; };
add('night', [
  scene('night', { right: 'glow', size: 250 }), head('night', 'EXECUTION', 'SUMMARY', 'One workshop, start to finish'),
  beat(0, '3:10 PM', 'Students arrive and log in with a nickname'),
  beat(1, 'Warm-up', 'A puzzle the whole room works on'),
  beat(2, 'Teach', 'One idea at a time on the projector'),
  beat(3, 'Code lab', 'Students write and run Python'),
  beat(4, 'Project', 'They build their own tool'),
  beat(5, '4:05 PM', 'A short quiz, then pick-up'),
  frame('student.png', 1290, 296, 510, 'night', { name: 'a student project, checked on our site', blockFill: Y, line: WH }),
  text('The editor we built for it', 1240, 890, 610, 50, { size: 30, font: F.title, color: MIST, align: 'center', valign: 'middle' })
], { title: 'Execution Summary: one workshop', seconds: 17, covers: 'Execution Summary: how the event ran', say: 'Every session is 55 minutes. Students arrive at 3:10 and log in with a made-up nickname. We warm up with a puzzle, teach one idea, then they write Python and build their own tool. At 4:05, a short quiz, then pick-up.' });

/* 22. Execution Summary: challenges (studied slide 8: four stacked boxes) ------------------------------------ */
const fix = (i, bad, good) => { const y = 300 + i * 166; return [
  box(90, y, 1740, 142, 'night'),
  text(bad, 130, y, 700, 142, { size: 40, font: F.black, color: WH, valign: 'middle', spacing: -0.5, lineH: 1.1 }),
  go(858, y + 30, 72, Y),
  text(good, 980, y, 820, 142, { size: 38, font: F.title, color: Y, valign: 'middle', lineH: 1.14 })
]; };
add('night', [
  scene('night', { right: 'glow', size: 250 }), head('night', 'EXECUTION', 'SUMMARY', 'Challenges, and how we handled them'),
  fix(0, 'Beginners had nothing installed', 'We built a Python editor that runs in the browser'),
  fix(1, 'Long loops froze the page', 'We rebuilt it: 100,000 steps in about half a second'),
  fix(2, 'Parents were at another school', 'A flyer with a QR code, and an email to the principal'),
  fix(3, 'Pick-up at a busy high school', 'A teacher walks each student to the car')
], { title: 'Execution Summary: challenges', seconds: 22, covers: 'Execution Summary: challenges and how they were handled', say: 'Not everything went to plan. Beginners had nothing installed, so we built a Python editor that runs in the browser. Long loops froze the page, so we rebuilt it. Parents were at another school, so we made a QR flyer and emailed the principal. And for pick-up, a teacher walks each student to the car.' });

/* 23. Evaluation & Reflection: attendance and satisfaction (studied slide 19: a chart and a callout) --------- */
const stat = (y, n, words) => [box(1090, y, 740, 236, 'night'), text(n, 1110, y, 330, 236, { size: 150, font: F.black, color: Y, align: 'center', valign: 'middle', spacing: -4 }), text(words, 1450, y, 360, 236, { size: 36, font: F.title, color: WH, valign: 'middle', lineH: 1.18 })];
add('night', [
  scene('night', { right: 'glow', size: 250 }), head('night', 'EVALUATION &', 'REFLECTION', 'Attendance and satisfaction'),
  block(90, 284, 930, 590, 'night', { fill: B }), box(90, 284, 930, 590, 'night', white),
  text('Students at each workshop', 130, 300, 800, 64, { size: 42, font: F.black, color: B, valign: 'middle', spacing: -0.6 }),
  { chart: 'line', name: 'Attendance chart', x: 104, y: 366, w: 902, h: 494, data: [{ name: 'Students', labels: ['Workshop 1', 'Workshop 2', 'Workshop 3', 'Workshop 4'], values: [9, 12, 14, 15] }],
    opts: chartLook({ chartColors: [B], lineSize: 5, lineDataSymbolSize: 12, dataLabelPosition: 't', valAxisMinVal: 0, valAxisMaxVal: 18, valAxisMajorUnit: 3, catAxisLabelFontSize: 18, dataLabelFontSize: 22 }) },
  stat(284, '15', 'of 15 spots filled'),
  stat(548, '4.8', 'out of 5, from 12 parent surveys'),
  text('Still running, so these keep growing.', 1090, 808, 740, 70, { size: 36, font: F.title, color: MIST, valign: 'middle' }),
  sample({ x: 90, y: 906 })
], { title: 'Evaluation & Reflection: attendance and satisfaction', seconds: 16, covers: 'Evaluation & Reflection: attendance and satisfaction metrics', say: 'Our results so far. Attendance grew every workshop, from [9] students to [15], which fills all 15 spots. Parents rated us [4.8] out of 5 across [12] surveys. And we are still running, so these keep growing.' });

/* 24. Evaluation & Reflection: the food drive and the budget outcome ------------------------------------------ */
const stat2 = (x, n, words) => [box(x, 716, 850, 210, 'night'), text(n, x + 20, 716, 330, 210, { size: 136, font: F.black, color: Y, align: 'center', valign: 'middle', spacing: -4 }), text(words, x + 366, 716, 460, 210, { size: 38, font: F.title, color: WH, valign: 'middle', lineH: 1.18 })];
add('night', [
  scene('night', { right: 'glow', size: 250 }), head('night', 'EVALUATION &', 'REFLECTION', 'Food drive and budget outcome'),
  frame('tracker-left.png', 90, 284, 440, 'night', { name: 'the food drive goal on our website', blockFill: B, line: WH }),
  doodle('arrow-86', 596, 330, 150, { flip: true, rot: -50, color: Y, fat: 1.6, name: 'Hand-drawn arrow' }),
  text('Our website counts every can a student logs, live.', 650, 476, 620, 180, { size: 46, font: F.title, color: WH, lineH: 1.18 }),
  sticker('can', 1400, 300, 330, { rot: 8 }),
  stat2(90, '45', 'of 90 canned goods so far, for MESA Outreach'),
  stat2(980, '$18', 'under budget'),
  sample({ x: 1180, y: 652 })
], { title: 'Evaluation & Reflection: food drive and budget outcome', seconds: 14, covers: 'Evaluation & Reflection: budget outcome, goal against actual', say: 'Our food drive goal is 90 canned goods, and students have donated [45] so far for MESA Outreach. Our website counts every can a student logs, live. And on budget, we finished $[18] under.' });

/* 25. Evaluation & Reflection: attendee feedback (studied slide 30: the people themselves) ------------------- */
const quote = (y, words, who) => [
  block(90, y, 960, 286, 'night', { fill: B }), box(90, y, 960, 286, 'night', white),
  sticker('bubble', 60, y - 40, 120),
  text(words, 190, y + 30, 820, 170, { size: 42, font: F.title, color: N, lineH: 1.2 }),
  text(who, 190, y + 212, 820, 50, { size: 30, font: F.head, color: SOFT, valign: 'middle' })
];
add('night', [
  scene('night', { right: 'glow', size: 250 }), head('night', 'EVALUATION &', 'REFLECTION', 'Attendee feedback'),
  quote(300, "[A parent's own words from the survey go here.]", '[Parent of a 7th grader]'),
  quote(626, "[A student's own words go here.]", '[6th grader]'),
  photo('Our survey results (a screenshot)', 1150, 310, 660, 560, 'night', { rot: 2, blockFill: Y })
], { title: 'Evaluation & Reflection: attendee feedback', seconds: 14, covers: 'Evaluation & Reflection: evidence of attendee feedback', say: 'Here is what families told us, in their own words. [Read the parent quote.] [Read the student quote.] And these are our survey results.' });

/* 26. Evaluation & Reflection: lessons learned (studied slide 29: three cards) -------------------------------- */
add('night', [
  scene('night', { right: 'glow', size: 250 }), head('night', 'EVALUATION &', 'REFLECTION', 'Lessons learned'),
  three(110, 'checkbox', 'What worked', '[The trade: 3 canned goods for a wristband.]', { h: 500 }),
  three(690, 'warning', 'What did not', '[More students signed up than came each week.]', { h: 500 }),
  three(1270, 'rocket', 'Next time', '[Text parents a reminder the day before each workshop.]', { h: 500 }),
  sample({ x: 808, y: 846, t: 'Sample: use your own' })
], { title: 'Evaluation & Reflection: lessons learned', seconds: 16, covers: 'Evaluation & Reflection: lessons learned, improvement recommendations', say: 'What did we learn? What worked: [the trade, 3 canned goods for a wristband]. What did not: [more students signed up than came each week]. So next time, [we will text parents a reminder the day before each workshop].' });

/* 27. Still running: title card ---------------------------------------------------------------------------------- */
bigCard('', 'STILL RUNNING', 'Every Monday and Tuesday, through the end of the school year.\nWe may continue over the summer and into next year.', 'rocket', 'rocket',
  { title: 'Still running', seconds: 9, covers: 'Closing: the event continues', say: 'And we are not done. SparkWrist is still running every Monday and Tuesday, through the end of the school year, and maybe beyond.' }, { small: 'And we are...', lineSize: 46 });

/* 28. Sources and credits (studied slide 29: three cards and a tab) -------------------------------------------- */
add('night', [
  scene('night', { right: 'glow', size: 250 }), head('night', '', 'SOURCES', 'And credits'),
  three(110, 'chart', 'Our statistic', 'National Center for Education Statistics, School Survey on Crime and Safety, 2021 to 2022 (NCES 2024-043)', { size: 30, h: 480 }),
  three(690, 'books', 'Our lessons', 'CSTA K-12 Computer Science Standards, docs.python.org, and CISA Secure Our World', { size: 32, h: 480 }),
  three(1270, 'pencil', 'Our slides', 'Stickers: OpenMoji, CC BY-SA 4.0. Arrows: Handy Arrows by DaryaKro, CC BY 4.0. Pattern: Hero Patterns, CC BY 4.0.', { size: 30, h: 480 }),
  tab('Every screenshot is our own website, sparkwrist.xyz', 'night', { w: 980 })
], { title: 'Sources and credits', seconds: 5, covers: 'Adherence to guidelines: sources and copyrighted material documented', say: 'Our sources and credits are here. Every screenshot is our own website.' });

/* 29. Thank you (studied slide 31: the title slide again) -------------------------------------------------------- */
add('day', [
  ground('day'),
  sticker('spark', 1640, -74, 370, { rot: 10, name: 'Corner sticker' }),
  sticker('bolt', 34, 36, 220, { rot: -14, name: 'Corner sticker' }),
  stand('laptop', -96, 430, { rot: -6 }),
  stand('shield', 1580, 420, { rot: 8 }),
  block(829, 70, 262, 262, 'day', { fill: B, dx: 14, dy: 14 }),
  { rect: true, x: 829, y: 70, w: 262, h: 262, fill: WH, line: N, lineW: 6, radius: 22, name: 'Logo tile' },
  logoMark(873, 114, 174),
  hl('THANK YOU', 960, 366, 190, { name: 'Title' }),
  text('WE ARE OPEN TO QUESTIONS', 260, 606, 1400, 90, { size: 66, font: F.black, color: B, align: 'center', valign: 'middle', spacing: -1 }),
  text('sparkwrist.xyz', 560, 704, 800, 64, { size: 44, font: F.title, color: N, align: 'center', valign: 'middle' }),
  stand('can', 706, 172), stand('ticket', 876, 172, { rot: -8 }), stand('lock', 1046, 172)
], { title: 'Thank you', seconds: 4, covers: 'Closing, and the question and answer period', say: 'Thank you. We are open to questions.' });

module.exports = slides;
