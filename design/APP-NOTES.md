# Learning site (app.html): the app shell

> **21 Dec, v38: the shell moved from Shoelace to shadcn/ui through Basecoat + Tailwind CSS. Read `design/APP-UI.md` first.**
> It replaces the "Shoelace and Grid.js here", "Where each part came from", "Shell classes" and "How screen builders add styles"
> sections below (kept only until every screen is ported). The app bar is now the shadcn Dashboard top bar with an
> avatar-only account menu (`.app-user-btn`, `#user-nav-menu [data-out]`); log in and sign up are the shadcn
> Authentication page with plain inputs: in Playwright fill `#f-name` and `#f-password` (not `#f-name input`) and pick
> a grade with `label[for="f-grade-7"]`.


How the logged-in app is put together after the redesign: the frame every screen sits in, the log in and sign up card, the two component libraries every control comes from, and how screen builders add their own styles. The public pages are documented in `design/BUILD-NOTES.md`; the app reuses the same tokens from `css/sw.css`.

**The owner's rule: do not draw your own controls.** Every button, menu, avatar, tab, input, radio, progress bar, alert, table and drawer in the app comes from **Shoelace 2.20.1** (MIT) or **Grid.js 6.2.0** (MIT), both self-hosted in `vendor/`. Our CSS only lays pages out (grid, spacing) and themes the libraries through their own tokens (`--sl-*`), their `::part()` hooks and Grid.js's classes.

## Files

| File | What it holds | Owner |
|---|---|---|
| `app.html` | The page: `<head>`, app bar, `<main id="main">` with `#view`, slim footer, scripts | shell |
| `vendor/shoelace/` | Shoelace 2.20.1, the self-hostable build (autoloader, components, chunks, utilities, light theme) | shell |
| `vendor/gridjs/` | Grid.js 6.2.0: `gridjs.umd.js` (sets `window.gridjs`) and its `mermaid.min.css` theme | shell |
| `js/sl-setup.js` | Loads Shoelace: base path, our icons, the CSP fix, `?still=1`. A module, last in `app.html` | shell |
| `css/sl-theme.css` | Theme for both libraries: Shoelace tokens and parts, Grid.js classes | shell |
| `assets/sw-sprite.svg` | One SVG sprite of our icons plus Shoelace's system icons, made by `node design/icons/make-sprite.js` | shell |
| `css/sw.css` | Tokens and the public site's components | foundation |
| `css/app.css` | The app frame, the bar, the log in and sign up layout, the toast, and an interim layer for old class names | shell |
| `css/app-home.css` | Student home | home builder |
| `css/app-week.css` | Week page, tasks, quiz, drill | week builder |
| `css/app-lab.css` | Code lab | lab builder |
| `css/app-leader.css` | Leader hub, grading, class | leader builder |
| `js/ui.js` `UI.icon()` | Inline icons for plain HTML: our set first, Font Awesome only as a fallback | shell |
| `js/app.js` `menu()`, `render()`, `authForm()`, `login()`, `signup()` | App bar links, the account menu, page render, the auth card | shell |

`css/style.css` is still on disk but `app.html` no longer loads it.

### Load order in `app.html`

1. `js/sw.js` as the first line of `<head>`. It sets `html.still` for `?still=1` and `html.js`.
2. Google Fonts: Figtree 400..800 and JetBrains Mono 400..700.
3. `css/sw.css`, then `vendor/shoelace/themes/light.css`, `vendor/gridjs/mermaid.min.css`, `css/sl-theme.css`, then `css/app.css`, then `app-home.css`, `app-week.css`, `app-lab.css` and `app-leader.css`.
4. Scripts at the end of `<body>`, in this order: `content.js`, `icons.js` (Font Awesome fallback), `sw-icons.js`, `ui.js`, `auth.js`, `pyrun.js`, `activities.js`, `drills.js`, `vendor/gridjs/gridjs.umd.js`, `site.js`, `app.js`, `hub.js`, `sparky.js`, and last `<script type="module" src="js/sl-setup.js">`.

Every cache-buster on our own files is `?v=37`. Bump them all together (and the `?v=` on the sprite URL inside `js/sl-setup.js`). Files in `vendor/` have none: they only change with a version.

## Shoelace and Grid.js here

### Loading

