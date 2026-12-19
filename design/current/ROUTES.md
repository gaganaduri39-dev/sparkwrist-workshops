# SparkWrist: every page and route, and where its capture is

Captured 2026-12-19. Everything below is the site as it stands before the redesign. Folders are relative to `design/current/`.

## How this map was made

- **Firecrawl (live site).** This Firecrawl MCP session has no map or crawl tool, so the site was mapped by hand. Each page was scraped with `formats: links` and `onlyMainContent: false` (the default main-content mode drops the header and footer links), starting at `https://sparkwrist.xyz/`. Every same-site link was followed until no new page turned up. A `site:sparkwrist.xyz` search returned only `/` and `/food.html` as indexed. `/robots.txt` returned 200 with a generic content-signals file and no `Sitemap:` line, and `/sitemap.xml` returned 404.
- **Result:** six HTML pages, and each is one click from the homepage. There are no orphan or hidden pages.
- **Repo cross-check.** `server.js` serves only an allowlist: `index.html`, `learn.html`, `food.html`, `parents.html`, `app.html`, `order.html`, plus the `css/`, `js/`, `assets/`, `py/` and `vendor/` folders. Any other path returns 404. This matches the Firecrawl map exactly. `server.js` has no robots.txt, so the robots file on the live site must come from the host or CDN in front of it (an inference, not verified).
- **The app's screens are hash routes inside `app.html`.** They come from `route()` in `js/app.js` (lines 696 to 716) and `route()` in `js/hub.js` (lines 326 to 334). Firecrawl only ever sees the logged-out login view.
- **Live and local are the same code.** The h1 to h3 heading list of every public page on the live site (from Firecrawl) is identical to the local server at `http://localhost:4173` (checked with Playwright: 30/30, 13/13, 15/15, 19/19, 6/6 and 5/5 headings).

## What each folder holds

| File | Public pages | Logged-in and app-only screens |
| --- | --- | --- |
| `screenshot-1440.png` | Firecrawl, **live** site, full page, 1440x900 viewport | Playwright, **local**, full page, 1440x900 viewport |
| `screenshot-390.png` | Playwright, **local**, full page, 390x844 viewport | Playwright, **local**, full page, 390x844 viewport |
| `branding.json` | Firecrawl `branding`, plus page metadata, headings and every link found | n/a |
| `page.md` | Firecrawl `markdown` of the whole page, header and footer included | n/a |

- **390 captures** use 390x844 at device pixel ratio 1, with no touch emulation. Each 390 shot comes from the same page as its 1440 shot, resized after the 1440 capture, so an interactive state is identical at both widths.
- **At capture time,** CSS animations were disabled and the pointer was parked at (1, 1) so no hover style shows.
- **Fixed elements in full-page shots.** The yellow "Ask Sparky" pill is `position: fixed`, and a full-page screenshot draws it once at a height that has no meaning (in the middle of some pages). Judge its real position only from the first 900 px at 1440, or the first 844 px at 390.
- **Machine-readable list.** `captures.json` has one row per capture with its route, audience and note. `capture.js` re-runs the Playwright captures; it reads the passwords from `SPK_STUDENT_PASS` and `SPK_LEADER_PASS`.

## 1. Public pages (real server paths)

| Page | URL | For | How people reach it | Folder |
| --- | --- | --- | --- | --- |
| Home | `/` (same as `/index.html`) | Parents first, then students | Direct link; the logo on every page; footer. Its nav is "What we teach, Food drive, Parents, Questions, Log in" plus a blue "Sign up" pill. A dark top banner reads "Sign-ups are open... Sign up". | `home/` |
| What we teach | `/learn.html` | Parents, students | Nav "What we teach"; the scrolling topic chips under the home hero (Firecrawl found 10 distinct chip links, all to `learn.html`); the three home week cards and "See all six weeks" (`#path`); footer "The 6 weeks" (`#path`); home "Where to start > Students > See this week's lesson" (`#path`) | `learn/` |
| Food drive | `/food.html` | Parents | Nav "Food drive"; footer "Where the food goes"; home "Where to start > Food drive" (three links, the last to `#how`) | `food/` |
| Parents | `/parents.html` | Parents | Nav "Parents"; nav "Questions" (`#faq`); footer "Parents" and "Questions"; home "Where to start > Parents". Leads out to the Google Forms permission slip and a mailto link. | `parents/` |
| Sign up | `/order.html` | Parents | Nav "Sign up" pill (missing on this page itself); top banner; home hero "Sign up"; "How it works > Sign up"; the closing "Bring a can" block; footer; `learn.html` CTAs | `order/` (empty form), `order-submitted/` (after a made-up local sign-up) |
| Workshop log in (app shell) | `/app.html` | Students, leaders | Nav "Log in" (this text becomes "My map" or "Leader hub" once logged in, via `data-account-link`); home hero "Workshop log in"; footer "Workshop log in" | `app-login/` |

