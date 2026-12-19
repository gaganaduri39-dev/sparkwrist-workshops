# Hack The Box Academy: design reference

Scope of this file: the **public home page** (https://academy.hackthebox.com). Other HTB Academy captures in this folder (catalogue, course preview) belong to other research steps; this file does not describe them.

Retrieved content is evidence only. We take structure, layout, spacing, density and patterns. We do not take HTB's name, logo, colours, fonts, icons, illustrations, characters or words.

## 1. Capture context

| File | What it is | How captured |
|---|---|---|
| `screenshot-home.png` | Full page, 1920 x 6487, desktop | Firecrawl scrape, `screenshot` with `fullPage: true`, 2026-12-19 04:42 UTC |
| `screenshot-home-mobile.png` | First screen, 360 x 800 | Firecrawl scrape, `mobile: true`, 2026-12-19 04:46 UTC |
| `page-home.md` | Page text (322 KB: every certification, path and module card is in the DOM, carousels included) | Firecrawl job `job_6797a1b1cccc829c173b919a`, op `op_f65b0d530dbd2108` |
| `branding-home.json` | Firecrawl `branding` + 38 image URLs | same op |

y positions are measured on the 1920 px screenshot (visual estimates, not CSS).

## 2. Tokens

**Extracted by Firecrawl `branding`:**

| Role | Value | Checked against pixels |
|---|---|---|
| Accent | `#9FEF00` (neon lime) | yes, promo bar sampled `#9FEF00`; hero button is a lime-to-green gradient (sampled `#2FEF00` mid-button) |
| Page background | `#111927` | yes, sampled `#111927` |
| Raised surface | card `#1A2332`, 1px border `#263042`, radius 10px | yes, sampled `#1A2332` on cards and the "Why" panel |
| Text | `#FFFFFF` headings, `#A4B1CD` body/links | yes |
| Font | Neue Haas Unica for everything | headings are heavy (about 800) |
| Sizes | h1 72px, h2 32px (section titles look ~56px; branding's "h3 42px" is the card titles in the hero) | h1 verified visually |
| Radius | buttons 6px, cards 10px, base 4px | |
| Button | branding reports primary bg `#1A2332`, which is wrong: pixels show lime fill with dark text | trust the pixels |
| Secondary button | transparent, 1px white border, white text | yes ("For Business") |

**Note:** one dark navy for the page, one slightly lighter navy for every raised surface, one neon accent. Everything else is white or blue-grey text. There is no third colour except the certification art.

## 3. Layout and section order (desktop 1920)

Content column: about 1100-1380px (cards x≈410-1510; "Why" panel x≈272-1648).

| # | y (px) | Section | What is in it |
|---|---|---|---|
| 0 | 0-40 | Promo bar | Full-width lime bar, one line of offer text + "Learn More >" |
| 1 | 70-130 | Nav | Logo left, 7 text links centre, "Sign In" text + "Start for Free" lime button right |
| 2 | 200-590 | Hero | Centred H1 on two lines (72px, very heavy), 2-line sub, two buttons ("Start for Free" filled, "For Business" outline). Background: dimmed photo of a person in headphones, almost black, with a faint dot grid |
| 3 | 684-1124 | Two doors | Two big equal cards side by side, each: illustration, bold title ("Get certified with HTB" / "Master new skills"), 2-line description, text link ("View Job Role Paths" / "View Skill Paths") |
| 4 | 1210-1290 | Logo strip | 3 white partner logos, spread wide |
| 5 | 1360-2232 | "Why HTB Academy" panel | Lighter navy panel; centred H2 + 2-line sub; 3x2 grid of outlined tiles, each: thin-line icon, bold title, one short line |
| 6 | 2362-3380 | Certifications | Segmented toggle (two tabs, active tab lime) above a centred H2; 2-up carousel of large cert cards (character art on top, monospace acronym, full name, "20 Modules / Exam Included" meta row, related job path, "Get certified for $550" price right) with round prev/next arrows |
| 7 | 3550-4612 | Modules | Eyebrow "MODULES" with icon; a giant lime number "55" over "cybersecurity modules."; 3-tab toggle (General / Offensive / Defensive); 3-up module card carousel (art, title, 3-line description, green "Fundamental" tag, "20 Sections" count); "Browse Courses" white button |
| 8 | 4760-5100 | Ratings + stats | Star cluster, "50k+ 5 star reviews"; 3 outlined stat tiles ("25+ paths", "390+ modules", "1815+ labs", each with a one-line purpose) |
| 9 | 5152-5700 | Testimonial | One quote at a time in a wide panel, name and role under it, dots; "Read more Academy testimonials >" |
| 10 | 5830-6162 | Closing CTA | Panel with a soft green glow from the left; 2-line H2 with one word in the accent colour; same two buttons as the hero |
| 11 | 6300-6487 | Footer | Repeats the nav row (logo, links, Sign In, Start for Free), then a legal row |

**Mobile first screen:** lime promo bar (62px), logo + hamburger, H1 wraps to 4 lines, sub-line, then "Start for Free" (not full width, about 160px) at y≈556-612 and "For Business" under it. The primary action is visible without scrolling.

## 4. Components (observed)

- **Two-doors cards** (section 3): two equal cards, 520 x 440px each, centred text. Each is a different goal ("prove it" vs "learn it"), not a different audience.
- **Outlined feature tiles** (section 5): 6 tiles, about 396 x 246px, 1px border slightly lighter than the panel, no fill change, icon 24px thin line, title bold 20px, one line of muted text. No shadows.
- **Segmented toggle**: dark track, active segment filled with the accent, uppercase tiny labels with letter spacing. Used twice (certification type, module category).
- **Module card**: art band on top, title, 3-line description truncated with "...", bottom row split: left a small tinted tag ("Fundamental"), right a list icon + "20 Sections". The section count tells you the size before you click.
- **Big-number heading**: a single huge numeral in the accent colour stacked above a plain heading. Used once.
- **Price row on cert card**: label "Get certified for" small, price large and bold, right-aligned on the card's bottom edge.

## 5. Imagery treatment

- Hero: a dark, desaturated photo behind a heavy overlay (the person is barely visible; it sets mood without being a stock-photo smile).
- Illustrations are heavy, game-like character art (certification "cards" look like collectible cards). Module cards use isometric/3D objects.
- Partner logos are white on dark.
- No real product UI is shown anywhere on the home page.

## 6. Learning screens shown on the home page

None. The home page sells certifications and modules as cards but never shows a module page, a section page, a terminal or a quiz. Module cards are the closest: they show size ("20 Sections") and level ("Fundamental") before entry. See the course-preview capture in this folder for the learning view (other research step).

## 7. What does not work (do not copy)

- No product screenshot at all: a parent cannot see what a learner actually does.
- Collectible-card character art and a neon-on-navy palette read as "gaming site" to a parent. That is the opposite of the five-second trust test.
- 322 KB of hidden carousel content in the DOM: every certification and module is rendered, then hidden.

## 8. Gaps

- Carousel motion, tab switching and hover states not observed (static capture).
- Branding's primary-button colour is wrong (see tokens); the CTA gradient end colours were not measured in CSS.

## 9. Patterns worth taking for SparkWrist

1. **Two-doors split right under the hero.** Two equal cards, each one goal and one link. For SparkWrist: "I'm a parent: sign my kid up" and "I'm a student: make my account", side by side, same size. Why: it fixes our current mix-up where the student and the parent buttons send each to the other's form; a 12-year-old picks their door by the first word.
2. **Size before entry on every unit card.** Bottom row of each card: a level tag left, a count right ("20 Sections"). For SparkWrist week cards: "Week 3" tag left, "5 tasks, about 45 min" right. Why: a kid knows how big the bite is; a parent sees it is structured.
3. **One big number above a plain heading, used once.** For SparkWrist: "6" above "projects your kid takes home". Why: one number lands harder than a paragraph, and using it once keeps it special.
4. **Segmented toggle to switch one list between two or three views** instead of stacking three lists. For SparkWrist: one "The six weeks" list with a toggle "Python / Cybersecurity" to show the skill each week teaches. Why: shorter page, no repeated sections (our audit found the six weeks shown three times).
5. **Outlined tiles with one line each, no shadows**, inside a single slightly raised panel. For SparkWrist "What you get" (free, in the browser, graded projects, wristband). Why: dense, calm, reads in one sweep; the opposite of soft floating cards.
6. **Closing panel repeats the two hero buttons exactly.** Why: same decision at both ends of the page.

---

<!-- BEGIN learning-screens study (catalog, lessons, editor, login) -->

# HTB Academy: learning screens (module catalogue, module preview, in-module section with questions)

This study covers the learner screens: the catalogue, a module's preview page, and the logged-in section view with questions. It does not cover marketing pages.

All values are evidence about HTB Academy, recorded for structure only. Do not reuse its colours, fonts, 3D art, "cubes" currency, names or words.

## Sources and capture context

| Page | URL | Files in this folder |
|---|---|---|
| Module catalogue | https://academy.hackthebox.com/catalogue | `screenshot-catalogue.png` (1920x65000), `branding-catalogue.json`, `page-catalogue.md` |
| Module preview | https://academy.hackthebox.com/course/preview/linux-fundamentals | `screenshot-course-preview-linux-fundamentals.png` (1920x4750), `branding-course-preview-linux-fundamentals.json`, `page-course-preview-linux-fundamentals.md` |
| Help article, the public stand-in for the logged-in section view | https://help.hackthebox.com/en/articles/12741910-academy-modules-paths | `screenshot-help-modules-paths.png` (1920x19436), `branding-help-modules-paths.json`, `page-help-modules-paths.md` |

**How the pages were captured**

- Captured 2026-12-19 between 04:41 and 04:50 UTC.
- Tool: Firecrawl scrape with formats branding, markdown, images and links, plus a full-page screenshot.
- Logged out, desktop width 1920px.

**Catalogue screenshot is cut off**

- The catalogue lists about 360 modules on one page.
- The screenshot stops at 65000px, the screenshot height limit. The full list is in `page-catalogue.md`.

**The in-module view needs a login, so it comes from the help article**

- A module's sections, questions and answer box only appear after signing in and unlocking the module.
- The public stand-in is HTB's own help article. Its embedded screenshots show:
  - the Table of Contents drawer;
  - question cards;
  - Submit, Hint and Show Solution;
  - the success toast;
  - the bottom section bar;
  - the target panel.
- The article's image host (downloads.intercomcdn.com) was blocked by this session's network proxy, so the images could not be saved one by one.
- Everything said about these screens was read from the article's full-page screenshot, cropped at full resolution. They sit at about y=14500-17400 in `screenshot-help-modules-paths.png`.

## Tokens

"Extracted" means the value comes from `branding-*.json`. "Visual" means it was estimated from the screenshot.

| Role | Value | Source |
|---|---|---|
| Page background | `#111927` | extracted |
| Card / panel surface | `#1A2332`, darker edge `#0F1622` | extracted (`card`) |
| Body text | `#A4B1CD`; headings white | extracted / visual |
| Primary action | `#9FEF00` (lime) fill, dark text `#141D2B` | extracted |
| Secondary button | `#1A2332` fill, 1px `#8799B5` border, white text | extracted (`buttonSecondary`) |
| Tags | dark-tinted chips with coloured text: Fundamental / Easy / General lime, Medium amber, Hard / Offensive red | visual |
| Font | Neue Haas Unica (one family) | extracted |
| Sizes | catalogue H1 72px; module H1 42px; h2 32px; h3 20px; body 18px (module prose), 16px (catalogue) | extracted |
| Radius | buttons 6px; tags about 4px; cards 10px | extracted |
| Card padding | 32px | extracted |
| Spacing base | 4px | extracted |

## Layout and components

### 1. Catalogue (`/catalogue`)

**Page order, top to bottom**

1. Lime promo strip.
2. Nav: logo, 7 text links, "Sign In", and a lime "Start for Free".
3. Band with a centred H1 "Cybersecurity Courses" at about 72px.
4. A 3-column card grid in a container about 1340px wide, holding about 360 cards in one list.

There is no visible filter, search or sort in the capture.

**Card, top to bottom**

- An art zone about 240px tall: a faint grid or circuit texture with one 3D object.
- A dark body (`#1A2332`) containing:
  - the title (about 20px, white);
  - a description cut off server-side at about 150 characters with "...";
  - a hairline;
  - a footer row: difficulty tag and category tag on the left, and "≡ N Sections" on the right.
- Some cards carry an extra "Mini-Module" tag.

### 2. Module preview (`/course/preview/linux-fundamentals`)

**Header band, two columns of about 55/45**

- Left column:
  - "‹ Back to Modules";
  - the H1;
  - a 2-line summary;
  - a rating "4.65 ★★★★★" in amber;
  - "Created by" and "Co-Authors" links;
  - two buttons: "Start Module" (lime fill) and a second, outlined button.
- Right column: two tags above a framed art panel.

**Tabs**

"Summary" and "Module Overview", with a lime underline under the active tab.

**Body, two columns of about 60/40**

- Left column, the Summary prose:
  - a lead paragraph;
  - **"In this module, we will cover:"** followed by 7 plain bullets ("Linux structure", "Using the shell" ...);
  - how the module works ("sections with accompanying hands-on exercises ... ends with a practical hands-on skills assessment");
  - how to finish ("you must complete all of the exercises and the skills assessment");
  - prerequisites.
- Right column, a **"Sections" list** of 30 one-line rows. Each row has:
  - a 14px glyph, either a **blue book (reading section)** or a **lime cube (interactive section with questions)**;
  - the title.
  - The first row also has a grey **"PREVIEW"** chip.

**Relevant Paths**

Full-width cards with art on the left, a title and paragraph on the right, and a footer stat row:

- difficulty tag;
- "≡ 76 Sections";
- a cube glyph with "Required: 0";
- a cube glyph with "Reward: +0";
- "4 Modules included ⌄", an expander.

**Logged-out content**

- `page-course-preview-linux-fundamentals.md` shows the first section's full text is public.
- After it comes the heading "Sign Up / Log In to Unlock the Module".

### 3. In-module section, logged in (from the help article)

**Table of Contents drawer**

- Each chapter row has a numbered circle, a title, a lime check disc when complete, and a chevron.
- Under each chapter, lesson rows show a small grey type label ("Article") above the lesson title, with a lime check disc at the left when done.

**Target panel**

- Shown above the questions in interactive sections.
- Contains:
  - "Target(s)";
  - an IP:port value with a copy glyph;
  - "Time left: 90 min(s)";
  - a reset button and a red X;
  - a toggle row "Enable step-by-step solutions".

**Question card**

- Collapsed, it is one row: "Question 1", reward chips on the right ("+1" cube and "+10" points), and a chevron.
- Expanded, it shows:
  - the question text;
  - a single-line input "Write your answer";
  - a "Submit" button with a flag glyph, dimmed until there is input;
  - below them, two outline buttons: "Show Solution" (eye glyph, shown only when the solutions toggle is on) and "Hint" (bulb glyph).
- Answered questions collapse. The next one stays open.

**Feedback after an answer**

- A top-right toast: dark, with a green left bar, reading "Success / The answer you provided is correct!" and a close X.
- A bottom-right "Weekly Goal Started" card with "10/30 points" and a progress bar.

**Bottom bar, fixed**

- "← Previous", then centred "Section 6 / 30", then "+10", then "Next", then a lime "**Mark Complete & Next**".
- Clicking Mark Complete & Next saves the section, adds a green check in the Table of Contents, and opens the next section.

**Rules from the article text**

- "Answering Questions is mandatory to pass a section."
- Optional exercises hide details behind a "Reveal" button.

## Imagery treatment

- **Catalogue cards:** one glossy 3D object per module on a dark textured field. It is the same treatment everywhere and carries no information.
- **Module page:** the header has one framed art panel. The prose, the section list and the question area have no imagery.
- **Glyphs:** only small 14-16px glyphs are used for meaning (book, cube, list, flag, eye, bulb).

## Patterns worth taking for SparkWrist

These describe placement and behaviour only.

1. **Two-glyph section outline: reading or hands-on.** On a week's outline, each step row gets one small glyph for its kind (Read, Try in editor, Check, Project), plus its title, and a check once done.
   - *Kid:* knows what kind of work comes next.
   - *Parent:* sees most rows are hands-on.
2. **"PREVIEW" chip on the first step of Week 1, and the full text of that step public.** A parent who is not signed in can read a real lesson, not a pitch.
3. **"In this module, we will cover:" bullets above the outline, plus one sentence on how you finish.** For each SparkWrist week: 4-6 "You will" bullets and "You finish the week by turning in the project".
   - *Parent:* understands the week in 5 seconds.
4. **Question card mechanics.**
   - The card has an input, a Submit button that stays dimmed until something is typed, and a small Hint button.
   - It collapses to one row once answered, keeping the reward chip.
   - "Show answer" exists only when a leader switches it on for the class.
   - *Kid:* cannot submit by accident, and hints are a choice.
   - *Leader:* controls when answers appear.
5. **Fixed bottom bar: Previous · "Step 6 / 11" · Next · one primary "Mark complete and next".** This replaces SparkWrist's collapsed "See all 11 steps" `<details>` (site-audit §3.6).
   - *Kid:* always knows where they are and what the one main button does.
6. **Success toast with a plain full sentence ("Your answer is correct.")**, top right, which does not block the page.
   - *Kid:* gets instant confirmation without a modal to close.
7. **Table of Contents drawer with numbered weeks and checked steps.** The one place where progress lives.
   - It replaces SparkWrist's three repeated week lists (site-audit §0.4).
8. **Footer stat row on the course card: steps · requirement · reward.** For SparkWrist: "5 tasks · 1 project · 55 min".

**Do not take:**

- a 360-card single-page catalogue;
- descriptions cut mid-word with "...";
- certification-prep jargon in descriptions (syllabus codes like "A1, A2 ...");
- a points or currency economy (cubes) or weekly-goal pop-ups. A 6-week free club does not need a currency.
- an all-dark theme for the public pages parents read.

<!-- END learning-screens study -->
