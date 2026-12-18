# SparkWrist deck: how a slide is made

Read this before building a slide. Then open `slides/s01.js`, `s03.js` and `s05.js` and look at `out/slide-1.png`, `slide-3.png`, `slide-5.png`. Those three are the approved samples; your slide has to sit next to them without looking like a different person made it, and without copying their layout.

The look in one line: **rough hand-drawn marker drawings (wobbly outlines, colouring-in that misses the lines) against heavy, crisp Mona Sans type, on a flat sky colour, with the same classroom desk along the bottom of every slide.** Built the way the 2nd-place nationals deck was built in Canva: giant all-caps titles, few big words straight on the background, one big drawing per slide reaching down to the ground, scenery cut off by the edges, hand-drawn arrows with short notes. The students reject anything that looks AI-made: tidy, gridded, centred, evenly spaced, cards, icons.

---

## 1. Files and building

```
lib.js        the kit (do not edit): build(), logoHtml(), measure(), colours C, fonts F
draw.js       shared marker drawings (FROZEN: do not edit; import from it)
slides/sNN.js one file per slide: s02.js, s04.js ... s13.js  (yours)
media/        pictures: shot-code.png (real Playground code + output, 1220 x 678, 1.80:1), shot-editor.png (whole editor)
build.js      builds the deck
```

Other real screenshots (2560 x 1640): `/home/user/sparkwrist/assets/app-dashboard.jpg` (has the robot on it: crop it out, no robot anywhere), `app-lesson.jpg`, `app-activity.jpg`, `site-reel.jpg` (1120 x 700). Crop with PIL into `media/` and keep the crop tight so text is readable from the back of a room.

Build only your slides into your own folder (several people can do this at once):

```
cd /home/user/sparkwrist/deck/v2
node build.js 4 --out=out/try-gagan       # -> out/try-gagan/slide-4.png, contact.png, speaker-notes.md
node build.js 9 10 --out=out/try-woody
node build.js                             # everything -> out/SparkWrist-FBLA.pptx + .pdf + slide-N.png + speaker-notes.md
```

Then LOOK at the PNG (and a crop of it at higher resolution: `pdftoppm -png -r 200 -f 1 -l 1 out/try-x/SparkWrist-FBLA.pdf /tmp/x`). Do at least four render, look, fix rounds. Compare with the winning deck and the samples each time.

A slide file:

```js
const path = require('path');
const L = require('../lib.js');
const D = require('../draw.js');
const { C, F } = L;

const items = [ /* drawn in this order: later items sit on top */ ];

module.exports = {
  bg: C.sky,
  items,
  notes: { title: 'Planning process', seconds: 35, covers: 'Timeline, task assignments, planning meetings',
           say: 'What the speaker says, in plain sentences, using only the facts below.' }
};
```

Items (all px on a 1920 x 1080 canvas, may hang off the edges):

| item | what |
|---|---|
| `{ art: svgString, x, y, w, h, name }` | a drawing. Make w:h match the drawing's viewBox or it is letterboxed. |
| `{ text: 'WORDS' or [runs], x, y, w, h, size, font, color, bold, align, lineH, name }` | real editable text. size in px (100 px = 50 pt). Runs: `{ text, color, font, size, bold, breakLine }` |
| `{ img: '/abs/path.png', x, y, w, h, alt }` | a real picture |
| `{ chart: 'bar', data, opts, x, y, w, h }` | a native PowerPoint chart (see 8) |
| `{ html: L.logoHtml(size, '#13294B'), x, y, w, h, align: 'flex-start' }` | the logo |