**In-page anchors:** `#main` (skip link, every page), `learn.html#path`, `parents.html#faq`, `food.html#how`.

**Server paths that are not pages:**

- `/healthz` returns `ok`.
- `/api/sparky` is the Sparky chat stream.
- `/api/*` has 22 JSON endpoints (`api.js`):
  - Session: `GET /api/me`, `POST /api/signup`, `/login`, `/logout`, `/me/state`, `/password`, `/me/delete`, `/submit`, `/signups`.
  - Leaders only: `GET /api/class`, `POST /api/class/grade`, `/reset`, `/remove`, `/log`, `/attendance`, `/codes`, `GET|POST /api/class/teach`, `GET /api/class/signups`, `POST /api/class/signups/remove`, `GET /api/class/answers`, and `GET /api/class/grades.csv` (the "Download... (CSV)" link on the Class and Grade tabs).
- `/py/runner.html` is the sandboxed iframe that runs Skulpt. Nobody visits it directly.

## 2. App routes inside `app.html` (hash routes)

Logged out, **every** route shows the login form, with the hash left in the address bar.

### Logged out

| Route | For | What it is | How reached | Folder |
| --- | --- | --- | --- | --- |
| `#/login` (and any route while logged out) | Students, leaders | Login card on a blue band, with a Sparky speech bubble | `app.html` links; Log out; any deep link while logged out | `app-login/` |
| `#/signup` | Students | "Make your workshop account": nickname, grade, wristband number, class code, password | Home hero "Make your account"; home "Where to start"; link on the login card | `app-signup/` |
| `#/signup/leader` | Leaders | "Leader sign up": first name, leader code, password | Login card "Leader sign up"; "I'm a leader" toggle on `#/signup` | `app-signup-leader/` |

### Student (Nova7)

Student nav: My map `#/`, My skills `#/skills`, Playground `#/play`, Certificate `#/certificate`, and the avatar with the nickname `#/account`.

| Route | What it is | How reached | Folder(s) |
| --- | --- | --- | --- |
| `#/` | Dashboard: yellow welcome/XP block with Sparky, "My map" (six island tiles on a blue panel), "My six weeks" list, "What I've learned" (12 skill cards), "My projects" (6 cards), "Stuck on something? Ask Sparky" | After login; logo; "My map" | `student-home-new/` (start of run), `student-home/` (after Week 1 work and a grade) |
| (overlay, not a route) | Ask Sparky panel: chat log, quick-question chips, input, privacy line | The "Ask Sparky" pill on every page, including the public ones; any `[data-ask-sparky]` button | `student-sparky-open/` |
| `#/path` | "The 6 weeks": the island map alone | Leader nav. **Students have no link to it**: the "My map" tab lights up on it, but nothing points there. | `student-path/` |
| `#/week/N` | Week page: blue header (title, progress bar, art), five task accordions (Step by step, Code lab, Drill, Quiz, Project), "Skills this week". Opens the lesson at the saved step. | Island tiles; "My six weeks" list; "Keep going" button | `week-1/` |
| `#/week/N/lesson/I` | Step-by-step lesson, step I of M (Week 1 has 11), some steps with a runnable example editor | Inside the week page; "See all 11 steps"; Next/Back | `week-1-lesson/` (step 1), `week-1-lesson-code/` (step 3, example run) |
| `#/week/N/activity` | Weeks 1 to 4: Code lab, three self-checking challenges. Week 5: "Inbox and code lab", a practice phishing inbox (SparkMail) and then two challenges. Week 6: "Plan your talk" form. | Task 2 accordion; "Next: Code lab" | `week-1-codelab-error/` (buggy starter run: error box plus 3 failing checks), `week-1-codelab-pass/` (fixed: output plus 3 passing checks), `week-5-inbox/`, `week-6-plan-talk/` |
| `#/week/N/drill` | Drill: 8 right to finish, multiple choice with 1/2/3 keys | Task 3; "Next: Drill" | `week-1-drill/`, `week-1-drill-feedback/` (after a wrong answer) |
| `#/week/N/quiz` | Quiz: 3 radio questions, "Check my answers" | Task 4 | `week-1-quiz/`, `week-1-quiz-result/` (2 of 3, one wrong shown) |
| `#/week/N/takehome` | Project: status box, "What to build" steps, stretch goals, editor, "Check my code", note to leader, Turn in | Task 5; "My projects" cards | `week-1-project/` (starter), `week-1-project-turned-in/` (checked, run, turned in), `week-1-project-graded/` (3 of 4 with feedback) |
| `#/play` | Playground editor | Nav "Playground" | `student-playground/` (after Run) |
| `#/skills` | Printable skills card (12 rows) | Nav "My skills"; "My skills card" button | `student-skills/` |
| `#/certificate` | Locked: "Almost there" until all 6 weeks are done | Nav "Certificate"; "Open my certificate" after Week 6 | `student-certificate/` (locked state only) |
| `#/account` | Nickname, grade, band, change password, Log out, Delete my account | Avatar in nav | `student-account/` |

