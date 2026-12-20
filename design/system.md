# SparkWrist design system

One system for the whole site: the public pages for parents, the student app and the leader tools. Version 1.2, 2026-12-20. Two things are new in this version, both from the owner: the **blue, white and yellow theme** (section 3) and **motion** (section 8). The "Banned patterns" below are unchanged and still final.

- The tokens and shared component classes are in `design/directions/system.css`. Every value in this file is in that file, under the same name.
- Two directions, **A "Workbench"** and **B "Notebook"**, are built on top of it. Each adds a `direction.css` that may change only the "Direction hooks" tokens (section 6) and add its own layout classes. Neither may add a colour, a duration or an easing curve.
- Every page starts its `<head>` with the one-line still switch (section 8.6), then the fonts, then `system.css`, then `direction.css`.
- Where this file says "the site", it means the code as it stands (`js/content.js`, `js/pyrun.js`, `js/ui.js`). Content in examples is copied from there, word for word.

## Banned patterns (owner feedback)

The owner rejected these on sight (19 Dec). They are hard bans on every page, in both directions, in this file and in `system.css`. If a mockup needs one of them to work, the mockup is wrong.

1. **No all-caps labels, and no added letter spacing on small text.** No eyebrows, kickers, overlines, section labels or status pills in capitals. Lines like "Code lab · 1 of 3 done", "Challenge 2 of 3" or "Continue where you left off" are written in sentence case, in Mona Sans, or left out ("The ticket in" and "You bring" are left out: see 4). Nothing is ever transformed to capitals with CSS. Letter spacing is never above 0 on text under 24 px; only big headings may tighten it.
2. **JetBrains Mono is for real code only:** the code editor, program output, the real Python error text, inline code like `print()`, and the file name in the editor bar. Never for labels, counts, statuses, week numbers ("Week 3"), "1 of 3", dates, times, XP, levels, nicknames or keyboard shortcuts. Those are Mona Sans, sentence case. Counts may use tabular figures (`font-variant-numeric: tabular-nums`, the `.num` class).
3. **No strip of big numbers over captions** (no "6 weeks · 6 projects · 3 · 1 Showcase Day" band). Facts are said in words, in the sentence where they belong.
4. **No ticket card for the food drive.** No boxed "ticket", no numbered 1-2-3 food steps, no arrows between boxes. The food drive is one plain sentence near the facts and the Sign up button: "Bring 3 canned goods to get a wristband. Every can goes to MESA Outreach." The "Food drive" link in the nav can lead to more.
5. **No small line above a heading** (eyebrow or kicker), not even in sentence case. Headings stand on their own.
6. **No coloured stripe on one edge of anything.** No yellow, blue or red bar on the top or the left of a box, card, row, notice, hint, message or block. Separate things with spacing, a thin full border, or a plain background tint. (The one coloured line is the yellow current-page underline under a nav link or a tab. It underlines words; it is never the edge of a box.)
7. **Status labels are a plain word with a small mark,** in Mona Sans, sentence case: "Done" with a check, "In progress" with a half circle, "Not started" with an empty circle, "Graded 3 of 4", "Passed", "Not yet", "Waiting". Small and calm: no pill shape, no fill, no border, no capitals (section 4.5). **No pill badges on any static text:** a week number, a count, a time, a nickname or a tag is plain text, never a rounded coloured capsule.

**Also avoid every other template tell:** clusters of tags or pills, decorative dividers, the same section skeleton on every page, label-and-value grids used as decoration, everything centred, rows of identical cards.

**Ground rules for every screen**

- Anyone knows in two seconds where they are, what this is and what to do next.
- One main action per screen region stands out. Everything else is quieter.
- Real information instead of filler: weeks, counts, statuses, grades, the room and the time.
- Plain words that a 12-year-old and a busy parent both get at once.
- Students never feel dumb. Errors explain, hints guide, a wrong answer says what to try.
- Works on a 390 px phone with no sideways scrolling, and with only a keyboard.
- Confident and a bit fun for 6th to 8th graders, never a bank or a corporate dashboard. The character comes from sharp type, layout, real code and clear progress, not from decoration.

**Instant rejects.** None of these, anywhere: gradients, glows, glass panels, blurred blobs, drop shadows on cards (one soft shadow exists, for a floating panel only), emoji, icons inside coloured circles, rows of identical feature cards, stock photos, big mascot art (Sparky is a 20 to 24 px head in two places, section 4.10), cartoon maps or islands, made-up statistics or testimonials, Baloo 2, bouncing or looping animation, and the words *unlock*, *journey*, *empower*, *level up* and *revolutionize*. Plus everything under "Banned patterns" above.

**The only facts we use.** `design/FACTS.md` is the source. Change none, add none: no other numbers, dates, quotes or testimonials.

| Fact | Exact wording to use |
|---|---|
| Headline | "Learn to code. Stay safe online." The FBLA adviser picked this title because it says what the event is. |
| One line under it | Free Python and cybersecurity workshops for 6th to 8th graders. |
| Size | 6 weeks, 6 projects, ending with Showcase Day |
| When | Every Monday and Tuesday, 3:10 to 4:05 PM. Drop-off 3:10 PM, pick-up 4:05 PM (a 55-minute session; middle school lets out at 3:05 PM). |
| Where | Room 2008, Bridgeland High School |
| Food drive | Bring 3 canned goods to get a wristband. Every can goes to MESA Outreach. Always "canned goods", never just "food" or "bring food", so nobody brings food that spoils. |
| Cost | Free |
| Who runs it | Gagan Aduri, Krishay Kondapalli and Woody Liu |
| Who supervises | Mr. Thomas Mosley (FBLA adviser) and Mr. Rayvan Watson (computer science teacher). Spelled M-o-s-l-e-y. |
| What it is | An FBLA Event Planning project. Never "school-sponsored". |
| Not known | Calendar dates (first day, Showcase Day). Show none. The live site's old drop-off time is wrong: never show it. |
| Next workshop (student home) | "Every Monday and Tuesday, 3:10 to 4:05 PM, Room 2008". No date. |
| Demo data | Student screens may use the demo student "Nova7" at Week 3. Label nothing as a real statistic. |
| Week titles (from `js/content.js`) | 1 Hello, Python · 2 Crack the Vault · 3 Secret Codes · 4 Password Checker · 5 Spot the Phish · 6 Showcase Day |
| Projects (from `js/content.js`) | Codename generator · Crack the vault · Caesar cipher machine · Password strength checker · Phishing quiz game · Security toolkit |
| Tasks per week (from `js/app.js`) | 5, in this order everywhere: Step by step · Code lab · Drill · Quiz · Project |

---

## 1. Type

**Two families, nothing else.**

- **Mona Sans** for all text and headings, including the wordmark. Baloo 2 is dropped.
- **JetBrains Mono** for real code only, always at 16 px or larger: the editor, program output, the real Python error text, inline code (`print()`) and the file name in the editor bar. Nothing else (Banned patterns, 2).

**Loading.** Same link as the site, minus Baloo 2. Put it in every page's `<head>` before `system.css`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Mona+Sans:ital,wdth,wght@0,75..125,200..900;1,75..125,200..900&family=JetBrains+Mono:ital,wght@0,400..700;1,400..700&display=swap" rel="stylesheet">
```

**Scale.** Root is 16 px. Sizes are in rem in the CSS; px are shown here for reading.

| Token | Size / line height | Weight | Used for |
|---|---|---|---|
| `--fs-display` | 32 px at 390 → 52 px at 1200+ (`clamp`) / 1.1 | 800 (`--fw-display`; a direction may set 900), set 112.5% wide | Public page h1 only |
| `--fs-36` | 36 / 42 | 700 | Public h2 on desktop (900 px and up) |
| `--fs-28` | 28 / 34 | 800 (h1), 700 (h2) | App page title (h1); public h2 on a phone |
| `--fs-24` | 24 / 30 | 700 | App h2; public h3 |
| `--fs-20` | 20 / 28 | 700 (h3) or 400 (lead) | App h3; lead paragraph; Sparky panel title |
| `--fs-18` | 18 / 28 | 400 | Public body text; lesson reading text (`.prose`) |
| `--fs-16` | 16 / 24 | 400, 500, 600 | App body, buttons, fields, table cells, check names |
| `--fs-14` | 14 / 20 | 400 or 600 | Help text, captions, table headers, status labels, breadcrumbs |
| `--fs-code` | 16 / 26 | 400 | JetBrains Mono only: code in the editor, program output, inline code, the real Python error text, the editor's file name |

- Nothing is smaller than 14 px. Code is never smaller than 16 px, inline code included (`font-size: max(1rem, 0.9em)`).
- Weights: 400 body; 500 nav links and `.num` figures; 600 field labels, buttons, table headers, status words, and all text under 24 px on the blue band; 700 headings and "you are here"; 800 the public h1, app h1, "Correct." and the wordmark; 900 (`--fw-black`) only if a direction picks it for the public h1.
- **Mona Sans width axis, used with confidence:** body text at 100%. The public h1 is as wide as the wordmark (`--stretch-display`, 112.5%): big, heavy and wide is where the page gets its voice. Other headings use `--stretch-heading` (100% in the shared system; Direction B may widen it, see section 6). The wordmark is set at 112.5%.
- **Line height falls as size grows:** 1.1 on the display headline, about 1.2 on headings, 1.5 on body text.
- Headings get `text-wrap: balance`. Reading text is limited to `--w-read` (672 px, about 70 characters at 18 px).
- **Numbers and labels are Mona Sans.** Counts ("2 of 5 tasks done", "1 of 2 passed", "Hint 1 of 2"), "Week 3", "Challenge 2 of 3", times ("3:10 PM"), the class code, nicknames ("Nova7"), keyboard keys ("Ctrl+Enter"), table numbers and status words are all Mona Sans in sentence case. Where digits must line up (table columns, a count that changes), add `.num`: tabular figures, weight 500. For small supporting text beside a title or in a row, use `.meta` (14 px, ink-2, sentence case); it never sits on its own line above a heading.
- **Sentence case, no tracking.** No capitals-only text anywhere, at any size. Letter spacing is 0 everywhere except three places, all negative and all big: the public h1 (-0.015em, 32 px and up), the 36 px public h2 (-0.01em) and the wordmark (-0.01em). It is never positive.
- **Text on the blue band is white and never small or thin.** White on `#2F6FEB` is 4.57:1, so anything under 24 px there is at least 16 px and semibold. `.band-blue` does this by itself (`.small`, `.meta`, `.btn-sub`, statuses and progress words grow to 16 px). The white label of a blue button follows the same rule: a small primary button keeps 16 px words.
- **Where the character comes from.** The heavy 800 headline, tight and as wide as the wordmark; a clear jump between heading sizes; the flat blue band with one yellow button on it; and the real product: a dark editor with real Week 3 code that runs, real checks, real progress. Never from ornaments, labels or badges.
- Body text on public pages: add `class="page-public"` to `<body>` for 18 px text and the bigger heading scale. App pages stay at 16 px.

