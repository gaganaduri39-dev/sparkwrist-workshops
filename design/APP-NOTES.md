# Learning site (app.html): how it is put together and how to test it

The logged-in app after the redesign: what it is built from, which file does what, the routes, how to drive it
from Playwright without changing anyone's data, and the final screenshots. Three notes go with this one:

- `design/APP-UI.md`: the look. The theme, the buttons, the Basecoat markup for every control, the shell, and
  which shadcn/ui example each screen is a port of.
- `design/APP-LABS.md`: the labs. The CodeMirror editor, `PyRun.editor`, the code lab, drill, practice inbox, talk
  planner and Sparky's panel.
- `design/BUILD-NOTES.md`: the five public pages. The app shares their tokens, buttons, logo and Sparky launcher
  through `css/sw.css`.

**The owner's rule: nothing on a screen is hand-made.** Every screen is a port of a real shadcn/ui example screen,
built from real libraries and then coloured with our theme:

| Part | What it is | Where |
|---|---|---|
| Components | **Basecoat 1.3.0** (MIT, basecoatui.com): shadcn/ui's components as plain HTML | compiled into `css/app-ui.css`; behaviour in `vendor/basecoat/basecoat.all.min.js` |
| Layout and utilities | **Tailwind CSS 4.3.5**, used at build time only | `bash tools/build-ui.sh` builds `css/app-ui.css` from `css/app-ui.src.css` |
| Code editors | **CodeMirror 6**, one self-hosted bundle that sets `window.SWEditor` | `vendor/codemirror/cm.js`, built by `bash tools/build-editor.sh` |
| Python | **Skulpt**, real Python in a sandboxed frame | `py/`, driven by `js/pyrun.js` |
| Practice inbox | shadcn/ui's Mail example, with its own scoped Tailwind build | `js/inbox.js`, `css/app-inbox.css` (`design/harvest/inbox.md`) |
| Icons | our own set, 79 icons (the owner chose it over Lucide; Font Awesome is rejected) | `js/sw-icons.js`, through `UI.lucide()` and `UI.icon()` in `js/ui.js` |

Three pieces are the owner's own and stay as they are: the icon set, the drawn Sparky head (only inside the round
launcher `.sparky-fab` and Sparky's panel header) and the logo.

**Shoelace and Grid.js are gone.** No page loads them, no file writes an `<sl-...>` tag or calls `gridjs`, and
`vendor/shoelace`, `vendor/gridjs`, `js/sl-setup.js`, `css/sl-theme.css` and `js/icons.js` (Font Awesome) are
deleted. The tables that Grid.js drew are Basecoat tables with the shadcn Tasks example's toolbar, filters, sorting
and paging (`js/hub.js`). `vendor/README.md` lists every kit still in use. One leftover is still on disk and loaded
by nothing: the icon sprite Shoelace needed, `assets/sw-sprite.svg`, and its maker `design/icons/make-sprite.js`.

## Files

