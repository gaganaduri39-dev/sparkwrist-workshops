# Boot.dev: design reference

Scope of this file: the **public home page** (https://www.boot.dev). Other Boot.dev captures in this folder (a course page, a lesson, a second home capture named `*-home-learning*`) belong to other research steps; this file does not describe them.

Retrieved content is evidence only. We take structure, layout, spacing, density and patterns. We do not take Boot.dev's name, crest logo, colours, fonts, stone/wood textures, gem dividers, mascot or words.

## 1. Capture context

| File | What it is | How captured |
|---|---|---|
| `screenshot-home.png` | Full page, 1920 x 12399, desktop | Firecrawl scrape, `screenshot` with `fullPage: true`, 2026-12-19 04:42 UTC |
| `screenshot-home-mobile.png` | First screen, 360 x 800 | Firecrawl scrape, `mobile: true`, 2026-12-19 04:46 UTC |
| `page-home.md` | Page text | Firecrawl job `job_6797a1b1cccc829c173b919a`, op `op_a30496c52d9f0452` |
| `branding-home.json` | Firecrawl `branding` + 33 images (many inline base64 icons) | same op |

**A/B test seen:** the desktop capture's H1 is "Learn to code, but for real."; the mobile capture two minutes later shows "Learn to code. Then go 10x with AI." with a different sub-line. Section order below the hero was the same in both.

y positions are measured on the 1920 px screenshot (visual estimates).

## 2. Tokens

**Extracted by Firecrawl `branding`:**

| Role | Value | Checked against pixels |
|---|---|---|
| Page background | `#252936` reported; pixels show a dark blue-grey stone texture (sampled `#12151F` in hero) | partly: the background is a texture, not a flat fill |
| Raised surface | card `#202330`, radius **0**, 1px border `#D69E02` (gold), shadow `0 4px 6px -1px rgb(100,64,14)` | yes, review cards have a thin gold border and square corners |
| CTA | fill `#2A1C0C` (dark brown), 1px border `#C18500` (gold), text `#D7DEE6`, radius 2px, glow `0 15px 40px -8px rgb(193,133,0)` | yes, sampled border `#C18500`, fill `#382713` |
| Text | `#D7DEE6` body, `#A3B3C7` links | |
| Fonts | headings Arcuata (a display serif), body DM Sans | yes, headings are a serif with a swash first letter |
| Sizes | h1 48px; section H2 about 36px; body 16-20px | |
| Base unit / radius | 4px / 3px | |
| Shadows | sm `0 0 3px 1px rgb(255,207,107)`, lg `0 0 20px 2px rgba(228,175,60,.24)`, xl `0 15px 40px -8px rgb(193,133,0)` | the xl glow sits under every CTA |
| Section dividers | horizontal wooden bar about 8-10px tall across the full width; the first one carries a gem in the middle | image assets `woodendivider.*.webp`, `woodendividergem.*.webp` |

**Note:** everything that is interactive is gold-bordered. Everything else is grey text on dark. Corners are square almost everywhere.

## 3. Layout and section order (desktop 1920)

A single centred column. Text blocks are narrow (about 640px); grids are about 1150px (x≈384-1536). Sections alternate two dark textures and are split by the wooden bars.

| # | y (px) | Section | What is in it |
|---|---|---|---|
| 0 | 0-50 | Utility row | Left: "For Business", "For Schools". Right: "Sign In & Skip Demo ->". No nav menu at all |
| 1 | 80-216 | Crest logo | Centred |
| 2 | 260-540 | Hero | Centred H1 (one line), 2-line sub, one button "WRITE SOME CODE" (uppercase, letter-spaced, gold border, glow), under it "(it takes 2 minutes)" in small grey |
| 3 | 610-720 | Proof | 3 overlapping avatars + "Join 1,408,125 students from companies like", then 4 grey company wordmarks |
| 4 | 966 | Divider with gem | |
| 5 | 1060-1470 | "Mediocrity doesn't cut it anymore" | H2, 2-line sub, 3x2 grid of benefit items: small gold line icon, bold first line, grey second line ("Avoid tutorial hell / by writing a ton of code") |
| 6 | 1720-2080 | "Pick a Learning Path" | H2, sub, 3 outlined path cards (icon + name, 3-line description, "Explore the ... roadmap" link) |
| 7 | 2280-2620 | "Meet Boots, your programming mentor" | H2, sub, a 2-message chat transcript: learner avatar + question, mascot avatar + Socratic reply with inline code `take_damage` |
| 8 | 2860-4400 | Community | H2 with a live count, sub, 3 stat tiles (icon, big number, caption: "61.6M lessons completed", "404K courses completed", "12.5B XP earned"), 3x3 grid of review cards (quote, "Read full review", stars + "(5/5)", avatar, name, country, course link), pager "<- Prev / Showing 1-9 of 7842 / Next ->", the CTA again with "(it takes 2 minutes)", "or view more reviews" |
| 9 | 4600-5140 | "A proven path to a programming career" | H2, sub, a 2+1 bento of gold-bordered tiles (tech icons row; "Spend about 12 months if you're doing it part-time"; "There's no risk, cancel anytime / ...refund within 30 days") |
| 10 | 5340-6220 | Salaries | H2, source line ("...2025 Stack Overflow survey"), horizontal bar chart of 7 roles with salary labels, 2 paragraphs, CTA + "(it takes 2 minutes)" |
| 11 | 6520-7180 | "Don't just learn, prepare for real jobs" | H2, sub, paragraph, 2x2 benefit items (icon, title, 2-line text), "Just want to practice? Try our coding challenges here." |
| 12 | 7430-8220 | "Taught by the best" | H2, sub, 4 round teacher photos with names, then 10 course chips in 3 rows (4, 3, 3) (language icon, "Learn Python", "179 Lessons"), "and many more..." |
| 13 | 8440-9420 | "How do I learn to code?" | H2, sub, intro paragraph, 6-item numbered list with bold lead-ins, a guide link, CTA + "(it takes 2 minutes)" |
| 14 | 9660-11200 | FAQ | H2, sub, one gold-bordered accordion box with 9 questions (first open), CTA + "(it takes 2 minutes)" |
| 15 | 11600-12399 | Footer | 6 link columns (Platform, Languages, Subjects, Support, Pricing, Community), socials, crest, copyright, theme toggle |

The same CTA appears **5 times** (centres at y≈480, 4246, 6184, 9334, 11138), each time with "(it takes 2 minutes)" under it. There is no second CTA anywhere on the page.

**Mobile first screen:** "Sign In & Skip Demo ->" top right, crest, H1 on 2 lines, 2-line sub, the CTA at y≈368-418, "(it takes 2 minutes)" under it, then the gem divider. Nothing competes with the button.

## 4. Components (observed)

- **The single CTA:** about 240 x 52px, uppercase serif label with wide tracking, 1px gold border, dark fill, warm glow below. Always followed by a time promise in parentheses.
- **Benefit item:** no card. 20px line icon in the accent, bold line, grey line. Six of them read like a two-column list of promises.
- **Review card:** square corners, thin gold border, quote in the display serif, "Read full review" link, stars with "(5/5)" in text, round avatar, name, country, and the **course the reviewer took** as a link at the bottom. Includes 4/5 and critical reviews ("be more tip heavy especially on the quizzes").
- **Chat transcript:** two rows, avatar 40px left, message text right, the mentor's line in italics for the action ("*Adjusts wizard hat thoughtfully*"), inline code styled. No bubbles.
- **Stat tile:** outlined box, icon left, big number, small caption. Numbers are activity (lessons completed, XP earned), not marketing claims.
- **Course chip:** gold-bordered rectangle, language icon 40px, course name bold, "179 Lessons" small.
- **Accordion:** one bordered container, rows separated by gold hairlines, chevron right, question in the display serif.

## 5. Imagery treatment

- Full-page fantasy texture (stone, cracks, wood bars). Heavy theme, consistent everywhere.
- Real photos only for teachers (round crops) and reviewers (small avatars).
- Tech logos at full colour in chips.
- No product screenshots on the page. The learning experience is shown as a chat transcript and as a button that starts it.

## 6. Learning screens shown on the home page

The page shows no lesson screen. Its main CTA is the learning screen: "WRITE SOME CODE (it takes 2 minutes)" with "Sign In & Skip Demo" as the alternative implies the button starts a demo lesson before any account (inferred from the labels; the click was not followed in this capture). The mentor chat transcript (section 7) is the only depiction of the in-lesson help.

## 7. What does not work (do not copy)

- The fantasy texture, crest and serif display font: strong for adult gamers, but a parent sees "video game", and it is exactly the kind of heavy theming we are moving away from.
- Salary bar chart and "for 1% the price of college": career-sales content with no SparkWrist equivalent.
- 12,400px page. The same CTA five times is fine; the length is not.

## 8. Gaps

- Where "WRITE SOME CODE" leads was not observed (no click actions in this capture).
- Hover/focus states and the accordion motion not observed.
- Background is a texture; "background" tokens are approximate.

## 9. Patterns worth taking for SparkWrist

1. **One action, repeated, with a time promise under it.** The same single button after every major section, each time with "(it takes 2 minutes)". For SparkWrist's parent sign-up: "Sign up (takes 2 minutes)". Why: a parent knows the cost before clicking; a single repeated action removes the "which button?" problem our audit found (7 different sign-up placements).
2. **Try before account.** The main button starts the activity; "Sign in & skip" is the small alternative top right. For SparkWrist: the home page's runnable Python editor is our version; put "Run this" first and "Make your account" after the first successful run. Why: a 12-year-old who has just made the computer print their name is already hooked.
3. **Reviews that name what the reviewer did.** Each review card ends with the course taken as a link, and includes a few 4/5 and critical ones. For SparkWrist (after the first cohort): quotes that end with "Week 3: Cipher machine". Why: specific beats glowing; a parent trusts mixed reviews more than perfect ones.
4. **Stats as activity, not claims.** "61.6M lessons completed", "12.5B XP earned". For SparkWrist: "38 projects turned in", "112 cans collected" once real. Why: activity numbers prove the thing is running.
5. **Mentor help shown as a 2-line transcript, not described.** A student question and a guiding reply that asks a question back. For SparkWrist's "Ask a leader" or hints: show one real exchange. Why: shows a parent the help does not just hand out answers; shows a kid what asking looks like.
6. **Benefit items without cards.** Icon, bold line, grey line, in a 3x2 grid. Why: denser and calmer than floating cards; reads like a checklist.
7. **No top nav on the home page**, only a utility row (audience links left, sign in right). Why: every element points at the one action. Useful for a single-purpose page like our sign-up landing.

---

<!-- BEGIN learning-screens study (catalog, lessons, editor, login) -->

# Boot.dev: learning screens (course page, public lesson with editor)

This study covers the course overview page and one public lesson page with the code editor, on desktop and phone. It does not cover the marketing home page.

All values below describe Boot.dev and are recorded only as evidence of structure. Do not reuse Boot.dev's colours, fonts, stone texture, mascot, game items, names or words.

## Sources and capture context

| Page | URL | Files in this folder |
|---|---|---|
| Course overview | https://www.boot.dev/courses/learn-python-beginners | `screenshot-course-learn-python-beginners.png` (1920x8434), `branding-course-learn-python-beginners.json`, `page-course-learn-python-beginners.md` |
| **Public lesson page** (Chapter 1, Lesson 1) | https://www.boot.dev/lessons/78b4646f-85aa-42c7-ba46-faec2f0902a9 | `screenshot-lesson-welcome-python.png` (1920x1080), `screenshot-lesson-welcome-python-mobile.png` (360x800), `branding-lesson-welcome-python.json`, `page-lesson-welcome-python.md` |
| Home (used only to find the lesson link) | https://www.boot.dev | `branding-home-learning.json`, `page-home-learning.md` (no screenshot from this study) |

**How the lesson URL was found.** The home page's links led to the course page (`/courses/learn-python-beginners`). That page links to its first lesson, `/lessons/78b4646f-…`.

**Capture details**
- Captured 2026-12-19, 04:41-04:56 UTC.
- Tool: Firecrawl scrape (branding, markdown, images, links) plus a full-page screenshot.
- Lesson pages used waitFor 5-6 s. The phone capture used Firecrawl's `mobile: true` (360x800).
- All captures were logged out.

**Gap: nothing interactive could be captured while logged out.**
- The lesson shows "Interactive features are locked while logged out."
- So Run output, Submit results, test feedback and XP gain were not captured.
- The editor, its buttons and the lesson navigation are visible.

## Tokens

"Extracted" values come from the branding JSON. "Visual" values are estimated from the screenshots.

| Role | Value | Source |
|---|---|---|
| Page background | `#202330` / `#252936`, overlaid with a dark cracked-stone texture image | extracted + visual |
| Text | `#D7DEE6` (headings), `#A3B3C7` (body) | extracted |
| Accent | `#D69E02` (gold): Submit pill, Sign In pill, glow on current-course dot | extracted + visual |
| CTA "WRITE SOME CODE" | gold border (`#FDDF8F`), dark fill, uppercase letter-spaced | extracted + visual |
| Section dividers | bronze/gold horizontal bars with a centred gem ornament | visual |
| Fonts | DM Sans (UI and body); Arcuata (display serif, fantasy style, headings) | extracted |
| Sizes | course H1 48px; lesson H1 32px; h2 20-25.6px; body 14px | extracted |
| Radius | 4px (cards, inputs); pill buttons fully rounded (Sign In, Submit, Run, Solution, next arrow) | extracted / visual |
| Card | `#202330`, 1px `#D69E02` border, radius 0, padding 24px, brown drop shadow | extracted (course `card`) |
| Spacing base | 4px | extracted |

## Layout and components

### 1. Course overview (`/courses/learn-python-beginners`)

Sections, top to bottom:

**1. Nav.** Logo, 5 centred links (Courses, Practice, Pricing, Leaderboard, Community), a settings icon, and a gold "Sign In" pill.

**2. Hero.** Three columns on one row:
- Left: an **author block** with a mascot avatar, "Author", the team name and a 3-line bio.
- Centre:
  - H1 and a 3-line description;
  - the CTA "WRITE SOME CODE" with a "Browse Lessons" text link under it;
  - "4.8 ★★★★★ 13,031" ratings;
  - "Join 927,399 students from companies like" followed by 4 company logos.
- Right: a **facts grid** of 2 columns x 3 rows. Each fact is an icon, a small grey label and a value:
  - Skill level: Beginner
  - Duration: 30 hours
  - Price: 3 chapters free
  - Chapters: 15
  - Certificate: With membership
  - Lessons: 167

**3. Bronze divider**, then "What you'll learn in this Python course". It is one centred paragraph that ends with "XP, streaks, and quests keep you coming back."

**4. Syllabus.**
- A sub-line reads "15 chapters · 167 lessons · 30 hours".
- Then **15 numbered rows**, separated by hairlines. Each row has:
  - the number, about 20px;
  - the chapter title, with a one-line description under it;
  - on the right, "11 lessons".
- A "Browse Lessons" link closes the syllabus.

**5. "Part of 3 learning paths".**
- Three outlined cards. Each has a title, a 2-line description and "Course 1 of 24".
- Under that is a grid of small course dots. The current course glows gold.
- Each card ends with "Explore the full path →".

**6. Remaining sections.** Reviews, then FAQ, then footer.

### 2. Lesson page, desktop (1920x1080, fixed panes)

**Nav.** Same as the course page.

**Lesson toolbar** (about 50px tall), from left to right:
- Inventory/game icons: armor, streak embers, potions, quest.
- A centred row of **11 progress dots**, one per lesson in the chapter. The current dot is ringed.
- A **chapter select** ("CH1: Introduction ▾").
- A **lesson select** ("L1: Welcome to Learn Pyt… ▾").
- A round **next arrow** button.

**Body:** a 50/50 split.

*Left, the instructions:*
1. Italic notice: "This lesson is part of Learn Python for Beginners. Interactive features are locked while logged out. Log in to continue."
2. H1 in the display serif.
3. Banner image, 800x200.
4. H2 "Let's Build a Game", followed by one sentence that sets a story frame: the whole course builds features for a text RPG.
5. H2 **"Assignment"**, a numbered list that names each button with an inline chip:
   - "Press the gray `▶ Run` button to run the code I wrote for you."
   - "Press the gold `▶ Submit` button to run *and submit* the code."
6. "Press the right arrow `-->` at the top right of the screen to go to the next lesson."

*Right, the editor and output:*
- The editor takes about 60% of the height. It is prefilled with `print("Welcome to Fantasy Quest!")` and has line numbers.
- An **action bar** of pills sits under the editor:
  - gold **"▷ Submit"**;
  - grey **"▷ Run"**;
  - **"👁 Solution"**.
- An empty output area fills the rest of the height.

### 3. Lesson page on a phone (360x800)

- **Top row:** hamburger, settings icon, "Sign In".
- **Toolbar row:** quest icon, "CH1 ▾", "L1 ▾" and the next arrow.
- **Content:** the lesson.
- **Bottom tab bar:** two equal tabs, **"Lesson | Code"**. The lesson text itself says: "Tap the `Code` tab at the bottom of the screen to switch to the code editor."

## Imagery treatment

- **Whole site:** themed as a fantasy game.
  - Stone texture on every background.
  - Display serif headings.
  - Bronze dividers with gem ornaments.
  - A mascot (a bear in a wizard hat) as the author avatar.
  - Inventory items in the lesson toolbar.
- **Lesson content:** one banner image per lesson at most.
- **Editor and output:** plain, with no theme graphics.

## Patterns worth taking for SparkWrist

Structural only.

1. **Two run verbs with two visual weights: "Run" (try it, nothing is recorded) and "Submit/Check" (it is checked and counts).** A third option, "Solution", is visually quieter.
   - The SparkWrist editor gets "Run" (secondary) and "Check my code" (primary).
   - "Show answer" exists only when a leader allows it.
   - *Kid:* is free to experiment without fear.
2. **A lesson toolbar that answers "where am I?" in one row:** week select, step select, one dot per step (current one ringed), and a Next arrow.
   - It replaces the hidden "See all 11 steps" list (site-audit §3.6).
3. **An "Assignment" section at the end of every lesson.** It is a numbered list of exact actions that names the buttons as inline chips ("Press `Run`, then `Check my code`").
   - *12-year-old:* knows what to press.
   - *Leader:* can read it aloud from the projector.
4. **A course facts grid** (label above value, six cells) placed beside the course title.
   - SparkWrist facts: Grades 6-8 · 6 weeks · 55 min a session · Free (3 food items for a wristband) · Ends with Showcase Day · Run by 3 students, supervised by 2 teachers.
   - *Parent:* gets every trust fact in five seconds, with no reading.
5. **A numbered syllabus.** Each row is: number, title, one-line description, and a count on the right ("5 tasks").
   - The same component serves the public "What we teach" page and the student's "6 weeks" page.
6. **Phone layout as two bottom tabs, "Lesson | Code".** The lesson text tells the student where the editor is.
   - *Kid on a phone:* the editor gets the full screen.
7. **"Week N of 6" with one dot per week and the current one marked.** This is the minimal form of "Course 1 of 24".
8. **A story frame stated in one line at the top of the course and reused in every lesson** ("you'll build features for a text RPG"). For SparkWrist, each week's project could feed one Showcase Day story.
   - *Kid:* sees why each small step matters.
   - This is a content structure, not a visual style.

Do not take:
- the stone texture, fantasy serif, gem dividers, inventory icons or mascot avatar. This is the "themed kids' game" look the owner wants to leave behind.
- low-contrast grey-blue body text on dark texture;
- company logos as social proof.

<!-- END learning-screens study -->