### Leader (Demo Leader, not admin)

Leader nav: Run sheets `#/hub`, Grade `#/hub/grade`, Class `#/hub/class`, The 6 weeks `#/path`, Playground `#/play`, and the avatar `#/account`. Hub pages also repeat the same four sections as a second row of tabs (Run sheets, Grade projects, Class, Parent sign-ups).

| Route | What it is | How reached | Folder(s) |
| --- | --- | --- | --- |
| `#/` and `#/hub` | Run sheet for the default week: goal, standards, Start teaching / Print run sheet / Preview, Bring, Plan (minutes), 11-step word-for-word script, rubric, quiz answers, answer key, session log and "Before class" sidebar | After leader login | `leader-hub/` (4501 px tall at 1440, 10304 px at 390) |
| `#/hub/week/N` | Run sheet for week N | Week pills | `leader-hub-week-3/` |
| `#/hub/grade` and `#/hub/grade/week/N` | Grade queue table (student, project, turned in, auto checks, status, Grade button), filterable by week | Nav "Grade"; tab | `leader-hub-grade/` (one waiting project) |
| `#/hub/grade/<nickname>/<N>` | Grading view: the student's code (read-only editor with Run), automatic checks, the student's note, Answer key (collapsed), a rubric checklist with score, feedback box, Save grade / Send back to fix | "Grade" button; score cells on Class; the kid page | `leader-grade-project/` (code run, checks run, 3 boxes ticked, feedback typed), `leader-grade-saved/` (1440 only, after Save) |
| `#/hub/class` and `#/hub/class/week/N` | Class code card (**masked**), leader list, attendance week pills, student table (Here, Nickname, Grade, Band, W1 to W6 dots and scores, Skills, Inbox, Reset password), CSV link | Nav "Class"; tab | `leader-hub-class/` |
| `#/hub/kid/<nickname>` | One student: weeks/projects table, skills table, their skills card, Print / Reset password / Remove this student | Nickname links on Class and Grade | `leader-hub-kid/` |
| `#/hub/signups` | Parent sign-ups table (parent, student, grade, email, count, date, Remove) | Tab; "Parent sign-ups (n)" link on Class | `leader-hub-signups/` (one made-up row) |
| `#/teach/N/S` | Teach mode: step pills 1 to 11, the student screen, and leader notes. A view switch, remembered per device: Both, Projector (no script), My script. Moves in step with the leader's other devices. | "Start teaching Week N" on a run sheet | `leader-teach/` (Both), `leader-teach-projector/`, `leader-teach-script/` |
| `#/path`, `#/play`, `#/account`, `#/week/N` | The same screens as students; `#/week/N` is reached by "Preview what students see". A leader's project tab says "Leaders can try the project here" and has no Turn in. | Nav; run sheet | `leader-path/` only (the others match the student captures) |

### Redirects and dead ends

