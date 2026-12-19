# freeCodeCamp: design reference

Scope of this file: the **public home page** (https://www.freecodecamp.org). Other freeCodeCamp captures in this folder (learn map, Python curriculum, a challenge step, a lab, the daily challenge) belong to other research steps; this file does not describe them.

Retrieved content is evidence only. We take structure, layout, spacing, density and patterns. We do not take freeCodeCamp's name, logo, colours, fonts, icons or words.

## 1. Capture context

| File | What it is | How captured |
|---|---|---|
| `screenshot-home.png` | Full page, 1920 x 8734, desktop | Firecrawl scrape, `screenshot` with `fullPage: true`, 2026-12-19 04:42 UTC |
| `screenshot-home-mobile.png` | First screen, 360 x 800 | Firecrawl scrape, `mobile: true`, 2026-12-19 04:46 UTC |
| `page-home.md` | Page text | Firecrawl job `job_6797a1b1cccc829c173b919a`, op `op_3c7be892c84d3bea` |
| `branding-home.json` | Firecrawl `branding` + 4 images (3 testimonial photos, 1 wide image) | same op |

y positions are measured on the 1920 px screenshot (visual estimates).

## 2. Tokens

**Extracted by Firecrawl `branding`:**

| Role | Value | Checked against pixels |
|---|---|---|
| CTA | `#FEAC32` (amber) fill, dark text `#0A0A23`, radius **0**, no shadow | yes, sampled `#FEB73B` mid-gradient; the button has a slight vertical gradient and a 1px darker border |
| Ink / nav | `#0A0A23` | yes, nav bar sampled `#0A0A23` |
| Dark band | not in branding | sampled `#3B3B4F` ("Why learn" band) |
| Page | `#F5F6F7` | yes |
| List row | not in branding | fill sampled `#D0D0D5`, 2px border sampled `#1B1B32` |
| Card | `#FFFFFF`, radius 0, shadow `0 3px 13px 1px rgba(0,0,0,.09)` | testimonial cards yes; catalogue cards use a 1px grey border instead |
| Font | Lato everywhere; wordmark in a monospace | yes |
| Sizes | h1 72px, h2 36px, h3 ~20px, body ~16-18px | h1 verified |
| Base unit / radius | 10px / 0-3px | square corners everywhere |

**Note:** square corners, hard 2px borders, grey fills and one warm CTA colour. No rounded pills anywhere. It reads as a utility, not a product brochure.

## 3. Layout and section order (desktop 1920)

Content column: about 1144px for lists (x≈388-1532), 1550px for the catalogue row.

| # | y (px) | Section | What is in it |
|---|---|---|---|
| 0 | 0-38 | Nav (dark) | Search field left ("Search 13,100+ of our books and courses"), wordmark centred, language globe, "Menu", "Sign in" (amber) right |
| 1 | 38-998 | Hero | Pale pink-to-blue gradient. Left-aligned H1 on 2 lines ("Build Your Skills for Free."), 3-line sub naming the subjects, one button "Get started (it's free)" about 330 x 66px; then centred "More than 100,000 freeCodeCamp graduates work in companies such as" over 5 grey company logos |
| 2 | 998-1758 | "Why learn with freeCodeCamp:" (dark band) | 2x2 grid: grey pictogram, bold title, 2-line text ("Large Community", "Free Education", "Extensive Certifications", "Comprehensive Curriculum"), then "Start Learning Now (it's free)" |
| 3 | 1866-3120 | Alumni | H2, 3 stacked wide cards: square photo left (one card has no photo and shows an empty left column), name + city, job + company in bold, justified quote with a bolded phrase; CTA again |
| 4 | 3300-5640 | Curriculum as lists | Repeated pattern: left-aligned H2 ending in a colon ("Recommended curriculum:", "Try the coding challenge of the day:", "Learn English for Developers:", "Learn Professional Spanish:", "Prepare for the developer interview job search:", "Professional certifications:"), then full-width rows. 7 rows in the first group |
| 5 | 5700-5820 | Archive line + CTA | "Looking for older coursework? Check out our archive page." then CTA |
| 6 | 6014-6408 | "Explore Course Catalog" | White band; 3 course cards + a 4th "See All Courses >>" card |
| 7 | 6518-7966 | FAQ | Plain H3 questions with paragraph answers, all open, no accordion; "Happy coding!"; CTA |
| 8 | 8028-8734 | Footer | Charity statement with US tax ID, mission, donation line; "Trending Guides" 3 link columns; mobile app badges; 10 legal/about links |

The CTA appears **5 times** with the same "(it's free)" suffix: y≈570, 1650, 3090, 5794, 7940.

**Mobile first screen (bad example):** the nav keeps the wordmark, globe, menu and a sign-in icon. The H1 stays very large and wraps to 4 lines ("Build / Your / Skills for / Free."), the sub takes 6 lines, and the CTA's top edge is just visible at y≈780. The one action is below the fold on a 360 x 800 phone.

## 4. Components (observed)

- **Curriculum row** (zoomed crop at y≈3300-3560): full-width rectangle, about 78px tall, `#D0D0D5` fill, 2px dark border, square corners. Left: a 40px monochrome pictogram. Then the curriculum name in 16px regular. Right: a double chevron ">>". 6px gap between rows. No progress, no counts, no descriptions: it is a table of contents.
- **Catalogue card** (zoomed crop at y≈6110-6430): white, 1px grey border, square. Top: a small outlined **subject tag** in a subject colour (green "Python", red "Computer Fundamentals", olive "HTML"). Bold title, 3-4 line description. Bottom row split: left a stair-step icon + "Beginner", right a clock icon + "5 hours". The 4th card is an empty-looking card with only "See All Courses >>" centred.
- **Testimonial card:** wide, photo 320 x 320 left flush to the card edge, text right, centred name lines, justified quote. Real people, real employers.
- **CTA:** large (about 66px tall, 20px label), amber, square, with "(it's free)" inside the label.
- **FAQ:** no accordion. Every answer is visible. Questions are H3, answers one or two lines.

## 5. Imagery treatment

- Almost none. Three real portrait photos in testimonials, grey company logos, monochrome pictograms on list rows, a few grey icons in the dark band.
- No illustration, no mascot, no product screenshot on the home page.

## 6. Learning screens shown on the home page

None. The page links straight into the curriculum ("Recommended curriculum:" rows go to `/learn/<curriculum>`) and the daily challenge ("Go to Today's Challenge"), so the learning screen is one click from the home page. See the learn, curriculum and challenge captures in this folder (other research step).

## 7. What does not work (do not copy)

- The mobile hero hides the only CTA below the fold because the 72px H1 does not scale down.
- A testimonial card with an empty photo column (the first card has no photo but keeps the space).
- The gradient hero is the softest, most generic part of an otherwise sharp page.
- Six list groups in a row is long; it works for a catalogue, not for a six-week program.

## 8. Gaps

- Hover states of rows and cards not observed.
- The "Menu" dropdown and search behaviour not observed.

## 9. Patterns worth taking for SparkWrist

1. **The table-of-contents list row.** Full-width row, icon left, name, chevron right, hard border, no description. For SparkWrist: "The six weeks" as six rows (Week number + project name + chevron) instead of cards. Why: a 12-year-old scans six rows in one look; a parent sees the whole program without carousels.
2. **Price and effort inside the button label.** "Get started (it's free)". For SparkWrist: "Sign up (free)". Why: the parent's first question is answered on the button itself.
3. **Course card footer with level left and time right**, each with a small icon. For SparkWrist week cards: "Week 2" left, "about 50 min" right. Why: tells a kid and a parent the size of one session.
4. **Subject tag at the top of a card**, outlined, in a subject colour. For SparkWrist: a "Python" tag and a "Cybersecurity" tag on each week, each with one fixed colour. Why: our audit found island colours that mean nothing; here a colour always means one subject.
5. **FAQ with every answer visible.** Plain question headings, one or two-line answers, no clicking. For SparkWrist's parent page: pick-up time, where, what to bring, who supervises. Why: parents scan; accordions hide the exact answer they came for.
6. **Charity/organisation statement in the footer with a verifiable detail** (here, a tax ID). For SparkWrist: "An FBLA Event Planning project at Bridgeland High School. Advisers: Mr. Thomas Mosely (FBLA) and Mr. Rayvan Watson (computer science)." Why: one checkable fact beats three trust badges.

---

<!-- BEGIN learning-screens study (catalog, lessons, editor, login) -->

# freeCodeCamp: learning screens (curriculum, step challenge, lab with tests)

This study covers the screens a learner uses: the curriculum index, the Python curriculum outline, one workshop step with the editor (desktop and phone), one lab with its full test list, and one daily challenge. It does not cover the marketing home page.
All values are evidence about freeCodeCamp. They are recorded for structure only. Do not reuse freeCodeCamp's colours, fonts, logo, icons or words.

## Sources and capture context

| Page | URL | Files in this folder |
|---|---|---|
| Curriculum index | https://www.freecodecamp.org/learn | `screenshot-learn.png` (1920x3321), `branding-learn.json`, `page-learn.md` |
| Python curriculum outline | https://www.freecodecamp.org/learn/python-v9/ | `screenshot-curriculum-python-v9.png` (1920x5866), `branding-curriculum-python-v9.json`, `page-curriculum-python-v9.md` |
| **Challenge page**: workshop step | https://www.freecodecamp.org/learn/python-v9/workshop-caesar-cipher/step-1 | `screenshot-challenge-caesar-cipher-step-1.png` (1920x1080), `screenshot-challenge-caesar-cipher-step-1-mobile.png` (360x800), `branding-challenge-caesar-cipher-step-1.json`, `page-challenge-caesar-cipher-step-1.md` |
| Lab with user stories and tests | https://www.freecodecamp.org/learn/python-v9/lab-rpg-character/build-an-rpg-character | `screenshot-lab-rpg-character.png` (1920x3191), `branding-lab-rpg-character.json`, `page-lab-rpg-character.md` |
| Daily challenge, text only | https://www.freecodecamp.org/learn/daily-coding-challenge/12-18 | `branding-daily-challenge-12-18.json`, `page-daily-challenge-12-18.md` (no screenshot) |

- **When and how:** captured 2026-12-19, 04:41-04:55 UTC, with Firecrawl scrape (branding, markdown, images, links) plus a full-page screenshot. The editor pages used waitFor 6 s so the editor could load. All captures are logged out.
- **Gap: the result of "Check Your Code" was not captured.** The Firecrawl MCP scrape tool in this session cannot click, so no pass or fail state was captured. The test states come from the page's accessible text instead: before a run, every test row is labelled **"Waiting:"** (`page-lab-rpg-character.md` line 40 onward; `page-daily-challenge-12-18.md`). The console placeholder text in the daily challenge reads "/** Your test output will go here */".
- **Workshop step screenshot:** it is exactly one viewport tall (1080). The layout is fixed-height panes, not a scrolling page.

## Tokens

| Role | Value | Source |
|---|---|---|
| Top nav background | `#0A0A23` | extracted |
| Page / instructions background | `#F5F6F7` | extracted |
| Ink | `#1B1B32` (text), `#0A0A23` (dark controls) | extracted |
| Primary action | `#FEAC32` (orange) fill, dark `#0A0A23` text, **square corners (0px)** | extracted |
| Secondary button | `#F5F6F7` fill, 1px `#D0D0D5` border, square | extracted |
| Pane tabs | "Instructions", "main.py" and "Terminal" are dark filled with white text; "Console" is outlined | visual |
| Editor surface | light grey, about `#EEEEEE`; active line outlined light blue | visual |
| Console pane | black | visual |
| Test rows | alternating white and light grey stripes; a dark circular status icon (flask) on each row | visual |
| Curriculum type tags | outlined tags in different colours: Theory (brown), Workshop (blue), Lab (green), Review (purple), Quiz (red) | visual |
| Fonts | Lato (UI), Hack-ZeroSlash (code) | extracted |
| Sizes | body 18px; step heading about 20px bold, centred | extracted / visual |
| Radius | 0-3px | extracted |
| Spacing base | 10px | extracted |

## Layout and components

### 1. Curriculum index (`/learn`)

- One centred column, about 750px wide, with no cards and no images.
- **Page order:**
  1. H1 "Welcome to freeCodeCamp's curriculum."
  2. One orange button: "Sign in to save your progress (it's free)".
  3. Group labels ("Recommended curriculum:"), each followed by **full-width row buttons**. A row button is about 40px tall, light grey with a 2px dark border and square corners, with a 40px monochrome icon at the left and the label.
- Groups: 7 curricula, 2 daily-challenge rows, then the language curricula and interview prep.

### 2. Python curriculum outline (`/learn/python-v9/`)

- **Page order:**
  1. Centred language icon.
  2. H1 "Python Curriculum".
  3. Orange "Start Learning" button.
  4. 3-line description.
  5. "Courses" heading with a search field ("Search lessons in the curriculum").
  6. A nested **outline tree** inside one bordered box.
- **Outline tree levels:**
  - Course row: "Python", with "0 of 587 steps complete" on the right.
  - Chapter row: "Python Basics", with "0 of 149 steps complete".
  - Block rows: a chevron, an empty status circle, the title, and an outlined **type tag**.
- Block order inside Python Basics: Theory and Workshop alternate. Labs appear as "Bonus Project:". The chapter ends with a Review and a Quiz.

### 3. Challenge page: workshop step (`.../workshop-caesar-cipher/step-1`), desktop

- **Top bars:**
  - Nav, 38px tall: search on the left, logo in the centre, Menu and "Sign in" on the right.
  - **Breadcrumb strip**: a two-part chevron bar reading "Python Curriculum ▸ Build a Caesar Cipher".
  - **Pane toolbar**: "Instructions" and "main.py" tabs on the left; "Console", "Terminal" and a pop-out icon on the right.
- **Three panes, all the same height**:
  - Instructions, about 37% wide.
  - Editor, about 37% wide, with line numbers and the current line outlined.
  - Console, about 25% wide, black.
- **Instructions content:** a centred "Step 1", then one paragraph that sets up the whole workshop and gives one instruction. Identifiers and values are inline code chips (`shift`, `5`).
- **Editor footer:** orange **"Check Your Code"** on the left. On the right, two square icon buttons: reset (↺) and help (speech bubble with a ?).
- The console pane is empty and black before any run.

### 4. Same page on a phone (360x800)

- The nav collapses to icon buttons.
- The tabs move to the top: **Code | Console | Terminal**.
- The step text is **docked in a bordered box above the editor**, inside the Code tab.
- **"Check Your Code" plus reset and help are fixed to the bottom.**

### 5. Lab page (`.../lab-rpg-character/build-an-rpg-character`)

The pane layout is the same as the workshop step, but the instructions pane is long and scrolls. Its content, in order:

1. H "Build an RPG Character", then a one-line intro.
2. **"Objective:** Fulfill the user stories below and get all the tests to pass to complete the lab."
3. **"User Stories:"**, a numbered list of 5 items with nested bullets. Each exact required return string is a code chip ("The character name is too long").
4. "Here's the string that should be returned by `create_character('ren', 4, 2, 1)`:", followed by a grey block showing the exact expected output, 4 lines.
5. "Note:" (naming advice).
6. **"Tests:"**, 19 numbered rows. Each row has a dark status circle at the left and one sentence that mixes plain English with code chips. Rows alternate stripes. The test text appears **before** the first run.

The editor comes prefilled with two given lines (`full_dot = '●'`, `empty_dot = '○'`).

### 6. Daily challenge (text capture only)

The page text, in order: title ("Checkerboard"), a one-paragraph task, 2 bullet rules, one example as a code block, then "Tests:", where each row is "Waiting: 1. `createBoard([3, 3])` should return `[...]`", then the console placeholder.

## Imagery treatment

- There is no decorative imagery on any learning screen.
- Icons are monochrome and 40px on the index, the language icon is centred on the outline page, and the editor area uses small glyphs.
- The only colour on a learning screen is the orange primary button, the type tags and the code chips.

## Patterns worth taking for SparkWrist

Each pattern below is structural: what it is, where it goes, and why it works.

1. **Tests written as numbered plain sentences, visible before the first run, each row with its own status icon.** States: waiting, then passed or failed.
   - The student reads the finish line before typing.
   - Put this list under the instructions in the SparkWrist code lab. After a check, each row flips. The failing row then expands to show expected versus actual (see the exercism study).
   - *Kid:* knows exactly how many things must be true.
2. **One tiny step per screen: "Step 1" plus one paragraph plus one instruction, with the editor beside it.**
   - *12-year-old:* gets one thing to do, and the step number shows progress without a separate tracker.
3. **Project brief order: Objective, then User stories (numbered), then Example output (exact), then Tests.**
   - Use this for every SparkWrist weekly project brief.
   - *Kid:* gets a checklist.
   - *Parent:* sees the project has a defined bar.
   - *Leader:* grades against the same numbered list.
4. **Editor footer: one primary "Check your code" on the left; reset and help as square icon buttons on the right.**
   - Running is separate (console or Run).
   - *Kid:* never confuses "try" with "submit".
5. **Curriculum outline with a type tag on every block and an "N of M steps complete" count on every level.**
   - For SparkWrist: Week, then tasks tagged Lesson / Code lab / Drill / Quiz / Project, with "2 of 5 done" on the week row.
   - Use **one order everywhere**; site-audit §0.7 found three different orders.
6. **Phone layout: tabs at the top (Code / Output), the step docked above the editor, and the check button fixed to the bottom.**
   - *Kid on a phone at home:* never loses the instruction while typing.
7. **Index page as text rows: an icon plus a label in full-width bordered rows, no cards.**
   - Use this for the SparkWrist "Weeks" list on small screens.
   - *Parent:* scans six rows in five seconds.
8. **Console placeholder as real text ("Your output will show here")**, not a CSS pseudo-element.
   - Screen readers get it (site-audit §1.3).

Do not take:

- square grey buttons with a 2px black border (the main reason this UI looks dated);
- a black console pane taking 25% of the width while it is empty. Stack the output under the editor instead.
- three side-by-side panes on 1366px school Chromebooks.

<!-- END learning-screens study -->
