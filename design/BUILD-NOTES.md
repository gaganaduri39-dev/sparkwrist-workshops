# Build notes: the SparkWrist foundation (Direction A, "Workbench")

This is the contract every public page builds on. `css/sw.css` and `js/sw.js` are the only shared files. Each page adds its own `css/pages/<page>.css` for layout only.

Facts come from `design/FACTS.md` and nothing else. The rules (tokens, contrast, motion, banned patterns) are in `design/system.md`. Where this file and `system.md` differ, this file wins on class names and Figtree; `system.md` wins on rules.

---

## 1. Two server rules that shape everything (read first)

`server.js` sends `Content-Security-Policy: script-src 'self'; style-src 'self' https://fonts.googleapis.com`. Two things follow from that:

1. **No inline `<script>` blocks.** They are blocked, and the browser logs a console error. The one-line inline still switch from `system.md` 8.6 can never run here, so the still switch lives at the top of `js/sw.js`. That is why `js/sw.js` is the **first line of `<head>`**. All page code goes in `js/pages/<page>.js`.
2. **No `style="…"` attributes in HTML**, whether written in a page or inserted with `innerHTML`. They are blocked too. Use a class instead (`.i-1` … `.i-6` for stagger, page classes for one-off spacing), or set the value from script with `el.style.setProperty("--x", v)`. CSSOM writes are allowed. `sw.js` sets the code window's `--indent` this way.

Check every page in the browser console. A CSP error means one of these two rules was broken.

## 2. The page skeleton

All five public pages (`index`, `learn`, `food`, `parents`, `order`) now share this head, header, footer and script order. Keep it identical. Only the title, description, `aria-current` and the page script change.

```html
<head>
  <script src="js/sw.js?v=32"></script>                       <!-- FIRST: sets html.still and html.js before paint -->
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Food drive · SparkWrist Workshops</title>
  <meta name="description" content="…facts only…">
  <meta name="theme-color" content="#FFFFFF">
  <link rel="icon" href="assets/favicon.svg?v=3" type="image/svg+xml">
  <link rel="alternate icon" href="assets/favicon.ico?v=3" sizes="any">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400..800&family=JetBrains+Mono:wght@400..700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/sw.css?v=32">
  <link rel="stylesheet" href="css/pages/food.css?v=32">    <!-- ADD when you create it (a missing file logs a 404) -->
</head>
<body class="page-public page-food">                          <!-- page-home, page-learn, page-food, page-parents, page-order -->
```

Scripts at the end of `<body>`, in this order:

| Page | Scripts |
|---|---|
| index | content, icons, ui, auth, pyrun, site, **pages/home**, sparky |
| learn | content, icons, ui, auth, pyrun, site, **pages/learn**, sparky |
| food | content, icons, ui, auth, site, **pages/food**, sparky |
| parents | content, icons, ui, auth, site, **pages/parents**, sparky |
| order | content, icons, ui, auth, site, **order**, sparky |

Every tag uses `?v=32`. Bump to `?v=33` when you change a file a page loads.

**Removed from all five pages:** Bootstrap (CSS and JS), Splide, Lottie, Mona Sans, Baloo 2, `css/public.css` and the dark announcement bar. The files stay in `vendor/` and `css/`. The page bodies still use Bootstrap class names (`row`, `col-*`, `card`, `btn-warning`…). Those classes now do nothing. Replace them as you rebuild each page.

## 3. Who draws what (JavaScript)

| File | Draws | Owner |
|---|---|---|
| `js/sw.js` | Still switch, `html.js`, header Menu, tabs, copy buttons, code-window footers and indents, password Show/Hide | foundation |
| `js/site.js` | Chrome only: `[data-logo]`, `[data-text]`, `[data-school]`, `[data-slogan-plain]`, `#footer-contact`, `[data-team-line]`, `[data-form-link]`, `[data-account-link]` (and the reload on `spk-auth`). `app.html` loads it too. | foundation |
| `js/pages/home.js` | Hero (islands, logged-in welcome), strip, Try-it editor, featured weeks, reel and rows, How it works, team, closing wave | home builder |
| `js/pages/learn.js` | Tracks with the live editor and the cipher toy, Showcase Day, week tabs, screenshot tabs, Meet Sparky, heading sea, wave | learn builder |
| `js/pages/food.js` | Collected count, what to bring and not bring, How it works, heading sea, wave | food builder |
| `js/pages/parents.js` | Safety, when and where, what to bring, permission slip, contact, FAQ, heading sea, wave | parents builder |
| `js/order.js` | The sign-up form (unchanged) | order builder |

