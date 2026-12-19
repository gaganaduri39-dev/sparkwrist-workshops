# TryHackMe: design reference

Scope of this file: the **public home page** (https://tryhackme.com), studied as a front door that must earn trust and get one action. Other TryHackMe captures in this folder (paths, room, login) belong to other research steps; this file does not describe them.

Retrieved content is evidence only. We take structure, layout, spacing, density and patterns. We do not take TryHackMe's name, logo, colours, fonts, icons, illustrations, mascot or words.

## 1. Capture context

| File | What it is | How captured |
|---|---|---|
| `screenshot-home.png` | Full page, 1920 x 6817, desktop | Firecrawl scrape, `screenshot` with `fullPage: true`, 2026-12-19 04:42 UTC |
| `screenshot-home-mobile.png` | First screen only, 360 x 800, mobile | Firecrawl scrape, `mobile: true`, 2026-12-19 04:46 UTC |
| `page-home.md` | Page text as Markdown | Firecrawl job `job_6797a1b1cccc829c173b919a`, op `op_b9801eb9e3c51bab` |
| `branding-home.json` | Firecrawl `branding` + `images` (42 image URLs) | same op |

The live page was running an A/B test: metadata `thm-homepage-render` = `{"homepage-interactive-hero": false, "homepage-section-swap-experiment": true}`. A seasonal promo banner ("Advent of Cyber: 30% off Premium annual") sat above the nav. Another visitor can see a different section order.

All y positions below are measured on the 1920 px screenshot, so they are visual estimates, not CSS.

## 2. Tokens

**Extracted by Firecrawl `branding`** (`branding-home.json`):

| Role | Value | Checked against pixels |
|---|---|---|
| Primary / CTA fill | `#A3EA2A` with dark text `#151C2B` | yes, "Join for FREE" and "Enroll in Path" chips are lime with dark text |
| Ink / dark surface | `#151C2B` | yes, hero background sampled `#151C2B` |
| Page background | `#F9F9FB` | yes, sampled `#F9F9FB` |
| Stats band | not in branding | sampled `#E6ECF9` (pale blue strip under hero) |
| Active filter pill | not in branding | sampled `#2D67E7` (blue "All" pill) |
| Card | `#FFFFFF`, 1px `#EEEFF2` border, radius 10px, padding 16/16/25 | yes |
| Buttons | radius 5px, no shadow | yes |
| Shadows | md `0 3px 13px rgba(21,28,43,.07)`, lg `0 1px 6px rgba(0,0,0,.06), 0 2px 32px rgba(0,0,0,.16)` | md is visible on cards, very soft |
| Fonts | headings Ubuntu, body Source Sans Pro | consistent with glyphs in screenshot |
| Sizes | h1 54px, h2 36px, h3 16px | h1 visually about 54px; "body 24px" in branding is the hero sub-line, not running body text |
| Spacing | base unit 4px | |

**Note on the colour system:** two accent families, used for different jobs. Lime = "do this" (every CTA). Blue = "you are here" (selected filter, links like "Explore our learning catalogue"). Difficulty labels use a third set: green "Easy", orange "Intermediate", each with a three-bar signal icon.

## 3. Layout and section order (desktop 1920)

Content column: about 1300px wide (x≈310 to 1610), centred.

| # | y (px) | Section | What is in it |
|---|---|---|---|
| 0 | 0-94 | Promo banner | Seasonal illustration, one line of offer text, one small CTA, close "x" |
| 1 | 94-180 | Nav | Logo left; 9 icon-over-label items (Learn, Practice, Compete, ...); search icon; "Log In" outline + "Join for FREE" lime |
| 2 | 180-836 | Hero, dark | H1 two lines left-aligned, one sub-line, two buttons ("Join for FREE" lime + "Continue with Google" white), two green ticks ("Beginner-friendly", "Guides and challenges"); 3D character illustration right; wireframe-terrain graphic along the bottom edge |
| 3 | 836-952 | Stats strip | 4 equal columns: big number + small caption ("9+ million / People learning cyber security", "Zero to expert / on one platform", "1,400+ / hands-on labs", "New content / added every week") |
| 4 | 1000-1760 | Path picker | Centred H2, 4 filter pills by level ("All", "Starting from scratch", "Already know the basics", "Upskilling for experts"), then a grey panel: left vertical list of job roles, right a 4-up card carousel with 13 dots; under it "Looking for something else? Explore our learning catalogue" |
| 5 | 1860-2470 | "Train like a real hacker" | H2, one sub-line, one lime CTA, then a 2-column: left 3 stacked feature rows (first one open with text, others collapsed), right a dark terminal window typing a command |
| 6 | 2600-3570 | AI tutor | H2 + 2 lines, then 2x2 cards, each a cropped product UI over a title and 2-line description |
| 7 | 3680-4400 | Social proof | H2 left + giant green counter right ("9,788,354 Registered Learners"), greyscale customer logo row, testimonial carousel (4 visible, mix of tweets with stars and "Success story" cards with job title) |
| 8 | 4540-5630 | Audience panels | Two tinted panels, same structure: eyebrow chip ("For Business" / "For Education"), H3, 1 paragraph, 3 bullets, one CTA, one tick line; product screenshot right |
| 9 | 5710-6128 | Closing CTA, dark | Centred H2 "Join 9+ million...", one line ("Free, in your browser, no experience needed."), same two buttons as hero |
| 10 | 6128-6756 | Footer, dark | 4 link columns + logo, one-line company description, postal address, ISO 27001 note, socials |

**Mobile first screen (360 x 800):** the promo banner takes the top 170px. Nav collapses to hamburger + search + "Log In" + "Join for FREE" (both CTAs stay visible in the bar). The H1 wraps to 3 lines, the two CTAs become full-width stacked bars at y≈540-620, the two ticks sit under them, and the hero art is pushed below the fold. The primary action is visible without scrolling.

## 4. Components (observed)

- **Path card** (zoomed crop, y≈1240-1700): white card, radius 10, 1px border. Square artwork on top (each path has its own colour field), then a difficulty line (signal-bar icon + "Easy"/"Intermediate" in the difficulty colour), path title in bold 16px, then a small lime "Enroll in Path" chip pinned to the bottom. A "NEW 2026" pill can overlay the art. No description text, no price. Four cards per view, carousel dots under.
- **Level filter pills**: 4 pills, one filled blue (selected), others grey. They are written in the learner's words ("Starting from scratch"), not in the catalogue's words ("Beginner").
- **Feature accordion + live terminal**: three stacked rows with a small icon square; only the active row shows its paragraph. The right side is a fake terminal (window chrome, prompt `user@thm:~#`, a typed command). It shows the activity, not a picture of a person doing it.
- **AI tutor cards** (zoomed crop, y≈2760-3570): each card's top half is a cropped, real-looking piece of the learning UI: a hint toast ("I noticed you ran 'Whoami' three times. You're close..."), a True/False recap question with radio rows and a progress dot row, a stacked "Win / Improvement" feedback list with a green tick line, and a vertical checklist of next rooms with the current one highlighted in blue.
- **Stat strip**: numbers in 24-28px bold, captions in 13px grey, no icons, no cards. A flat band, not floating cards.
- **Testimonial card**: two variants on one carousel. (a) tweet: 5 stars, name and @handle, quote, avatar initial. (b) "Success story": label, job title in italics, one quoted sentence, name, "Read more" link.

## 5. Imagery treatment

- One 3D character in the hero only. The rest of the page uses **product UI crops** (AI tutor cards, business dashboard, education "upload curriculum" view) and a **fake terminal**.
- Path artwork: one square illustration per path, each with its own solid colour field. Used as recognisable "covers".
- Customer logos are shown greyscale at low contrast.
- No stock photos of people anywhere on the page. Real people appear only as avatar initials or small photos in testimonials.

## 6. Learning screens shown on the home page

The home page never shows a full room or lesson screen. It shows four **pieces** of the learning experience (section 6): an in-context hint, a quick recap quiz, an after-room feedback list (Win / Improvement), and a next-steps checklist with the current item highlighted. Each piece is about 370 x 200px, cropped tight so the one idea is readable at a glance.

## 7. What does not work (do not copy)

- The seasonal promo banner pushes the H1 down by 170px on mobile and makes the first impression a discount, not the product.
- Nine top-level nav items with icons above labels: dense for a first-time visitor.
- The hero sub-line ("Hands-on cyber security training through real-world scenarios") does not say who it is for or what happens first.

## 8. Gaps

- Hover states, carousel motion and the terminal typing animation were not observed (static capture).
- Branding reports "body 24px", which is the hero sub-line; running body text looks about 15-16px but was not measured in CSS.
- The control version of the A/B test was not captured.

## 9. Patterns worth taking for SparkWrist

1. **Two-CTA hero that both lead to the same place, plus two tick lines under them.** Position: directly under the sub-line, left-aligned. For SparkWrist: one filled "Sign up (parents)" button and one quieter alternative, then two ticks with the reassurances a parent scans for ("Free", "After school at Bridgeland High School"). Why: a parent reads the ticks in under two seconds; a 12-year-old sees one obvious button.
2. **A flat numbers strip right under the hero.** Four columns, number over caption, no cards, no icons. For SparkWrist the numbers are facts, not vanity: "6 weeks", "6 projects", "3 food items", "1 Showcase Day". Why: a parent gets the shape of the commitment in one line.
3. **Filter pills written in the learner's words.** "Starting from scratch / Already know the basics". For SparkWrist: "Never coded" / "Done a little Scratch" to tell a kid where they start. Why: a 12-year-old recognises themselves faster than they decode "Beginner / Intermediate".
4. **Show pieces of the real learning UI, cropped tight, instead of illustrations.** One idea per crop (a hint, a quiz question, a feedback list, a checklist). For SparkWrist: crop our real code-lab pass message, a quiz result, a graded project comment, the week checklist. Why: it proves the product exists, and it is what the AI-made look lacks.
5. **Difficulty as a word plus a 3-step signal icon** on every card. For SparkWrist weeks: a small "Week 1 of 6" or difficulty marker on each week card. Why: kids compare at a glance; parents see progression.
6. **Audience panels with identical structure** (eyebrow chip, heading, 3 bullets, one CTA). For SparkWrist: "For parents" and "For teachers and leaders" panels low on the page. Why: each audience finds its own section without the hero trying to serve everyone.
7. **Closing band repeats the hero's exact buttons** with a one-line summary of the deal. Why: the last screen a parent sees is the same decision as the first.

---

<!-- BEGIN learning-screens study (catalog, lessons, editor, login) -->

# TryHackMe: learning screens (catalog, lesson room, login)

Study focus: the screens a learner uses (path catalog, a lesson "room" with check questions, login), not the marketing home page.
All values below are evidence about TryHackMe. They are recorded for structure only. Do not reuse TryHackMe's colours, fonts, icons, art, names or words in SparkWrist.

## Sources and capture context

| Page | URL | Files in this folder |
|---|---|---|
| Path catalog | https://tryhackme.com/paths | `screenshot-paths.png` (1920x3417), `branding-paths.json`, `page-paths.md` |
| Lesson room with questions | https://tryhackme.com/room/offensivesecurityintro | `screenshot-room-offensivesecurityintro.png` (1920x1955), `branding-room-offensivesecurityintro.json`, `page-room-offensivesecurityintro.md` |
| Login | https://tryhackme.com/login | `screenshot-login.png` (1920x1140), `branding-login.json`, `page-login.md` |

- Captured 2026-12-19, 04:41-04:42 UTC, with Firecrawl scrape (formats: branding, markdown, images, links; separate full-page screenshot call, waitFor 2.5-3 s). Logged out. Desktop viewport 1920 px wide. No mobile capture for these three pages.
- A seasonal promo banner (winter scene, "30% off") was on the catalog and login at capture time. It is a campaign, not part of the system.
- `branding-*.json` also holds `_pageImages` and `_pageLinks` (the page's image and link inventory) and `_capture` (URL, time, warnings).

**Gap: answering needs a login.** The public room shows the question card, but with a "Signup/Login to answer" button where the answer field and Submit button would be. The logged-in states (typed answer, wrong answer, correct answer, task circle filling in) were not captured. A Firecrawl search for a public help article showing them found only third-party write-ups, so none was captured. Everything below about answering is what the public page shows.

## Tokens

Extracted = read from `branding-*.json`. Visual = estimated from the screenshot pixels, not CSS.

| Role | Value | Source |
|---|---|---|
| Header band, task bars, nav | `#212C42` (navy) | extracted (room `colors.primary`) |
| Deepest ink / button text | `#151C2B`, body ink `#1C2538` | extracted |
| Page background | `#F9F9FB` | extracted |
| Primary action fill | `#A3EA2A` (lime), dark text `#151C2B` | extracted (`buttonPrimary`) |
| Link on login | `#26890C` (green) | extracted (login `colors.link`) |
| Task number text and open-task left bar | `rgb(235,0,55)` (red) | extracted (`shadows.inner: inset 16px 0 0 -7px rgb(235,0,55)`) plus visual |
| Logged-out notice bar | pale blue, about `#E3E9F8` | visual |
| Difficulty colours | Easy green, Intermediate orange, Hard red | visual (catalog cards) |
| Fonts | Headings Ubuntu; body Source Sans Pro | extracted |
| Sizes | h1 54px (catalog hero), h2 32px, body 16px; room title about 32px | extracted / visual |
| Radius | buttons and inputs 5px; cards 5-8px | extracted |
| Spacing base | 4px | extracted |
| Card shadow | `0 3px 13px rgba(21,28,43,0.07)` | extracted |
| Login card | white, radius 5px, padding 32px, about 490px wide | extracted (padding, radius) / visual (width) |

## Layout and components

### 1. Path catalog (`/paths`)

Section order: promo banner, then the global nav, a navy hero band, the card grid and the footer.

- **Global nav:** logo, then 9 items, each an icon above a label (Learn, Practice, Compete ...). Right side: search icon, "Log In" (outline) and "Join for FREE" (lime fill).
- **Hero band:** about 280px tall, navy. One centred H1 "Learning Paths" and a 2-line description. No art.
- **Grid:** 4 columns in a container about 1290px wide, with about 24px gutters (visual). 22 cards. There are no filters, no search and no sort.
- **Card:** white, about 305px wide. The top art block (about 185px tall) is a single flat saturated colour field (purple, blue, red, orange, green or grey) holding one centred 3D object. Below it:
  - the title (about 18px);
  - a 2-3 line grey description;
  - a difficulty marker pinned bottom-left: a 4-bar signal glyph plus one word ("Easy", "Intermediate", "Hard"), both in the level colour.
- **What a card leaves out:** duration, lesson count and progress.
- **Retired items stay listed** with "(Legacy)" in the title and a description that says what replaced them.

### 2. Lesson room (`/room/offensivesecurityintro`)

Section order: nav, room header band, logged-out notice, task accordion, then a sign-up block and the footer.

- **Room header band (navy):**
  - "← Back to all walkthroughs";
  - a small square room icon left of the H1;
  - a one-line promise ("Hack your first website (legally in a safe environment) and experience an ethical hacker's job.");
  - a **meta row**: green difficulty bars, a clock with "5 min", and a people glyph with "5,517,083";
  - an action row of outline buttons on the navy: "Help ▾", "👍 6132 Recommend", "ⓘ Room Info".
  - The right 35% is a decorative illustration (red and black computers) bleeding off the edge.
- **Logged-out notice:** a container-width pale-blue bar reading "To access material, start machines and answer questions login." The content is still shown. It is not a gate.
- **Task accordion:** 4 tasks; Task 1 is open on load.
  - Collapsed header: a dark navy bar about 50px tall. Left to right: "Task N" in red, an empty circle (the task's completion status), the task title in white, then on the right a green "browser window" icon when the task includes a lab, and a chevron.
  - Open task: white body with a red 5px left bar. Prose paragraphs come first. Then a section label **"Answer the questions below"** in red, with a hairline running to the right edge.
  - Then the question card: light grey, 1px border, radius about 8px. It holds the question text, then full-width white option rows with a radio circle at the left (Task 1 is two-option multiple choice), then a **square hint button** (lightbulb, orange outline) left of the answer button.
  - Inner structure of the later tasks (`page-room-offensivesecurityintro.md`): sub-headings "Goal", "Open the Terminal", "Finding Hidden Pages"; one fenced code block (`dirb http://fakebank.thm`); then the questions.
  - Later questions are free text with exact answers: "What is the other hidden URL?", and "Enter the green words as the answer (ALL CAPS)".
- **Bottom of page (logged out):** "Ready to learn Cyber Security?" with three stacked buttons: Continue with email, Google or LinkedIn.

### 3. Login (`/login`)

- The global nav stays. One white card, about 490px wide, sits centred about 45px below the nav. There is no illustration, mascot or marketing copy.
- Order inside the card:
  1. Left-aligned "Welcome back!" (about 32px), then "Sign into your account" in grey.
  2. A visible label above each input: "Username or email", "Password".
  3. The first input is focused on load (blue 1px border, placeholder `example@example.com`).
  4. The password field has an eye toggle inside its right edge.
  5. "Forgot password?" sits directly under the password field.
  6. A full-width lime "Log in" button.
  7. A small reCAPTCHA note.
  8. "Having trouble logging in? Send magic link".
  9. An "Or" divider.
  10. Three full-width outline buttons with a 1px lime border (Google, LinkedIn, SSO).
  11. "Don't have an account? Sign up."

## Imagery treatment

- Art appears in only three places:
  1. catalog card tops, as one object on a flat colour field;
  2. the small square icon beside the room title;
  3. one decorative illustration in the room header's right third.
- Inside task bodies the only images are real screenshots of the tool the learner must click (the terminal icon, the browser URL bar).
- The login page has no imagery at all.

## Patterns worth taking for SparkWrist

Structure only. These describe placement and behaviour, not TryHackMe's look.

1. **Numbered task accordion with a status circle in every header.** On a SparkWrist week page, each of the week's activities is one header row: number, title, a status circle (empty or done), and a small "uses the editor" glyph when the task has code. The open task's content shows inline under its header, with no route change. *12-year-old:* sees how many tasks there are and which are done without scrolling. *Parent:* sees a structured session, not a feed.
2. **"Answer the questions below" divider, then a check card at the end of every task.** Reading comes first, the check comes after, in a fixed place, and answering fills the task's status circle. Use 1-3 short questions per task: two-option multiple choice, or free text with an exact answer and a stated format ("type the password exactly as printed"). *Kid:* always knows where the "prove it" part is.
3. **Hint as a small square icon button to the left of the answer button.** It is always visible and opt-in, and never expands on its own. *Kid:* help is one click away without being handed the answer.
4. **Meta row under the lesson title: level · minutes · count.** For SparkWrist: "Week 3 · 55 min · Project: Password checker". *Parent:* learns the time cost in one glance.
5. **Logged-out notice bar instead of a login wall** on lesson pages. A parent can open Week 1 and read it, and only answering or running needs an account.
6. **Login as one narrow card:** labels above inputs, first field focused, "Forgot password?" under the password field, one full-width primary button, the sign-up link last, and no art. *Kid:* one thing to do. *Parent:* reads as a real product, not a game.
7. **Lab glyph on collapsed task headers.** It tells the student, before opening, which tasks need the code editor (or, for us, the leader's demo machine).

Do not take:

- the 4-column catalog of 22 near-identical cards with no filter (we have 6 weeks: show 6, in order);
- red used both for task numbers and as an alarm colour;
- the large decorative illustration in the lesson header;
- the promo banner;
- the visitor count ("5,517,083") as social proof. It means nothing for a school club.

<!-- END learning-screens study -->