- `js/sl-setup.js` sets Shoelace's base path to `/vendor/shoelace`, then imports `shoelace-autoloader.js`. The autoloader watches the page and loads each `<sl-*>` component the first time it appears. Screens just write the tags in their HTML strings; nothing needs importing or registering.
- The module runs after the classic scripts, so the very first screen can be drawn before a component is defined. `css/sl-theme.css` keeps undefined `sl-*` elements invisible (still taking their space) until they are ready, so nothing flashes.
- When it is done, `<html>` gets the class `sl-ready`. To wait for one component in code: `await customElements.whenDefined("sl-dialog")`.
- Grid.js is a plain script: `window.gridjs` is there before `app.js` runs.

### Content-Security-Policy (do not loosen it)

The policy in `server.js` allows scripts and styles from our own origin only (no inline `<script>`, no inline `style` attribute, `connect-src 'self'`). Shoelace works under it with two things `js/sl-setup.js` does:

1. **Icons come from a same-origin sprite, not data: URLs.** `<sl-icon>` normally `fetch()`es each icon, and `fetch()` of a `data:` URL is blocked by `connect-src 'self'`. So both icon libraries resolve to `assets/sw-sprite.svg#id` with `spriteSheet: true`, which Shoelace draws with `<svg><use href>` and no fetch.
2. **Lit's style-attribute writes go through `element.style`.** A few Shoelace templates bind the `style` attribute (`sl-progress-ring`'s ring, and Lit's `styleMap` first value, which `sl-progress-bar` uses for its width). Lit writes those with `setAttribute("style")`, which the policy blocks, so the bar and ring drew full. The set-up makes Lit's attribute part write the same text with `element.style.cssText` instead (CSSOM, which CSP allows). No Shoelace file is edited. It uses names from this exact Lit build (`chunk.OOP2EFQH.js`, export `Z.H.prototype.j`); after updating Shoelace, check it again (see `vendor/README.md`).

What this means for screen code:
- Never put `style="..."` in an HTML string: the browser drops it and logs a CSP error. Use a class, or set `el.style.x = ...` from script.
- Never add `<style>` or `<script>` tags in templates. Never load anything from a CDN.
- After a change, open the screen with the console open: there must be no "Content Security Policy" lines.

### Icons

- `<sl-icon name="home"></sl-icon>` shows our icon `home` from `js/sw-icons.js` (window.SWI). The names are in `design/icons/README.md`. A name we do not have shows nothing.
- Shoelace's own inner icons (the password eye, close crosses, chevrons, the select arrow, the copy icon) are its "system" library, also pointed at the sprite: ours where the idea matches, Shoelace's own (MIT) for the rest (checkbox tick, radio dot, grip, star).
- Size an `sl-icon` with `font-size` (it is 1em square). Colour follows `currentColor`.
- After adding or changing an icon in `js/sw-icons.js`, run `node design/icons/make-sprite.js` and bump the sprite's `?v=` in `js/sl-setup.js`. Until then `sl-icon` will not show the new icon (`UI.icon()` will, because it reads `window.SWI` directly).
- An icon inside a Shoelace part whose height Shoelace sets to `auto` needs a height back, because a sprite `<svg>` has no size of its own. `sl-button`'s caret is fixed in `css/sl-theme.css`; if another icon shows up 150px tall, give its part `height: 1em`.
- `UI.icon(name, size)` still returns an inline `<svg>` for plain HTML (links in the bar, text). Inside Shoelace slots, prefer `<sl-icon>`.

### Theme (`css/sl-theme.css`)

- **Colours:** `--sl-color-primary-50..950` is a blue scale with `#2F6FEB` at 600 (the filled button, 4.57:1 with white), the pale blue `#EAF2FF` at 50 and navy `#13294B` at 950. Neutrals are the sw.css navy greys. Success, danger and warning use the sw.css green, red and a dark amber; yellow `#FFD23F` is used only as a fill behind navy (the avatar, warning alert edge).
- **Type:** `--sl-font-sans` is Figtree, `--sl-font-mono` JetBrains Mono (code only).
- **Sizes:** fields and buttons are 48px tall (`--sl-input-height-medium`), 36 small, 52 large. Radius 8px for controls, 12px for panels.
- **Focus:** a 3px blue ring 2px off the control. On the navy bar it is light blue `#9DBBFF`: set both `--sl-focus-ring-color` and the shorthand `--sl-focus-ring` on the dark container (`.app-bar` does), because Shoelace builds `--sl-focus-ring` once at `:root`.
- **Shadows:** none on cards and fields; the one soft float shadow on menus, drawers and dialogs.
- **Motion:** 100 to 300ms. `prefers-reduced-motion` sets every `--sl-transition-*` to 0s, and so does `?still=1`, which also turns off Shoelace's open and close animations (`setDefaultAnimation(..., null)` in `js/sl-setup.js`).
- **Parts we already themed:** labels and help text, buttons (the filled one darkens on hover instead of lightening), alerts (tinted box with a hairline, no thick top edge), menus (44px rows, a blue ring on keyboard focus), avatar (yellow with navy initials), cards and details (hairline, 12px, no shadow), tabs (blue bar under the current one), progress, tags (4px corners), drawer and dialog titles, icon buttons (44px targets).
- **Screen sheets** theme further with the same tools only: `--sl-*` custom properties on a container, and `::part()`. For example `.hub sl-card::part(body) { padding: 16px; }`. Do not restyle the inside of a component any other way.