| File | What it holds |
|---|---|
| `app.html` | The page: `<head>`, the app bar, `<main id="main">` with `#view`, the footer, the toaster, the scripts |
| `css/app.css` | Loads first. Declares the cascade layers, imports `css/sw.css` into its own layer, a few frame rules |
| `css/app-ui.src.css` | Tailwind input: the files to scan, the theme variables, the button pills, touch sizes, "Screen rules" |
| `css/app-ui.css` | The built stylesheet (Tailwind + Basecoat + theme). Never edit by hand |
| `css/app-inbox.css` | The practice inbox's own build. Every rule is under `.sw-inbox` |
| `css/sw.css` | Shared with the public pages: tokens, logo, skip link, the Sparky launcher |
| `js/app.js` | The shell (`menu()`, `render()`, `toast()`, `title()`), log in and sign up (`authForm()`, `login()`, `signup()`), every student screen, teach mode, `route()` |
| `js/hub.js` | The leader screens: run sheets, grade queue, grading one project, class, a student's page, parent sign-ups (`Hub.route`) |
| `js/activities.js` | The week activities: code lab (`pylab`), practice inbox (`realfake`), talk planner (`showcase`) |
| `js/drills.js` | The drill |
| `js/inbox.js` | The practice inbox (`window.SparkInbox.mount`) |
| `js/pyrun.js` | The Skulpt runner and `PyRun.editor` (the CodeMirror editor with Run, Start over and the output panel) |
| `js/sparky.js` | Sparky: the launcher and the panel, on every page |
| `js/ui.js` | `UI.esc`, `UI.icon`, `UI.lucide` (shadcn's Lucide names answered with our icons), `UI.sparky` |
| `js/auth.js`, `js/content.js`, `js/site.js`, `js/sw.js`, `js/sw-icons.js` | Accounts and saving, the lessons, shared facts, page start-up, the icons |
| `tools/build-ui.sh`, `tools/build-editor.sh`, `tools/codemirror/` | The two builds |

Do not edit `server.js`, `api.js`, `sparky-server.js`, `answers.js`, `js/auth.js`, `data/`, `py/`, the lessons in
`js/content.js` or the runner half of `js/pyrun.js` for a change of looks.

### Load order in `app.html`

1. `js/sw.js` is the first line of `<head>`. It sets `html.js`, and `html.still` for `?still=1`.
2. Google Fonts: Figtree 400..800 and JetBrains Mono 400..700 (mono only inside code).
3. `css/app.css`, then `css/app-ui.css`, then `css/app-inbox.css`.
4. Scripts at the end of `<body>`, in this order: `content.js`, `sw-icons.js`, `ui.js`, `auth.js`,
   `vendor/codemirror/cm.js`, `pyrun.js`, `inbox.js`, `activities.js`, `drills.js`, `site.js`,
   `vendor/basecoat/basecoat.all.min.js`, `hub.js`, `app.js`, `sparky.js`. `hub.js` comes before `app.js`, so a
   leader route can never run before `Hub` exists.

Cache-busters (`?v=`), which files share a number with the public pages, and when to bump them: `design/APP-UI.md`,
"Building the CSS". After changing classes in any app file, run `bash tools/build-ui.sh`.

## Routes

`route()` in `js/app.js` reads the hash. Logged out, every route but sign up shows log in.

| Hash | Screen |
|---|---|
| `#/login`, `#/signup`, `#/signup/leader` | Log in, student sign up, leader sign up (the app bar is hidden) |
| `#/` | Student: Home. Leader: Run sheets |
| `#/week/2` | A week, on its first task |
| `#/week/2/lesson/3`, `/activity`, `/drill`, `/quiz`, `/takehome` | The five tasks: Step by step (step 3), Code lab, Drill, Quiz, Project |
| `#/path` | The 6 weeks |
| `#/skills`, `#/play`, `#/certificate`, `#/account` | My skills, Playground, Certificate, Account |
| `#/hub`, `#/hub/week/3` | Leader: run sheet (this week, or Week 3) |
| `#/teach/1/3` | Leader: teach mode, Week 1 step 3 |
| `#/hub/grade`, `#/hub/grade/week/2` | Leader: the grade queue |
| `#/hub/grade/<nickname>/<week>` | Leader: grade one project |
| `#/hub/class`, `#/hub/class/week/2` | Leader: class, attendance for a week |
| `#/hub/kid/<nickname>`, `#/hub/signups` | Leader: one student, the parent sign-ups |

The Week 5 activity is the code lab with the practice inbox in front of it; the Week 6 activity is the talk planner.

## The shell

Port of shadcn/ui's Dashboard example. The details and the classes are in `design/APP-UI.md`, "The shell".

- `header.app-bar`: the logo, `#app-nav` (plain links; the current one has `aria-current="page"`), and the account
  menu on the right. Students see Home, My skills, Playground and Certificate. Leaders see Run sheets, Grade, Class,
  The 6 weeks and Playground. Under 768px the links take a second row.
- Account menu: `#user-nav` is a Basecoat dropdown menu. The trigger is the round avatar button `.app-user-btn`
  (`#user-nav-trigger`, `aria-label="Account menu for <nickname>"`). The menu `#user-nav-menu` holds Home, My skills
  and Account (leaders: Run sheets and Account), then Log out (`[data-out]`: it calls `Auth.signOut()` and goes to
  `#/login`).
- `#view` is where `render()` puts each screen. It focuses the screen's first `h1` and sets the tab title
  (`<screen>, SparkWrist Workshops`).
- Toasts: `toast()` uses Basecoat's toaster (`<ol id="toaster">`), for XP and "couldn't save".
- Sparky: the round launcher `.sparky-fab` at the bottom right on every screen. `#view` leaves room for it (96px on
  the right from 768px, 96px at the bottom on phones).
- Log in and sign up are the shadcn Authentication example: a navy panel beside the form from 1024px, one form
  `#f`, one full-width button `.auth-submit`.

## Content-Security-Policy (do not loosen `server.js`)

Scripts and styles come from our own origin only.

- No `style="..."` in an HTML string, no inline `onclick=`, no `<style>` or `<script>` in a template, nothing from
  a CDN. A width that depends on data is `data-w="40"` (set by `render()`) or `el.style.width` from script.
- Basecoat writes styles through the CSSOM, which the policy allows. CodeMirror's style-mod is patched at build
  time to use a constructed stylesheet for the same reason (`design/APP-LABS.md`).
- After a change, open the screen with the console open: there must be no "Content Security Policy" line.

## Testing with Playwright

Playwright is installed for Node (`require("playwright")`). The app runs at `http://localhost:4173`
(`PORT=4173 node server.js`). Add `?still=1` before the hash for steady screenshots: it turns every animation off.

### Do not log in to look at screens: reuse a saved session

The server allows **15 log ins per 10 minutes and 12 sign-ups per 30 minutes for everyone together**. A script that
logs in for every run locks the next person out. Log in once, save the session, and load it in every later context:

```js
const { chromium } = require("playwright");
const b = await chromium.launch();
const ctx = await b.newContext({ storageState: "<scratch>/shared/kid.json", viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
await p.goto("http://localhost:4173/app.html?still=1#/week/1");
await p.waitForSelector(".app-user-btn");          // logged in: the account button is in the bar
```

Two sessions are kept outside the repo, in the build scratch folder under `shared/`: `kid.json` (student
TestMaya7: Week 1 finished, two graded projects, the Week 5 inbox sorted) and `lead.json` (leader TestPolishLead).
A session is the cookie plus the `localStorage` copy of the account (`spk_me_v2`).

**Logging out ends the session on the server**, so a saved session stops working after a log-out test. Test log out
last, in a context you logged in for that test, and never in a shared session.

### Look without changing anything

To take screenshots or click through a screen without touching the saved progress, answer every write yourself and
let the reads through. Teach mode, the editors and the drill all save as you go, so do this in every screenshot
script:

```js
await p.route("**/api/**", (r) => r.request().method() === "GET"
  ? r.continue()
  : r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }));
```

Run, Check my code, the drill and the quiz work in the page, so the screen shows the result; nothing reaches
`data/db.json`. Do not save the `storageState` of such a context.

### Logging in when a test needs it

The fields are plain inputs. Passwords for the throwaway test accounts (all named `Test...`) are outside the repo in
the build scratch folder, `app-test-accounts.json` (`{ accounts: [{ name, role, password }] }`).

```js
const acct = JSON.parse(fs.readFileSync(FILE, "utf8")).accounts.find((a) => a.name === "TestShellKid");
await p.goto("http://localhost:4173/app.html?still=1#/login");
await p.fill("#f-name", acct.name);
await p.fill("#f-password", acct.password);
await p.click(".auth-submit");                     // or press Enter in a field
await p.waitForSelector(".app-user-btn");
await ctx.storageState({ path: "<your scratch folder>/state.json" });   // reuse it: newContext({ storageState })
```

| Screen | Selectors |
|---|---|
| Log in (`#/login`) | `#f-name`, `#f-password`, `.auth-submit` |
| Student sign up (`#/signup`) | `#f-name`, the grade `label[for="f-grade-6"]`, `-7` or `-8` (radios `name="grade"`), `#f-band` (optional), `#f-code`, `#f-password`, `.auth-submit` |
| Leader sign up (`#/signup/leader`) | `#f-name`, `#f-code`, `#f-password`, `.auth-submit` |
| Errors | `#f-<name>-err` under a field; `aria-invalid="true"` on the input |
| Account menu | `p.click(".app-user-btn")`, then `#user-nav-menu [role=menuitem]`; log out is `#user-nav-menu [data-out]` |
| Account menu by keyboard | `p.focus(".app-user-btn")`; Enter opens it, the arrow keys move, Enter picks, Escape closes |

The field names and what they send are unchanged: `Auth.signIn(name, password)` and
`Auth.signUp({ role, name, grade, band, code, password })`.

**The class code, the leader code and passwords never go into the repo, a log or a screenshot.** To make an account
in a script, read the code from `data/db.json` inside the script and type it; never print it, and never take a
screenshot while a code or a password is typed. On the Class page the codes are `type="password"` fields (`#cc`,
`#lc`) until someone presses Show: check that before a screenshot, and do not press Show.

### Handy selectors on the screens

| Screen | Selectors |
|---|---|
| Home | tabs `#home-tabs-tab-1` (Overview), `#home-tabs-tab-2` (Projects) |
| Code lab | challenge tabs `#lab-tabs [role=tab]`; the editor `#view .lab-editor .cm-content`; Run is the button with the text Run inside `.lab-editor`; `[data-check]` (Check my code); errors `.sw-ed-err .alert`; output `.sw-ed-console`; the result `.sw-lab-result` |
| Typing code | click `.cm-content`, press Control+A, then `p.keyboard.insertText(code)` |
| Week 5 inbox | once sorted, `.sw-lab-pre-done button` (Sort the inbox again) opens it; rows `.lab-pre [data-i]` |
| Drill | answers `.drl-opt` (or keys 1, 2, 3), `#dcheck`, then `#dn` (Next question) |
| Quiz | radios `#q0-0` ... `#q2-2`, `.wk-q-submit` |
| Project | the editor `#proj-ed`, `[data-check]`, the note `#f-note`, `.wk-turnin-btn`, the grade card `#grade` |
| Sparky | `.sparky-fab` opens the panel `#sparky-panel`; the text box is `#sparky-in` |
| Leader tables | filter buttons `#view .popover[data-pin] > button`; rows link to `#/hub/grade/<nickname>/<week>` |
| Run sheet | tabs under `#rs-tabs` (`#rs-tab-key` is the answer key) |
| Teach mode | `#teach-jump-trigger` (All steps) |

### Screenshot traps

- **Phones:** use `{ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }`, so controls get their
  44px touch sizes. Playwright's `fullPage: true` drops the touch emulation while it captures: the page comes out
  shorter, with a white strip under the footer. For a whole page on a phone, make the viewport as tall as the page
  (`p.setViewportSize({ width: 390, height: await p.evaluate(() => document.documentElement.scrollHeight) })`) and
  take a normal screenshot.
- **Editors far down a page** show their line numbers squeezed together until they have been on screen once
  (`learn.html`, the answer key). Scroll the page with the mouse wheel before a full-page screenshot
  (`p.mouse.wheel(0, 300)` in a loop); jumps with `window.scrollTo()` are not enough. A visitor never sees it.
- **Full-page on a laptop:** the round Sparky launcher is drawn where it sits on the first screen, part of the way
  down the picture. That is the capture, not the page.
- Check every screen at 1440 and 390: no sideways scroll (`document.documentElement.scrollWidth` equals
  `window.innerWidth`), no console errors (a 401 from `/api/me` while logged out is expected), focus rings visible.

## The final screenshots

`design/after/` holds the look as it is now, at 2x, taken with `?still=1` from the two saved sessions with every
write blocked. Older pictures were deleted.

- `design/after/app/<name>-1440.png` and `<name>-390.png` (1440 x 900 and 390 x 844, the phone with touch): `login`,
  `signup`, `student-home`, `student-home-projects`, `skills`, `playground`, `certificate`, `account`, `week`,
  `lesson`, `codelab-blank`, `codelab-error`, `codelab-correct`, `drill`, `quiz`, `project`, `project-graded`,
  `inbox`, `sparky-panel`, `account-menu-open`, `leader-runsheet`, `leader-teach`, `leader-grade-queue`,
  `leader-grade`, `leader-class`, `leader-class-filter`. Plus the two home screens whole: `student-home-full` and
  `leader-runsheet-full`.
- Each picture is the top of the screen, with these exceptions. `codelab-error`, `codelab-correct` and `inbox` are
  scrolled to the lab, because the state is below the first screen. On the phone, the task screens (`lesson`,
  `drill`, `quiz`, `project`, `project-graded`, `codelab-blank`) start at the "Task N" heading, because the top of
  every task on a phone is the same week header that `week-390` shows.
- `design/after/public/`: `index-hero-1440.png` (the hero with the code lab after Run), and each of `index`,
  `learn`, `order`, `food` and `parents` whole at `-1440` and `-390`.
- No picture shows the class code, the leader code or a typed password.