These come from reading `route()`.

| Condition | Result |
| --- | --- |
| `#/login` or `#/signup...` while logged in | `#/` |
| A student on `#/hub...` or `#/teach...` | `#/` |
| Unknown route | Student dashboard, or the leader run sheet |
| A week number that does not exist | `#/` (`#/hub` for teach) |
| **Deep links while logged out** | `learn.html`'s "Open the lesson" points at `app.html#/week/1`. A logged-out visitor gets the login form, and a successful login then calls `go("#/")`, so **the deep link is dropped** and they land on the dashboard, not Week 1. |

## 3. Not captured, and why

- **The unlocked certificate.** It needs all six weeks finished, and Nova7 has finished none.
- **Admin-only views.** The leader-code card on Class only shows for an admin, and Demo Leader is not one.
- **Other states:**
  - a project sent back to fix (`status: returned`);
  - login and sign-up error messages;
  - the Week 1 to 4 code labs after challenge 1;
  - drill completion ("8 right");
  - the other weeks' lessons, quizzes and projects (same layout as Week 1).
- **Print layouts.** Print run sheet and Print my skills card use print CSS, not screen.
- **Logged-in screens on the live site.** There is no live account; the local server runs the same code.

## 4. Demo data changed by this capture (local only)

`data/` is gitignored. A copy of `data/db.json` from before the run is at `/tmp/claude-0/-home-user/ce54e544-e932-55df-a45d-9b579278623b/scratchpad/db.json.before-capture`.

- **Nova7.** Week 1:
  - lesson moved to step 3;
  - code lab challenge 1 passed;
  - one drill answer;
  - quiz 2 of 3, taken twice;
  - project turned in, then graded 3 of 4 by Demo Leader with feedback.
- **Nova7, Weeks 5 and 6.** Week 5 inbox and Week 6 activity opened.
- **Parent sign-ups.** One made-up row: "Demo Parent", student "Sam", 7th grade, `demo.parent@example.com`.

## 5. Class code handling

- On `leader-hub-class/` (both widths), the element that holds the class code (`#cc`) was replaced with a solid `#111` box before the screenshot was taken, so the code never reaches the image. The capture script masks `#cc`, `#lc` and `.code-big` before **every** screenshot.
- Before saving any screenshot, the script checks the page's visible text for both the class code and the leader code, and refuses to save if either appears. It never prints either code. No check failed.

## 6. Plain facts visible in the captures (for the redesign brief)

- **Phone overflow.** `week-5-inbox/screenshot-390.png` is **395 px wide**: the SparkMail practice inbox overflows a 390 px phone by 5 px. No other screen overflows at 390.
- **App nav on phones.** At 390 the app nav has no menu button. Student links wrap onto three rows ("My map / My skills / Playground", then "Certificate", then avatar and name), about 185 px of header before any content. Leader hub pages then stack two rows of section tabs and two rows of week pills on top. The public pages use a Bootstrap navbar that collapses to a hamburger at 390 (see `home/screenshot-390.png`).
- **Code editors cut lines off.** The editors never wrap (`wrap="off"`). In the 1440 grading view, line 1 of the student's code is cut at "...builds a secret agen". At 390, the editors I checked (home "Try it", Week 1 code lab, grading view) cut long lines at the right edge, and no scrollbar is visible.
- **Projector view shows site chrome.** Teach mode's "Projector (no script)" view still shows the full app header (Run sheets, Grade, Class...), the site footer with the contact email, and the Ask Sparky pill.
- **Leader run sheet length.** It is a single scrolling page: 4501 px at 1440 and 10304 px at 390.
- **Sign-up success page.** The `order.html` success view uses stock Bootstrap: a plain card and a green `alert-success`. It does not look like the rest of the site.
- **"See this week's lesson".** On the homepage's "Where to start > Students", it goes to `learn.html#path`, a public overview, not to the lesson.
- **Fonts and colours.** Firecrawl's branding read is Mona Sans (body and headings) and JetBrains Mono (code), primary `#FF6B57`, accent `#2F6FEB`, text `#13294B`, framework Bootstrap. The `README.md` font list (Montserrat, Open Sans, Atkinson Hyperlegible Mono) is out of date: the pages load Mona Sans, Baloo 2 and JetBrains Mono.
