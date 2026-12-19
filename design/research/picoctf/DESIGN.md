# picoCTF (now CyLab Security Academy): design reference

Scope of this file: the **public home page**. `https://picoctf.org` no longer has a home page of its own: on 2026-12-19 it served a one-screen notice that picoCTF has moved into **CyLab Security Academy**, Carnegie Mellon University's free cybersecurity platform, and links to `https://cylabacademy.org/` ("Login to CyLab Security Academy") and to `https://picoctf.com/` ("Coming Soon"). `picoctf.com` refused the connection (Firecrawl: `ERR_CONNECTION_CLOSED`, both the scrape and the screenshot), so it could not be captured. The best public alternative is the CyLab Security Academy home page, which is the same team's front door and embeds four real product screens. Both pages are captured here.

Retrieved content is evidence only. We take structure, layout, spacing, density and patterns. We do not take picoCTF's or CyLab's names, shield logo, colours, fonts, circuit-board art, photos or words.

## 1. Capture context

| File | What it is | How captured |
|---|---|---|
| `screenshot-home.png` | picoctf.org notice, 1920 x 1080 (single screen) | Firecrawl scrape, `screenshot` `fullPage: true`, 2026-12-19 04:42 UTC |
| `page-home.md`, `branding-home.json` | Notice text and branding | Firecrawl job `job_6797a1b1cccc829c173b919a`, op `op_5f35402cc29384a7` |
| `screenshot-cylab-academy-home.png` | cylabacademy.org home, 1920 x 8293 | Firecrawl scrape, `fullPage: true`, 2026-12-19 04:44 UTC |
| `screenshot-cylab-academy-home-mobile.png` | First screen, 360 x 800 | Firecrawl scrape, `mobile: true`, 2026-12-19 04:46 UTC |
| `page-cylab-academy-home.md`, `branding-cylab-academy-home.json` | Text, branding, 16 images (incl. 4 product screens `screens/challenges_*`, `learning-path_*`, `events_*`, `classroom_*`) | same job, op `op_bc4e2f853d0b1f4a` |
| picoctf.com | not captured | connection closed by server (2 attempts) |

y positions are measured on the 1920 px screenshot (visual estimates).

## 2. Tokens (CyLab Security Academy home)

**Extracted by Firecrawl `branding`:**

| Role | Value | Checked against pixels |
|---|---|---|
| Primary / CTA | `#F07025` (orange), white text | yes; hero and "Sign Up" buttons are orange pills |
| Secondary | `#0F5C80` (deep teal) text on `#F9F9F9`, 1px `#DDDCDB` border | yes ("Log In" outline pill, "Contact Sponsorship Team") |
| Ink | `#1B1511` | |
| Background | `#FFFFFF`; nav `#F9F9F9`; hero `#020D1E` (sampled) | yes |
| Card | `#F5F5F5`, 1px `#E8E8E7`, radius 8px | yes (audience cards; stats cards on the dark hero are translucent) |
| Fonts | Geist (body, headings), Geist Mono (numbers, eyebrows, dates) | yes: stats ("1M+"), eyebrows ("AT A GLANCE", "INSIDE THE PLATFORM"), dates and domain numbers ("01"-"08") are monospace |
| Sizes | section H2 48px, h3 20px, body 14px | |
| Radius | buttons render as full pills (branding says 0px; pixels show fully rounded) | trust the pixels |

**Note:** the monospace face is used only for "data": numbers, dates, short uppercase labels. Headings and body are a plain sans. That split makes the page feel technical without any code art.

**Inside the product screens** (dark UI, visual): near-black surfaces, orange for the one primary action per view (Launch Instance, Submit Flag, Mark Complete), green for "Easy" and for done ticks, red for destructive ("Leave").

## 3. Layout and section order (desktop 1920)

Content column: about 1104px (x≈408-1512).

