# SparkWrist deck v3: the approved style

Read this before you touch a slide. Then open the three reference slides and their renders:

- `slides/s01.js`: the cover the user approved. Render: `out/approved/slide-1.png`. **Never edit s01.js.**
- `slides/s03.js`: event overview (day). Render: `out/ref/slide-3.png`.
- `slides/s05.js`: budget (day, native charts). Render: `out/ref/slide-5.png`.

All three side by side: `out/ref/contact.png`. Put your slide next to it. If it does not look like the same deck, it is not done.

## 0. What the user said, in their words

- About cover "Option A": **"I love thissss u could add more elements or graphics from the site but up to u."** That cover is the style for every slide.
- **"they are more event oriented our main point is the event being hosted pictures with the kids not just the site"** and **"event planning gang dont forget that"**. This is an FBLA **Event Planning** entry. The star of every slide is the **event**: the after-school workshops hosted in Room 2008, the kids, the can drive, the wristbands, the teachers, the pick-up, the planning, the budget, the results. The website is one tool used at the event, nothing more.
- About screenshots in laptop and phone drawings: **"you sure we need a graphic abt that?"** No device drawings. A screenshot gets a plain border and a caption, nothing else.
- Earlier: "STOP HANDRAWING." No slide may `require('../draw.js')`. Nothing rough, wobbly, hatched or marker-like.
- About the people in the site art: "redraw this to something simpler or just keep sparky, the other stuff looks ai." **No people.** The only character is Sparky the robot.
- "The fonts are too big." Use the type scale in section 4.

---

## 1. The look in one paragraph

A **flat sky** fills the slide, with no ground, desk or bar along the bottom. The **title is centred at the top** in the cover's WORKSHOPS type (`F.title`, 104 to 130 px), with an optional **coloured line under it** (`F.head`, 38 to 46 px), like the winning deck's "LEVEL UP YOUR PET". The **site's own art** sits in corners or on edges, **cut off by the slide's edges**, like the cover's two islands: a different piece and different spots on every slide. **Crisp kit scenery** (sun, cloud, the site's pill clouds; moon and twinkles at night) sits in a spot no other slide uses. The **event content** goes in the middle: big numbers, native charts, text straight on the sky with star or check bullets, the site's pictures of the event's things (the wristband, the cans), **photo frames** for the team's real photos of the day, and on two slides only, one medium **website screenshot** with a plain dark border and a caption. No cards, no boxes behind text, no device drawings, no footers, no page numbers, no shadows, no gradients, nothing tilted.

---

## 2. Files and building

```
lib.js          the renderer: build(), logoHtml(), measure(), colours C, fonts F (pictures now keep their item name in PowerPoint)
siteart.js      THE drawing kit: site art, crop(), scenery, marks, type scale SIZE (do not edit)
art/            the site's own drawings: <name>.svg (used), <name>.png (preview), index.json (labels), trim.json (tight boxes)
media/site/     real screenshots of the website (2x retina PNG)
media/crops/    crops land here (made by K.crop at build time; name them sNN-...)
slides/sNN.js   one file per slide, exporting { bg, items, notes }
draw.js         the old marker drawings: NEVER require it
```

Build only your own slides, into your own folder, with the cover beside them:

```
cd /home/user/sparkwrist/deck/v3
node build.js 1 7 --out=out/try-yourname
pdftoppm -png -r 200 -f 2 -l 2 out/try-yourname/SparkWrist-FBLA.pdf out/try-yourname/crop   # page 2 = the 2nd slide built
```

The build prints `All validations PASSED!`, then the PNGs. **Read every PNG and a 200 dpi crop.** At least three render, look, fix rounds per slide (each reference took four).

A slide file:

```js
const L = require('../lib.js');
const K = require('../siteart.js');
const { C, F } = L;

const items = [ /* drawn in this order: later items sit on top */ ];

module.exports = { bg: C.sky, items, notes: { title, seconds, covers, say } };   // notes: never change them
```

Item types (px on the 1920 x 1080 canvas; art may hang off the edges, nothing else should):
`{ art, x, y, w, h, name }`, `{ img, x, y, w, h, name, alt }`, `{ text, x, y, w, h, size, font, color, bold, align, valign, lineH, name }` (runs: `[{ text, color, font, size, bold, breakLine }]`), `{ chart, data, opts, x, y, w, h }`, `{ rect: true, x, y, w, h, fill, line, lineW }`. Give every item a `name`: it shows in PowerPoint's Selection Pane.