The page files contain the old `site.js` code, moved unchanged. Two things changed:
- **parents.js:** the FAQ now renders `.faq-item` `<details>`, because Bootstrap's accordion script is gone.
- **food.js:** "Items collected" now reads "Canned goods collected".

The island, sea, wave, mascot and strip code is the art the owner rejected. Delete it when you rebuild the page.

`sw.js` wires itself up on `DOMContentLoaded`, which fires **after** every page script has run. Markup drawn synchronously by a page script is therefore picked up automatically. Markup drawn **later** (after a fetch, on a click) needs `SW.init(container)`. Calling it twice is safe.

```js
box.innerHTML = weeksHtml;   // drawn after a click
SW.init(box);                // wires tabs, copy buttons, footers, indents and password toggles inside it
```

## 4. Tokens (`:root` in `css/sw.css`)

Use the tokens. Never type a hex value in a page file.

| Group | Tokens |
|---|---|
| Brand | `--blue #2F6FEB`, `--white`, `--yellow #FFD23F`, `--sky #EAF2FF`, `--navy #13294B`, `--coral` (logo only), `--blue-ink #2459C4`, `--blue-press #1D4AA6` |
| Neutrals | `--ink` (navy), `--ink-2 #4B5B74`, `--ink-disabled`, `--line`, `--line-strong`, `--surface`, `--surface-2`, `--surface-3` |
| Functional | `--green`, `--green-50`, `--red`, `--red-50` |
| Editor | `--code-bg #0E1E38`, `--code-bar`, `--code-ink`, `--code-muted`, `--code-rule`, `--code-select`, `--code-current`, `--code-error`, `--code-kw`, `--code-str`, `--code-num`, `--on-dark-2`, `--focus-on-dark` |
| Roles (surfaces switch these) | `--text`, `--text-2`, `--link`, `--link-hover`, `--focus`, `--pri-*`, `--sec-*`, `--ghost-*`, `--check` |
| Type | `--font-sans` (Figtree), `--font-mono` (code only), `--fs-14/16/18/20/24/28/36` with matching `--lh-*`, `--fs-display`, `--fs-code`, `--fw-regular/medium/semibold/bold/heavy` (400 to 800) |
| Space | `--s-1` 4 · `--s-2` 8 · `--s-3` 12 · `--s-4` 16 · `--s-5` 24 · `--s-6` 32 · `--s-7` 40 · `--s-8` 48 · `--s-9` 64 · `--s-10` 80 · `--s-11` 96 |
| Layout | `--gutter` (16, then 24 from 600px), `--w-page` 1200, `--w-read` 42rem, `--w-form` 30rem, `--bar-h` (56, then 64 from 900px) |
| Controls | `--h-sm` 36, `--h-md` 44, `--h-lg` 52, `--h-input` 48, `--r-control` 4, `--r-panel` 4, `--r-chip` 4, `--bw`, `--bw-control` |
| Shadow | `--shadow-float`: one per page, on a raised editor window (`.cw--raised`) or the Sparky panel only |
| Motion | `--motion-100/150/200/300`, `--ease-out`, `--ease-in`, `--stagger` 30ms, `--rise` 6px |
| Marks | `--shape-empty/half/full/check/cross/alert` (SVG masks) |

Breakpoints: 600px (tablet), 900px (desktop nav, two columns). Design at 390px first and check 360px.

## 5. Classes, one line each

### Base and type
| Class | Use | Example |
|---|---|---|
| `.page-public` (body) | 18px body text, display h1, 28 to 36px h2 | `<body class="page-public page-food">` |
| `.h-display` | Display size on something that is not the h1 | `<p class="h-display">…</p>` |
| `.lead` | 20px intro line, at most 672px wide | `<p class="lead">Free Python and cybersecurity workshops for 6th to 8th graders.</p>` |
| `.prose` | Reading column with 16px between paragraphs | `<div class="prose"><p>…</p><p>…</p></div>` |
| `.small`, `.meta`, `.muted` | 14px text, 14px grey with tabular numbers, grey | `<span class="meta">5 tasks</span>` |
| `.num`, `.nowrap` | Tabular figures; keep words on one line | `<span class="nowrap">3:10 PM</span>` |
| `.sr-only` (also `.sr`, `.visually-hidden`) | Hidden from view, read by screen readers | `<span class="sr-only">(you are here)</span>` |
| `.ph` | A `[placeholder]` from `UI.ph()`. Never ship one. | (drawn by `UI.ph`) |
| `.skip-link` | First focusable element on every page | `<a class="skip-link" href="#main">Skip to main content</a>` |