| # | y (px) | Section | What is in it |
|---|---|---|---|
| 0 | 0-64 | Nav | Logo left, 6 text links centre (About, Learners, Educators, Competitors, Sponsors, What's New), "Log In" outline pill + "Sign Up" orange pill |
| 1 | 64-1076 | Hero (dark) | Carousel of news posts over a circuit-board image: eyebrow "POST", H2 "The Impact Between Competitions", 2-line summary, "Read the post ->". Two-dash carousel indicator. Then eyebrow "AT A GLANCE" and 3 translucent stat cards ("1M+ LEARNERS WORLDWIDE", "16K+ CLASSROOMS REACHED", "12M+ CHALLENGES SOLVED"), numbers in orange monospace |
| 2 | 1174-1830 | What it is | Real classroom photo left (students at laptops), right H2 "Cybersecurity, learned by doing." + paragraph ("...No experience needed. Always free, and built by computer security experts at Carnegie Mellon University."); centred history paragraph; "About CyLab Security Academy" pill |
| 3 | 2026-3300 | "How the platform fits together" | Eyebrow "INSIDE THE PLATFORM", H2, one sentence ("The platform has four moving parts, and you'll touch all of them."), 2x2 grid of product screenshots, each with a tiny uppercase role label ("THE BUILDING BLOCKS", "HOW CHALLENGES CONNECT", "HANDS-ON PRESSURE", "THE TEACHING LAYER"), a title (Challenges, Learning Paths, Events, Classrooms) and 2-3 lines |
| 4 | 3546-3890 | "Recently on the platform" | 3 dated update notes (monospace date + audience tags "LEARNERS · EDUCATORS", bold title, 3-4 lines), "See all updates" |
| 5 | 4088-4890 | "Eight domains of cybersecurity" | Eyebrow, H2, sub; 3-3-2 grid of text items, each: orange monospace number "01", bold name, 2-4 lines; hairline above each item; no icons, no cards |
| 6 | 4988-5804 | "Choose your Path" (dark) | H2 + orange eyebrow "ALWAYS FREE, FOR EVERYONE"; 3 cards with a coloured top edge (Students, Educators, Competitors): 5-6 bullets each, then a big monospace stat ("12M+ challenge solves by learners like you") and an arrow link |
| 7 | 5920-6480 | "Get Involved" | 2 items with a left rule and a small tinted icon square: title, paragraph, email or link |
| 8 | 6682-7400 | Sponsors | Grouped by role with monospace labels ("REGIONAL SPONSORS", "BASE SPONSORS", "DDOS PROTECTION GENEROUSLY PROVIDED BY") |
| 9 | 7604-7812 | Donate | H2, 3-line paragraph, orange "Make a Gift..." + outline "Contact Sponsorship Team" |
| 10 | 7942-8293 | Footer | Logo + one-line description + socials; 3 link columns; "Affiliated With" list with red bullets; copyright + legal |

**Mobile first screen (bad example):** logo + hamburger, then the dark hero carousel: "POST", "The Impact Between Competitions", a blog summary, "Read the post ->". Nothing on the first phone screen says what the platform is, who it is for, or that it is free. "Sign Up" is hidden in the menu.

**picoctf.org notice page:** single centred column on light grey: logo, H1 in a monospace display face, two paragraphs (what changed; "existing credentials still work, progress intact"), two buttons side by side (outline "Coming Soon: picoCTF.com", orange "Login to CyLab Security Academy"), copyright at the bottom.

## 4. Learning screens shown on the home page

The four product screenshots in section 3 (`challenges_*`, `learning-path_*`, `events_*`, `classroom_*`), each about 530 x 330 at 1920, are the most useful part for SparkWrist.

### 4.1 Challenge card (modal over the Challenge Library)

- Behind: a library list with "Progress Tracker" (collapsible), a search box, a "Hide Solved" toggle, and challenge tiles (name, category tag, green "Easy" with a signal-bar icon, "91%" liked, "5,780 solves").
- Modal, top to bottom: challenge name in bold; a row of chips "General Skills" (grey), "Easy" (green), "100 pts", "9,838 solves"; author line; the task in one sentence ("Can you reverse a series of Linux text transformations to recover the original flag?"); an italic note on what unlocks later; a boxed **INSTANCE** block with an orange "Launch Instance" button and one line of explanation; a **Hints** block with an info icon and a "Reveal hint 1" button (hints are released one at a time); an answer row: "Submit flag here" input and an orange "Submit Flag" button; footer row: "Bookmark", "78% Liked", orange "Open in Workspace", "Close".
- What it does well: everything for one task is in one card, in the order you need it (what, set up, help, answer). Help is opt-in and numbered.

### 4.2 Learning path lesson

- Breadcrumb "Learning paths > General Skills in CTF's > General Skills in CTF's II", "<- Overview" left, "Previous / Next" right.
- Main: lesson title, then the lesson content (here an embedded video of a terminal walkthrough). "Mark Complete" orange button bottom left.
- Right sidebar: path name, a thin orange progress bar with "7/18 modules", then a nested checklist: units ("Problem set 1, 3/3 modules") that expand to items, each item with a status circle (empty, dashed for in-progress, green tick for done), a title and a type label ("Info", "Challenge").

### 4.3 Event scoreboard

- Event name and dates top left, a tab pair "Challenges / Scoreboards" (active tab underlined in orange), a segmented filter of scoreboard groups ("Global", "US Middle/High School", "US Middle School", ...), "Global 8,747 entries", "View Eligibility", then a plain table "#, Name (+ Team tag), Score" in monospace numbers.

### 4.4 Classroom (teacher view)

- Breadcrumb "Classrooms > Intro to Cybersecurity", class name large, **INVITE CODE** in a monospace box + "Copy", actions right ("Batch Register", "Settings", red "Leave").
- Tabs "Members / Assignments / Event Scoreboards" and an event picker.
- **Class Averages** panel: four numbers (class avg, std deviation, lowest, highest) in monospace with "pts" units; beside it "Avg pts by category" as a 2-column list.
- **Class Progress** panel: four counters in a row: "Registered 21", "Solved anything 19", "Solved in the event's last 7 days 19", "**Haven't solved yet 2**".
- What it does well: the teacher sees in one row who has not started, without opening each student.

## 5. Components (observed, marketing part)

- **Eyebrow + H2 + one sentence**: every section starts with a tiny uppercase monospace eyebrow (role of the section), then a 48px heading, then one plain sentence. Consistent rhythm.
- **Numbered text grid** (domains): "01" in the accent monospace, bold title, short text, hairline above. No icons, no cards.
- **Audience card with coloured top edge**: 3 cards on dark, each with a 3px coloured top border, bullets, then a proof number and an arrow link at the bottom.
- **Dated update note**: monospace date + audience tags, bold title, 3-4 lines. Proves the platform is maintained.
- **Stat card on dark**: translucent fill, 1px light border, accent monospace number, uppercase caption.

## 6. Imagery treatment

- One atmospheric dark image (circuit board, glowing orange traces) in the hero only.
- One real photo of real students in a real classroom.
- Four real product screenshots, dark UI, shown at the same size in a strict 2x2 grid with an expand icon.
- Sponsor logos in full colour, grouped by role.
- No illustration, no mascot.

## 7. What does not work (do not copy)

- The hero is a blog carousel. On a phone the first screen is "Read the post"; a parent learns nothing about what it is, who it is for or what it costs. The "what it is" section starts at y≈1174 on desktop.
- "Sign Up" is in the nav only; there is no sign-up CTA in the hero or the closing band (the closing band asks for donations).
- The product screenshots are small (about 530px wide at 1920) and dark; text inside them is hard to read without zooming.

## 8. Gaps

- picoctf.com could not be reached (connection closed).
- The product screenshots are images on the marketing page; the live screens behind log-in were not visited.
- Carousel slide 2 ("Skill or Shortcut?", a white paper) seen in text only.

## 9. Patterns worth taking for SparkWrist

1. **One task card holding everything in working order: what, set up, hints, answer.** Chips for topic, difficulty and points on top; the task in one sentence; "Reveal hint 1" (one at a time); the answer box with its button last. For SparkWrist code labs and the cybersecurity puzzles (cipher, PIN vault, phishing quiz). Why: a 12-year-old never hunts for the next step; numbered hints let them choose help without being handed the answer.
2. **Path sidebar: thin progress bar with "7/18", then a nested checklist with three states** (empty circle, in-progress, green tick) and a type label per item. For the SparkWrist week page: Lesson / Code lab / Drill / Quiz / Project under each week, with "3/5" per week. Why: one honest list replaces our three competing lists of the six weeks.
3. **Teacher counters row ending in "Haven't started yet: 2".** Four counters in one row on the class page. For SparkWrist leaders: "Here today / Finished this week's code lab / Project turned in / Not started: 3", each number clickable to the names. Why: this is exactly the "who is behind" gap our audit found.
4. **Invite code in a monospace box with a Copy button**, on the class page. For SparkWrist: a class or session code leaders read out on Day 1. Why: kids type 8 characters off the projector; mono avoids O/0 and l/1 confusion.
5. **Eyebrow + heading + one sentence on every section, eyebrow in mono uppercase.** Why: gives a strict, technical rhythm without decoration; parents can skim the eyebrows alone.
6. **Monospace only for data** (numbers, dates, codes, counts), sans for everything else. Why: makes the site feel like a real tool for a cybersecurity program without fake hacker art.
7. **"How the platform fits together": 4 real screenshots in a 2x2 grid, each with a role label and two lines.** For SparkWrist's "What your kid does here": Lesson, Code lab, Project, Showcase Day. Why: a parent sees the actual screens in one block. (Make them bigger and lighter than CyLab's so the text inside is readable.)
8. **Counter-example to avoid:** never open the home page with news or a carousel. Our first screen must say who, what, when, where, free, and the one action.