---

## 2. Space and layout

**Spacing scale (4 px steps).** Use only these.

| Token | `--s-1` | `--s-2` | `--s-3` | `--s-4` | `--s-5` | `--s-6` | `--s-7` | `--s-8` | `--s-9` | `--s-10` | `--s-11` |
|---|---|---|---|---|---|---|---|---|---|---|---|
| px | 4 | 8 | 12 | 16 | 24 | 32 | 40 | 48 | 64 | 80 | 96 |

- Inside a component: 4-16. Between blocks: 24 (`--stack`). Between page sections: 40 on a phone, 64 from 900 px (`.section`).
- Label to field: 8. Field to next field: 24. Button to the line under it: 8.

**Widths.**

| Token | px | Used for |
|---|---|---|
| `--w-read` | 672 | Reading column: lessons, FAQ answers, parent pages |
| `--w-form` | 480 | Log in, sign up, any single form |
| `--w-public` | 1152 | Public page content |
| `--w-app` | 1200 | Student dashboard, week page, leader pages |
| `--w-wide` | 1440 | Code lab, leader class grid |
| `--w-panel` | 360 | Sparky side panel |

**Gutters.** `--gutter` is **16 px on a phone**, 24 px from 600 px, 32 px from 900 px. Every wrapper (`.wrap`, `.wrap-app`, `.wrap-wide`, `.wrap-read`, `.wrap-form`) pads by the gutter, so content never touches the screen edge.

**Breakpoints.** Design at 390 first, check at 360.

| Name | Width | What changes |
|---|---|---|
| phone | under 600 | One column. Tables stack (`.table-stack`). Editor bar hides key hints. Sparky panel is a bottom sheet. |
| tablet | 600 and up | Gutter 24. Check details show label and value side by side. |
| desktop | 900 and up | Gutter 32, top bar 64 px, full nav (no Menu button), two-column layouts: code lab, week page with a sidebar. |
| wide | 1200 and up | Leader grid shows all six weeks; code lab may dock the Sparky panel as a third column. |

**Top bar height.** `--bar-h`: 56 px on a phone, 64 px from 900 px. One row only, on every screen.

**Touch and click targets.** 44 x 44 px minimum (`--h-md`). Small buttons (`--h-sm`, 36 px) are for dense desktop toolbars only and grow to 44 px on touch screens (`@media (pointer: coarse)`).

**Page patterns.**

- **Public page:** top bar, a hero inside `.wrap`, sections inside `.wrap` with reading text in `.prose`, footer.
- **App page:** top bar, a breadcrumb line, the page title with its one main action, then content inside `.wrap-app`. No site footer.
- **Code lab:** inside `.wrap-wide`. From 900 px, instructions and checks on the left, the editor with its output on the right (the split is a direction choice, section 6). Under 900 px, one column (direction choice for order).
- **Leader pages:** same top bar as students with leader links; tables and grids inside `.wrap-wide`.

---

## 3. Colour

**The theme is blue, white and yellow** (owner, 19 Dec): the same theme as the current site (`css/style.css`: `--blue`, `--yellow`, `--sky`, `--navy`) and the owner's slide deck. This section lists every colour, what it means and where it goes. Every ratio was computed with the WCAG 2 formula (relative luminance, sRGB), not estimated.

### 3.1 The palette

| Token | Hex | Role | Where it is used |
|---|---|---|---|
| `--blue` | `#2F6FEB` | The brand colour | The logo wordmark; the flat blue band where a page needs presence (`.band-blue`); primary buttons and links on white; the focus ring on light surfaces; progress fills |
| `--white` | `#FFFFFF` | Pages and work surfaces | Page background (`--surface`); text on blue, navy and the editor; the focus ring on the blue band |
| `--yellow` | `#FFD23F` | The accent. Used with purpose and sparingly, so it stays special | Only the five uses in section 3.2. **Text on yellow is navy. Yellow is never text on white or on a pale tint, never a page background, never a decoration.** |
| `--sky` | `#EAF2FF` | Pale blue | Quiet bands (`.band-sky`) and tints: hints, the info notice, the current row, Sparky's messages |
| `--navy` | `#13294B` | Ink | All text and headings (`--ink`); the code editor; the footer; the ring of the "you are here" mark; the button on yellow |
| `--coral` | `#FF6B57` | The logo only | The spark W (and the small dot on the i, as the site draws the wordmark) and the favicon. Nothing else: no text, no underline, no button, no status, no stripe |
| `--blue-ink` | `#2459C4` | Darker blue | Primary button hover; links on any tinted surface; "In progress"; the deeper blue band (`.band-blue-ink`) when the text on it is small or long |
| `--blue-press` | `#1D4AA6` | Darkest blue | Primary button while pressed; hover of the outlined button on the blue band |
| `--ink-2` | `#4B5B74` | Secondary text | Help text, captions, table headers, breadcrumbs, "Not started" and "Waiting" |
| `--ink-disabled` | `#6B778A` | Disabled text | Labels of disabled controls only |
| `--line` | `#D6DDE7` | Hairline | Dividers, table rules, box borders. Decorative: nothing depends on seeing it |
| `--line-strong` | `#7F8CA2` | Control edge | Input, select, checkbox and chip borders (needs 3:1) |
| `--surface-2` | `#F4F6FA` | Quiet grey surface | Table header row, light output panel, Sparky privacy line |
| `--surface-3` | `#E9EEF5` | Quieter fill | Progress track on white, row hover, disabled fill |
| `--green` | `#17703D` | Functional green: it passed | "Passed", "Done", "Graded" words and marks; the pass notice's mark |
| `--green-50` | `#E3F3E8` | Its tint | Pass notice background |
| `--red` | `#B42318` | Functional red: it did not pass, or it needs a look | "Not yet" on a check; "Sent back" and "Needs a look"; the error help's mark; invalid field border and message |
| `--red-50` | `#FDECEA` | Its tint | Error help block; the failing check row; error summary |
| `--code-bg` | `#0E1E38` | Editor | Code area background (always dark) |
| `--code-bar` | `#0A172C` | Editor | Editor toolbar |
| `--code-ink` | `#F3F6FA` | Editor | Code text; output text in a dark console |
| `--code-muted` | `#A9B8CF` | Editor | Line numbers; file name |
| `--code-rule` | `#24395E` | Editor | Lines inside the dark frame (decorative); progress track on navy |
| `--code-current` | `#1B335C` | Editor | The line the cursor is on; secondary button hover on dark |
| `--code-select` | `#2B4D85` | Editor | Selected text |
| `--code-error-line` | `#4A1D2B` | Editor | Background of the line Python stopped on |
| `--code-error` | `#FF8A7A` | Editor | The bold line number on the line Python stopped on; error text in a dark console |
| `--code-pass` | `#8EE0A8` | Editor | "Passed" text in a dark console (Direction A only) |
| `--on-dark-2` | `#C9D5E8` | Secondary text on dark | Secondary text and quiet buttons on navy or in the editor bar; secondary button border on dark |
| `--focus-on-dark` | `#9DBBFF` | Focus on dark | Focus ring on navy and in the editor; typed input in a dark console |

That is the six theme colours, two darker blues, six neutrals, two functional colours with their tints, and the editor set. There is no other colour. Gone since version 1.1: `--coral-ink`, `--coral-50` and `.tint-coral` (coral is no longer an accent), and `--blue-50` is now only an old name for `--sky`.

**What colour means.** Blue means "you can press this", and progress. Yellow means "this one": where you are, the main button on blue, the moment you got it right. Green means it passed or is done. Red means it did not pass yet, or it needs a look. Navy and the greys are everything else. A colour never carries meaning alone: there is always a word, statuses also have a shape, and "you are here" is always bold.

**How much of each.** On any screen white is the most, navy text and the navy editor come next, and blue and yellow together are the small part. Judge it on a screenshot, not by counting tokens. The one screen that leads with colour is the public home page, whose first screen is the flat blue band; everything below it is white and pale blue again.

**How surfaces work.** A surface class sets the colours for everything inside it: text, links, the focus ring, both buttons, statuses and progress bars. So a button is written the same way everywhere, and it is right everywhere.

| Surface | Class | Text | Links | Focus ring | Main button | Second button |
|---|---|---|---|---|---|---|
| White | (none), `.on-light`, `.box` | navy | blue | blue | blue, white words | white, navy outline |
| Pale blue | `.band-sky` (a page section), `.tint-blue` (a block) | navy | blue-ink | blue | blue, white words | white, navy outline |
| Blue | `.band-blue` | white, 16 px semibold or larger | white | white | **yellow, navy words** | clear, white outline |
| Deeper blue | `.band-blue-ink` | white, any size | white | white | yellow, navy words | clear, white outline |
| Navy | `.band-navy`, `.on-dark`, `.footer` | white; on-dark-2 for secondary | white | focus-on-dark | blue, white words (or `.btn-on-blue` for yellow) | clear, light outline |
| Yellow | `.correct`, `.on-yellow` | navy only | navy | navy | navy, white words | clear, navy outline |

A white box inside a coloured band gets the white row back: `.box` does it by itself, and so does the phone menu; give anything else `class="on-light"`.

### 3.2 Where yellow goes

Yellow has five jobs and no others. If a mockup wants a sixth, the mockup is wrong.

| # | Job | Class | How often |
|---|---|---|---|
| 1 | The main button on a blue or navy surface, with navy words | `.btn-primary` inside `.band-blue` turns yellow by itself; `.btn-on-blue` is the same button by name | One per band |
| 2 | One flat highlight behind one key phrase | `.hl` | One per page. A whole phrase ("Stay safe online."), never a single word |
| 3 | "You are here": the current week, the current challenge, the current page | `.here`, `.here-dot`, `.progress-steps > .is-current`, the underline of the current nav link and tab | One per list; one current page |
| 4 | The Correct moment | `.correct` | One per screen, only when every check has passed |
| 5 | The small Ask Sparky button | `.sparky-btn` | Where section 4.10 puts it |

Yellow on white is only 1.44:1, so yellow never stands alone on white: a yellow fill there has a navy edge (the "you are here" dot, the Ask Sparky button) or sits right beside bold words (the current-page underline).

### 3.3 Allowed text pairs (all 4.5:1 or better, except where a size is given)