### Layout
| Class | Use | Example |
|---|---|---|
| `.wrap` | Page container: 1200px including gutters (1152px of content), 16 or 24px gutter | `<div class="wrap">…</div>` |
| `.wrap-read`, `.wrap-form` | 672px and 480px columns | `<div class="wrap-form">…form…</div>` |
| `.section` | Section padding: 48px, then 80px from 900px | `<section class="section">` |
| `.stack` | 24px between children | `<div class="stack">` |
| `.actions` | A row of buttons that wraps, 12px gap | `<div class="actions"><a class="btn btn-primary">…</a></div>` |

### Surfaces
| Class | Use | Example |
|---|---|---|
| `.band-blue` | Flat blue band. White text (16px semibold minimum), white links and ring. `.btn-primary` inside turns yellow with navy words. **Never put the logo here.** | `<section class="band-blue section">` |
| `.band-blue-ink` | Deeper blue, for small or long text | |
| `.band-sky` / `.tint-blue` | Pale blue section or block. Links switch to blue-ink. | `<section class="band-sky section">` |
| `.band-navy` / `.on-dark` | Navy. White text, light ring. | |
| `.on-light` | A white box inside a coloured band | `<div class="on-light box">` |
| `.on-yellow` | Navy-only roles on yellow | |
| `.surface-2` | Quiet grey block | |
| `.hl` | The one yellow highlight behind a whole phrase, **once per page** | `<h1>Learn to code. <span class="hl">Stay safe online.</span></h1>` |

### Buttons (always `.btn` plus one kind)
| Class | Use |
|---|---|
| `.btn-primary` | The one main action of a region. Blue on white, yellow inside `.band-blue`. |
| `.btn-on-blue` | The yellow button by name. Blue or navy surfaces only. |
| `.btn-secondary` | Outlined second action. White outline on blue. |
| `.btn-ghost` | No edge until hover (menus, toolbars). |
| `.btn-link` (old name `.btn-quiet`) | Looks like a text link. Third action. |
| `.btn-sm` / `.btn-lg` / `.btn-block` | 36px (44px on touch), 52px, full width. A small primary button keeps 16px words. |
| `.btn-sub` | One line under a big button |

```html
<a class="btn btn-primary btn-lg" href="order.html">Sign up (free)</a>
<span class="btn-sub">Bring 3 canned goods to get a wristband. Every can goes to MESA Outreach.</span>
```
Use `<a>` to go to a page and `<button type="button">` to do something. Every label starts with a verb. Never use `href="#"`.

### Form controls
| Class | Use |
|---|---|
| `.field` | Wrapper: label, then help, then control, then error. 24px between fields. |
| `.field-label`, `.field-help`, `.field-error` | 16px semibold label; 14px grey help; red 16px error with an alert mark |
| `.input`, `.select`, `.textarea` | 48px tall, 16px text, 1.5px edge. `aria-invalid="true"` makes the edge red. |
| `.input-with-button` + `[data-password-toggle]` | Show/Hide button inside the field |
| `.choice` | A 44px checkbox or radio row |
| `.form-errors` | Error summary at the top of a form with three or more fields |

```html
<div class="field">
  <label class="field-label" for="f-parent">Parent or guardian name</label>
  <input class="input" id="f-parent" name="parent" required aria-describedby="f-parent-err">
  <p class="field-error" id="f-parent-err" hidden>Add a name so we know who to contact.</p>
</div>
<div class="field">
  <label class="field-label" for="pw">Password</label>
  <div class="input-with-button">
    <input class="input" id="pw" name="password" type="password">
    <button type="button" class="btn btn-link" data-password-toggle aria-controls="pw">Show</button>
  </div>
</div>
```
**Never change a field's `name`, `id`, `type` or `required`.** Only add classes and wrappers.

### Small pieces
`.box` (hairline box), `.notice` + `.notice-pass` / `.notice-error`, `.status` + `.status--in-progress` / `--done` / `--not-yet` (a word with a mark, never a pill), `.here` / `.here-dot` (the yellow "you are here" mark).

