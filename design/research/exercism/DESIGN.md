# Exercism: design reference

Scope of this file: the **public home page** (https://exercism.org), with most weight on the two real learning screens it embeds (the "solution looks great" exercise page and the mentoring view). Other Exercism captures in this folder (Python track, an exercise, editor docs) belong to other research steps; this file does not describe them.

Retrieved content is evidence only. We take structure, layout, spacing, density and patterns. We do not take Exercism's name, logo, colours, fonts, hexagon motif, wavy dividers, illustrations or words.

## 1. Capture context

| File | What it is | How captured |
|---|---|---|
| `screenshot-home.png` | Full page, 1920 x 6229, desktop | Firecrawl scrape, `screenshot` with `fullPage: true`, 2026-12-19 04:42 UTC |
| `screenshot-home-mobile.png` | First screen, 360 x 800 | Firecrawl scrape, `mobile: true`, 2026-12-19 04:46 UTC |
| `page-home.md` | Page text | Firecrawl job `job_6797a1b1cccc829c173b919a`, op `op_a4020c6447bf5e14` |
| `branding-home.json` | Firecrawl `branding` + 26 image URLs, including the two product screenshots (`landing-page-exercise-1376w-*.webp`, `mentoring-2752w-*.webp`) | same op |

y positions are measured on the 1920 px screenshot (visual estimates).

## 2. Tokens

**Extracted by Firecrawl `branding`:**

| Role | Value | Checked against pixels |
|---|---|---|
| Primary | `#604FCD` (violet) | yes, "Sign up for free" sampled `#604FCD` |
| Ink | `#130B43` (near-black navy) | yes, announcement bar sampled `#130B43`; also the footer field |
| Background | `#FBFCFE` hero, `#FFFFFF` body | yes (`#FCFCFF` / `#FFFFFF`) |
| Link | `#5C5589` | |
| Font | Poppins for headings and body; track names and code in a monospace | yes |
| Sizes | h1 48px, h2 39px, h3 18px, body 14-16px | h1 verified visually |
| Base unit | 8px | |
| Buttons | primary radius 8px, shadow `0 4px 7px rgba(79,114,205,.4)`; secondary white with 1px violet border, radius 5px, shadow `0 2px 4px rgba(79,114,205,.2)` | yes, buttons have a visible coloured drop shadow |

**Status colours seen inside the product screenshots** (not in branding; visual): green "PASSED" and "Completed" pills, amber "ANALYSING" with a spinner, amber "OUTDATED" warning, green success banner fill, violet for every action button.

## 3. Layout and section order (desktop 1920)

Content column: about 1376px (x≈272-1648).

| # | y (px) | Section | What is in it |
|---|---|---|---|
| 0 | 0-42 | Announcement bar | Dark bar, one line + link to a beginners' sister product |
| 1 | 42-104 | Nav | Wordmark left, 4 text menus, language picker, "Sign up" violet + "Log in" outline |
| 2 | 104-578 | Hero | Left: H1 with one word highlighted by a yellow marker band and the price promise underlined ("100% free, forever."), 3-line sub, two buttons ("Sign up for free" filled, "Explore languages" outline), then a bordered box: "is an independent, community funded, not-for-profit organisation. Learn more". Right: illustration of three people at a laptop + 5 language badges |
| 3 | 640-1380 | Languages | Centred icon + H2 with an underlined phrase; 6x2 grid of language tiles (hex badge, name in monospace, "866,481 students"); pill link "See all 87 Language Tracks ->" |
| 4 | 1460-2112 | Exercises | Left: H2 "Over 9,285 coding exercises", 2-line sub, 3 exercise rows (thumbnail, bold name, 2-line description truncated, stacked language badges, "+40 more"). Right: real screenshot of a finished exercise page |
| 5 | 2200-2360 | 3 features | 3 columns: icon, bold title, 3-line text ("Write code locally", "Use the in-browser editor", "Get automated analysis") |
| 6 | 2420-4200 | Mentoring | Illustration left + H2 right, then a full-width real screenshot of a mentoring session (code left, conversation right), then "Why mentoring?" with 3 columns |
| 7 | 4240-4590 | (blank) | About 350px of empty white space. Likely a lazy section that did not render in the capture. Treat as a gap |
| 8 | 4590-4875 | Footer CTA | Dark violet band: wordmark, H3 "Code practice and mentorship for everyone", 3-line sub, same two buttons as hero |
| 9 | 4875-6229 | Footer | 6 link columns, socials, full list of all 87 languages in 6 columns, one-line legal statement naming the trustees |

**Mobile first screen:** no announcement bar. Wordmark, language picker, "Sign up" and "Log in" in the top bar. Small illustration, H1 on 2 lines, sub, then "Sign up for free" full-width at y≈446-500 and "Explore languages" under it, then the not-for-profit box at y≈610-785. The trust box is on the first mobile screen.

## 4. Learning screens shown on the home page

These are the most useful part of this page for SparkWrist.

### 4.1 Exercise page, finished state (`landing-page-exercise-1376w-*.webp`, shown at y≈1510-2080)

Two columns, main about 62%, side about 38%.

- **Header row:** breadcrumb (track icon / "Exercises" dropdown / exercise name). Below it the exercise icon (64px), exercise title in 28px bold, and two small pills under the title: green "Completed", grey "Easy". Authors' avatars and "2 authors, 79 contributors" sit far right.
- **Status banner** (full main-column width): pale green fill, green tick in a circle, "You've completed Asteroid Exploration Co." and a right-aligned link "Discover more exercises ->". One line. This is the "you passed" moment.
- **Next-step callout:** a violet-bordered box with a small illustration, bold title "Improve your solution with mentoring", one sentence with one number in bold ("iterate a further 3.5 times"), a split button "Request mentoring" + dropdown caret, and a "What is Mentoring?" link.
- **Result card:** heading "Your solution looks great!" with a status dot, then "We analysed your solution and found no improvements. Great job!" Then an **iteration row**: terminal icon, "Iteration 3", "latest" tag, "Submitted via CLI, 2 mins ago", then status chips in small uppercase "PASSED" (green dot) and "ANALYSING" (amber spinner), then a compact count strip of 4 boxed numbers (test/analysis counts) and a chevron. Under it "See all of my iterations ->".
- **Two follow-up tiles** side by side: "Learn from others' solutions" (button "View community solutions") and "Get mentored by a C# pro" (button "Request mentoring").
- **Side column:** "Publish your solution" (one paragraph, outline "Publish" button, one grey help line), divider, the exercise name, "You have submitted 5 iterations...", then two labelled blocks: "VIA EXERCISM EDITOR" with a full-width violet "Open Editor" button, and "VIA CLI (LOCALLY)" with a copyable command field. Two small links at the bottom.

What it does well: one screen answers "did I pass?" (banner), "how good is it?" (result card), "what did I submit?" (iteration row with status chips), and "what next?" (callout + two tiles + side actions). Status words are short, uppercase and colour-coded, and each has a dot or spinner, so it is not colour alone.

### 4.2 Mentoring session (`mentoring-2752w-*.webp`, shown at y≈2936-3836)

Split view, left about 63% code, right about 37% conversation.

- **Top bar left:** close "x", track icon + exercise icon, "You're being mentored by iHiD on Asteroid Exploration Co.", right "End session" with a keyboard hint chip "F2".
- **Iteration header:** "Iteration 12", "latest" tag, blue dot, "Submitted via CLI 2 mins ago"; right: "PASSED" (green dot), "ANALYSING" (amber), a "Compare" button, a download icon button, a caret.
- **File tabs:** three filenames as flat tabs (solution, tests, readme). An amber "OUTDATED" flag sits right of the tabs.
- **Code:** line numbers in a grey gutter, syntax-coloured code, one line highlighted across the full width with a blue "+" button in the gutter to comment on that line.
- **Iteration pager** at the bottom: numbered circles 2-12, the current one(s) ringed in blue, small superscript counts on some (comments per iteration), "<- Previous" and "Next ->".
- **Right column tabs:** "Discussion 2" (active, pill), "Scratchpad", "Guidance".
- **Mentor card:** "Who's mentoring you", name in bold, reputation chip, star, handle, languages spoken, pronouns, "Add to favorites" button, "53 past discussions".
- **Timeline:** system events with an icon and a timestamp ("Iteration 3 was submitted", "received auto feedback" as a boxed row), then chat messages with avatar, name, relative time, text. The selected message has a light blue row fill.
- **Composer:** bordered textarea "Add a comment", a formatting toolbar (H, B, I, code, link, lists), preview eye, disabled "Send" until text, and a one-line rule "Remember! Be polite and palatable..." with a link.

What it does well: feedback is anchored to code lines and to a numbered submission; a learner can step through attempts like pages; the person giving feedback is a named, visible human with context.

## 5. Components (observed, marketing part)

- **Language tile:** 64px outlined hexagon badge, name in monospace bold, student count in small grey. No card, no border: the grid is held by spacing alone.
- **Exercise row:** white card with a soft shadow, thumbnail left, name + 2-line clamp, badge stack + "+40 more" right.
- **Trust box in the hero:** 2px violet border, radius 8, wordmark, one sentence on how the organisation is funded, a "Learn more" link, a small avatar badge.

## 6. Imagery treatment

- Friendly flat illustrations of people (hero, mentoring) next to **real product screenshots** that are shown large (the mentoring one spans the full 1376px column) and are legible at 1920.
- Product screenshots sit on a white card with a very soft violet-tinted shadow and no device frame, no fake browser chrome.
- Decorative confetti shapes (small diamonds, squares, dot grids) float around section headings. Do not copy this; it is the kind of decoration our audit flagged.

## 7. What does not work (do not copy)

- Decorative confetti and wavy underlines around every heading: playful but busy.
- About 350px of blank space before the footer in this capture.
- Two separate full-width CTAs bands (hero + footer) are fine, but the footer lists all 87 languages: a sitemap dump.

## 8. Gaps

- The live product was not visited for this file; the two learning screens are the home page's own images, captured at the size shown on the page (exercise image about 710 x 570, mentoring about 1380 x 920 at 1920 viewport).
- Hover and focus states, editor behaviour and responsive behaviour of the product screens are not observed here.

## 9. Patterns worth taking for SparkWrist

1. **Pass banner at the top of the task, one line, with the next link on the right.** Position: full width of the main column, directly under the task title. For SparkWrist's code lab: "You passed all 3 checks" + "Next: the drill ->". Why: a 12-year-old gets the win instantly and knows where to click next.
2. **Status chips in short uppercase words, each with a dot or spinner.** "PASSED", "CHECKING", "NEEDS WORK", "GRADED". Position: on the right of each submission row. Why: colour is backed by a word and a shape, so it works for colour-blind kids and for parents skimming.
3. **Numbered submission pager.** Circles 1..N at the bottom of the code view, current one ringed, small counts for comments. For SparkWrist projects: "Try 1, Try 2, Try 3" so a student (and a leader) can step through attempts. Why: shows progress as concrete attempts, not a vague bar.
4. **Feedback anchored to a line of code.** A "+" in the gutter on hover lets a leader comment on line 7; the student sees the comment next to that line. For the leader grading view. Why: "line 7: your `if` needs a colon" is usable by a 12-year-old; "check your syntax" is not.
5. **Side column of "what you can do next" with labelled blocks.** Each block: a tiny uppercase label, one sentence, one button. For SparkWrist's week page: "TURN IN" / "ASK A LEADER" / "PRACTICE MORE". Why: actions are separated from content, so the main column stays about learning.
6. **A trust box in the hero that says how the program is funded and run.** Bordered, one sentence, one "Learn more". For SparkWrist: "Free. Run by three Bridgeland High FBLA students, supervised by Mr. Thomas Mosely and Mr. Rayvan Watson." Why: this is the exact sentence a parent looks for in the first five seconds, and Exercism keeps it on the first mobile screen.
7. **Show the real product large, on a plain card, no fake browser frame.** Why: our current home shows a recording inside a fake browser at about 8px text; Exercism's screenshots are big enough to read.

---

<!-- BEGIN learning-screens study (catalog, lessons, editor, login) -->

# Exercism: learning screens (track page, exercise page, editor test results)

This study covers the learner screens. It does not cover the marketing home page.

All values are evidence about Exercism, recorded for structure only. Do not reuse Exercism's colours, font, hexagon icons, people illustrations, names or words.

## Sources and capture context

| Page | URL | Files in this folder |
|---|---|---|
| Python track | https://exercism.org/tracks/python | `screenshot-track-python.png` (1920x6983), `branding-track-python.json`, `page-track-python.md` |
| One exercise, public view | https://exercism.org/tracks/python/exercises/reverse-string | `screenshot-exercise-reverse-string.png` (1920x3072), `branding-exercise-reverse-string.json`, `page-exercise-reverse-string.md` |
| Online editor, official doc | https://exercism.org/docs/using/solving-exercises/using-the-online-editor | `screenshot-docs-online-editor.png` (1920x3040), `branding-docs-online-editor.json`, `page-docs-online-editor.md` |
| Editor test results, staff forum post with real editor screenshots | https://exercism.org/forum/t/improvement-to-test-display-in-the-online-editor/19538 | `screenshot-forum-editor-test-display.png` (1920x7259), `branding-forum-editor-test-display.json`, `page-forum-editor-test-display.md` |

**How the captures were made**
- Date and time: 2026-12-19, 04:41-04:53 UTC.
- Tool: Firecrawl scrape, plus a full-page screenshot.
- State: logged out, desktop width 1920.

**Gap: the editor needs a login.**
- The editor lives at `/tracks/python/exercises/<slug>/edit`, which requires an account.
- Public stand-ins used instead:
  - (a) Exercism's own doc describing the editor. It has text only and no images: a left docs tree plus a single prose column (checked in `screenshot-docs-online-editor.png`).
  - (b) An Exercism staff forum post that embeds real screenshots of the editor's "Results" tab, showing an expanded test.
  - (c) A product screenshot embedded on the track page, showing a finished exercise page.
- What none of them shows: a **failing** test in the editor. Exercism's own post shows only PASSED rows.

**Gap: no mobile capture** of these pages.

## Tokens

"Extracted" values come from the branding JSON. "Visual" values are estimated from the screenshots.

| Role | Value | Source |
|---|---|---|
| Primary action | `#604FCD` (violet) fill, white text | extracted |
| Secondary action | `#FAFAFF` fill, 1px `#604FCD` border and text | extracted |
| Ink | `#130B43`; link `#5C5589`; muted `#3F3A5A` | extracted |
| Page background | `#FBFCFE` | extracted |
| Footer | deep indigo band, about `#130B43` | visual |
| Difficulty pill | "Easy": green outline, green dot | visual |
| "Completed" pill | green outline, check glyph | visual (product shot) |
| Key phrases in the hero | underlined with a yellow highlighter stroke ("148 exercises", "personal mentoring") | visual |
| Editor results panel | very dark violet-black surface | visual (forum) |
| Test status "● PASSED" | green, uppercase, monospace | visual (forum) |
| Task chip "TASK 1" | green fill, dark monospace text | visual (forum) |
| Font | Poppins (single family; monospace in code and status labels) | extracted / visual |
| Sizes | h1 39px; h2 24-31px; h3 18-20px; body 14px | extracted |
| Radius | buttons 5-8px; cards about 8px | extracted / visual |
| Spacing base | 8px | extracted |

## Layout and components

### 1. Track page (`/tracks/python`)

**Section order**
1. Thin dark banner.
2. Nav: logo, Learn, Community, Contribute, More, language select, "Sign up" filled button, "Log in" outlined button.
3. **Track header**:
   - hexagon track icon, "Python" in about 28px bold, "867,110 students";
   - right side: contributor avatars, "3448 contributors", "6723 mentors";
   - below: **tabs**: About Python / Learn / Practice, each with a glyph; the active tab is underlined.
4. Hero:
   - H1 asks a question ("Want to learn and master Python?");
   - paragraph with highlighted counts;
   - primary "+ Join the Python Track" and outlined "Explore concepts";
   - faint hexagon pattern behind.
5. "About Python": text clipped with a "Read more on Python ⌄" pill, beside a video embed.
6. "148 coding exercises ...": 3 example **exercise rows**, each a white rounded row with an icon, title, one-line description and chevron. Beside them, a product screenshot of a finished exercise page.
7. "Key features": 6 icon plus text items arranged around a central logo.
8. **"A taste of the concepts you'll cover"**: the concept graph (see below).
9. Mentoring, then community, then the final CTA, then the footer.

**Concept graph**
- Nodes are white cards about 230x105px. Each node holds:
  - a 2-letter monogram tile ("Ba", "Nu", "If", "Bo", "St");
  - the concept name;
  - a hairline;
  - a row of 7 small circles. The first is an open ring (the exercise you can do now). The other six each carry a tiny lock.
- The root node "Basics" has a mint fill and a green border, meaning unlocked.
- Curved connector lines show prerequisites: blue for the active path, grey otherwise. Some links are dashed.
- The third row of nodes fades out, as a teaser.
- The graph ends with a "See all the concepts for Python →" link.

### 2. Exercise page, logged out (`/tracks/python/exercises/reverse-string`)

**Header area**
- Breadcrumb: "Tracks / Python / Exercises / Reverse String", each part with a small icon.
- Header: a round illustrated exercise icon, H1 "Reverse String", and an "Easy" pill under it.
- Tabs: Overview / Dig Deeper / Community Solutions.

**Two-column body (about 63/37)**
- Left: one white card containing:
  - "Introduction" (two short paragraphs);
  - hairline;
  - "Instructions" ("Your task is to reverse a given string.");
  - "Some examples:" as bullets where both sides are code chips ("Turn `"stressed"` into `"desserts"`");
  - a squiggle divider;
  - "Source" link.
- Right sidebar:
  - a card "Ready to start Reverse String?" with a one-line value statement, a primary "Sign up, it's free!" and an outlined "Log in to Exercism";
  - a video card;
  - an ad card ("Perk") at the very top right.

**Below the body:** "1 author · 7 contributors" with avatars, and "Edit via GitHub".

### 3. Exercise page, completed (product screenshot embedded on the track page)

**Header**
- Breadcrumb ("C# / Exercises ⌄ / Asteroid Exploration Co.").
- Header with the title, "Easy" and a green **"✓ Completed"** pill.
- Tabs: Overview / Your iterations / Community (locked).

**Body, top to bottom**
1. Full-width **green completion banner**: "✓ You've completed Asteroid Exploration Co." with a right-aligned "Discover more exercises →".
2. Mentoring card: avatars, "You're being mentored by …", a "Your turn to respond" chip, "2 comments" and "Open discussion".
3. **Analysis card**:
   - "• Your solution looks great!";
   - "We analysed your solution and found no improvements. Great job!";
   - an **iteration row**: terminal glyph, "Iteration 3" with a "latest" chip, "Submitted via CLI, 2 mins ago", "● PASSED" at the right, and a chevron;
   - "See all of my iterations →".
4. Two half-width option cards: "Learn from others' solutions" and "You're currently being mentored".

### 4. Online editor (doc text plus forum screenshots)

**From the doc**
- Layout: "The left-hand side contains the editor … The right-hand side contains the instructions."
- "Clicking on the 'Run Tests' button will check if your solution passes the exercise's tests. Once the tests have run, the test results will be displayed on the right."
- "Once your solution passes all the tests, you can submit your solution using the 'Submit' button."

**From the forum screenshots: the Results tab**
- Results are grouped by the exercise's tasks.
- Group header: a green "TASK 1" chip, the task name ("Create the welcome message"), a green check-circle when every test in it passed, and a collapse "−".
- Each test is one row: "● PASSED" status, then "Test 1" and the test's name ("TestWelcomeMessage/ Welcome message for customer with first letter capitalized"), then a chevron.
- An expanded row shows a "CODE RUN" label and a code block with **only the one test case that ran**: the input values and the expected value, not the whole test file.
  - The post explains Exercism rewrites the real test code into this single-case view so learners can read it.

## Imagery treatment

- **Marketing parts of the track page:** hexagon icons, people illustrations, and a decorative hex pattern.
- **Exercise page:** one round illustrated icon per exercise, in the header only.
- **Instructions and results:** no imagery, only text, code chips and status labels.
- **Concept graph:** monogram tiles stand in for illustrations. Two letters in a box, the same for every concept.

## Patterns worth taking for SparkWrist

Each pattern below describes structure only.

1. **Test results as a list, grouped by task, one row per test, with a status word and the test's plain name.**
   - Expanding a row shows exactly what was run: the input and the expected value.
   - For the SparkWrist code lab: one row per check, "PASSED" or "NOT YET", plus the check's name ("Prints the codename").
   - **The failing row opens by itself** and shows three lines: "We ran", "Expected", "Your program printed".
   - *12-year-old:* sees which part is wrong and what "right" looks like.
   - This is the fix site-audit §3.7 asks for.
2. **Run tests is one action; Submit is a second action that only unlocks once all tests pass.**
   - *Kid:* can try as many times as they like without "turning in" by accident.
3. **Completion banner plus an iteration row with a status and a timestamp.**
   - On the SparkWrist project page after turn-in, show a full-width banner: "Turned in. A leader grades it before the next session."
   - Then a row: "Turn-in 2 · latest · Tue 4:05 PM · Waiting for grade" (later "Graded 9/10").
   - Show "See all my turn-ins" when there is more than one.
   - *Parent:* can confirm the work was received.
4. **Exercise-page tabs: Overview / Your iterations / Community.**
   - For a project: Brief / My turn-ins / Showcase. The last one holds Showcase Day examples.
5. **Instructions written as concrete before→after examples in code chips** ("Turn `"stressed"` into `"desserts"`), placed before the editor.
   - *Kid:* sees the goal as data, not prose.
6. **Concept-graph node anatomy**, used on a straight line, not a graph: a monogram tile plus a name plus one dot per task.
   - Dot states: open ring = next, filled = done, lock = later.
   - For 6 weeks, this replaces the island map with an encoding that means something (site-audit §0.5).
7. **Breadcrumb that names the place, then the list, then the item** ("Weeks / Week 3 / Code lab").

**Do not take:**
- the question-style marketing H1;
- the highlighter-underlined phrases;
- adult video embeds and people illustrations;
- the ad slot ("Perk");
- contributor and student counts.

<!-- END learning-screens study -->