| Text | On | Ratio | Typical use |
|---|---|---|---|
| navy `#13294B` | white | 14.52 | Body text |
| navy | sky `#EAF2FF` | 12.89 | Text on pale blue bands, hints, the current row, Sparky's messages |
| navy | surface-2 `#F4F6FA` | 13.42 | Table header row, output text |
| navy | surface-3 `#E9EEF5` | 12.45 | Text on a hovered row |
| navy | green-50 `#E3F3E8` | 12.62 | Pass notice text |
| navy | red-50 `#FDECEA` | 12.69 | Error help text, failing check row |
| navy | yellow `#FFD23F` | 10.05 | The yellow button, the highlight, the Correct block, Ask Sparky. **Navy is the only text colour on yellow** |
| ink-2 `#4B5B74` | white | 6.89 | Help text, captions |
| ink-2 | sky | 6.12 | Captions on pale blue |
| ink-2 | surface-2 | 6.37 | Table headers, "Waiting" |
| ink-2 | surface-3 | 5.91 | Captions on hover rows |
| ink-2 | green-50 / red-50 | 5.99 / 6.02 | Labels inside tinted blocks ("What Python said", "We typed") |
| blue `#2F6FEB` | white | 4.57 | Links on white; quiet buttons on white. White only |
| blue-ink `#2459C4` | white | 6.36 | Links in tables, "In progress" |
| blue-ink | sky | 5.65 | Links on pale blue, in hints and info notices |
| blue-ink | surface-2 / surface-3 | 5.88 / 5.46 | Links in the output panel and on hover rows |
| blue-ink | green-50 / red-50 | 5.53 / 5.56 | Links inside notices and error help |
| green `#17703D` | white / sky / surface-2 / green-50 | 6.14 / 5.45 / 5.67 / 5.33 | "Passed", "Done", "Graded" |
| red `#B42318` | white / sky / surface-2 / red-50 | 6.57 / 5.84 / 6.08 / 5.75 | "Not yet" (also on the failing check row), "Sent back", "Needs a look", field error messages |
| white | blue `#2F6FEB` | 4.57 | **16 px semibold or larger only:** text on the blue band, the label of a blue button |
| white | blue-ink `#2459C4` | 6.36 | Any size: text on the deeper blue band; primary button on hover |
| white | blue-press `#1D4AA6` | 8.13 | Primary button, pressed |
| white | navy | 14.52 | Navy bands, the footer, Direction A's top bar, the button on yellow |
| on-dark-2 `#C9D5E8` | navy | 9.79 | Secondary text on navy, the footer's last line |
| yellow `#FFD23F` | navy | 10.05 | The current-page underline and the "you are here" dot on navy. Rarely text |
| yellow | blue | 3.17 | **Large text only** (24 px and up, or 18.66 px bold and up). The system itself never sets yellow text on blue: it uses the yellow button and the highlight instead |
| code-ink `#F3F6FA` | code-bg / code-bar | 15.36 / 16.53 | Code, editor toolbar text |
| code-ink | code-current / code-select / code-error-line | 11.57 / 7.74 / 12.90 | Code on highlighted lines |
| code-muted `#A9B8CF` | code-bg / code-bar | 8.28 / 8.91 | Line numbers, file name |
| code-muted | code-current / code-error-line | 6.24 / 6.95 | Line number on the current or error line |
| on-dark-2 | code-bg / code-bar | 11.23 / 12.09 | Empty-output text in a dark console; quiet buttons in the editor bar ("Run it again") |
| white | code-bar | 17.92 | Secondary button text in the editor bar |
| focus-on-dark `#9DBBFF` | code-bg / navy | 8.71 / 7.59 | Typed input in a dark console |
| code-pass `#8EE0A8` | code-bg | 10.60 | "Passed" in a dark console |
| code-error `#FF8A7A` | code-bg | 7.27 | Error text in a dark console |
| code-error | code-error-line | 6.10 | The bold line number on the line Python stopped on |

The logo is the one exception to these tables: a logo is exempt from the text contrast rule, and its coral W is 2.80:1 on white and 5.18:1 on navy. That is why coral is nowhere else.

### 3.4 Edges that are not text (need 3:1)

| Edge | Against | Ratio |
|---|---|---|
| line-strong (input border) | white / surface-2 / sky | 3.40 / 3.14 / 3.02 |
| blue focus ring | white / surface-2 / sky | 4.57 / 4.22 / 4.06 |
| white focus ring | blue band / deeper blue band | 4.57 / 6.36 |
| navy focus ring | yellow | 10.05 |
| focus-on-dark ring | navy / code-bg / code-bar | 7.59 / 8.71 / 9.37 |
| yellow button | blue band / navy | 3.17 / 10.05 |
| white outline of the second button | blue band | 4.57 |
| blue primary button | navy / code-bar (editor toolbar) | 3.18 / 3.92 |
| navy button | yellow | 10.05 |
| navy ring of the "you are here" dot, navy edge of Ask Sparky | white / sky | 14.52 / 12.89 |
| navy outline of the current step in a step bar | white / sky | 14.52 / 12.89 |
| blue progress fill | surface-3 track (on white) / white track (on pale blue) | 3.92 / 4.57 |
| white progress fill | navy track (on the blue band) / code-rule track (on navy) | 14.52 / 11.53 |
| navy progress track | blue band | 3.18 |

### 3.5 Forbidden pairs

| Pair | Ratio | Instead |
|---|---|---|
| yellow text on white / sky / surface-2 / surface-3, at **any** size | 1.44 / 1.28 / 1.33 / 1.24 | Navy text. Yellow goes behind the words (`.hl`) or beside them (`.here`) |
| white text on yellow | 1.44 | Navy |
| blue-ink or green text on yellow | 4.41 / 4.25 | Navy. (Red is 4.55 and ink-2 is 4.77 on yellow, too close to the line: navy only) |
| a yellow fill on white with nothing else | 1.44 | A navy edge (the dot, Ask Sparky) or bold words right beside it (the underline) |
| yellow text on blue under 24 px | 3.17 | White text, or navy text on the yellow highlight |
| white text on blue `#2F6FEB` under 16 px, or lighter than semibold | 4.57 | 16 px semibold, or move it to the deeper blue band (6.36) |
| on-dark-2 or sky text on blue | 3.08 / 4.06 | White. There is no secondary text colour on blue |
| navy text on blue | 3.18 | White |
| blue `#2F6FEB` text on sky / surface-2 / surface-3 / green-50 / red-50 | 4.06 / 4.22 / 3.92 / 3.97 / 4.00 | blue-ink `#2459C4`. `system.css` switches `--link` on tinted surfaces automatically |
| blue text or the blue focus ring on navy or the editor | 3.18 | White text; the focus-on-dark ring `#9DBBFF` (`.on-dark` and the editor set it) |
| coral anywhere but the logo: on white / sky / yellow / blue | 2.80 / 2.49 / 1.94 / 1.63 | Not used. And so the logo never sits on the blue band or on yellow: white or navy only |
| focus-on-dark ring on white | 1.91 | The blue ring |
| on-dark-2 on white | 1.48 | It is for dark surfaces only |
| line-strong or line as text | 3.40 / 1.37 | ink-2 |
| ink-disabled for anything that must be read | 3.89 on surface-3 | Only on disabled controls, which also say why they are disabled |
| input border line-strong on surface-3 | 2.92 | Put fields on white, surface-2 or sky only |

---

## 4. Components

All classes below exist in `system.css`. States for every interactive thing: **default, hover, focus-visible, active, disabled**. The focus ring is the same everywhere (section 5.2).

### 4.1 Buttons

**Anatomy.** A label (a verb), optionally a key hint (`<kbd>Ctrl+Enter</kbd>`, set in Mona Sans) and, under big buttons, one line of small text (`.btn-sub`). Under the public Sign up button that line is the food drive sentence: "Bring 3 canned goods to get a wristband. Every can goes to MESA Outreach."

| Kind | Class | Look | When |
|---|---|---|---|
| Primary | `.btn .btn-primary` | Blue fill, white text. **On the blue band it is yellow with navy text**, and on yellow it is navy with white text: the surface decides (section 3.1) | The one main action of the region: "Sign up (free)", "Check my code", "Turn in", "Save grade". **One per region.** |
| Yellow, by name | `.btn .btn-on-blue` | Yellow fill, navy text (10.05:1), white focus ring. Hover turns it white, as on the current site | The main action on a navy surface, or anywhere on blue or navy where you want to say it outright. Never on white: yellow has no edge there |
| Secondary | `.btn .btn-secondary` | White fill, 1.5 px navy border, navy text. On the blue band: clear fill, white border, white text. On navy and in the editor: clear fill, on-dark-2 border, white text | The second action: "Run", "Student log in", "Show hint 2 of 2", "Send back to fix" |
| Quiet | `.btn .btn-quiet` | Text only, underlined, link colour | The third action: "Reset code", "Close", "Show" (password), "Run it again" |

| Size | Class | Height | Text |
|---|---|---|---|
| Small | `.btn-sm` | 36 px (44 px on touch screens) | 14 px / 600. A small primary button keeps 16 px words, because white on blue needs them (section 1) |
| Default | (none) | 44 px | 16 px / 600 |
| Large | `.btn-lg` | 52 px | 18 px / 600. Only the main action on a public page |

| State | Primary | Secondary | Quiet |
|---|---|---|---|
| Default | blue `#2F6FEB` | white, navy border | link colour, 1 px underline |
| Hover | blue-ink `#2459C4` | surface-2 fill | navy, 2 px underline |
| Focus-visible | 3 px ring in the surface's focus colour, 2 px gap. It appears at once, never animated | same | same |
| Active (pressed) | blue-press `#1D4AA6`, and the button moves down 1 px | surface-3 fill, moves down 1 px | as hover |
| Disabled | surface-3 fill, ink-disabled text, `not-allowed` cursor | same | ink-disabled, no fill |

- Corners: `--r-control` (6 px shared; see section 6). Border 1.5 px.
- **Motion:** the colour change on hover takes 150 ms and the 1 px press takes 100 ms (section 8). A disabled or locked button does not move.
- Use `<button>` for actions and `<a class="btn">` for going to a page.
- **Locked, not hidden.** A step that needs a pass first keeps its button visible with `aria-disabled="true"` (it stays focusable) and a reason beside it in `.btn-reason`: "Pass both checks to go on."
- Rows of buttons go in `.actions` (wraps on a phone with a 12 px gap). The primary comes first in reading order.
- No icons-only buttons, except the menu caret. Every button has a visible word.

### 4.2 Links

- In text: link colour, 1 px underline 3 px below the text; hover goes navy with a 2 px underline. Always underlined, so they never depend on colour.
- `--link` is blue on white and switches to blue-ink on any tinted surface (`.band-sky`, `.surface-2`, `.surface-3`, `.tint-*`, `.output`, `.hint`, `.notice`, `.error-help`), to white on blue and navy (`.band-blue`, `.band-blue-ink`, `.on-dark`, `.band-navy`, `.footer`), and to navy on yellow.
- Link text says where it goes: "See all six weeks", not "Learn more" or "Click here".
- Links that open a new tab say so in the text: "Permission slip (opens in a new tab)".
- Nav links are not underlined; the current page gets bold text and the yellow current-page underline instead (4.11).
- **Every link goes somewhere.** No `href="#"` placeholders, in mockups too: point at a real mockup page or at a part of the same page (`href="#weeks"`). If something only does a thing on the page, it is a `<button>`.