## 6. The components (each built on a real one)

### Header (`.topbar`)
Plain product header: white, sticky, one row. The current page gets `aria-current="page"` (bold words plus a 3px yellow underline). Under 900px the links move into a panel opened by **Menu**: `sw.js` opens it and focuses the first link; Escape closes it and returns focus to Menu; a link, a click outside or tabbing away also closes it. Without scripts, the links wrap onto a second row. `order.html` has no Sign up button, because the page is the sign-up.
```html
<header class="topbar" id="top">
  <div class="wrap topbar-inner">
    <a class="logo" href="index.html" data-logo aria-label="SparkWrist Workshops, home">…UI.logo() markup…</a>
    <nav class="topnav" id="site-nav" aria-label="Main">
      <ul class="topnav-links">
        <li><a href="learn.html">What we teach</a></li>
        <li><a href="food.html" aria-current="page">Food drive</a></li>
        <li><a href="parents.html">Parents</a></li>
        <li><a href="app.html" data-account-link>Log in</a></li>
      </ul>
    </nav>
    <a class="btn btn-primary btn-sm topbar-cta" href="order.html">Sign up</a>
    <button type="button" class="btn btn-secondary btn-sm topbar-menu" data-menu-button aria-controls="site-nav" aria-expanded="false">Menu</button>
  </div>
</header>
```
`[data-account-link]` changes to "My map" or "Leader hub" when someone is logged in (`site.js`). Keep the attribute.

### Footer (`.footer`)
Structure: top row (logo plus inline links), link columns with small bold headings, bottom bar with small text and links. Navy.
- `.footer-top` holds `.logo` and `.footer-inline`.
- `.footer-cols` holds three columns: Workshops, Families, Contact. It is two columns on a phone, with Contact full width.
- `.footer-bottom` holds `.footer-about` (the project line, plus `[data-team-line]` filled from `content.js`) and `.footer-small` ("Back to top").
- `#footer-contact` gets the email from `content.js`. `[data-form-link]` gets the permission slip URL, and its item hides if the URL is a placeholder.
Copy the footer markup from any of the five pages.

### Tabs with a sliding indicator (`[data-tabs]`)
One shape slides to the selected tab using `translate()` and `scaleX()` over 200ms; panels fade in over 150ms. Keys: arrow keys move and select (automatic activation), Home and End jump, Tab moves into the panel. Without scripts the tab row is hidden and every panel shows in order, so give each panel its own heading.

| Modifier | Effect |
|---|---|
| (none) | Underline: a 3px yellow bar under bold navy words |
| `.tabs--fill` | Segmented: a blue block slides behind white words, on a pale blue track (the week tabs) |
| `.tabs--even` | Equal columns: 3 per row on a phone, 6 from 600px (override with `--tabs-cols-phone` / `--tabs-cols` in your page CSS) |
| `.tabs--stack` | All panels share one grid cell, so the block keeps the tallest height and nothing below jumps. Inactive panels get `data-inactive` and `aria-hidden`. Without it, inactive panels get `hidden`. |

```html
<div class="tabs tabs--fill tabs--even tabs--stack" data-tabs>
  <div class="tabs-list" role="tablist" aria-label="The 6 weeks">
    <button type="button" class="tabs-tab" role="tab" id="wk-tab-1" aria-controls="wk-1" aria-selected="true">Week 1</button>
    <button type="button" class="tabs-tab" role="tab" id="wk-tab-2" aria-controls="wk-2" aria-selected="false">Week 2</button>
  </div>
  <div class="tabs-panels">
    <div class="tabs-panel" role="tabpanel" id="wk-1" aria-labelledby="wk-tab-1" tabindex="0"><h3>Week 1: Hello, Python</h3>…</div>
    <div class="tabs-panel" role="tabpanel" id="wk-2" aria-labelledby="wk-tab-2" tabindex="0"><h3>Week 2: Crack the Vault</h3>…</div>
  </div>
</div>
```
JS: the block fires `sw:tabchange` with `detail { index, tab, panel }`, and `block.swSelect(i)` selects a tab from code. `sw.js` adds the `.tabs-indicator` itself.