**LibreOffice sets Mona Sans about 5 to 8% wider than `L.measure` says** (bold body text more). Give text boxes that room, and force the line breaks you want with `breakLine: true` (s03's purpose: "Purpose: teach beginner coding" / "and online safety."). Check every wrap in the render.

---

## 3. The rules, one by one

1. **Event first.** Every slide is about the event being hosted. Lead with what happened, who came, what it took. The site's art and the photo frames show the event's moments and things (cans, wristband, Room 2008, pick-up), not the website.
2. **Sky.** `bg` is the whole background: day `C.sky` (#EAF2FF) on 1 to 5 and 13; sunset `C.coral` (#FF6B57, flat) on 6 to 8, with navy text (white only at title size if it reads); night `C.navy` (#13294B) on 9 to 12 (slide 10 may use `C.navyDeep`), white text. **No `K.desk()`, no ground, no band along the bottom.**
3. **Title.** Centred at the top: `{ x: 160, y: 34, w: 1600, h: 150, align: 'center', font: F.title, size: 120 }` (104 to 130). One line where it fits; a two-colour title (navy word, then a blue word) like s03 is welcome. Measure it and keep about 180 px clear at each end for the corner scenery and art. A long title becomes title + coloured line (LEGAL & RISK / MANAGEMENT).
4. **Coloured line under the title** (optional): `{ y: 178, h: 56, size: 42, font: F.head, align: 'center' }` (38 to 46); coral on day slides, navy or white at sunset, yellow at night. **Never a small uppercase label ABOVE a title.**
5. **Site art cut off by the edges.** One or two pieces, each running off at least one edge by a quarter to a half of its size, in the spots section 9 gives your slide. Art never sits under text. Big art keeps cover-weight outlines: pass `outline: 6` to `8` to `K.artItem` when a small drawing (v1-08, v1-05, v1-16) is shown large.
6. **Scenery in its own spot.** One or two kit pieces (section 9). Day: the sun cut off by an edge or corner. Night: moon and twinkles, no outlines.
7. **Content in the middle.** Starts at about y 290 to 340. Text sits straight on the sky; bullets are `K.star` or `K.check` only. Columns may start at different heights and things may be staggered (s03's 180 sits right of the 60): hand-placed, not gridded. Keep 20 px or more between any text and any picture. At most two arrows per slide.
8. **Website screenshots: at most two in the whole deck.** Slide 3 has one (the Playground). Slide 9 has the other (Spot the Phish). Nobody else adds one. Section 6 says how.
9. **Photo frames** where the brief asks for photos (slide 9: three; slide 13: one, optional). Section 7 says how.
10. **Never:** draw.js; people (`v1-01`, `home-02`; the kit refuses both); `hub-class.png`; `K.browser()`, `K.phone()` or any laptop, phone or window drawn round a screenshot; cards, rounded boxes or panels behind text; footers; page numbers; shadows; gradients; emoji; icon packs; tilted or sticker-like things; the words school-sponsored, unlock, empower, journey, elevate, seamless; square brackets anywhere in slide text.

---

## 4. Type scale (`K.SIZE`; px on the 1920 canvas, pt = px / 2)

| what | px | font | references |
|---|---|---|---|
| slide title | **104 to 130** | `F.title` | s03, s05: 120 |
| coloured line under the title | **38 to 46** | `F.head` | 42 |
| statement lines (s10 NOT EVEN CLOSE., s13 192 CANS) | up to **180** | `F.title` | cover WORKSHOPS 150 |
| big numbers (37%, 60, 180, $18, 4.8) | **120 to 170** | `F.title` | s03 60 and 180: 160; s05 $18: 120 |
| body, bullets, labels | **30 to 36** | `F.body` bold | s03, s05: 36 and 34 |
| notes beside arrows | 32 to 36 | `F.head`, coral by day | 34 |
| captions, sources, secondary lines | **24 to 28**, never below 24 | `F.body` bold | screenshot and photo captions: 26 |
| chart data labels | `dataLabelFontSize: 12 or 13` pt (24 to 26 px) | `F.head` | s05: 13 |

Star bullets: `K.star({ x, y: textY + 8, d: 38 })`, text 56 px right of the star's x.

---

## 5. The kit: `const K = require('../siteart.js')`

### Site art

| call | what |
|---|---|
| `K.artItem(name, place, opts)` | an item. `place` = `{ x, y, h }` or `{ x, y, w }` (the other side follows the drawing), `bottom` instead of `y` (`bottom: 1130` pushes it 50 px off the bottom edge), `cx` instead of `x`, `name`. |
| `K.sparky(place, opts)` | Sparky alone (learn-02), trimmed tight; `{ flip: true }` waves on our left |
| `K.art(name, opts)`, `K.artBox(name, opts)` | the SVG string, and its viewBox (the photo helper in section 7 uses both) |

`opts`: `trim: 1` (almost always), `crop: [x, y, w, h]` (part of it, in the drawing's own units; see `art/trim.json`), `flip: true`, `outline: px` (outline width on the slide), `ink: '#BFD6FF'` (recolour the navy outlines; **use it at night**), `swap` / `fill` (recolour), `edit: (svg) => svg`.

### Screenshots

`K.crop(src, [x, y, w, h], 'sNN-name', { cut, width, blank })` writes `media/crops/sNN-name.png` and returns `{ path, w, h }`. Box in source pixels (the site shots are 2x: 2880 x 1800). `cut: [[y0, y1]]` removes rows (an empty middle); `blank` paints over a demo name only. Refuses `hub-class`. **Do not use `K.browser()` or `K.phone()`** (device drawings).

### Scenery and marks

| call | what |
|---|---|
| `K.sun({ x, y, d, outline })` | yellow disc, navy outline; push it off an edge (s03: `x: -150, y: -200, d: 400`; s05: `x: 1390, y: -214, d: 340`). At sunset `outline: false`. |
| `K.cloud({ x, y, w, flip, fill, outline })` | white puffy cloud, navy outline (h = w / 2) |
| `K.pills({ x, y, w, n, fill })` | the site's pill clouds, 1 to 3 bars: `C.skyMid` by day (default), `C.white` at sunset, `C.blueDark` at night |
| `K.moon({ x, y, d, phase })`, `K.twinkle({ x, y, d })` | night sky: yellow crescent and 4-point stars, no outlines |
| `K.star({ x, y, d })`, `K.check({ x, y, d, color })` | the only bullets (`check` at night: `color: C.yellow`) |
| `K.arrow([[x, y], ...], { color, sw: 7, head: 24 })` | slide px; 2 points straight, 3 to 5 curved; head at the last point. Start just clear of the note, stop 12 to 20 px short of the target. |
| `K.bracket({ x, y, len, point, depth, color, sw })` | curly brace; `point: 'left'` puts the nub on the left (s05) |
| `K.speechBubble(w, h, { side, at, len, lean })` | white bubble, navy outline; put the text inside `body` |

---

## 6. Website screenshots (slides 3 and 9 only)

A screenshot is there to show **this is our own site, the one we taught the students with**. Medium size (about 700 to 900 px wide), never the hero of the slide; the event content around it stays louder.

```js
const SHOT = K.crop('shot-editor.png', [46, 240, 1194, 1050], 's03-playground-code', { cut: [[648, 1040]] });
const S = { x: 1036, y: 384, w: 816 }; S.h = Math.round(S.w * SHOT.h / SHOT.w);
const BD = 8;
{ rect: true, x: S.x - BD, y: S.y - BD, w: S.w + 2 * BD, h: S.h + 2 * BD, fill: C.navy, name: 'Screenshot border' },   // first
{ img: SHOT.path, ...S, name: 'Our Playground (real screenshot)', alt: '...' },                                             // then the shot
{ text: [{ text: 'sparkwrist.xyz', color: C.blueDark }, { text: ', our own site: the Playground', breakLine: true },
         { text: 'students code in at every workshop' }], x: S.x - BD, y: S.y + S.h + BD + 18, w: S.w + 2 * BD, h: 70,
  size: 26, bold: true, color: C.navy, lineH: 1.1, name: 'Screenshot caption' },
```

- The border is a plain square rect 8 px larger all round: dark navy (`C.navy`) by day and at sunset. **On a night slide a navy border vanishes**: use `C.white` there (the winning deck framed its night screens in white).
- The caption is one or two lines at 26 px, plain words, starting with `sparkwrist.xyz` in `C.blueDark` (yellow at night).
- Crop so the screen's text lands at 22 px or more: crop no wider than about 1.6 x the width you show it at. Never change what a screen says. Keep **Nova7**, **Demo Leader** and the page footer out of the crop. Crop out "Week 1 of 6" and other "Week N" labels.
- Slide 9's screen: Spot the Phish, from `app-week5.png` or `teach5.png`.

---

## 7. Photo frames (slide 9: three; slide 13: one, optional)

The team will add real photos of the event with the kids. Until then each frame holds a stand-in picture made from the site's art for that moment. Each stand-in is ONE picture exactly the size of the frame's inside, named `PHOTO: ...`, so in PowerPoint the team right-clicks it, chooses **Change Picture**, and the real photo drops in at the same size. Copy this helper into your slide (tested on day and night skies):

```js
// a photo frame: plain border, a stand-in picture filling the inside (named 'PHOTO: ...'), a caption under it
function photo({ x, y, w, h, art, opts = {}, fit = 0.72, bg = C.white, border = 10, borderColor = C.navy, caption, captionColor = C.navy, name }) {
  const [, , vw, vh] = K.artBox(art, opts);
  const s = Math.min(w * fit / vw, h * fit / vh), aw = vw * s, ah = vh * s;
  const pic = K.art(art, opts).replace('<svg ', `<svg x="${((w - aw) / 2).toFixed(1)}" y="${((h - ah) / 2).toFixed(1)}" width="${aw.toFixed(1)}" height="${ah.toFixed(1)}" `);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#${bg}"/>${pic}</svg>`;
  return [
    { rect: true, x: x - border, y: y - border, w: w + 2 * border, h: h + 2 * border, fill: borderColor, name: 'Photo frame: ' + caption },
    { art: svg, x, y, w, h, name: 'PHOTO: ' + (name || caption), alt: 'Stand-in for a photo of ' + (name || caption) },
    { text: caption, x: x - border, y: y + h + border + 12, w: w + 2 * border, h: 40, size: 26, bold: true, color: captionColor, align: 'center', name: 'Photo caption: ' + caption }
  ];
}
// day:   ...photo({ x: 120, y: 330, w: 480, h: 360, art: 'v1-08', opts: { trim: 1, outline: 6 }, caption: 'the can drive' })
// night: ...photo({ ..., bg: C.sky, borderColor: C.white, captionColor: C.white, caption: 'pick-up' })
```

- Frames are 4:3 (480 x 360 or 400 x 300), square corners, no tilt, no tape, no shadow. Day: navy border, white inside. Night: white border, `C.sky` inside.
- Stand-ins (they may repeat a piece from a slide that is not next door, because the real photos replace them): the can drive `v1-08`; students coding `learn-00`; pick-up `v1-11`; slide 13 `v1-04` (food box to house). Use `opts: { trim: 1 }` and `outline: 6` for the small drawings.
- Captions are the slide's own words where it has them (slide 9: "the can drive", "students coding", "pick-up"). Plain words, no brackets, never "photo goes here". Do not mention the photos in the speaker notes: notes stay as they are.
- `lib.js` now passes every item's `name` to PowerPoint, so the stand-ins show as `PHOTO: the can drive` and so on in the Selection Pane (checked in the .pptx XML).

---

## 8. The two reference slides

### s03 Event overview (day): the goals with the event's things, a medium screen right

- Scenery: `K.sun({ x: -150, y: -200, d: 400 })` (TL corner); `K.pills({ x: 1380, y: 262, w: 150, n: 2 })` in the gap between the coral line and the screen.
- Art: `K.artItem('learn-00', { x: 1630, y: 6, h: 250 }, { trim: 1 })` (TR corner, Sparky's code card cut by the right edge); `K.artItem('v1-08', { x: -90, bottom: 1130, h: 250 }, { trim: 1, outline: 8 })` (BL corner, the cans, right under the 180).
- Title EVENT (navy) OVERVIEW (blue) 120; coral line 42.
- Left column x 140: purpose 36 in two forced lines (y 300); star line "For Sprague Middle School students" 34 (y 424); **60** at 160 navy (y 500) + "wristbands" 36 + the site's wristband `v1-05` (h 122, `outline: 6`); **180** at 160 blue, staggered 200 px right (y 676) + "cans of food" 36; coral "our goals" 34 with a short `K.arrow` up to the 180.
- Right: the Playground screenshot (its notes say "a real screen from our Playground") at 816 wide with an 8 px navy border and the 26 px caption (section 6).

### s05 Budget (day): native columns rising out of the bottom edge, star lines right

- Scenery: `K.pills({ x: 60, y: 70, w: 170, n: 3 })` (TL corner); `K.sun({ x: 1390, y: -214, d: 340 })` cut by the top edge right of the title, with `K.cloud({ x: 1500, y: 58, w: 230 })` across its lower edge.
- Art: `K.artItem('food-00', { x: 1716, y: 690, h: 236 }, { trim: 1 })` on the right edge, Sparky showing, the key card cut off.
- Every column is its own native bar chart (helper `column()` in s05) on one scale (`MAX = 80`); every chart box runs from y 320 to the bottom edge, so the bars rise out of the slide's edge. The pale `$70` budget column (barW 330) has the coral `$52 spent` column in front of it; a coral `K.bracket` (`point: 'left'`) spans the pale strip, with a coral **$18** (120) and "left" (36) right-aligned beside it. The navy `$60 donated` column (barW 230) stands beside it, with the coral 34 px note and a `K.arrow` down to its top. Labels sit inside the bar ends (`inEnd`, 13 pt, `F.head`).
- Right, x 1150: three star lines at 36 (Expenses: $52; In-kind: Room 2008 at Bridgeland High School; Revenue: $0 with "Wristbands are earned with cans, not sold." at 32 in `C.blueDark`).

---

## 9. Slide by slide: spots, art and layout (no two slides repeat)

Spots: **TL, TR, BL, BR** = corners; **L-hi, L-mid, L-lo, R-hi, R-mid, R-lo** = the left or right edge, upper / middle / lower; **T-left, T-right** = the top edge beside the title; **B-left, B-mid, B-right** = the bottom edge. Art and scenery are cut off by the edge(s) named. The spots and pieces below are assigned and checked: no two neighbouring slides share a spot, no two slides have the same set, the six day suns, three sunset suns and four night moons are each in different places, and every art piece is used once (photo stand-ins aside). Keep them; swap only with a spot and piece no other slide uses. The layout column is a suggestion that differs on every slide.

| # | slide, sky | title / coloured line | scenery | site art | middle (event first) |
|---|---|---|---|---|---|
| 1 | Cover, day | **APPROVED, do not touch** | sun TR; cloud TL; pills R-mid | `home-00` BL; `home-01` BR | logo, WORKSHOPS, names, school |
| 2 | Problem and answer, day | THE PROBLEM, or OUR ANSWER as the title (the slide's two heads; never a small label above a title) | sun **R-hi**; pills **L-hi** | `v1-11` shield + padlock **L-lo**; `v1-02` cans -> wristband **B-right** | two bands: 37% (150 to 170) with its sentence (34) and NCES source (24 to 26) across the top; OUR ANSWER and the three steps (bring 3 cans, get a wristband, learn) across the bottom |
| 3 | Event overview, day | EVENT OVERVIEW / AFTER-SCHOOL WORKSHOPS WITH A FOOD DRIVE | sun **TL**; pills between line and screen | `learn-00` **TR**; `v1-08` **BL**; `v1-05` beside the 60 | **DONE (reference).** Screenshot 1 of 2 |
| 4 | Planning process, day | PLANNING PROCESS / 8 WEEKS, 8 WEEKLY MEETINGS | sun **T-left** (left of the title); cloud **R-hi** | `v1-06` route **without its blue block** floating across the middle as the timeline; `food-01` star card **BR** | the route's islands as the planning timeline, each stage and each person's task as text over or under them; Workshop 1 at the end |
| 5 | Budget, day | BUDGET / $18 UNDER BUDGET | pills **TL**; sun **T-right** + cloud | `food-00` **R-mid** | **DONE (reference).** |
| 6 | Logistics, sunset | LOGISTICS / ROOM 2008, BRIDGELAND HIGH SCHOOL (navy) | big sun low in **BR**, no outline; white pills **R-hi** | `v1-09` the room, big, cut by the **L-mid** edge | the room as the picture: 6 pods of 4, teachers, door as real-text labels beside it; the two teachers and the wristband vendor on the right |
| 7 | Marketing and promotion, sunset | MARKETING / AND PROMOTION (navy) | sun **TL**, no outline; white cloud **TR** | `K.sparky()` waving, cut by the **B-left** edge | the funnel 300 -> 85 -> 64 as native bars on one scale; "To students" and "To parents" as the two messages; partner clubs and sparkwrist.xyz as star lines. **No screenshot, no phone drawing**: keep "sparkwrist.xyz" and "Sign up" as text (e.g. a coral note "Sign up" pointing at the sign-ups bar) |
| 8 | Legal and risk management, sunset | LEGAL & RISK / MANAGEMENT (navy) | sun low in **BL**, no outline; white pills **T-right** | `parents-00` Sparky + shield **B-right**; `parents-01` lock card **R-lo** | "No one waits outside." as the loud line (120 to 150) with "A teacher walks every student to the parent's car."; contracts, insurance, permits as `K.check` lines. **No screenshot** |
| 9 | Workshop day, night | WORKSHOP DAY / SPOT THE PHISH IN ROOM 2008 (yellow) | moon **TL** with twinkles round it; twinkles **R-hi** | `v1-03` laptop + shield **BR** (`ink: '#BFD6FF'`) | **three photo frames** (the can drive, students coding, pick-up; section 7) as the heart of the slide; the run sheet times (3:10 to 4:05 PM) as a white list; the Spot the Phish screen, medium, white border, caption (screenshot 2 of 2) |
| 10 | Challenges, night (`navyDeep`) | statement: NOT EVEN / CLOSE. up to 180 (CLOSE. yellow); the question in a `K.speechBubble` | moon **T-right**; twinkles **L-hi** | `v1-16` bug **BL** (`ink`); `learn-01` bug card **R-mid** | the question bubble, the answer big, the three challenges in white with what we did in yellow |
| 11 | Results, night | RESULTS / MORE STUDENTS AT EVERY WORKSHOP (yellow) | moon **TR** with twinkles; blueDark pills **R-lo** | `v1-04` food box -> house **L-lo** (`ink`) | the attendance line chart (native, 14, 18, 21, 24, every point labelled) big; 4.8, 192 cans, $18 as big yellow numbers in a column |
| 12 | Feedback and lessons, night | FEEDBACK / & LESSONS LEARNED (yellow) | moon **R-hi**; twinkles **T-left** | `v1-18` quote marks big, **TL** | 4.8 out of 5 from 22 parent surveys as the quote; what worked and what did not as `K.check` lines; "Next time" with a short arrow |
| 13 | Impact and thank you, day | statement: 192 CANS up to 180 / of food, collected for MESA Outreach.; then THANK YOU / WE ARE OPEN TO QUESTIONS | sun **L-hi**; cloud **TR** | `v1-20` Sparky by the food box, big (about 500 tall), **BR**: the bookend to the cover | the big lines stacked left of centre; optional ONE photo frame (stand-in `v1-04`, caption "the cans we collected"); sources as a 24 to 26 px caption bottom-left, clear of the art |

---

## 10. The site's art, and how it reads on each sky

Previews: `art/<name>.png`. **Never:** `v1-01`, `home-02` (people). **Cover only:** `home-00`, `home-01`.

| name | what |
|---|---|
| `learn-02` via `K.sparky()` | Sparky alone, waving |
| `learn-00` / `learn-01` | island card: Sparky + code laptop / bug + check flag |
| `food-00` / `food-01` | island card: Sparky + key / star + check flag |
| `parents-00` / `parents-01` | island card: Sparky + shield / lock + check flag |
| `v1-20` | Sparky waving beside a box of donated food, on an island |
| `v1-06` | Plan / Build / Launch islands on a dotted route, **on a solid blue block**: always strip it (below) |
| `v1-02` | cans -> arrow -> wristband (the ticket in) |
| `v1-03` | laptop with code and a shield |
| `v1-04` | food box -> arrow -> house |
| `v1-05` | the SparkWrist wristband |
| `v1-08` | two cans and a carton |
| `v1-09` | the room: screen, 6 pods of 4, door (it has the words Screen and Door in it) |
| `v1-11` | shield with a padlock |
| `v1-16` | a coral bug |
| `v1-18` | big yellow quote marks |

Not for slides: `v1-07` (a budget bar with splits the deck does not use), `v1-10` (a drawn funnel: use native bars), `v1-17` (a bar chart with weeks and numbers the deck does not use), `v1-12` (a timeline with its own text).

**v1-06 without its blue block** (tested):

```js
const noBlock = (s) => s.replace(/<rect width="1680" height="330"[^>]*><\/rect>/, '');
K.artItem('v1-06', { x: 40, y: 360, w: 1840 }, { edit: noBlock })                                   // the whole route, floating
K.artItem('v1-06', { x: 1500, bottom: 1130, h: 520 }, { crop: [1150, 0, 530, 330], edit: noBlock })  // just the Launch island
```

**Sunset (coral):** every piece reads well as it is. Keep text navy (or white at title size) and keep art out from under text.

**Night (navy):** navy outlines vanish. The island cards, `v1-20`, `v1-11`, `v1-08`, `v1-05` and `v1-18` read fine as they are. `v1-16` loses its legs, Sparky loses his arms and the arrows in `v1-02` and `v1-04` disappear: pass **`ink: '#BFD6FF'`** (every outline comes back light blue). Pills `fill: C.blueDark`; moon and twinkles with no outline; screenshot and photo borders white.

---

## 11. Charts

Native, editable charts only. Copy `column()` from `slides/s05.js` for bars: one chart per bar on a shared `MAX`; the chart box much wider than the bar (`barGapWidthPct: 180`); labels `inEnd` at 12 to 13 pt in `F.head`; no axes, gridlines, legend, outlines or shadows; palette colours only. Bars may rise out of the bottom edge (s05) or stand on nothing; never on a desk. A line chart (s11) gets the same clean options, with a label on every point. One note and arrow, or a bracket, points at the thing the chart is about.

## 12. Facts (never invent numbers, dates, quotes or names)

- Team: Gagan Aduri, Krishay Kondapalli, Woody Liu, from Bridgeland High School. They teach beginner coding and online safety to Sprague Middle School students.
- Every Monday and Tuesday after school, drop-off 3:10 PM and pick-up 4:05 PM (middle school lets out at 3:05), in Room 2008 at Bridgeland High School; 55 minutes.
- 3 cans of food = a wristband = the ticket in. The cans go to MESA Outreach.
- Mr. Rayvan Watson (computer science teacher) and Mr. Thomas Mosley (FBLA adviser) supervise every session. Signed parent permission for every student (Google Form). Students wait inside; a teacher walks each one to the parent's car.
- Goals 60 wristbands and 180 cans. Attendance 14, 18, 21, 24. 4.8 out of 5 from 22 parent surveys. 300 flyers, 85 QR scans, 64 sign-ups. 8 weeks of planning, 8 weekly meetings. 6 pods of 4. Budget $70, spent $52, $18 under, donations $60, revenue $0. 192 cans for MESA Outreach.
- **Words, numbers, chart values, notes and seconds of each slide stay exactly as they are in its current `slides/sNN.js`** (they match the v2 deck the user liked; `../v2/slides/sNN.js` wins in doubt). Only the layout, sizes and pictures change. New text is allowed only for screenshot and photo captions.

## 13. Slides and seconds (420 s)

| # | slide | s | sky |
|---|---|---|---|
| 1 | Cover (approved) | 15 | day |
| 2 | The problem and our answer | 35 | day |
| 3 | Event overview (reference) | 35 | day |
| 4 | Planning process | 35 | day |
| 5 | Budget (reference) | 40 | day |
| 6 | Logistics | 35 | sunset |
| 7 | Marketing and promotion | 40 | sunset |
| 8 | Legal and risk management | 35 | sunset |
| 9 | Workshop day | 30 | night |
| 10 | Challenges (statement) | 30 | night |
| 11 | Results | 35 | night |
| 12 | Feedback and lessons | 30 | night |
| 13 | Impact and thank you (statement) | 25 | day |

## 14. Before you hand a slide in

- `grep -n "draw.js\|K.desk(\|K.browser(\|K.phone(\|hub-class\|v1-01\|home-02" slides/sNN.js` finds nothing.
- Words, numbers, chart data and notes are the same as before: collect every text run and chart `data` from `../v2/slides/sNN.js` and your file and compare the word lists (s03 and s05 pass; s03's only extra words are its screenshot caption).
- Every size is inside section 4, and nothing wrapped onto an extra line by accident.
- The title is centred at the top; the coloured line, if any, is under it.
- Your scenery and art are in the spots section 9 gives you, cut off by the edges; no text on art.
- The slide is about the event. Screenshots: only on 3 and 9, medium, plain border, caption, readable in the 200 dpi crop, no demo names or footer. Photo frames: stand-ins named `PHOTO: ...`, captions in plain words.
- Next to `out/approved/slide-1.png` and `out/ref/contact.png`: same family? As full and bold as the winning deck (`/tmp/claude-0/-home-user/ce54e544-e932-55df-a45d-9b579278623b/scratchpad/win/out/big4.jpg`)? Nothing touching, cut off or overflowing by accident; strong contrast.