### 4.3 Form fields

**Anatomy, top to bottom:** label (16 px / 600) → help text (14 px, ink-2, optional) → the box → error message (only when there is one).

```html
<div class="field">
  <label class="field-label" for="nick">Nickname</label>
  <p class="field-help" id="nick-help">The made-up name you picked. Not your real name.</p>
  <input class="input" id="nick" aria-describedby="nick-help nick-err" aria-invalid="true">
  <p class="field-error" id="nick-err">We can't find that nickname. Check the spelling and capital letters.</p>
</div>
```

| State | Look |
|---|---|
| Default | White, 1.5 px line-strong border, 48 px tall, 16 px text (stops phones zooming) |
| Hover | Border ink-2 |
| Focus | Border blue plus the 3 px focus ring (shown for mouse focus too) |
| Invalid | 2 px red border, `aria-invalid="true"`, message under it in red 16 px / 600 with an alert shape |
| Disabled | surface-3 fill, line border, ink-disabled text |

- **Label above, always visible.** Placeholders only show a format ("maple-rocket-lamp"), never replace the label.
- **Mark the optional ones**, "(optional)" in ink-2, instead of starring required ones.
- **Errors in plain words that say what to do**, under the field, linked with `aria-describedby`. Shown when the person leaves the field or presses the button, and cleared as soon as it is fixed. A form with three or more fields also lists its errors at the top in `.form-errors` and moves focus there.
- **Show password.** `.input-with-button`: a quiet "Show" button inside the right edge of the box, `aria-pressed="false"`, `aria-controls` the input. Pressing it switches the input to text and the label to "Hide".
- Checkboxes and radios are native, 20 px, blue when on (`accent-color`), with the whole row (`.choice`) at least 44 px tall.
- **Privacy rule.** No field ever asks a student for a real name, email, school, age or photo. Student accounts use a nickname, a password and the class code. Parent forms are separate pages, for adults only.

### 4.4 Tables

**Anatomy:** caption (bold, left) → header row (14 px / 600, ink-2 on surface-2, sentence case) → rows (16 px, 1 px line under each) → numbers in Mona Sans with tabular figures, right-aligned (`.num`).

- Cell padding: `--cell-py` x `--cell-px` (12 x 16 shared; denser in Direction A).
- Row hover: surface-2, only when the row has a link. The link is in the first cell and names the item ("Nova7", "Caesar cipher machine").
- Status columns use status labels (4.5), never bare colour.
- **Phone:** add `.table-stack` and a `data-label` on each cell. Under 600 px each row becomes a block: the first cell is the row's title, the rest are "label ... value" lines. Nothing scrolls sideways.
- **Leader grid** (students x weeks): use `.status-dot` shapes in the cells, each with hidden text ("Week 3: Turned in"), and print the key above the grid with the full status labels.
- Use a table when people compare across rows (weeks, students, checks, sign-ups). Use a list of rows when each item is read on its own.

### 4.5 Status labels

**A plain word with a small mark, in one colour.** Mona Sans, sentence case, 14 px / 600. No fill, no border, no pill, no capitals, no letter spacing (Banned patterns, 7). Never colour alone, never a mark without the word (except `.status-dot` in a grid with a printed key).

```html
<span class="status status--in-progress">In progress</span>
```

The mark is a small SVG drawn in the word's own colour, so it has the same contrast as the word. `system.css` adds it automatically from the status class (the SVGs are the `--shape-*` tokens). A page that prefers the SVG in its markup puts it first inside the label, and the automatic one steps aside:

```html
<span class="status status--done"><svg class="status-mark" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M1.75 6.5 4.6 9.25 10.25 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Done</span>
```

| Status | Class | Word on screen | Mark | Colour (on white, ratio) | Where it appears |
|---|---|---|---|---|---|
| Not started | `status--not-started` | Not started | Empty circle | ink-2 (6.89) | Tasks, weeks, leader grid |
| In progress | `status--in-progress` | In progress | Half-filled circle | blue-ink (6.36) | Tasks, weeks |
| Waiting | `status--waiting` | Waiting, or "Waiting for a grade" | Dashed circle | ink-2 (6.89) | A check before the first run; turned-in work, student view |
| Turned in | `status--turned-in` | Turned in | Filled circle | navy (14.52) | Project, receipt row, leader grid |
| Graded | `status--graded` | Graded 3 of 4 | Check | green (6.14) | Project, dashboard, leader grid |
| Done | `status--done` | Done | Check | green (6.14) | Lesson, code lab, drill, quiz |
| Passing | `status--passed` | Passed | Check | green (6.14) | Checks list only |
| Not passing | `status--not-yet` | Not yet | Cross | red (6.57) | Checks list only |
| Sent back | `status--sent-back` | Sent back | Return arrow | red (6.57) | Project returned by a leader to fix and turn in again |
| Needs a look | `status--needs-look` | Needs a look | Triangle with "!" | red (6.57) | Leader views only: turned-in work waiting for a grade, or a student who asked for help |

- Size: 14 px / 600 word, 14 px mark, 8 px gap, sitting on the text line. It reads as part of the row, not as a badge on top of it.
- Every colour also passes on the tints it can sit on: sky, surface-2, and red-50 for "Not yet" on the failing check row (section 3.3).
- **On a coloured band the word and its mark take the band's text colour:** white on blue and navy, navy on yellow. No status colour is readable enough there, so the shape and the word carry the meaning. On the blue band the label also grows to 16 px.
- **Who sees which word.** The same project reads "Turned in · Waiting for a grade" to the student and "Needs a look" to the leader. After grading, both see "Graded 3 of 4". After a send-back, both see "Sent back".
- **Kind words for checks.** A check that did not pass says "Not yet", not "Failed". It is still red with a cross, so it is unmistakable.
- "Passed" and "Not yet" only appear on checks. "Sent back" and "Needs a look" only appear on projects. So two different red statuses never share a list, and each has its own shape.

**"You are here"** is not a status. It is the system's one yellow mark, for the current week and the current challenge:

```html
<span class="here">You are here</span>
```

- A 12 px yellow dot with a navy ring, then the words in bold navy (14 px / 700). Yellow on white is 1.44:1, so the navy ring (14.52:1) and the bold words do the work, and the yellow is the accent. On navy the ring is yellow too.
- Where the words are already there in bold ("Week 3: Secret Codes" in a row title), use the dot alone and say it for screen readers: `<span class="here-dot" aria-hidden="true"></span>` plus `<span class="sr-only">(you are here)</span>`.
- In a table, the current row also gets `class="is-here"`: a pale blue tint across the whole row and a bold first cell.
- One "you are here" per list. Never a stripe on the row's edge, never a pill.

### 4.6 Progress

A thin bar plus **a count in words**. The words carry the meaning; the bar is `aria-hidden="true"`.

```html
<div class="progress">
  <p class="progress-words"><strong>2 of 5</strong> tasks done</p>
  <div class="progress-track" aria-hidden="true"><span class="progress-fill" style="--value: 40%"></span></div>
</div>
```

- Track: surface-3, 6 px tall (`--progress-h`), fully rounded. Fill: blue. The surface changes both: a white track on pale blue; a white fill on a navy track on the blue band and on navy.
- **Steps variant** (`.progress-steps`): one segment per item, 4 px gaps. Done segments are blue, **the current one is yellow with a navy outline** (the "you are here" mark), later ones are the track colour. For "Week 3 of 6" and "Challenge 3 of 3".
- **Motion:** a bar fills from the left to its value once, when the page loads, in 300 ms. It grows with `transform: scaleX`; its width never animates (section 8).
- Counts are real: "2 of 5 tasks done", "Week 3 of 6", "1 of 2 checks passed". Never a percentage on its own, never "0 of 12" walls on a first visit (show only what applies now).
- Counts are Mona Sans in sentence case, never mono, never capitals. They sit in the sentence or beside the bar, not as a label line above a heading.

### 4.7 Code editor

The most-used component. Dark, 16 px JetBrains Mono, line numbers, lines that wrap, and everything the student needs in one frame.

**Anatomy, top to bottom, inside `.codebox`:**

1. **Toolbar** (`.editor-bar`, code-bar background): file name in mono on the left (`shift.py`; the only mono in the toolbar), then
   - **Run** with the key hint "Ctrl+Enter" (Mona Sans, in a `<kbd>`): secondary. Runs the code. Nothing is recorded.
   - **Reset code**: quiet. Asks first, inline: "Reset to the starter code? Your changes in this challenge will be erased." with "Reset code" and "Keep my code".
   - **Check my code**: primary. Runs the checks; this is the one that counts.
   - While running, Run becomes "Stop" (secondary) and the output head says "Running…" in words. No spinner.
2. **Code** (code-bg background): line numbers in a 52 px gutter (code-muted, right-aligned), code in code-ink, 16 px on 26 px lines, tab size 4.
   - **Lines wrap.** No line is ever cut off and there is no sideways scroll inside the editor. A wrapped line keeps its number on its first row; its next rows hang 2 characters past the line's own indent.
   - The line the cursor is on: code-current background.
   - The line Python stopped on: code-error-line background across the whole row (number included), its number bold in code-error (6.10:1), and hidden text "(Python stopped on this line)". No bar beside it. The tint fades in when the error appears (section 8); the code itself never moves.