### Code window (`.cw`)
Structure: title bar (three grey dots, 25px), tab bar with one file tab (2px yellow top border) and Copy on the right, then right-aligned line numbers in a 34px gutter and the code. The footer reads "Python, 7 lines". JetBrains Mono 16px on `--code-bg`. Wrapped lines hang under their own indent (`sw.js` measures each line's leading spaces). Syntax spans are the ones `UI.py(code)` writes: `.py-c` comment, `.py-s` string, `.py-n` number, `.py-k` keyword, `.py-b` builtin. Every colour is 7:1 or better on the editor background.
```html
<figure class="cw">
  <div class="cw-titlebar" aria-hidden="true"><span></span><span></span><span></span></div>
  <div class="cw-tabs"><span class="cw-tab">cipher.py</span><button type="button" class="cw-copy" data-copy>Copy</button></div>
  <ol class="cw-code" aria-label="Code, 3 lines">
    <li><code><i class="py-k">for</i> letter <i class="py-k">in</i> message:</code></li>
    <li><code>    spot = (ord(letter) - <i class="py-n">65</i> + key) % <i class="py-n">26</i></code></li>
    <li><code> </code></li>
  </ol>
  <p class="cw-foot" data-auto></p>
</figure>
```
Build the lines from `content.js` in your page script: `code.split("\n").map(l => `<li><code>${UI.py(l) || " "}</code></li>`)`. Add `.cw--raised` to at most **one** window per page; it uses the only shadow. `data-copy="#id"` copies another element's text. `data-lang="Text"` changes the language word in the footer.

**The live editor** (`PyRun.editor(box, {...})` from `js/pyrun.js`) is styled to match: `.py`, `.py-bar`, `.py-file`, `.py-btn`, `.py-edit`, `.py-lines`, `.py-code`, `.py-out`, `.py-console`, `.py-ask`, `.py-err`, `.py-tip`, `.py-frame` (the hidden runner iframe). **Do not rename these.** `pyrun.js` owns that markup. The textarea cannot show syntax colours.

### FAQ (`.faq`)
Structure: two columns from 900px. The left column has the heading, one short line, then "Couldn't find your answer?" with a link. The right column has the questions, each with a plus on the **left** that turns into a minus, hairline dividers between them, and the answer fading down 4px. Built on native `<details>`, so Enter and Space work without scripts.
```html
<div class="faq">
  <div class="faq-intro">
    <h2 id="faq-title">Questions parents ask</h2>
    <p>Time, place, safety and cost.</p>
    <p class="faq-more"><strong>Couldn't find your answer?</strong> <a href="mailto:…">Email the team</a></p>
  </div>
  <div class="faq-list" id="faq-list">
    <details class="faq-item">
      <summary><span class="faq-icon" aria-hidden="true"></span><span class="faq-q">Does it cost anything?</span></summary>
      <div class="faq-a"><p>No. The workshops are free. …</p></div>
    </details>
  </div>
</div>
```

### Schedule tiles (`.sched`)
Structure: a small calendar tile (a blue band with a short day label, big text under it) beside a bold title and a one-line time. **Never show a calendar date.** The tile repeats the text next to it, so it is `aria-hidden`. Add `.sched--row` to sit the two side by side from 600px.
```html
<ul class="sched sched--row">
  <li class="sched-item">
    <span class="sched-tile" aria-hidden="true"><span class="sched-tile-top">Mon</span><span class="sched-tile-big">3:10</span></span>
    <div><h3 class="sched-title">Monday workshop</h3><p class="sched-time">Drop-off 3:10 PM, pick-up 4:05 PM</p></div>
  </li>
  <li class="sched-item">…Tue…Tuesday workshop…</li>
</ul>
```

### Check list (`.checklist`)
Structure: a plain check mark, then "**Lead-in:** the rest of the sentence", then one primary button under the list. The check is blue, blue-ink on pale blue and white on blue or navy (`--check`). Wrap each item's words in one `<span>` so the grid keeps them together.
```html
<ul class="checklist">
  <li><span><strong>Nicknames only:</strong> the workshop site never asks for a real name, email, school, age or photo.</span></li>
</ul>
<div class="checklist-act"><a class="btn btn-primary" href="order.html">Sign up (free)</a></div>
```

### Sparky (`.sparky`, drawn by `js/sparky.js`)
Restyled flat: a small yellow button with a navy edge, and a white panel with a hairline and the one soft shadow. `sparky.js` owns the markup; style it only through these classes. `system.md` 4.10 says Sparky should leave the public pages. That is the lead's call, so the script tag stays for now.

### Motion
`.fade-up` (rises 6px and fades in over 200ms) and `.fade-in`. Stagger with `.i-1` … `.i-6` (30ms per step); **not** with `style="--i:…"`, which the CSP blocks. `.delay-100/200/300` add a delay. Hover is a 150ms colour change and a press moves 1px over 100ms. Everything sits inside `prefers-reduced-motion: no-preference`. `html.still` (`?still=1`) and reduced motion stop all of it. Never animate width, height or margin, and never loop.

## 7. Borrowed from

Structure only. Nothing here copies another brand's logo, words, images or colours.

| Our component | Built on | What we took |
|---|---|---|
| Tabs with sliding indicator | Motion Primitives "Animated Tabs", https://21st.dev/@ibelick/components/animated-tabs | One shared highlight shape that slides to the active tab; ours uses transform only and is keyboard-driven |
| Code window | VS Code site, "A world-class code editor at its core", https://21st.dev/community/sites?site=code.visualstudio.com&section=05-section | Title bar with three dots (25px), tab bar with one accent-topped file tab, right-aligned line numbers in a gutter, syntax colours |
| Copy button and footer line | Code Block, https://21st.dev/@edwinvakayil/components/code-block | File label left, Copy right, a language and line-count footer |
| FAQ | Documenso FAQ, https://21st.dev/community/sites?site=documenso.com&section=09-section | Two columns; heading, line and "Couldn't find your answer?" left; plus-left questions with hairlines right |
| Schedule tiles | Basecamp "Live demos and classes", https://21st.dev/community/sites?site=basecamp.com&section=09-section | Calendar tile (coloured band, big text) beside a bold title and a time line |
| Check list | Prezi "The session ends. The learning doesn't.", https://21st.dev/community/sites?site=prezi.com&section=06-section | Check mark, bold lead-in, one button under the list |
| Footer | Airtable footer, https://21st.dev/community/sites?site=www.airtable.com&section=09-section | Top row (logo and inline links), link columns with small bold headings, bottom bar with small links |
| Header | Direction A mockup (`design/directions/a/home.html`), the plain product header pattern | Logo left, text links, one primary button, Menu panel on phones |

Each borrowed structure has a `Structure from:` comment in `css/sw.css` (and in `js/sw.js` for the tabs).

## 8. Rules for page builders

1. **Your page CSS is `css/pages/<page>.css`.** It is loaded after `sw.css`, and its classes use a page prefix (`.home-`, `.learn-`, `.food-`, `.parents-`, `.order-`). It holds layout only: grid, order and spacing from the `--s-*` scale. No new colours, durations, curves, shadows, fonts or radii. If you need a new shared thing, ask the foundation owner to add it to `sw.css`.
2. **Your page JS is `js/pages/<page>.js`** (order keeps `js/order.js`). Restyle the markup it writes, keep the data it reads, and delete the island, sea, wave, strip, lottie and mascot code.
3. Build every section on a component above, or on a real site section you name in a `/* Structure from: <21st url> */` comment, with a row added to section 7 here.
4. Facts only from `design/FACTS.md`: 3 canned goods, Mondays and Tuesdays, drop-off 3:10 PM, pick-up 4:05 PM, Room 2008, Mr. Thomas Mosley and Mr. Rayvan Watson. No dates, no 2:55 PM, never "school-sponsored".
5. Banned everywhere: gradients, glows, blur, glass, shadows (except the one), emoji, icons in coloured circles, rows of identical cards, stock photos, mascot art, islands or maps, fake stats or testimonials, number strips, a boxed food "ticket" or numbered food steps, kicker or eyebrow lines, uppercase or letter-spaced labels, mono outside code, coloured edge stripes, pill badges on static text. Also the words unlock, journey, empower, level up, revolutionize.
6. **One `.hl` per page. One `.btn-primary` per region. One `.cw--raised` per page.** The logo never sits on blue or yellow.
7. Never change a form field's name, id, type or required flag, a fetch URL, a localStorage key or a request body. Never add a field that asks for a real name, email, school, age or photo.
8. Before you hand off: load the page at 1440px and 390px with `?still=1`. Check for no console errors (the 401 from `/api/me` when logged out is expected), no sideways scroll, and a visible focus ring on every control using Tab only. Then run `mcp__21st__check` on your files.