Give every item a `name` (it shows in PowerPoint's selection pane). Text boxes: LibreOffice renders bold Mona Sans about 5% wider than `L.measure` says, so leave room or the line wraps.

---

## 2. Sky, colours and text per slide

Only these colours: blue `2F6FEB`, dark blue `2459C4`, navy `13294B`, deep navy `0F2140`, yellow `FFD23F`, dark yellow `D9A300`, coral `FF6B57`, pale sky `EAF2FF`, mid sky `BFD6FF`, white. In code: `C.blue, C.blueDark, C.navy, C.navyDeep, C.yellow, C.yellowDark, C.coral, C.sky, C.skyMid, C.white`; in drawings `D.BLUE, D.BLUED, D.NAVY, D.DEEP, D.YEL, D.YELD, D.CORAL, D.SKY, D.SKYM, D.WHITE`. Flat colours only.

| slides | sky (`bg`) | drawing theme | titles | accent line under title | body text |
|---|---|---|---|---|---|
| 1 to 5, day | `C.sky` EAF2FF | `'day'` (default) | navy, second word may be blue | coral or blue | navy; labels inline in dark blue |
| 6 to 8, sunset | `C.coral` FF6B57 | `'sunset'` | navy | navy or yellow (yellow only at title size) | **navy only** (white on coral is too low contrast; never use it for text) |
| 9 to 12, night | `C.navy` 13294B (deep navy `C.navyDeep` for one statement slide, theme `'nightdeep'`) | `'night'` | white | yellow | white; yellow for numbers and highlights |
| 13, day again | `C.sky` | `'day'` | navy | coral or blue | navy |

Sunset slides have a big low yellow sun: `D.sunArt(900, { rays: false })` placed so most of it is below the desk or off an edge, behind everything. Night slides have `D.moonArt()` and a few `D.twinkleArt()` at different sizes, scattered, never in a row.

Draw everything on a sunset or night slide inside the theme so outlines and the paper between hatch lines match the sky:

```js
const items = D.withTheme('night', () => [
  { art: D.desk(), ...D.DESK, name: 'Desk (ground)' },
  { art: D.kidFront(D.KID_A), x: 100, y: 330, w: 660, h: 660 },
]);
```

What changes per theme: outline ink is navy by day and at sunset, pale sky `EAF2FF` at night. Hatch "paper" is the sky colour. Navy hair turns dark blue at night automatically. Faces stay white with navy features everywhere. Do not fill with the sky's own colour (no coral fills at sunset, no navy fills at night: they disappear); `D.laptopFront` at night needs `{ color: D.BLUED }`.

---

## 3. Type

Fonts only: `F.title` = Mona Sans SemiExpanded Black (titles), `F.head` = Mona Sans SemiExpanded ExtraBold (sub-heads, accent lines, notes), `F.body` = Mona Sans with `bold: true` (body). Nothing else, no italics except the logo.

| what | size (px) | notes |
|---|---|---|
| title | 150 to 260 | ALL CAPS, `F.title`. Make it fill its width: use `L.measure` (`await L.measure([{ text, font: F.title, size: 100 }])` gives width per 100 px). Two colours allowed (navy + blue). |
| statement line (one giant line on a flat colour) | 160 to 260 | slides 10 and 13 at least |
| accent line tucked under the title | 46 to 66 | `F.head`, caps, coral/yellow/blue/navy per sky table. Right under the title, same alignment. |
| giant numbers | 150 to 200 | `F.title`, the team's own number, no brackets: `60` |
| body | **40 minimum**, usually 42 to 50 | `bold: true`. Few words. Never thin, never gray. |
| hand notes beside arrows | 40 to 44 | `F.head`, coral by day, yellow at night, navy at sunset |

**Titles must move.** Used so far: s01 top-left left-aligned (logo + WORKSHOPS); s03 centred full width with a coral line under; s05 top-right right-aligned. Others: put yours low, or down the left side in two stacked words, or as the statement line, or right-aligned under scenery. Check the other designers' slides before you pick.

No small spaced-out uppercase label above a title. Labels go inline at body size ("Purpose: teach ..."), never as a tiny caps word over a line, and never four identical label-over-line blocks stacked like a form.

---

## 4. The ground: the desk

Every slide has the same drawing along the bottom: two classroom desks pushed together (yellow tabletop in perspective, dark-yellow front edge, blue metal legs, the desk's end with a leg and the floor at the far left, the slide's sky showing under the tabletop). Put it in exactly like this, every time, and never move, stretch or recolour it:

```js
{ art: D.desk(), x: D.DESK.x, y: D.DESK.y, w: D.DESK.w, h: D.DESK.h, name: 'Desk (ground)' }   // x 0, y 924, 1920 x 156
```

- The tabletop runs from y ~972 (back, left) / ~928 (back, right) to ~1004 / ~985 (front). `D.deskTopAt(x)` returns `{ back, front }` in slide y. Stand a thing on it: `y = D.deskTopAt(x).front - 6 - h`.
- **Draw order makes it a desk.** People and big drawings that are *behind* the desk go before it in `items` (their bottom edge must be below y ~990 so the desk hides it). Things *on* the desk (laptops, cans, the wristband, books, a mug, a pencil, a clipboard, a phone) go after it, standing on the tabletop and **covering its top edge**. Each slide must cover a good part of the top edge with something, in a different arrangement from the other slides. Charts stand behind it like the people do.
- The left 200 px is floor, not desk: keep it clear or put something on the floor there.
- Nothing else may run along the bottom: no bars, rows of dots, progress marks, page numbers or footers on any slide.

---

## 5. How the marker art is made

All drawings are SVG made with roughjs through four helpers in `draw.js`:

- `D.mk(kind, args, opts)` one shape: colouring-in, then a wobbly outline. `kind` is a roughjs generator name: `'path'`, `'polygon'`, `'ellipse'`, `'circle'`, `'rectangle'`.
- `D.line(points, opts)` a marker line (2 points straight, more = smooth curve).
- `D.tube(points, width, fillColour, opts)` a fat outlined stroke: arms, fingers, table legs.
- `D.svg(w, h, body)` wraps it all. `D.blob(points)` gives a smooth closed path for lumpy shapes. `D.rnd(seed)` is a seeded random source.

Settings we use (see `kidFront`, `canBoxArt`, `shieldArt` for real examples):

| part | setting |
|---|---|
| main outline | `sw` 7 to 9 (12 on big objects like the window frame), `r` (roughness) 1.1 to 1.5, two marker passes (default) |
| small details, faces, grain | `sw` 4 to 6, `single: true`, `r` 0.6 to 1.0 |
| colouring-in | vary it per shape, never one stamp everywhere: `fs` `'zigzag'` (fat scribble, `fw` 10 to 15, `gap` 12 to 17), `'hachure'` (`fw` 9 to 13, `gap` 12 to 19), `'cross-hatch'` (`fw` 6 to 7, `gap` 13 to 15, use rarely), `'solid'` (use on about a third of shapes). Change `ang` from shape to shape (anywhere -70 to 85). `fr` 2.2 to 2.8. |
| miss the lines | `off: [dx, dy]` of 3 to 10 px shifts the colouring-in so it misses one side and overshoots the other. Use it on most big fills. |
| seeds | every call gets its own seed. Same drawing + same seed = identical stamp, which looks fake when repeated. Use your slide number x 1000 + n (slide 7: 7001, 7002 ...) for anything you draw, and pass a new seed when you reuse a shared drawing (`D.cansArt(7020)`). |

Shared drawings (sizes are the viewBox; keep w:h in that ratio):

- Ground: `desk()` 1920 x 156.
- Scenery: `windowArt({ sun, cloud, seed })` 520 x 470, `sunArt(s, { rays })` s x s, `cloudArt()` 340 x 160, `moonArt()` 300 x 300, `twinkleArt({ color })` 100 x 100, `clockArt(seed)` 260 x 260 (shows 2:55).
- People: `kidFront(D.KID_A | KID_B | KID_C)` 660 x 660, `kidBack({ seed })` 600 x 660 (KID_B from behind, pointing up-left).
- Things: `laptopBack({ color, spark, fs, ang, seed })` 380 x 262, `laptopFront({ color, seed })` 560 x 380 with a see-through screen (`D.LAPTOP_SCREEN` gives the hole; put the `img` first, the laptop art on top, see s01.js), `frameArt(w, h, { t })` any size, see-through middle, for a screenshot or a photo placeholder, `cansArt(seed)` 330 x 390, `canOne({ label, mark })` 180 x 240, `canBoxArt(seed)` 620 x 520 (box of collected cans), `wristbandArt(seed)` 340 x 200, `shieldArt()` 400 x 460 (online safety), `clipboardArt()` 360 x 470 (signed form), `phoneArt()` 240 x 430 (QR), `flyerArt({ color })` 340 x 440, `pencilArt()` 360 x 70, `mugArt({ color })` 220 x 300, `booksArt()` 420 x 200.
- Marks: `arrowArt(w, h, points, { color, sw, head, seed })`, `bracketArt(w, h, { flip })`, `ringArt(w, h)`, `underlineArt(w, h)`, `swipeArt(w, h)` (highlighter behind a word), `starArt(color)` 64 x 64 and `checkArt(color)` 60 x 60 (the only bullets), `bubbleArt(w, h, { tail: [x, y] })` speech bubble.

Draw new things (a car at pick-up, a door, the pods of Room 2008, a calendar page, a trophy...) **inside your own slide file** with `D.mk`, `D.line`, `D.tube`, using the settings above. Keep them flat, rough, coloured with the palette, outlined in the theme ink. No icon-pack shapes, no perfect geometry, no emoji, no robot.

Scenery: one or two pieces per slide (window, clock, sun, moon, clouds, a plant you draw), in a **different spot on every slide** and usually cut off by an edge. Used so far: s01 window top-right, s03 clock top-left corner, s05 window top-left corner.

---

## 6. The recurring character

The three middle schoolers on the cover are fixed presets: `D.KID_A` (long hair, coral shirt, wristband arm up, grinning), `D.KID_B` (coral cap, glasses, concentrating with his tongue out), `D.KID_C` (two puffs, blue shirt, talking sideways). **KID_A is the recurring character**: she appears on slide 10 with a speech bubble asking "Did everything go as planned?", and may appear once more elsewhere (not more). Change her pose or face only through the preset's own options so she stays the same drawing:

```js
D.kidFront(Object.assign({}, D.KID_A, { armUp: false, expr: 'wonder', look: 0.6, tilt: 4 }))
// expr: 'grin' | 'squint' | 'talk' | 'wonder'   look: -1 (our left) .. 1 (our right)   tilt: degrees
```

Speech bubble: `D.bubbleArt(w, h, { tail: [x, y] })` placed so the tail tip touches near her mouth, text on top as a separate `text` item (navy, `F.head` or bold body, 52 to 70 px), inside the middle ~76% x 64% of the bubble. `kidBack` is KID_B from behind (s03 uses it); do not reuse it on another slide.

---

## 7. Arrows and notes

Like the winning deck: a big, confident curved arrow from a short note to the thing it explains. One or two per slide, not more.

```js
{ text: 'our goals', x: 690, y: 380, w: 240, h: 56, size: 42, font: F.head, color: C.coral },
{ art: D.arrowArt(150, 120, [[120, 20], [70, 34], [34, 62], [18, 100]], { color: D.CORAL, seed: 3033, head: 24, sw: 7 }), x: 560, y: 384, w: 150, h: 120 },
```

Points are in the arrow's own box; the head is drawn at the last point. Use 3 to 5 points for a real curve, `sw` 7 to 8, `head` 24 to 30. Start the arrow just clear of the note's text and stop the head just clear of the target (about 10 to 20 px; never touching letters). The note says one fact in 2 to 5 words. Colours: coral or navy by day, navy at sunset, yellow at night.

---

## 8. Charts

Budget, marketing funnel and attendance are **real native PowerPoint charts with editable numbers** (`{ chart: 'bar', ... }`), drawn straight on the background: no frame, no gridlines, no axis lines, no legend box, no outlines on bars, no shadow. Colours from the palette only. Tie them to the art: they stand behind the desk like everything else, and a drawn bracket, ring or arrow with a note points at the one thing the chart is about. Never equal, evenly spaced, outlined bars in a row.

Copy the `column()` helper from `slides/s05.js`. What it shows:

- One series per chart gives each bar its own label text; several charts with the **same box height and the same `valAxisMaxVal`** compare honestly, and two charts on the same spot overlap (s05: spent in front of budget, so the $18 gap is the picture).
- Labels come from the chart itself so they move when the students change the numbers: `showValue: true`, `dataLabelFormatCode: '"$"0" budget"'` (text in quotes, `0` is the number; no square brackets in format codes or labels), `dataLabelFontFace: F.head`, `dataLabelFontSize: 22` (pt, = 44 px), `dataLabelColor` navy on coral, yellow and sky bars, white on blue and navy bars.
- Put labels **inside** the bar end: `dataLabelPosition: 'inEnd'` (or `'ctr'`, `'inBase'`). An outside label makes LibreOffice shrink that chart's plot area, so two charts that share a scale stop lining up (and pptxgenjs drops `'outEnd'` on clustered bars anyway). With inside labels the plot fills the box exactly: value v sits at `y + h * (1 - v / max)`, which is how s05 places its bracket.
- LibreOffice wraps a data label at about 220 px, so keep labels to a number and one word, like "300 flyers" (it stacks as two lines in the render, one line in PowerPoint). Make the chart box much wider than the bar (`barGapWidthPct` 180; the rest is see-through), or labels wrap mid-word.
- Hide everything else: `valAxisHidden, catAxisHidden: true, valAxisLineShow, catAxisLineShow: false, valGridLine/catGridLine: { style: 'none' }, showLegend: false, shadow: { type: 'none' }, layout: { x: 0, y: 0, w: 1, h: 1 }`.
- Horizontal bars growing from a slide edge (`barDir: 'bar'`, chart x below 0) suit the funnel (300 flyers, 85 scans, 64 sign-ups). Attendance 14, 18, 21, 24 (Workshop 1 to 4) can be columns of different colours, a line chart, or something unexpected, but not four identical outlined bars.

---

## 9. Layouts: no two slides alike

Every slide has one hero (a big drawing, a real screenshot, or a chart tied to drawings) that reaches the desk. Give it most of the slide. Text is big and short, straight on the background. Things overlap a little (a hand over a title, a head over a screenshot); nothing is perfectly grid-aligned, but text in a list is aligned to itself. Do not repeat a sample's layout:

- s01: big left-aligned logo + title top-left, names under it, three kids at laptops right, cans and wristband on the left of the desk.
- s03: centred two-colour title across the top, coral line under, giant goal numbers with drawings on the left, a framed real screenshot running off the right edge with a kid from behind pointing at it.
- s05: giant right-aligned title, coral line under, overlapping columns on the left with a bracket and a long arrow from the coral line, donations column and box of cans on the right.

Statement slides (10 and 13 at least): one giant line on a flat colour, one sentence under it, one drawing, nothing else.

---

## 10. Never (if a slide has any of these, redo it)

- Rows of matching rounded cards, or a grid of boxes each with an icon, a heading and two lines of text.
- A small spaced-out uppercase label above the title.
- Giant numbers sitting in boxes like dashboard tiles.
- Thin gray body text, soft drop shadows, gradient backgrounds, glassy panels, pill-shaped tags.
- Icon-pack icons, emoji, stock photos, 3D blobs.
- A title then three columns. A title then a left text block and a right image, repeated across slides.
- Centred everything with lots of empty space and tiny text.
- Anything tilted, taped, or made to look like a sticker or sticky note (only exceptions: the slanted logo and curved arrows).
- Words like unlock, empower, journey, elevate, seamless.
- Identical evenly spaced repeated things; a cute vector mascot as hero; a footer-like bar.
- Four identical "LABEL above line" blocks stacked like a form.
- Footers, page numbers, rows of dots or progress marks, a wristband bar along the bottom.
- The robot mascot "Sparky", anywhere (including inside screenshots).
- The same shared drawing with the same seed on two slides (it reads as clip art).

---

## 11. Facts (use exactly these; never invent numbers, dates, quotes or names)

No brackets: every number is the team's own; never make up quotes, names or dates. Where something is not known, write it so it is true ("a Thursday", "a custom wristband maker") instead of inventing it.

- Team: Gagan Aduri, Krishay Kondapalli, Woody Liu. Cover line: "From Bridgeland High School".
- Bridgeland High School students teach beginner coding and online safety to Sprague Middle School students.
- Thursdays at 2:55 PM, after school, in Room 2008 at Bridgeland High School. Each session is 55 minutes. Pick-up is right after.
- Each student brings 3 cans of food for our food drive and gets a wristband. The wristband is their ticket in.
- Mr. Rayvan Watson (computer science teacher) and Mr. Thomas Mosely (FBLA adviser) supervise every session.
- Every student has a signed parent permission form, collected with a Google Form.
- Pick-up: students wait inside. A teacher walks each one out to the parent's car. No one waits outside.
- Outreach: a flyer to middle school parents, our website sparkwrist.xyz, and partner clubs at our school.
- The food goes to MESA Outreach.
- Do not call the event school-sponsored. Do not say how many weeks the series runs, and do not label a workshop "Week N" (slide 4's weeks are planning weeks, and slide 11 reports Workshops 1 to 4). Name a lesson by its title instead, such as "Spot the Phish".
- The team's numbers, consistent everywhere: goals 60 wristbands and 180 cans. Attendance 14, 18, 21, 24 (Workshop 1 to 4). 4.8 out of 5 from 22 parent surveys. 300 flyers, 85 QR scans, 64 sign-ups. 8 weeks of planning, 8 weekly meetings. Room: 6 pods of 4. Budget $70, spent $52, $18 under budget, donations $60. 192 cans collected for MESA Outreach.
- Problem slide: "37% of U.S. public middle schools reported cyberbullying among their students at least once a week in the 2021–22 school year." Source: National Center for Education Statistics, School Survey on Crime and Safety 2021–22 (NCES 2024-043, Table 5). It is a share of schools, not of students.
- Budget slide also says: Revenue $0 (wristbands are earned with cans, not sold); in-kind: Room 2008 at Bridgeland High School; expenses: $52 in all (the team gave only the total, so do not list what was bought until they confirm it).

## 12. The slides and their seconds (total 420 s = 7 minutes)

| # | slide | s | sky | rubric words to cover |
|---|---|---|---|---|
| 1 | Cover (done) | 15 | day | logo, WORKSHOPS, names, "From Bridgeland High School" |
| 2 | The problem and our answer | 35 | day | the statistic (37%, NCES) and its source; bring 3 cans, get a wristband, learn to code and stay safe online |
| 3 | Event overview (done) | 35 | day | purpose, goals, target audience, type of event |
| 4 | Planning process | 35 | day | timeline, task assignments, planning meetings |
| 5 | Budget (done) | 40 | day | income and expenses, donations, in-kind support, revenue; one chart |
| 6 | Logistics | 35 | sunset | venue, vendors, staffing, layout diagram of Room 2008 (6 pods of 4) |
| 7 | Marketing and promotion | 40 | sunset | messaging for students and for parents, platforms, measurable outreach as a funnel chart |
| 8 | Legal and risk management | 35 | sunset | contracts, insurance, permits, safety plan |
| 9 | Workshop day | 30 | night | the date, three photo frames (placeholders), 2:55 to pick-up timeline |
| 10 | Challenges | 30 | night (statement) | KID_A asks "Did everything go as planned?", then "Not even close.", three challenge -> what we did lines |
| 11 | Results | 35 | night | attendance chart, satisfaction score, under budget, cans collected |
| 12 | Feedback and lessons | 30 | night | parent survey score (4.8 out of 5, 22 surveys; no made-up quote), what worked, what didn't, lesson learned, next time |
| 13 | Impact and thank you | 25 | day (statement) | cans total in one giant line, "Thank you, we are open to questions", sources line |

Speaker notes: `notes.say` is what to say, in the students' voice, using only the facts; `seconds` from this table; `covers` lists the rubric words. `node build.js` writes them all to `out/speaker-notes.md` and adds up the time.

## 13. Before you hand a slide in

- Rendered and looked at it full size and zoomed, four rounds at least.
- Desk in place, untouched; something covers its top edge; nothing like a footer.
- Title 150 px or more, in a position no other slide uses; body 40 px or more, bold; nothing wraps badly; nothing is clipped by a drawing unless on purpose.
- Colours from the list only; sky and text colours as in section 2; theme wrapper on sunset and night slides.
- One hero reaching the desk; scenery in a new spot; at most two arrows; seeds of your own.
- Every number and name is from section 11, no brackets anywhere. Notes filled in.
- Then go down the Never list once more.