3. **Output**, directly under the code, in the same frame (`.output`). Head: "Output" (14 px / 600). Body is one of:
   - **Empty, before the first run** (real text in the page, not a CSS `::before`): "Nothing printed yet. Press Run (or Ctrl+Enter) to see what your code prints."
   - **Program output** in mono 16 px, wrapping. What the student typed into `input()` is bold in blue-ink.
   - **Waiting for input:** the prompt stays in the output ("A capital letter:"); under it a field labelled "Your answer" (the label in Mona Sans; what is typed is in mono, because it becomes part of the program output) with a secondary "Enter" button (`.output-ask`). The field gets focus; pressing Enter sends the answer.
   - **Ran but printed nothing** (the site's wording): "(Your code ran, but it didn't print anything. Use print() to show something.)"
   - **Run with an empty editor** (the site's wording): "Type some code first, then press Run."
4. **Error help** (`.error-help`), at the bottom of the output whenever Python stops with an error. Always a light red-50 block with rounded corners and no edge stripe. Three lines:
   - "Something to fix." (bold, with a small red alert mark before it; the site's heading)
   - The plain-words line from `PyRun.explain()` in `js/pyrun.js`, word for word, in Mona Sans.
   - "What Python said" (Mona Sans, 14 px, ink-2), then the real error in mono, exactly as the site shows it: `Type: message on line N`.

Under the frame, the site's editor tip in 14 px ink-2: "Tab types 4 spaces. Ctrl + Enter runs your code. Press Esc, then Tab, to leave the editor."

**The reference error state (Week 3, Code lab, challenge 3 "Shift one letter").** This is real: the starter code is from `js/content.js`, the mistake is the one the leader tip for this challenge warns about ("If it crashes, they forgot % 26"), and the messages were produced by running the code through the site's own Skulpt build (`py/skulpt.min.js`) with the same error reader as `py/runner.js` and the same wording as `PyRun.explain()`.

```python
alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
letter = input("A capital letter: ")
key = 3
# Find the letter's spot, add the key, wrap with % 26, and print the new letter.
spot = alphabet.find(letter)
print(alphabet[spot + key])
```

| Moment | What the screen shows |
|---|---|
| Run, type `Y` | Output: `A capital letter: Y` (the Y bold, blue-ink). Line 6 highlighted. |
| Error help, line 1 | **Something to fix.** |
| Error help, line 2 | You asked for an item that isn't there on line 6. Counting starts at 0, so the last item is at len(...) - 1. |
| Error help, line 3 | What Python said: `IndexError: string index out of range on line 6` |
| Check my code | "1 of 2 passed". "Y wraps around to B" first, open, "Not yet". "A becomes D" second, "Passed" (with `A` the program prints `D`). |

Other real errors from the same week, for other mockups: leaving the colon off `for letter in word` in "Spell it out" gives `SyntaxError: bad input on line 3` with "Python couldn't read your code on line 3. Check that line and the one above it for a missing colon :, a missing quote " or a missing bracket )."; writing `if letter == S:` in "Count the letter" gives `NameError: name 'S' is not defined on line 5` with "Python doesn't know "S" on line 5. Check the spelling and capital letters. If it's a word to print, it needs quotes. If it's a variable, make it before you use it."

**States of the frame.**

| State | What changes |
|---|---|
| Default | As above. Toolbar buttons follow 4.1 (on-dark variants for secondary and quiet). |
| Hover | Buttons only. The code area does not change. |
| Focus-visible | The code area gets a 3 px focus-on-dark ring drawn inside its edge; toolbar buttons get the same ring outside. |
| Running | Run becomes Stop; "Running…" in the output head. |
| Read-only (grading, lesson examples) | No toolbar buttons except Run where it helps; no caret. Use the static `<ol class="code">` view. |
| On the public home page | The same frame, read-only, showing the real Week 3 program `cipher.py`. Once, when the page loads, it "runs": the message is typed into the output and the secret line appears. A quiet "Run it again" button in the toolbar replays it (section 8.4). |
| Disabled | Not used. An editor is either editable or read-only. |

**Build notes.**

- Mockups and read-only views use `<ol class="code">` with one `<li><code>…</code></li>` per line. Lines with leading spaces that may wrap get `style="--indent: 4"` (the number of spaces) so the wrap hangs correctly.
- The live editor keeps the site's `<textarea>` (it already handles Tab, Shift+Tab, Enter indent, Backspace by 4 and Ctrl+Enter). Change `wrap="off"` to wrapping (`white-space: pre-wrap`), and build the gutter from a hidden mirror (one block per logical line, same width and font) so each number sits on the first row of its line. Styles: `.editor-body`, `.editor-gutter`, `.editor-input`.
- No syntax colouring: a textarea cannot colour text, and one colour keeps 15:1 contrast everywhere.
- Output is `role="log" aria-live="polite"`; error help is `role="status"`.

### 4.8 Checks list

Listed under the instructions from the start, so the student knows what "done" means before running anything.

**Anatomy:** head ("Checks" + a count in Mona Sans, `.checks-count`) → one row per check: status label, then the check's own words from `js/content.js`.

| Moment | Head count | Rows |
|---|---|---|
| Before the first check | "2 checks, not run yet" | Each row "Waiting" (dashed circle) |
| After "Check my code", some not passing | "1 of 2 passed" | **Checks that did not pass come first**, on a red-50 row tint (no edge stripe), "Not yet", opened |
| All passing | "2 of 2 passed" | All "Passed"; the yellow Correct block above (4.14): "Correct." and "All 2 checks passed.", with one button that names the next step ("Start the drill") |

- **An opened check shows exactly what happened**, in three lines (`.check-detail`, a `<dl>`): **We typed** `Y` · **Expected** `B` · **Your program printed** `A capital letter:` then, in plain words, "Then it stopped: IndexError on line 6." The labels and plain words are Mona Sans; only the program's own input and output values are mono.
- Each failing check is a native `<details open>`, so it opens and closes with Enter or Space. Passing checks are plain rows.
- The count is announced (`role="status"`) when checks finish.
- The site's current check result has no "expected" value: `js/pyrun.js` `check()` returns only `{ say, ok }`. See the owner decisions at the end.

### 4.9 Hints

Revealed one at a time. The button always says which hint comes next.

**Anatomy:** heading "Hints" → revealed hints (`.hint`: starts with "Hint 1 of 2." in bold Mona Sans, run into the same paragraph as the hint) → the next button → after the last one, a line saying what else to do.

| State | Shows |
|---|---|
| None shown | Secondary small button "Show hint 1 of 2" |
| One shown | Hint 1 block (pale blue tint, rounded corners, no edge stripe), then "Show hint 2 of 2" |
| All shown | Both boxes, then "That's every hint. Still stuck? Ask Sparky, or raise your hand and a leader will come over." |

- A new hint receives focus (`tabindex="-1"`) so a screen reader reads it.
- **Motion:** a hint that has just been shown fades in and rises 4 px (`.fade-up`). Its height does not animate: the space opens at once and the words arrive in it.
- Order: first a nudge toward the idea, last the most specific. For challenge 3 of Week 3, from `js/content.js`:
  - Hint 1 of 2 (from the Week 3 lesson card "Shifting with an alphabet"): "% 26 wraps around the end, so Z plus 1 goes back to A."
  - Hint 2 of 2 (the challenge's own hint): "spot = alphabet.find(letter), then print(alphabet[(spot + key) % 26])"
- "Show answer" exists only when a leader turns it on for the class. It is quiet and comes after the last hint.

### 4.10 Sparky (the AI helper)

A small yellow button and a side panel. Sparky gives hints and asks questions back. It never writes the answer.

**Sparky's head, and only his head.** The one Sparky drawing in the redesign is his head, 20 to 24 px, simplified from the site's own drawing (`sparky()` in `js/ui.js`) in flat brand colours. It appears in exactly two places: inside the Ask Sparky button and in the panel's header. Never bigger, never anywhere else, never waving. Copy this markup:

```html
<svg class="sparky-face" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5.5V3" stroke="#13294B" stroke-width="1.5" stroke-linecap="round"/><circle cx="12" cy="2.5" r="1.5" fill="#FFD23F" stroke="#13294B"/><rect x="1" y="10" width="3" height="6" rx="1" fill="#FFD23F" stroke="#13294B"/><rect x="20" y="10" width="3" height="6" rx="1" fill="#FFD23F" stroke="#13294B"/><rect x="3.25" y="5.25" width="17.5" height="15.5" rx="4.5" fill="#2F6FEB" stroke="#13294B" stroke-width="1.5"/><rect x="6" y="8" width="12" height="8.5" rx="3" fill="#13294B"/><circle cx="9.5" cy="11.75" r="1.5" fill="#FFD23F"/><circle cx="14.5" cy="11.75" r="1.5" fill="#FFD23F"/><path d="M10.5 14.4q1.5 1 3 0" fill="none" stroke="#FFD23F" stroke-linecap="round"/></svg>
```

It is 22 px in the button and 24 px in the panel header (`.sparky-face`). It is decoration beside a word, so it is always `aria-hidden`.

**Button.** `.btn .btn-sm .sparky-btn`: the head, then the words "Ask Sparky". Yellow fill, navy words (10.05:1) and a navy edge, so it is a clear button on white, on pale blue and on navy. Hover turns it white. It sits in the app top bar's actions on lesson and code-lab pages, and under the hints in the code lab. **It does not float over content and it is not on public pages** (parents have the "For parents" page and the leaders' names instead).

```html
<button type="button" class="btn btn-sm sparky-btn" aria-controls="sparky" aria-expanded="false">…the head…Ask Sparky</button>
```

**Panel anatomy** (`.sparky-panel`, 360 px):

1. Head: the 24 px head, then "Sparky" (20 px / 700), under it "Gives hints, not answers." and a quiet "Close" button.
2. Privacy line, from the site, on surface-2: "Never type your real name, address, phone number, school or passwords here."
3. Messages (`.sparky-log`, `role="log"`): each with "You" or "Sparky" (Mona Sans, 14 px / 600, ink-2, sentence case) before plain text. Sparky's messages sit on a plain pale blue tint, full width; yours sit on white. No edge stripes, no bubble tails, no avatars beside messages.
4. Quick questions as small outlined buttons (`.chip`, square-ish corners, not pills), from `js/content.js` (for example "My code has an error", "Help with this week"). Hidden after the first message.
5. Form: label "Your question", a field, a primary "Send".

| Width | Behaviour |
|---|---|
| Phone (under 600) | **A bottom sheet:** it rises from the bottom edge and covers at most 85% of the screen's height, so the student still sees where they are. Rounded top corners, a thin line along the top, no shadow. Close returns to the page where it was opened. |
| 600 to 1199 | Floats on the right under the top bar, with the system's one soft shadow (`--shadow-float`) and a hairline on its left. |
| 1200 and up (code lab) | May dock as a third column (`.sparky-panel--docked`), no shadow, nothing covered. |

- **Motion:** when a person opens it, it arrives from 16 px to the right while fading in, in 200 ms (on a phone, from 16 px below). It leaves the same way in 150 ms. It is fixed over the page, so nothing behind it moves. A docked panel, and a panel that is already open when the page loads, do not move (section 8).
- Opening moves focus to the question field. Esc or Close closes it **at once** and returns focus to the button, without waiting for the 150 ms exit. It is a non-modal dialog (`role="dialog" aria-modal="false"`) labelled by its heading.
- The site's personal-info filter stays: if a message looks like a real name, address, phone or email, Sparky refuses with the site's message.

### 4.11 Navigation

**Every top bar is one row** (56 px phone, 64 px desktop). The current page has `aria-current="page"`, bold text and a 3 px yellow underline under its words (in the phone menu too: an underline, never a bar on the row's left edge). On a white bar the yellow is only 1.44:1, so the bold text is the cue that must be there; the underline is the accent. Hover underlines.

**Public site** (`.topbar`, white, hairline under it):

| Desktop (900 and up) | Phone |
|---|---|
| Logo · What we teach · Food drive · For parents · *Student log in* (quiet) · **Sign up (free)** (primary, small) | Logo · **Sign up (free)** (small) · "Menu" (secondary, a `<details>`; opens a full-width list of the same links plus Student log in) |

- "Log in" is always the quieter choice and never the first button in a hero.
- No "Questions" link to the same page twice; no link that changes its name when someone is logged in.

**Student app** (same bar; chrome colour is a direction choice):

| Desktop | Phone |
|---|---|
| Logo · Home · The 6 weeks · Playground · *Ask Sparky* (on lesson and code-lab pages) · Nova7 (the nickname, Mona Sans 14 px / 500) · **Log out** (secondary, visible) | Logo · Ask Sparky (where it applies) · Menu (links, the nickname and Log out) |

- **Log out is always visible on desktop and the last item in the phone menu.** On a shared Chromebook it must be found in two seconds.
- Under the bar, a breadcrumb names the place: "Week 3: Secret Codes / Code lab / Challenge 3 of 3" (`.crumbs`, Mona Sans 14 px, sentence case, the current part in navy 600). The breadcrumb is the only line above the page title; it is navigation, not a kicker.

**Leader tools** (same bar, same component; one navigation only):

| Desktop | Phone |
|---|---|
| Logo · the word "Leader" (`.role-tag`: plain 14 px / 600 text, no box) · Today · Class · Grade (2) · Sign-ups · *Teach mode* (secondary) · name · **Log out** | Logo · Leader · Menu |

- The leader links use the same words everywhere. There are no second rows of tabs that rename the same places.
- Counts in links are real counts ("Grade (2)" means two projects are waiting), or no count at all.

**Tabs** (`.tabs` / `.tab`): a view switch inside a page, for example "Lesson | Code" on a phone. `role="tablist"`, arrow keys move between tabs, the selected tab is bold navy with a 3 px yellow underline under its words; others are ink-2. 48 px tall. The two views sit in a `.tab-stack` and cross-fade in 150 ms; the page takes the new view's height at once, so nothing below jumps (section 8).

**App screens have no site footer** (teach mode's projector view included).

### 4.12 Logo

Reuse the site's markup from `js/ui.js` exactly, inside a link to the home page:

```html
<a class="logo" href="index.html"><span class="logo-word" aria-hidden="true">spark <svg class="logo-w" viewBox="39 37 101 104" focusable="false"><polygon points="44,51 58,107 93,39 103,108 138,55 107,140 85,140 79,109 64,140 41,140" fill="#FF6B57"/></svg>r<span class="logo-i">ı<span class="logo-dot"></span></span>st</span><span class="sr-only">SparkWrist Workshops</span></a>
```

- Letters in blue (as the site draws them) on white, white on navy. The coral W and the coral i-dot never change colour. This is the only coral in the system.
- **The logo sits on white or on navy. Never on the blue band or on yellow:** the coral W is 1.63:1 on blue and 1.94:1 on yellow. The top bar is white (or navy in Direction A's app), so the logo is never inside the blue hero.
- Mona Sans 800 at 112.5% width replaces Baloo 2; `.logo-dot` and `.logo-w` are re-tuned for Mona Sans in `system.css`.
- 26 px type on desktop, 22 px on a phone. The square favicon (`assets/favicon.svg`: navy square, coral W) is the browser icon only.
- Never stretch it, recolour the W, put it in a circle, or set it next to a mascot.

### 4.13 Footer (public pages only)

A navy band (`.footer`): white text (14.52:1), white underlined links, the light focus ring, the logo with white letters. Three columns from 900 px, one on a phone. Column headings are plain 16 px / 700 white headings in sentence case, not small grey labels:

1. **Who.** "SparkWrist Workshops is an FBLA Event Planning project at Bridgeland High School." Then "Run by Gagan Aduri, Krishay Kondapalli and Woody Liu. Supervised by Mr. Thomas Mosley (FBLA adviser) and Mr. Rayvan Watson (computer science teacher)."
2. **When and where.** "Every Monday and Tuesday, 3:10 to 4:05 PM" / "Room 2008, Bridgeland High School".
3. **Pages.** The same links as the top bar, plus Student log in.

Bottom line, 14 px on-dark-2 (9.79:1 on navy): "Free for 6th to 8th graders. Bring 3 canned goods to get a wristband. Every can goes to MESA Outreach." Links in the footer are white. On a touch screen each footer link is 44 px tall.

### 4.14 Boxes and notices

- `.box`: 1 px line border all the way round, `--r-panel` corners, white, 16 px padding (24 px from 600). For the resume card on the student home or a short note that must stay together. `.box-strong` (2 px navy, all the way round) for the one box on a page that must be read.
- **"You are here"** is the yellow `.here` mark with bold words (4.5), and for a table row the pale blue `.is-here` tint. Never a coloured stripe on one edge.
- `.notice`: a one-line banner on a plain tint with a small mark before the words. `.notice-pass` (green mark on green-50), `.notice-error` (red mark on red-50), `.notice-info` (blue mark on pale blue). No edge stripe. An action link sits on the right (`.notice-action`): "Turned in." · "See my project".
- No floating cards, no shadows, no rows of identical cards with icons, no boxed "ticket" for the food drive, no numbered step boxes with arrows between them.

**Bands.** A band is a full-width page section with a flat background. `.band-blue` is the brand band: flat `#2F6FEB`, no gradient, no pattern, no picture behind it. Use it where a page needs presence: the public hero, and at most one more block on a page (for example "pick up where you stopped" on the student home). `.band-sky` is the quiet band between white sections. `.band-navy` is the footer and Direction A's dark chrome. Text, links, buttons and the focus ring change with the band (the table in section 3.1). A page is never blue from top to bottom: white is the work surface.

**The highlight** (`.hl`): one flat yellow block behind one key phrase, with the words on it in navy.

```html
<h1>Learn to code. <span class="hl">Stay safe online.</span></h1>
```

- One per page, and it holds a whole phrase, never a single word. In the headline it is the second sentence; it could instead be "3 canned goods" in the food drive sentence. Not both.
- It is a flat block with 4 px corners: not a marker scribble, not a gradient, not a pill.

**The Correct block** (`.correct`): the one moment a screen turns yellow. It appears above the checks when every check has passed.

```html
<section class="correct" role="status" aria-labelledby="correct-h">
  <svg class="correct-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <div class="correct-text"><h2 id="correct-h">Correct.</h2><p>All 2 checks passed.</p></div>
  <a class="btn btn-primary correct-action" href="drill.html">Start the drill</a>
</section>
```

- Flat yellow, navy words (10.05:1), a navy check drawn straight on the yellow (no circle behind it), and one navy button with white words that names the next step.
- "Correct." is real text and the block is `role="status"`, so the moment never depends on colour or on motion.
- **Motion:** the block fades up, the check grows in from 0.8, and the checks below turn to "Passed" one after another (section 8.4).

---

## 5. Voice and accessibility

### 5.1 Voice

- **Plain words**, short sentences, sentence case everywhere (headings, buttons, labels, statuses and counts too). Never all capitals. Write for a 12-year-old and a busy parent at the same time.
- **Facts, not adjectives.** "Every Monday and Tuesday, 3:10 to 4:05 PM, Room 2008" beats "fun and flexible". Facts go in sentences where they belong, not in a strip of big numbers.
- **Numbers as digits**: 3 canned goods, 6 weeks, Week 3, 2 of 5. Times as "3:10 PM"; a session as "3:10 to 4:05 PM". Days spelled out: "Every Monday and Tuesday".
- **The food drive** is always "canned goods", never just "food" or "bring food": "Bring 3 canned goods to get a wristband. Every can goes to MESA Outreach."
- **Buttons and links start with a verb** that says what happens: Sign up (free), Log in, Log out, Run, Run it again, Reset code, Check my code, Show hint 2 of 2, Ask Sparky, Send, Turn in, Turn in again, Save grade, Send back to fix, Copy class code, Continue Week 3, Start the drill. A button that moves on names where it goes: "Start the drill", never a bare "Next" or "Continue". In a step bar, where the steps are listed right there, "Next: Drill" is fine.
- **Never:** Submit, OK, Click here, Learn more (alone), Oops, Whoa, and the site's old cheer lines ("Errors are normal!", "You've got this!", "Nothing gets past you.").
- **Banned words:** unlock, journey, empower, level up, revolutionize. Also never "school-sponsored".
- **Errors:** say what happened, where, and what to try, in one or two sentences. Never blame: the sentence is about the line or the thing, not about the person. "We can't find that nickname. Check the spelling and capital letters." not "Invalid username" and not "You typed it wrong". The real Python error is always shown too, word for word, because learning to read it is part of the lesson.
- **Wrong answers:** say what to try next, then let them try again. A check that did not pass says "Not yet".
- **Hints guide, never answer.** Sparky's replies ask a question back or point at a line; they never contain the finished code.
- **Who runs it, early.** On public pages, name the adults (Mr. Thomas Mosley and Mr. Rayvan Watson) and the three leaders before saying "students teach".
- **Placeholders** in content (`[new wristband phrase]`) are never shown on a page. Leave the sentence out until it is decided.

### 5.2 Focus ring

```css
:focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; }
```

- `--focus` follows the surface, and each surface sets it by itself:

  | Surface | Ring | Ratio against the surface |
  |---|---|---|
  | White, surface-2, pale blue | blue `#2F6FEB` | 4.57 / 4.22 / 4.06 |
  | The blue band, the deeper blue band (`.band-blue`, `.band-blue-ink`) | white | 4.57 / 6.36 |
  | Yellow (`.correct`, `.on-yellow`) | navy | 10.05 |
  | Navy and the editor (`.on-dark`, `.band-navy`, `.footer`, `.editor-bar`, `.code`, `.editor-input`) | focus-on-dark `#9DBBFF` | 7.59 / 8.71 |

- The yellow button (`.btn-on-blue`) always has a white ring: 4.57:1 against the blue band and 14.52:1 against navy, with the 2 px gap between ring and button. The Ask Sparky button takes the ring of the surface it is on.
- **The ring appears at once.** It is never faded, grown or delayed (section 8).
- Text boxes show the ring on any focus, mouse included. Everything else shows it for keyboard focus.
- The ring follows the element's corners. The editor's typing area draws it inside its edge (`outline-offset: -3px`) so the frame never clips it; tabs draw it inside too.
- Never remove an outline without this replacement. Never use colour change alone as focus.

### 5.3 Keyboard

- **Every page starts with a skip link**, "Skip to main content", visible when focused.
- **Tab order follows reading order.** In the code lab: breadcrumb → instructions → checks → editor toolbar (Run, Reset code, Check my code) → code → output → hints → Ask Sparky → Next.
- The editor keeps the site's keys: Tab types 4 spaces, Shift+Tab removes them, Ctrl+Enter (Cmd+Enter on a Mac) runs, **Esc then Tab leaves the editor**. The tip under the editor says so.
- Esc closes the Sparky panel and the phone menu, and focus goes back to the button that opened it. Esc works at any moment, also while the panel is still arriving; nothing waits for an animation.
- Nothing that moves ever blocks a key or a click. The "Run it again" button on the home page is a real button in the tab order.
- Menus and expanding rows use native `<details>` / `<summary>`. Tabs use arrow keys.
- Nothing needs a mouse, a hover or a drag.

### 5.4 Screen readers

- One `h1` per page that names the place ("Code lab: letters and loops"). Headings in order.
- Status labels are real text. `.status-dot` cells have hidden text.
- Live regions: program output `role="log"`, check results and error help `role="status"`. Toasts are not used for anything that matters.
- Decorative bars and shapes are `aria-hidden="true"`. The logo has hidden text "SparkWrist Workshops".
- Empty states are real text in the page.

### 5.5 Motion

Section 8 has the motion rules. For accessibility, three things matter here:

- With `prefers-reduced-motion: reduce` nothing animates and nothing transitions. Every element is in its final state at once.
- Nothing is ever said by motion alone. "Correct." and "Passed" are words; "Running…" is text, not a spinner; the hero's output is in the page as text before anything moves.
- Nothing loops, bobs, waves, scrolls by itself or plays on scroll.

### 5.6 Also checked

- Text contrast 4.5:1 or better everywhere (section 3). Control edges and focus rings 3:1 or better.
- Works at 200% zoom and at 320 px wide without sideways scrolling; long words and web addresses wrap.
- `lang="en"` on every page. Page titles say where you are: "Code lab · Week 3 · SparkWrist".

---

## 6. Direction deltas

Everything above is shared. The two directions differ only in these tokens and patterns. Each row names the `system.css` hook (if it is a token) and both values. After the owner picks, the winning column becomes the default in `system.css` and the other is deleted.

| # | What differs | Hook | A "Workbench" | B "Notebook" |
|---|---|---|---|---|
| 1 | App top bar colour | `--chrome-*`; adding `.on-dark` to `.topbar` sets all of them to navy | Navy bar, white text, yellow current-page underline (public bar stays white) | White bar with a hairline, navy text, yellow current-page underline (same as public) |
| 2 | Corners | `--r-control` / `--r-panel` | 4 / 4 px | 6 / 8 px |
| 3 | Density | `--cell-py`, `--cell-px`, `--stack` | 8 / 12 / 16 px: 40 px rows, more on screen | 12 / 16 / 24 px: 48 px rows |
| 4 | Content width | `--w-app`, `--w-read` | Fluid up to 1440 for app pages (`--w-app: 90rem`); reading 640 (`40rem`) | 1120 centred (`--w-app: 70rem`); reading 720 (`45rem`) |
| 5 | Heading width and headline weight | `--stretch-heading`, `--fw-display` | 100%; the public h1 at 800 or 900 | 110%; the public h1 at 800 or 900 |
| 6 | Status labels | none: shared, not a direction choice | Plain word + small mark, Mona Sans, sentence case (4.5) | The same |
| 7 | Output panel | `--out-*`; the class `.output--dark` sets all of them (focus and links included) | Dark console: the editor frame continues (code-ink on code-bg) | Light panel (navy on surface-2) under the dark editor |
| 8 | Lists vs blocks | pattern | Tables and hairline rows: syllabus rows with "5 tasks" on the right in Mona Sans, a sidebar checklist with a done/total count | Fewer, larger blocks: the challenge's instructions as one numbered list inside a single bordered box, "You should see" on a surface-2 tint; on public pages the details are short paragraphs under plain headings, not a label-and-value sheet |
| 9 | Code lab, desktop | pattern | Instructions column beside the editor, output directly under the editor; Run lighter than Check my code | Editor and output side by side at equal height, a step bar ("Challenge 3 of 3" in Mona Sans, previous / named next) under both |
| 10 | Code lab, phone | pattern | "Lesson \| Code" tabs; the current step docked above the editor; "Check my code" pinned to the bottom of the screen | One column: instructions box, editor, output, checks; the step bar at the bottom |
| 11 | Lesson and week navigation | pattern | Fixed bottom bar: Previous · "Step 3 of 11" · Next | A named Next link at the end of each step ("Next: for loops walk through text") |
| 12 | Public first screen | pattern | Both open on the flat blue band (`.band-blue`) with "Learn to code. Stay safe online." in white, its one line, then the yellow Sign up (free) button with the food drive sentence under it, and the real editor running the Week 3 cipher (section 8.4). A: when and where is the first fact, said in one sentence right under the line ("Every Monday and Tuesday, 3:10 to 4:05 PM, Room 2008, Bridgeland High School"). No number strip. From 900 px A's hero h1 grows past `--fs-display` to 64 px (a layout class, `.a-hero h1`), beside the editor | Both open the same way. B: who runs it and who supervises it is the first fact, one plain sentence under the button (no box), then the six weeks as a plain list |
| 13 | Footer | none: shared since version 1.2 | Navy band (`.footer`) | The same |
| 14 | Where the one highlight goes | pattern (`.hl`, one per page) | A direction choice: "Stay safe online." in the headline, or another single phrase | The same choice, made separately |

**Neither direction** uses mono for anything but code, capitals or letter spacing on small text, a line above a heading, a strip of big numbers, a ticket card, a stripe on the edge of a box, or a pill badge on static text. Neither adds a colour, uses coral outside the logo, uses yellow for a sixth job (section 3.2), or adds a duration, a curve or a moving thing that section 8 does not list. The old hooks `--status-font`, `--status-case`, `--status-tracking` and `--r-status` are gone from `system.css`; setting them in a `direction.css` does nothing. So are `--dur`, `--ease`, `--coral-ink`, `--coral-50` and `.tint-coral`.

Structure is borrowed, never the look: no reference site's logo, name, colours, fonts, icons, illustrations or words.

---

## 7. Decisions the owner should know about

**Owner feedback, 19 Dec: the "Banned patterns" at the top are final.** All-caps labels, mono for anything but code, number strips, the food ticket card, kickers above headings, edge stripes and pill status badges are removed from this file and from `system.css`.

**Owner, 19 Dec: the theme is blue, white and yellow, and the site should move.** Version 1.2 does both. What that changed:

- **Yellow is back, as the accent,** with five jobs and no others (section 3.2). It is never text on white.
- **Coral is only the logo.** The current-page underline, which was coral, is yellow. "Sent back" and "Needs a look", which were a dark coral, are the functional red (`#B42318`, nearly the same shade as before). The pale coral notice is gone.
- **The pale tint is `#EAF2FF`,** the site's own pale blue, in place of `#EEF3FE`.
- **The footer is navy in both directions** (it was a direction choice).
- **Sparky has a face again, a small one:** a 20 to 24 px head in the Ask Sparky button and the panel header, nowhere else.
- **The page moves, a little** (section 8): four durations, two curves, only opacity and position, one signature moment on the home page.

1. **Coral can never be text or a mark outside the logo.** It measures 2.80:1 on white, below even the 3:1 large-text floor, and 1.63:1 on the blue band.
2. **Links use the brand blue on white only** (4.57:1). On any tinted surface they switch to `#2459C4`, because brand blue drops to 3.9-4.2:1 there. The CSS does this automatically.
3. **Sparky leaves the public pages** and stops floating over content. It becomes a small yellow button in the app bar and code lab, opening a side panel.
4. **Times are now confirmed (19 Dec): every Monday and Tuesday, 3:10 to 4:05 PM** (drop-off 3:10, pick-up 4:05, 55 minutes). Calendar dates are still unknown and never shown. The live site (`js/content.js`) still has the old drop-off time, the old vaguer food wording and the misspelled adviser name; the redesign uses 3:10 PM, "canned goods" and "Mosley".
5. **The site's IndexError help line is generic** ("Counting starts at 0, so the last item is at len(...) - 1") and does not mention `% 26`. The mockups show it word for word; the hints carry the `% 26` idea.
6. **Week 3's hints in `js/content.js` are close to full answers** (challenge 3's hint is the whole line). The mockups show them as the last hint, after a nudge taken from the lesson card. Rewriting them is a content change for later.
7. **"We typed / Expected / Your program printed" needs a small code change later:** `PyRun.check()` returns only pass or fail today. Expected values can come from each check's own words ("Y wraps around to B") or from a new `expect` field in `js/content.js`.
8. **The live editor needs a line-number mirror to wrap lines** (the textarea stays; only the gutter changes). Mockups show the finished behaviour.
9. **The footer has no contact address.** The site shows a personal Gmail, which is not in the confirmed facts. The owner should say which address, if any, goes there.
10. **Yellow is an accent, not a status colour.** There is no amber "warning" state. "Needs a look" and "Sent back" are red, like "Not yet", each with its own shape, and they never share a list with it.
11. **White on the brand blue is 4.57:1, just over the line.** So text on the blue band is 16 px semibold or larger, small primary buttons keep 16 px words, and longer or smaller text goes on the deeper blue `#2459C4` (6.36:1). There is no grey text on blue.
12. **The yellow "you are here" underline on a white bar is 1.44:1.** It is allowed only because the current link is also bold. If the owner wants the underline to carry more, Direction A's navy app bar is where it is strongest (10.05:1).
13. **The logo's small dot on the i is coral too,** because that is how the site draws the wordmark. The owner's note says "only the W". Say so if the dot should be blue.
14. **The site's error help says "You asked for an item that isn't there on line 6."** New error copy in the redesign talks about the line, not the person ("Line 6 asks for an item that isn't there"). Changing the site's existing sentences is a content change for later; mockups show them word for word.
15. **"Run it again" is hidden when the device asks for reduced motion,** because with motion off there is nothing to replay: the finished output is already there.

---

## 8. Motion

The owner asked for professional animation. Professional here means short, quiet and useful: something moves only to show what just changed or where to look next. Everything in this section is built into `system.css` (its section 19); a direction uses the classes below and adds no motion of its own.

### 8.1 The rules

1. **Four durations, nothing else:** 100, 150, 200 and 300 ms. If something feels like it wants 250, it gets 200 or 300.
2. **Two curves:** ease-out when something arrives (`cubic-bezier(0.16, 1, 0.3, 1)`: fast start, soft landing), ease-in when it leaves (`cubic-bezier(0.7, 0, 0.84, 0)`). Leaving is faster than arriving: 150 against 200.
3. **Only `transform` and `opacity` move.** Never width, height, margin, padding, top or left: those make the page lay itself out again on every frame. A progress bar fills with `transform: scaleX` from its left edge. (A hover colour change is not movement; it takes 150 ms.)
4. **Small distances:** 4 to 8 px. The Sparky panel travels 16 px. Nothing slides across the screen.
5. **No bounce, no stretch, no overshoot, no spring.** Things arrive and stop.
6. **Everything runs once.** No loops, no pulsing, no idle wiggle, nothing that starts when you scroll to it.
7. **One or two things at a time.** A list arrives 30 ms apart, and the wait stops growing after six items (180 ms), so a long table never drips in.
8. **Nothing waits for an animation.** A click, a key and Esc all work while something is still moving. Focus rings appear at once.
9. **Nothing is said by motion alone.** Every moment that moves also has words: "Correct.", "Passed", "Hint 1 of 2."
10. **The finished state is the real state.** Each element's own style is where it ends up; an animation only says where it starts. So with motion off, everything is simply there.

### 8.2 Tokens

| Token | Value | Used for |
|---|---|---|
| `--motion-100` | 100 ms | The 1 px press on a button; the step between two checks turning to "Passed"; a short wait (`.delay-100`) |
| `--motion-150` | 150 ms | Colour change on hover; anything leaving (the Sparky panel going, an old status fading out); the tab cross-fade |
| `--motion-200` | 200 ms | Anything arriving: fade-up, fade-in, the Sparky panel, the check mark |
| `--motion-300` | 300 ms | Progress bars filling; the "you are here" mark fading off a finished step |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Arriving |
| `--ease-in` | `cubic-bezier(0.7, 0, 0.84, 0)` | Leaving |
| `--stagger` | 30 ms | The step between items of a list that arrives together |
| `--rise` | 6 px (4 px in hints, table rows, check details and Sparky's messages) | How far a fade-up travels |

### 8.3 Classes

| Class | What it does |
|---|---|
| `.fade-up` | Fades in while rising `--rise`, 200 ms |
| `.fade-in` | Fades in, nothing moves, 200 ms |
| `.check-in` | The check mark: grows from 0.8 to 1 while fading in, 200 ms |
| `style="--i: 2"` | On any of the three above: wait two steps of `--stagger` first. Number the items 0, 1, 2… in reading order |
| `.stagger-100` | On a parent: its steps are 100 ms instead of 30 (only for the checks turning to "Passed") |
| `.delay-100`, `.delay-200`, `.delay-300` | Start later by that much |
| `.swap` with `.swap-from` and `.swap-to` | One thing turning into another in the same spot: the old one fades out (150 ms), then the new one fades in (150 ms). With motion off only the new one shows |
| `.was-here` | On a `.progress-steps` segment that is now `.is-done`: the yellow "you are here" mark fades off it (300 ms) |
| `.panel-in`, `.panel-out` | A panel that opens over the page: arrives from 16 px to the side (200 ms), leaves the same way (150 ms). The script adds them |
| `.tab-stack`, `.tab-panel`, `.is-leaving` | Two tab views cross-fading (150 ms) |
| (built in) | Buttons and links: 150 ms colour change on hover, 1 px press. Progress bars fill. A check's details fade up when it opens. The error line's tint fades in |

```html
<span class="swap" style="--i: 1"><span class="swap-from status status--waiting" aria-hidden="true">Waiting</span><span class="swap-to status status--passed">Passed</span></span>
```

### 8.4 What moves, and why

Eight things move. Nothing else does.

| # | Where | What moves | Why | How |
|---|---|---|---|---|
| 1 | Public home, once on load | The hero copy fades up in a short stagger. Then the hero editor "runs" the real Week 3 program: the message is typed into the output letter by letter, then the secret line appears. A quiet "Run it again" button replays it | This is the signature moment, and it is the product, not decoration: a parent and a 12-year-old both see in two seconds what students will make | `.fade-up` with `--i: 0` to `4` on the headline, the line, the when-and-where, the buttons and the food drive sentence. The editor: the markup and script below |
| 2 | Everywhere | Buttons and links change colour on hover in 150 ms; a button moves down 1 px while pressed. Focus rings appear at once | It tells you the thing can be pressed, and that you pressed it | Built in |
| 3 | Every progress bar, once on load | The bar fills from the left to its value in 300 ms | It shows progress as something you made, and draws the eye to the count beside it | Built in (`.progress-fill`) |
| 4 | Student home, once on load | The Continue block fades up, then the table rows, 30 ms apart | It leads the eye from "what to do now" to "everything else", in that order | `.fade-up` on the Continue block (`--i: 0`) and on each `<tr>` (`--i: 1`, `2`, …) |
| 5 | Code lab, error state | The error help fades up; then the failing check opens; then the error line's tint fades in | Three places change at once when a run fails. Arriving one after another, top to bottom, they are read as one story: what happened, which check, which line | `.error-help.fade-up`; `<details class="check is-failing delay-100" open>`; `<li class="is-error delay-200">` |
| 6 | Code lab, correct state | The Correct block fades up and its check mark grows in from 0.8; the checks turn to "Passed" one after another, 100 ms apart; the yellow "you are here" mark moves on to done | This is the reward, and it should feel earned and calm, not like a slot machine. Each check turning in order shows that every one of them counted | `.correct.fade-up`; `.correct-mark.check-in.delay-100`; `.checks-list.stagger-100` with a `.swap` in each row (`--i: 1`, `2`, …); `.was-here.delay-300` on the step that is now done, and a `.swap.delay-300` from `.here` to `status--done` in the challenge list |
| 7 | Hints | A hint that has just been shown fades up 4 px | It shows where the new words are. The space opens at once; no height animates | Add `.fade-up` to the hint when showing it |
| 8 | Sparky panel; phone tabs | The panel arrives from the right (16 px, 200 ms) and leaves in 150 ms. On a phone it is a bottom sheet that rises. The phone's "Lesson \| Code" views cross-fade in 150 ms | The panel shows where it came from, so closing it feels like putting it back. The tabs show that the view changed and the page did not | `.panel-in` / `.panel-out`; `.tab-stack` with `.fade-in` and `.is-leaving` |

**Not moving, on purpose:** page changes; sections further down a page (nothing fades in on scroll); cards on hover; the logo; Sparky's head; the "Running…" text; the phone menu; anything in a leader table.

**The hero editor (item 1).** The finished output is in the page from the start, so the page is right with scripts off, with motion off and in a screenshot. The animated copy is hidden from screen readers and one plain sentence says the same.

```html
<div class="codebox" data-run>
  <div class="editor-bar">
    <span class="editor-file">cipher.py</span>
    <button type="button" class="btn btn-quiet btn-sm" data-run-again>Run it again</button>
  </div>
  <ol class="code" aria-label="Code, 13 lines">…the 13 lines of cipher.py from js/content.js…</ol>
  <div class="output output--dark">
    <p class="output-head"><span>Output</span></p>
<pre class="output-text" aria-hidden="true">Message: <span class="typed">Meet at noon</span>
<span class="run-result">Secret: PHHW DW QRRQ</span></pre>
    <p class="sr-only">The program asks for a message. We typed "Meet at noon". It printed: Secret: PHHW DW QRRQ</p>
  </div>
</div>
```

```html
<script>
(function () {
  var box = document.querySelector("[data-run]");
  if (!box) return;
  var typed = box.querySelector(".typed"), result = box.querySelector(".run-result"), again = box.querySelector("[data-run-again]");
  var text = typed.textContent, timer;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var still = document.documentElement.classList.contains("still");
  if (reduce) again.hidden = true;          // nothing to replay: the output is already there
  function run() {
    if (reduce || still) return;
    var i = 0;
    clearTimeout(timer);
    typed.textContent = "";
    result.classList.remove("fade-in");
    result.classList.add("is-waiting");     // the line keeps its place, so nothing jumps
    box.classList.add("is-running");        // shows the caret after the typed letters
    (function type() {
      typed.textContent = text.slice(0, ++i);
      if (i < text.length) { timer = setTimeout(type, 100); return; }
      timer = setTimeout(function () {
        box.classList.remove("is-running");
        result.classList.remove("is-waiting");
        result.classList.add("fade-in");
      }, 300);
    })();
  }
  again.addEventListener("click", run);
  timer = setTimeout(run, 300);             // after the hero copy has arrived
})();
</script>
```

One letter every 100 ms, a 300 ms pause, then the secret line fades in over 200 ms: about two seconds in all, once.

**The Sparky panel (item 8).** Open it with `.panel-in`; close it by swapping to `.panel-out`, moving focus back straight away, and hiding it 150 ms later.

```html
<script>
(function () {
  var panel = document.getElementById("sparky"), timer, opener;
  function open(btn) {
    clearTimeout(timer); opener = btn;
    panel.classList.remove("panel-out"); panel.classList.add("panel-in"); panel.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    panel.querySelector("input").focus();
  }
  function close() {
    if (panel.hidden) return;
    opener = opener || document.querySelector("[aria-controls='sparky']");   // the panel was already open when the page loaded
    opener.setAttribute("aria-expanded", "false"); opener.focus();     // at once: nothing waits for the exit
    panel.classList.remove("panel-in"); panel.classList.add("panel-out");
    timer = setTimeout(function () { panel.hidden = true; panel.classList.remove("panel-out"); }, 150);
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[aria-controls='sparky']");
    if (btn) { panel.hidden ? open(btn) : close(); }
    else if (e.target.closest("[data-sparky-close]")) close();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();
</script>
```

**Hints (item 7)** and **tabs (item 8)** need one line each: when showing a hint, `hint.hidden = false; hint.classList.add("fade-up"); hint.focus();`. When switching tabs, give the old panel `.is-leaving`, show the new one with `.fade-in`, and after 150 ms hide the old one and take `.is-leaving` off.

### 8.5 Reduced motion

- **All of the motion is written inside `@media (prefers-reduced-motion: no-preference)`.** A person who has asked their device for less motion never receives a transform at all.
- On top of that, under `prefers-reduced-motion: reduce` every animation and transition on the page is switched off, in direction files too. Every element is in its final state at once: the hero's output is complete, bars are full to their value, the checks say "Passed", an opened panel is simply there and a closed one is simply gone.
- "Run it again" is hidden, because there is nothing to replay.
- Nothing is lost: every state that moves also has words (rule 9).

### 8.6 The still switch

For screenshots, any page can be frozen in its final state: add `?still=1` to its address. Every page puts this one line first in its `<head>`, before the fonts and the stylesheets, so nothing flashes:

```html
<script>if(/[?&]still=1(&|$)/.test(location.search))document.documentElement.classList.add("still")</script>
```

`html.still` switches off every animation and transition, exactly as reduced motion does, and the page's scripts check for it before they move anything. A mockup may also be written with `<html lang="en" class="still">`. Take every screenshot with `?still=1`.

### 8.7 Before a screen with motion is done

- Open it with `?still=1`: is everything there, in its final state?
- Turn on reduced motion in the device or browser settings: the same.
- Open it normally: does anything move that is not in the table in 8.4? Does anything move twice, loop, or move on scroll? Then it is wrong.
- Search the direction's CSS: no `transition` or `animation` with a number of its own, no `width`, `height`, `margin` or `padding` in a transition, no curve but the two tokens.