### Grid.js

```js
new gridjs.Grid({
  columns: ["Nickname", "Grade", { name: "Weeks done", sort: true }, { name: "Project", formatter: (c) => gridjs.html(esc(c)) }],
  data: rows,                     // arrays, or objects with columns[].id
  search: true, sort: true, pagination: { limit: 20 },
  language: { search: { placeholder: "Find a student" }, noRecordsFound: "No students match that." },
}).render(document.getElementById("class-table"));
```

- The mermaid theme is re-coloured in `css/sl-theme.css`: hairline frame, pale grey header row, 48px search field, 44px page buttons, navy current page, blue focus rings.
- Cells stay on one line and the table scrolls sideways inside its frame on phones (no page scroll at 390px).
- `gridjs.html()` inserts raw HTML: always pass text through `UI.esc()` first. To put a Shoelace control in a cell (a "Grade" `sl-button`), use `gridjs.html()` with the tag; the autoloader defines it.
- Grid.js re-renders its rows on sort, search and paging, so listen for clicks with one delegated listener on the container (`[data-kid]`), not on each row.

### Form data gotchas (Shoelace form controls)

- `sl-input`, `sl-textarea`, `sl-select`, `sl-radio-group` and `sl-checkbox` are **not** in `form.elements`, so `f.name.value` and `f.elements` miss them (checked: `f.elements` is empty on the sign-up form). `new FormData(f)` does include them (Shoelace adds them on the form's `formdata` event). Simplest: read each by its name, `f.querySelector('[name="note"]').value`. `js/app.js` has `val(f, name)` for this in the auth forms. Keep the same `name` and `id` the old `<input>` had, so the same value reaches the same call.
- `sl-checkbox` uses `.checked`; `sl-radio-group` and `sl-select` use `.value` (a string; `sl-select multiple` gives an array).
- Events: `sl-input` fires on each key, `sl-change` on commit. Plain `input` and `change` from inside also bubble out.
- Submit: an `<sl-button type="submit">` inside a `<form>` submits it, and Enter in an `sl-input` submits too. The form's own `submit` listener runs as before (keep `novalidate` and your own checks).
- Busy: `btn.loading = true; btn.disabled = true;` shows Shoelace's spinner in the button.
- Errors: mark the field with `aria-invalid="true"` (red 2px edge from the theme) and `field.setCustomValidity(msg)` (screen readers hear it), and put the words in the field's `help-text` slot. A message that is not about one field goes in an `<sl-alert variant="danger">` above the button. `authForm()` in `js/app.js` does exactly this; copy it.
- Focus: `el.focus()` on a Shoelace control focuses the real input inside it.

### Which component for which control

| Control | Use | Notes |
|---|---|---|
| Main action | `<sl-button variant="primary">` | One per screen. `size="large"` for the page's main call |
| Second action | `<sl-button variant="default">` | Navy outline |
| Quiet action, "Cancel", "Show more" | `<sl-button variant="text">` | |
| Link that looks like a button | `<sl-button href="#/week/2" variant="primary">` | Renders a real `<a>` |
| Button row, segmented choice of actions | `<sl-button-group label="...">` | |
| Icon-only button | `<sl-icon-button name="copy" label="Copy code">` inside `<sl-tooltip content="Copy code">` | `label` is required |
| Copy to clipboard | `<sl-copy-button value="...">` | |
| Account / person initial | `<sl-avatar initials="T" label="...">` | Initials only; never a photo |
| Menu behind a button | `<sl-dropdown>` + `<sl-button slot="trigger" caret>` + `<sl-menu>` of `<sl-menu-item>` | See the account menu |
| Short text, nickname, code | `<sl-input label="..." help-text="...">` | `password-toggle` on passwords |
| Longer text, a note | `<sl-textarea label="..." rows="3" maxlength="400">` | |
| One choice of a few (quiz answer) | `<sl-radio-group label="...">` of `<sl-radio>` | Layout after Khan Academy Perseus radio and H5P Multiple Choice (`design/research/github/raw/`) |
| One choice as a segmented row (grade, filter) | `<sl-radio-group>` of `<sl-radio-button>` | Stretch to equal columns as `.auth-grade` does |
| On/off, agree | `<sl-checkbox>` | |
| Choice from a long list | `<sl-select>` + `<sl-option>` | |
| Panel, card | `<sl-card>` | Header and footer slots |
| Show/hide extra (hint, stretch goals, answer key) | `<sl-details summary="...">` | |
| Tabs inside a screen | `<sl-tab-group>` + `<sl-tab slot="nav" panel="x">` + `<sl-tab-panel name="x">` | For route-based tabs, plain links in the bar stay links |
| Progress | `<sl-progress-bar value="40" label="...">`, `<sl-progress-ring>` | Always say the progress in words next to it |
| Live count or status (new grades, waiting projects) | `<sl-badge>` | Never on static text |
| Label on an item (week, topic) | `<sl-tag size="small">` | Not a pill |
| Message: saved, error, tip | `<sl-alert variant="success/danger/primary/warning" open>` with an `<sl-icon slot="icon">` | No edge stripes; plain kind words |
| Side panel (Sparky, a student's details) | `<sl-drawer label="...">` | Sparky's round launcher stays `.sparky-fab` in sw.css |
| Confirm a big step (delete account) | `<sl-dialog label="...">` | |
| Two panes side by side (lab: task and editor) | `<sl-split-panel>` | |
| Divider | `<sl-divider>` | |
| Loading | `<sl-skeleton>` for content shapes, `<sl-spinner>` for a short wait | |
| Time ago ("graded 2 days ago") | `<sl-relative-time date="...">` | |
| Where am I (week, task) | `<sl-breadcrumb>` + `<sl-breadcrumb-item href>` | |
| Data table (class, grading queue) | Grid.js | Sort, search, pages |
| Icon | `<sl-icon name="...">` | Our set |

## Where each part came from

- **App bar:** TryHackMe's logged-in bar, from the owner's screenshots (`design/harvest/student-thm-dashboard-owner.md`), measured on the tryhackme.com/login header (`design/research/tryhackme/raw/login.html`). An icon above each label, the current link in white, and the account behind a round initial on the right.
  - We changed: our navy, a 64px bar, 20px SparkWrist icons, and `--on-dark-2` for the other links. TryHackMe's 50% white fails 4.5:1.
  - We added a 3px yellow bar under the current link, as on GitHub's repo tabs.
  - On phones the links become a second row of equal columns, as on Duolingo's and Khan Academy's phone tab bars, so nothing hides behind a Menu button.
  - We left out search, the bell, the upgrade button and the streak counter.
  - The bar links stay plain links (they are page navigation). The account menu is Shoelace.
- **Log in and sign up:** TryHackMe's log in card, measured: 492px wide, 32px padding, title and one-line subtitle, label above each field, Show inside the password field, the forgot line under it, one full-width button and the sign-up line under the form. The footer lines follow Exercism's sign-in page. Built with `sl-card`, `sl-input`, `sl-radio-group`, `sl-alert` and `sl-button`.
  - We left out social log in and reCAPTCHA. There is no email reset, so the forgot line says to ask a leader.
- **Toast:** GitHub's and Exercism's flash line: navy with white words at the bottom centre, fading in and rising 8px over 200ms.

## Shell classes

### Frame

| Class | Use |
|---|---|
| `body.app` | A column layout: the bar, then `main` (it grows), then the footer |
| `.app-main` | 32px above the content, 64px below. Gets `.sea` when logged out (set by `route()`), which turns the page pale grey behind the auth card |
| `.app-view` (`#view`, old name `.container`) | The content column: 1200px including the gutters, the same as `.wrap` |

### App bar (`menu()` draws the links and the account)

| Class | Use |
|---|---|
| `.app-bar`, `.app-bar-inner` | The sticky navy bar and its 1200px row. Sets the light-blue focus ring for Shoelace inside it |
| `.app-logo` | The white logo. It links to `app.html#/` |
| `.app-nav`, `.app-nav-list`, `.app-nav-link` | Main links, each an icon above a label. The current one has `aria-current="page"`: white, bold, with the yellow bar under it |
| `.app-user` | The account slot on the right |
| `sl-dropdown.app-user-dd` | The account menu |
| `sl-button.app-user-btn` | Its trigger: `variant="text" caret`, an `sl-avatar` (initials) in the prefix slot, the nickname (`.app-user-name`). `data-current="true"` on `#/account` |
| `sl-menu.app-user-menu` (`#app-user-menu`) | An `sl-menu-label.app-user-who` (nickname and account type), an `sl-divider`, then `sl-menu-item`s: My account (`data-href="#/account"`), Workshop site (`data-href="index.html"`) and Log out (`data-out`, old class `.nav-out`) |
| `.app-bar-link` | Logged out: the one link back to the public site |

The student links are Home, My skills, Playground and Certificate. The leader links are Run sheets, Grade, Class, The 6 weeks and Playground.

Shoelace handles the menu's keyboard: Enter or Space opens it, the arrow keys move through the items, Enter picks one, Escape closes it and puts focus back on the button, and a click outside closes it. Picking My account or Workshop site goes to the item's `data-href` (one `sl-select` listener). Log out is still the document click handler on `[data-out]`: it calls `Auth.signOut()` and goes to `#/login`.

### Page heading (for screen builders)

```html
<div class="app-head">
  <a class="app-crumb" href="#/">${UI.icon("back", 16)} Home</a>
  <h1 class="page-title">Week 3: Secret codes</h1>
  <p class="page-sub">One line about this page.</p>
</div>
```

`.page-title` is 28px on phones and 36px from 900px. `.page-sub` is one grey line, 18px. `render()` focuses the first `h1` for screen readers. That h1 shows no ring, because it is not a control.

### Log in and sign up

| Class or element | Use |
|---|---|
| `.auth`, `sl-card.auth-card` | The centred card (480px of content; padding 24px on phones, 32px from 600px, set with `--padding`) |
| `.auth-head`, `.auth-title`, `.auth-sub` | The title and its one line |
| `sl-radio-group.auth-switch` | Sign up only: "I'm a student" and "I'm a leader" as two `sl-radio-button`s. Changing it goes to `#/signup` or `#/signup/leader` |
| `.auth-form` | The `<form id="f" novalidate>` grid of fields |
| `sl-input#f-name` etc. | The fields, each with `label` and its hint in the `help-text` slot. Login nickname: "Use a made-up nickname, not your real name." Passwords have `password-toggle` |
| `sl-radio-group#f-grade.auth-grade` | The grade: three `sl-radio-button`s, values "6th grade", "7th grade", "8th grade" |
| `.auth-err` (`#f-<name>-err`) | The error line inside a field's help text: our warning icon and the words, under the hint |
| `.auth-forgot` | "Forgot your password? Ask a leader. They can reset it for you." under the password |
| `sl-alert.auth-error` | A message that is not about one field (wrong name or password), above the button |
| `sl-button.auth-submit` | The one primary button, full width, 48px. Shows Shoelace's spinner while it works |
| `.auth-alt` | The lines under the form (Make your account, Leader sign up, Log in, Forgot your password) |

The fields are unchanged: `name`, `password`, `grade`, `band` and `code`, with the same `id`s (`f-name`, `f-password`, `f-grade`, `f-band`, `f-code`), `maxlength` and `required`. Because Shoelace fields are not in `form.elements`, the submit handlers read them with `val(f, name)`; the strings that reach the calls are the same: `Auth.signIn(name, password)` then `go("#/")`, and `Auth.signUp({ role, name, grade, band, code, password })` then `#/` (student) or `#/hub` (leader).

Errors:
- An empty field gets a plain message under it, such as "Type your nickname." or "Pick your grade.", and focus goes to the first one.
- A message from the server goes under the field it is about: code, password, grade or nickname. Anything else, such as "That name or password doesn't match", goes in the alert above the button.
- Typing in a field clears its message.

### Footer

`.app-foot`, `.app-foot-inner`, `.app-foot-about`, `.app-foot-links` and `.app-foot-slogan` make one slim row with a hairline on top. `js/site.js` fills `[data-logo]`, `[data-school]`, `#footer-contact` and `[data-slogan-plain]`.

### Toast

`.toast`, `.toast.show` and `.toast-big` are written by `toast()` in `js/app.js`. It is navy with white words and a yellow icon.

## How screen builders add styles

1. Build controls from Shoelace and tables from Grid.js (the table above). Write the tags in your HTML string; the autoloader does the rest.
2. Put your rules in your own sheet (`css/app-home.css`, `app-week.css`, `app-lab.css` or `app-leader.css`). It loads after `app.css`, so you win on ties. Do not edit `app.css`, `sl-theme.css` or `sw.css`. Ask the shell owner for a shared change.
3. Your CSS does page layout (grid, flex, gaps, widths) and themes components only through `--sl-*` properties and `::part()`. No hand-made buttons, menus, avatars, tabs, inputs, radio cards, progress bars, alerts, tables or drawers.
4. Use sw.css tokens for layout and colour: `--blue`, `--navy`, `--sky`, `--yellow`, `--ink-2`, `--line`, the `--s-*` space steps, `--r-*` radii and `--motion-*` timings.
5. Prefix new classes by screen, for example `.home-*`, `.wk-*`, `.sw-lab-*` or `.hub-*`, so the sheets do not collide.
6. `render()` calls `SW.init(view)` after every screen draws, so sw.js hooks (`[data-tabs]`, `[data-copy]`, `[data-icon]`) still work on screens that use them.
7. Section 6 of `app.css` ("Old app classes") keeps names the screens still write (`.panel`, `.btn`, `.field`, `.form-error`, `.form-ok`, `.check-list`, `.table-wrap`, ...) readable until each screen moves to Shoelace. Tell the shell owner when a name is no longer used so its rule can go.
8. Motion: 100, 150, 200 or 300ms, opacity and transform only, inside `@media (prefers-reduced-motion: no-preference)`. sw.css turns every animation off for reduced motion and for `?still=1`; sl-theme.css and sl-setup.js do the same for Shoelace.
9. Check at 1440 and 390 with Playwright. There must be no sideways scroll, no CSP errors in the console, and focus must stay visible: blue on white, light blue on navy.

## Test accounts and logging in from Playwright

Throwaway local accounts, made through the real sign-up screens (local data is backed up and will be restored):

| Nickname | Role |
|---|---|
| TestShellKid | student (7th grade) |
| TestShellLead | leader |

Passwords are stored outside the repo in `/tmp/claude-0/-home-user/ce54e544-e932-55df-a45d-9b579278623b/scratchpad/build/app-test-accounts.json` (`{ accounts: [{ name, role, password }] }`). Never copy them, or the class and leader codes, into the repo, a screenshot or a log. To make your own account, read the codes from `data/db.json` inside your script and type them. Never print them, and never save a screenshot of a sign-up form with a code typed in.

The fields are Shoelace elements now, so **fill the real `<input>` inside each one** (Playwright's CSS reaches into shadow roots): `#f-name input`, not `#f-name`. To pick the grade, click `sl-radio-button[value="7th grade"]`.

```js
const { chromium } = require("playwright");
const fs = require("fs");
const FILE = "/tmp/claude-0/-home-user/ce54e544-e932-55df-a45d-9b579278623b/scratchpad/build/app-test-accounts.json";
const kid = JSON.parse(fs.readFileSync(FILE, "utf8")).accounts.find((a) => a.name === "TestShellKid");
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
const p = await ctx.newPage();
await p.goto("http://localhost:4173/app.html?still=1#/login");
await p.waitForSelector("#f-name");
await p.fill("#f-name", kid.name);
await p.fill("#f-password", kid.password);
await p.click(".auth-submit");
await p.waitForSelector(".app-user-btn");          // logged in: the account button is in the bar
await ctx.storageState({ path: "<your scratch folder>/state.json" });   // reuse it: newContext({ storageState })
// ... go to a route: await p.goto("http://localhost:4173/app.html?still=1#/week/1");
await p.click(".app-user-btn"); await p.click("#user-nav-menu [data-out]");   // log out
```

To drive the account menu by keyboard, focus the trigger with `p.evaluate(() => document.querySelector(".app-user-btn").focus())` (Playwright's own `p.focus()` does not reach into the Shoelace button), then press Enter, ArrowDown and Enter.

The server rate-limits log ins to 15 per 10 minutes and sign-ups to 12 per 30 minutes from one address. Log in once per browser context, save its `storageState`, and reuse it.
