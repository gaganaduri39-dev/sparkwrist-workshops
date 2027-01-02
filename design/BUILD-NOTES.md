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
  <script src="js/sw.js?v=34"></script>                       <!-- FIRST: sets html.still and html.js before paint -->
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
  <link rel="stylesheet" href="css/sw.css?v=34">
  <link rel="stylesheet" href="css/pages/food.css?v=34">    <!-- ADD when you create it (a missing file logs a 404) -->
</head>
<body class="page-public page-food">                          <!-- page-home, page-learn, page-food, page-parents, page-order -->
```

Scripts at the end of `<body>`, in this order:

| Page | Scripts |
|---|---|
| index | content, **sw-icons**, ui, auth, pyrun, site, **pages/home**, sparky |
| learn | content, **sw-icons**, ui, auth, pyrun, site, **pages/learn**, sparky |
| food | content, **sw-icons**, ui, auth, site, **pages/food**, sparky |
| parents | content, **sw-icons**, ui, auth, site, **pages/parents**, sparky |
| order | content, **sw-icons**, ui, auth, site, **order**, sparky |

**Icons (v36):** the public pages load our own set, `js/sw-icons.js` (`window.SWI`, `window.swIcon(name, size, label)`, names in `design/icons/README.md`), **before** `js/ui.js`. `js/icons.js` (Font Awesome) is no longer loaded on any public page. `js/sw.js` fills `[data-icon]` with `swIcon()` and offers `SW.icon(name, size)`; `UI.icon` (js/ui.js) also tries our set first, so every icon on the five pages is ours (checked: every `svg.ic` has the 24 grid, `window.FA` is undefined). A name our set lacks would fall back to Font Awesome only if a page loaded `js/icons.js`, which none do.

`sw.js`, `sw.css`, `sw-icons.js`, the home CSS and JS, order CSS and JS, and the food and parents CSS and JS are on `?v=36`. `site.js`, `content.js` and the learn CSS and JS are on `?v=34`. `ui.js`, `auth.js`, `pyrun.js` and `sparky.js` stay on `?v=32` (not changed). Bump the number on any file you change.

**Removed from all five pages:** Bootstrap (CSS and JS), Splide, Lottie, Mona Sans, Baloo 2, `css/public.css` and the dark announcement bar. Those files are deleted now (v42): `vendor/bootstrap`, `vendor/splide`, `vendor/lottie`, `assets/lottie`, `vendor/shoelace`, `vendor/gridjs`, `css/public.css` and `css/style.css`; `vendor/README.md` lists the kits in use. The page bodies still use Bootstrap class names (`row`, `col-*`, `card`, `btn-warning`…). Those classes now do nothing. Replace them as you rebuild each page.

## 3. Who draws what (JavaScript)

| File | Draws | Owner |
|---|---|---|
| `js/sw.js` | Still switch, `html.js`, `[data-icon]` icons, header Menu, tabs, Copy buttons, `SW.editor` (mounts the real CodeMirror editor), password Show/Hide | foundation |
| `js/site.js` | Chrome only: `[data-logo]`, `[data-text]`, `[data-school]`, `[data-slogan-plain]`, `#footer-contact`, `[data-team-line]`, `[data-form-link]`, `[data-account-link]`, the header button of a logged-in visitor (and the reload on `spk-auth`). `app.html` loads it too. | foundation |
| `js/pages/home.js` | The hero's working Week 3 code lab (caesar.py in CodeMirror 6, real Python through Skulpt: Run, Ctrl + Enter, Start over; the result as a shadcn/ui Alert), logged-in welcome, the six weeks as a vertical switcher (words only: do, learn, "I can" checks, project), who runs it, four FAQ answers | home builder |
| `js/pages/learn.js` | The sticky week list, one section per week (skills, a real code sample in a read-only CodeMirror editor with a Copy button, the project) and the current-week marking | learn builder |
| `js/pages/food.js` | Good cans and Please don't bring lists (from `S.food`), and the head's code lab: wristband.py in CodeMirror 6, run in real Python (Skulpt) | food builder |
| `js/pages/parents.js` | When and where table, safety, privacy (`S.parents.privacy`), what to bring, permission slip, FAQ, contact lines | parents builder |
| `js/order.js` | The sign-up form (unchanged) | order builder |

The page files contain the old `site.js` code, moved unchanged. Two things changed:
- **parents.js:** the FAQ now renders `.faq-item` `<details>`, because Bootstrap's accordion script is gone.
- **food.js:** "Items collected" now reads "Canned goods collected".

The island, sea, wave, mascot and strip code is the art the owner rejected. Delete it when you rebuild the page.

`sw.js` wires itself up on `DOMContentLoaded`, which fires **after** every page script has run. Markup drawn synchronously by a page script is therefore picked up automatically. Markup drawn **later** (after a fetch, on a click) needs `SW.init(container)`. Calling it twice is safe.

```js
box.innerHTML = weeksHtml;   // drawn after a click
SW.init(box);                // wires icons, tabs, Copy buttons and password toggles inside it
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
| Controls | `--h-sm` 36, `--h-md` 44, `--h-lg` 52, `--h-input` 48, `--r-control` 8 (fields, tabs), `--r-panel` 12 (cards, tracks, stages), `--r-pill` 999 (buttons), `--r-chip` 4, `--bw`, `--bw-control` |
| Shadow | `--shadow-float`: one per page, on a raised editor window (`.cw--raised`) or the Sparky panel only |
| Motion | `--motion-100/150/200/300`, `--ease-out`, `--ease-in`, `--stagger` 30ms, `--rise` 6px |
| Marks | `--shape-empty/half/full/check/cross/alert` (SVG masks) |

Breakpoints: 600px (tablet), 900px (desktop nav, two columns). Design at 390px first and check 360px.

## 5. Classes, one line each

New work uses the `sw-` names. The old names in brackets still work (they share the same rules in `sw.css`), so pages drawn by the current `js/pages/*.js` keep working while you rebuild them.

### Base and type
| Class | Use | Example |
|---|---|---|
| `.page-public` (body) | 18px body text, display h1, 28 to 36px h2 | `<body class="page-public page-food">` |
| `.h-display` | Display size on something that is not the h1 | `<p class="h-display">…</p>` |
| `.lead` | 20px grey (`--text-2`) intro line under a page h1, at most 672px wide; white on `.band-blue` | `<p class="lead">Free Python and cybersecurity workshops for 6th to 8th graders.</p>` |
| `.prose` | Reading column with 16px between paragraphs | `<div class="prose"><p>…</p><p>…</p></div>` |
| `.small`, `.meta`, `.muted` | 14px text, 14px grey with tabular numbers, grey | `<span class="meta">5 tasks</span>` |
| `.num`, `.nowrap` | Tabular figures; keep words on one line | `<span class="nowrap">3:10 PM</span>` |
| `.sr-only` (also `.sr`, `.visually-hidden`) | Hidden from view, read by screen readers | `<span class="sr-only">(you are here)</span>` |
| `.skip-link` | First focusable element on every page | `<a class="skip-link" href="#main">Skip to main content</a>` |

### Layout and section rhythm (UptimeRobot)
| Class | Use | Example |
|---|---|---|
| `.wrap` | Page container: 1200px including gutters, 16 or 24px gutter | `<div class="wrap">…</div>` |
| `.wrap-read`, `.wrap-form` | 672px and 480px columns | `<div class="wrap-form">…form…</div>` |
| `.sw-section` (`.section`) | 48px above and below, 80px from 900px | `<section class="sw-section">` |
| `.sw-section-head` | Heading block: h2, then an optional intro `<p>` that sits in the right column from 900px. 32px under it, 48px on desktop | see below |
| `.sw-section-head--stack` | Keep the intro under the heading on desktop too | |
| `.sw-h2` | Section heading: 30/36 on phones, 36/44 from 900px, weight 800 (plain h2s on public pages use the same scale) | `<h2 class="sw-h2">The six weeks</h2>` |
| `.stack`, `.actions` | 24px between children; a wrapping row of buttons, 12px gap | `<div class="actions">…</div>` |
| `.sw-close` | The closing band, the last section of index, learn, food and parents (see below) | |

```html
<section class="sw-section" aria-labelledby="weeks-title">
  <div class="wrap">
    <div class="sw-section-head">
      <h2 class="sw-h2" id="weeks-title">The six weeks</h2>
      <p>Each week has one Python skill, one way to stay safe online, and a project that uses both.</p>
    </div>
    …
  </div>
</section>
```

### Surfaces
| Class | Use |
|---|---|
| `.band-blue` | Flat blue band. White text (16px semibold minimum), white links and ring. `.sw-btn--primary` inside turns yellow with navy words. **Never put the logo here.** |
| `.band-sky` / `.tint-blue` | Pale blue section or block. Links switch to blue-ink. |
| `.band-navy` / `.on-dark` / `.sw-footer` | Navy. White text, light ring, the primary button turns yellow. |
| `.on-light`, `.on-yellow`, `.surface-2` | White box inside a band; navy-only roles on yellow; quiet grey block |
| `.hl` | The one yellow highlight behind a whole phrase, **once per page** |

### Type scale on every public page (one product)
| Element | Phone | From 900px |
|---|---|---|
| Page h1 (hero or inner-page head) | 36px, 800, -0.025em | 60px |
| Section h2 (`.sw-h2` and any plain h2) | 30/36, 800 | 36/44, -0.02em |
| Closing band title `.sw-close-title` | 36/42 | 48/56, -0.04em |
| Card or block heading (h3) | 20/28, 700 | 24/30 |
| Intro `.lead` | 20/28 grey | same |
| Body | 18/28 | same |

Inner pages (learn, food, parents, order) all put the h1 80px under the header on desktop (48px on phones), with any right-hand column starting on the same top line. Page CTAs say **"Sign up for free"** with the arrow; only the header pill says "Sign up".

The base rules that used to beat page classes are now at low specificity: the list reset is `:where(ul[class], ol[class])` and the public heading scale is `:where(.page-public) h1/h2/h3`. A single page class on a `ul`, `ol`, `h2` or `h3` now wins, so no two-class workarounds are needed.

### Closing band (`.sw-close`, UptimeRobot + Prisma)
The same last section on index, learn, food and parents (order has none: the form is the page). Flat `.band-blue`, centred: the title, an optional `.sw-close-text` line, one yellow button and an optional `.sw-more` link. **No row of facts** (owner ban, `design/FACTS.md`): the `.sw-close-facts` tick row is removed from all four pages and from `sw.css`.
```html
<section class="band-blue sw-close" aria-labelledby="close-title">
  <div class="wrap sw-close-inner">
    <h2 class="sw-close-title" id="close-title">It ends with Showcase Day</h2>
    <p class="sw-close-text">…one line…</p>
    <div class="sw-close-act">
      <a class="sw-btn sw-btn--primary sw-btn--lg" href="order.html">Sign up for free <span class="sw-btn-arrow" data-icon="arrow" aria-hidden="true"></span></a>
      <a class="sw-more" href="parents.html#faq">Questions parents ask <span data-icon="angle-right" aria-hidden="true"></span></a>
    </div>
  </div>
</section>
```
On phones the button goes full width.

### Small pieces
`.box` (hairline box), `.notice` + `.notice-pass` / `.notice-error`, `.status` + `.status--in-progress` / `--done` / `--not-yet` (a word with a mark, never a pill), `.here` / `.here-dot` (the yellow "you are here" mark).

## 6. The components (each taken from a real site section)

One system: **radius** pill (buttons), 8px (fields, tabs, small controls), 12px (cards, tracks, the code stage); **space** the `--s-*` 4px scale; **focus** one ring everywhere, `outline: 3px solid var(--focus); outline-offset: 2px` (blue on light, white on blue, light blue on navy). Every hover is a 150ms colour change, a press moves 1px, and all of it stops with reduced motion or `?still=1`.

### Buttons (UptimeRobot hero pills + Browserbase arrow)
Always `.sw-btn` plus one kind. 44px tall pills, 24px sides, 1px edge, Figtree 600 16/24.

| Class (old name) | Use |
|---|---|
| `.sw-btn--primary` (`.btn-primary`) | The one main action of a region. Blue on white, yellow inside `.band-blue` and on navy |
| `.sw-btn--accent` (`.btn-on-blue`) | The yellow button by name, on blue or navy only |
| `.sw-btn--secondary` (`.btn-secondary`) | Outlined pill (navy edge on light, white edge on blue) |
| `.sw-btn--ghost` (`.btn-ghost`) | No edge until hover |
| `.sw-btn--text` (`.btn-link`, `.btn-quiet`) | Looks like a link |
| `.sw-btn--sm` / `--lg` / `--block` (`.btn-sm` / `-lg` / `-block`) | 36px (44px on touch) / 52px and 18px text / full width |
| `.sw-btn-arrow` | A Font Awesome arrow inside a button that steps 4px right on hover |
| `.sw-more` | Text link with a chevron that steps right ("See every week") |
| `disabled` / `aria-disabled="true"` | Grey, not-allowed cursor |

```html
<a class="sw-btn sw-btn--primary sw-btn--lg" href="order.html">Sign up <span class="sw-btn-arrow" data-icon="arrow" aria-hidden="true"></span></a>
<a class="sw-btn sw-btn--secondary" href="parents.html">Read the parent guide</a>
<section class="band-blue"> … <a class="sw-btn sw-btn--primary" href="order.html">Sign up</a> (yellow here) … </section>
<a class="sw-more" href="learn.html">See every week <span data-icon="angle-right" aria-hidden="true"></span></a>
```

### Header (Browserbase nav + UptimeRobot phone bar)
Identical on all five pages; only `aria-current="page"` moves (index and order have none). Order leaves out the Sign up button because it is the sign-up page. Both `[data-account-link]` links turn into "My map" or "Leader hub" when someone is logged in (`js/site.js`).
```html
<header class="sw-header" id="top">
  <div class="wrap sw-header-inner">
    <a class="logo" href="index.html" data-logo aria-label="SparkWrist Workshops, home">…</a>
    <nav class="sw-nav" id="site-nav" aria-label="Main">
      <ul class="sw-nav-list">
        <li><a class="sw-nav-link" href="learn.html" aria-current="page">What we teach</a></li>
        <li><a class="sw-nav-link" href="food.html">Food drive</a></li>
        <li><a class="sw-nav-link" href="parents.html">Parents</a></li>
        <li class="sw-nav-mobile"><a class="sw-nav-link" href="app.html" data-account-link>Log in</a></li>
      </ul>
    </nav>
    <div class="sw-header-actions">
      <a class="sw-header-login" href="app.html" data-account-link>Log in</a>
      <a class="sw-btn sw-btn--primary sw-btn--sm" href="order.html">Sign up <span class="sw-btn-arrow" data-icon="arrow" aria-hidden="true"></span></a>
      <button type="button" class="sw-btn sw-btn--secondary sw-btn--sm sw-menu-btn" data-menu-button aria-controls="site-nav" aria-expanded="false"><span data-icon="bars" aria-hidden="true"></span><span data-menu-label>Menu</span></button>
    </div>
  </div>
</header>
```
Under 900px: the bar keeps logo, Sign up and Menu; "Log in" moves into the panel. Menu opens a full-height panel (one link per row, hairlines), the icon turns into a cross and the label into "Close". Escape, a link, a click outside or tabbing out closes it; Escape puts focus back on the button. With no script, the links wrap onto a second row.

### Footer (UptimeRobot columns + Airtable bottom bar)
Navy. Brand column, two link columns and Contact; headings end in a full stop drawn by CSS (do not type it; white, like the heading: yellow is only a fill behind navy words). `#footer-contact`, `[data-team-line]` and `[data-form-link]` are filled by `js/site.js`.
```html
<footer class="sw-footer">
  <div class="wrap">
    <div class="sw-footer-grid">
      <div class="sw-footer-brand"><a class="logo" href="index.html" data-logo …>…</a><p>Learn to code.<br>Stay safe online.</p></div>
      <nav aria-labelledby="footer-workshops">
        <h2 class="sw-footer-title" id="footer-workshops">Workshops</h2>
        <ul class="sw-footer-links"><li><a href="learn.html">What we teach</a></li>…</ul>
      </nav>
      <nav aria-labelledby="footer-families">…</nav>
      <div class="sw-footer-contact"><h2 class="sw-footer-title">Contact</h2><p id="footer-contact"></p><p>Every Monday and Tuesday, 3:10 to 4:05 PM<br>Room 2008, Bridgeland High School</p></div>
    </div>
    <div class="sw-footer-bar">
      <div class="sw-footer-about"><p>An FBLA Event Planning project by Bridgeland High School students.</p><p data-team-line>…</p></div>
      <ul class="sw-footer-legal"><li><a href="#top">Back to top</a></li></ul>
    </div>
  </div>
</footer>
```
4 columns from 1024px, 2 columns below, and on phones the brand and Contact take the full width with the two link columns side by side. The email address never wraps, and the Contact column is never narrower than it (`minmax(min-content, 1fr)`, v43).

### Form controls (Clerk sign-up card)
Label above, help under the label, error under the field. 48px fields, 16px text, 1.5px edge (3:1), 8px radius. Focus: blue edge, a sky ring, and the site's focus outline.

| Class (old name) | Use |
|---|---|
| `.sw-field` (`.field`) | One label + field group, 8px gap; 24px between groups |
| `.sw-label` (`.field-label`), `.optional` | Label; "(optional)" in grey |
| `.sw-help` (`.field-help`) | 14px help line under the label |
| `.sw-input` (`.input`, `.select`, `.textarea`) | Text field. On `<select>` and `<textarea>` too. A `<select>` is a port of shadcn/ui's NativeSelect (v43): wrap it in `<div class="relative">` and put our `angle-down` icon after it in `<span class="pointer-events-none absolute top-1/2 right-3.5 flex -translate-y-1/2 select-none text-foreground" aria-hidden="true">` (see `js/order.js`). No arrow is drawn in CSS |
| `.sw-error` (`.field-error`) | Red message; pair with `aria-invalid="true"` and `aria-describedby`. The page script writes our `warn` icon before the words: `SW.icon("warn", 16) + "<span>…</span>"` (v43: the CSS-mask triangle is gone) |
| `.sw-input-group` (`.input-with-button`) | A field with a button inside on the right (password Show/Hide) |
| `.sw-choice` (`.choice`) | Checkbox or radio with its label, 44px tall |
| `.sw-form-errors` (`.form-errors`) | The error summary box at the top of a form |
| `.sw-form-card`, `.sw-form-card-head` | The card a form sits in (hairline, 12px radius, 32px padding, 24px rows), with a centred heading |
| `.sw-or` | "or" with a hairline either side |

```html
<form class="sw-form-card">
  <div class="sw-form-card-head"><h2>Log in</h2><p>Use the nickname you made at the first workshop.</p></div>
  <div class="sw-field">
    <label class="sw-label" for="nick">Nickname</label>
    <input class="sw-input" id="nick" name="…keep the real name…" autocomplete="username">
  </div>
  <div class="sw-field">
    <label class="sw-label" for="pw">Password</label>
    <div class="sw-input-group">
      <input class="sw-input" type="password" id="pw" name="…">
      <button type="button" class="sw-btn sw-btn--ghost" data-password-toggle aria-controls="pw">Show</button>
    </div>
    <p class="sw-error" id="pw-error">Check the password and try again.</p>
  </div>
  <button class="sw-btn sw-btn--primary sw-btn--block">Log in</button>
</form>
```

### Tabs with a sliding indicator (`[data-tabs]`)
Three looks, one script. Arrow keys move and select (Up/Down on the vertical one), Home and End jump, Tab goes into the panel. One indicator slides with transform only (200ms); the new panel fades in (150ms). No script: the tab row hides and every panel shows in order.

| Class | Look | Taken from |
|---|---|---|
| `.sw-tabs` | Tab words 32px apart, a 3px blue bar slides under the selected one (blue text) | ButterCMS |
| `.sw-tabs--segmented` (`.tabs--fill`) | Sky track, a white block slides behind the selected tab | Clerk |
| `.sw-tabs--vertical` | A list down a 1px line, a 2px blue bar slides beside the selected item; a faint half bar on hover. Unselected titles are grey weight 500, the selected one navy weight 800, so it reads even under the focus ring | UptimeRobot |
| `.sw-tabs--even` (`.tabs--even`) | Equal columns (`--tabs-cols`, `--tabs-cols-phone` set from script) | |
| `.sw-tabs--stack` (`.tabs--stack`) | Every panel keeps the tallest height, so the page never jumps. Inactive panels get `data-inactive`, never `hidden`: do not put `hidden` on stacked panels (sw.js never removes it). Home turns the stacking off under 1024px, where the panel sits under the list and nothing above it moves | |
| `.sw-tabs-panel--card` | Put the panel on a white card (ButterCMS) | ButterCMS |

```html
<div class="sw-tabs" data-tabs>
  <div class="sw-tabs-list" role="tablist" aria-label="The six weeks">
    <button class="sw-tab" role="tab" id="wk-t1" aria-controls="wk-p1" aria-selected="true">Week 1</button>
    <button class="sw-tab" role="tab" id="wk-t2" aria-controls="wk-p2" aria-selected="false" tabindex="-1">Week 2</button>
  </div>
  <div class="sw-tabs-panels">
    <div class="sw-tabs-panel" role="tabpanel" id="wk-p1" aria-labelledby="wk-t1" tabindex="0">…</div>
    <div class="sw-tabs-panel" role="tabpanel" id="wk-p2" aria-labelledby="wk-t2" tabindex="0" hidden>…</div>
  </div>
</div>
```
The block fires `sw:tabchange` with `detail { index, tab, panel }`; `el.swSelect(i)` selects from script. Tabs drawn after page load need `SW.init(container)`.

### Code samples and code labs (CodeMirror 6 in shadcn/ui's Playground frame)
There is no drawn code window any more (v43). The hand-built one (`.sw-code`, `.cw`: three title-bar dots, a file tab in mono, counter line numbers, a "Python, N lines" status line, an "Output" typed in by a script) is deleted from `css/sw.css` and `js/sw.js`. Every piece of code on a public page is the real editor, **CodeMirror 6** (`vendor/codemirror/cm.js`), and every Output is what **real Python** (Skulpt, `js/pyrun.js`) printed.

- **Mounting:** `SW.editor(box, { doc, readOnly, label, onRun, minLines, maxLines })` (`js/sw.js`) mounts `window.SWEditor` inside `box` in a shadow root (CodeMirror's styles go in through `adoptedStyleSheets`, which the CSP allows; a `<style>` element would be blocked). It returns the editor handle, or `null` when the editor is not loaded, in which case the plain `<pre>` the page wrote in `box` keeps showing. The `<pre>` stays in the page either way, so Copy can read it.
- **The frame is a port of shadcn/ui's Playground example** (`design/research/github/raw/shadcn-examples/playground/page.tsx`), main column: `flex flex-col space-y-4` > `flex flex-1 flex-col space-y-2` (a Basecoat `.label` with the file name, in Figtree, over the editor box `overflow-hidden rounded-md border bg-brand-navy`) and the action row `flex items-center space-x-2` under it.
- **A sample that is only read** (learn.html, one per week; `js/pages/learn.js`):

```html
<div class="flex flex-col space-y-4">
  <div class="flex flex-1 flex-col space-y-2">
    <span class="label text-base font-semibold" id="wk-1-file">pins.py</span>
    <div class="flex-1 overflow-hidden rounded-md border bg-brand-navy" id="wk-1-code" data-code-file="pins.py"><pre class="m-0 overflow-x-auto p-4 font-mono text-base leading-relaxed text-white" aria-labelledby="wk-1-file"><code>…the code…</code></pre></div>
  </div>
  <div class="flex items-center space-x-2">
    <button type="button" class="sw-btn sw-btn--secondary sw-btn--sm" data-copy="#wk-1-code" aria-label="Copy the Week 1 code"><span data-icon="copy" data-icon-size="16" aria-hidden="true"></span><span data-copy-label>Copy</span></button>
  </div>
</div>
```
```js
SW.editor(box, { doc: box.textContent, readOnly: true, label: "pins.py, Python code, read only" });
```
  Long lines scroll sideways inside the editor (as in any editor); the code takes the whole column on a laptop so a line is not cut short.
- **A lab that runs** (index.html `#lab`, food.html `#food-lab`): the whole Playground frame (`overflow-hidden rounded-xl border bg-background`, top bar with the h2, Separator, the main column with Run and Start over in the action row, a Label over the `rounded-md border bg-muted` Output panel, and a Basecoat `.alert` for a Python error). Put it on `.sw-code-stage` (sky, 40px padding, 20px on phones; the one thing left of section 14 in `css/sw.css`) or the home page's `.home-stage`. `js/pages/home.js` and `js/pages/food.js` wire Run to `PyRun.run(code, { inputs: [], limitMs: 5000, onOut })`. With `?still=1` or reduced motion the code runs once as the page opens; otherwise Output says "Press Run to see what Python prints." Without JavaScript the plain `<pre>` shows and Run and Output are hidden (food) or show the output Python prints (home).
- Inside a lab frame the scoped preflight applies (`.home-lab`, `.food-lab`: see "Scoped preflight" in section 8b).

### FAQ (UptimeRobot)
Native `<details>`: no script, Enter and Space work. Question 20px bold, grey until hovered (blue) or open (navy); the Font Awesome plus on the right turns 45 degrees into a cross; hairlines between rows; the answer drops in 4px. Use `.faq` for the two-column version (heading and a "Couldn't find your answer?" link on the left).
```html
<div class="sw-faq">
  <details class="sw-faq-item">
    <summary><span class="sw-faq-q">Does it cost anything?</span><span class="sw-faq-icon" aria-hidden="true"></span></summary>
    <div class="sw-faq-a"><p>No. Bring 3 canned goods to get a wristband. Every can goes to MESA Outreach.</p></div>
  </details>
</div>
```
Old names: `.faq-item`, `.faq-q`, `.faq-icon`, `.faq-a` (the order of `q` and `icon` inside `summary` does not matter).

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
<div class="checklist-act"><a class="sw-btn sw-btn--primary" href="order.html">Sign up for free</a></div>
```

### Sparky (`.sparky`, drawn by `js/sparky.js`)
A round launcher (`.sparky-fab`, css/sw.css) with the owner's Sparky head, and the panel it opens: a port of shadcn/ui's chat card (`design/research/github/raw/shadcn-cards-chat/chat.tsx`; Basecoat `.card`, `.avatar`, `.btn`, `.input`) in a non-modal `<dialog class="sparky-dock">`, the same markup as in the learning site. `sparky.js` owns the markup. On the public pages its place and its pill buttons come from the last block of `css/pages/public-ui.src.css` (see section 8b, "Sparky's panel"). On a public page the greeting, the five ready-made questions and the built-in answers are for parents, all from `js/content.js` (`session`, `faq`, `email`).

### Motion
`.fade-up` (rises 6px and fades in over 200ms) and `.fade-in`. Stagger with `.i-1` … `.i-6` (30ms per step); **not** with `style="--i:…"`, which the CSP blocks. `.delay-100/200/300` add a delay. Hover is a 150ms colour change and a press moves 1px over 100ms. Everything sits inside `prefers-reduced-motion: no-preference`. `html.still` (`?still=1`) and reduced motion stop all of it. Never animate width, height or margin, and never loop.


## 7. JavaScript hooks (`js/sw.js`)

| Hook | Does | Example |
|---|---|---|
| `[data-icon="name"]` (+ `data-icon-size`) | Fills the element with our own icon, `window.swIcon(name, size)` from `js/sw-icons.js` (default 20px). Add new icons by hand to `js/sw-icons.js` (rules in `design/icons/README.md`); never paste another set's paths | `<span data-icon="arrow" aria-hidden="true"></span>` |
| `SW.icon(name, size)` | The same icon as a string, for page scripts (food, parents, order use it) | `SW.icon("check", 20)` |
| `[data-menu-button]` | The header Menu (see Header) | |
| `[data-tabs]` | Tabs (see Tabs). `sw:tabchange` event, `el.swSelect(i)` | |
| `[data-copy="#id"]` | Copies the code in `#id` (the box `SW.editor` mounted the editor in: its plain `<pre>`). The word in `[data-copy-label]` says "Copied" for 2s, with a hidden status line for screen readers | see "Code samples and code labs" |
| `SW.editor(box, opts)` | Mounts the real CodeMirror 6 editor in `box` (shadow root, CSP-safe). Returns `{ get, set, focus, markLine, clearMark, view }` or `null` | `SW.editor(box, { doc, readOnly: true, label })` |
| `[data-password-toggle]` | Show/Hide on the field named by `aria-controls`. Only switches `type`; name, id and value never change | see Form controls |
| `SW.init(container)` | Wires all of the above inside markup drawn after page load. Safe to call twice | `box.innerHTML = html; SW.init(box);` |
| `SW.copyText(text)` | Clipboard with a fallback; returns a Promise | |

## 8. Element, real site, 21st id

Every element below was downloaded from its real 21st.dev section (`code.json`: the measured `App.jsx` and `style.css`), kept for reference only in `design/research/21st/raw/` (git-ignored, never committed). We kept the structure, proportions, measured values and behaviour, and replaced colours, fonts, words and images with ours. No logo, brand image, product screenshot or text was copied. Each element has an `Element from:` comment in `css/sw.css` (and `js/sw.js`).

| Our element | Real site | 21st id | What we kept | What we changed |
|---|---|---|---|---|
| Buttons `.sw-btn` (all kinds) | UptimeRobot hero | `uptimerobot.com/01-section` | Pill radius, 24px sides, 1px edge on filled and outlined, 16/24 text, the small size keeps the sides | 44px tall, Figtree 600, flat colours (their gradient, inner shadow and glow dropped), our blue/yellow roles |
| Button arrow `.sw-btn-arrow` | Browserbase nav "Get a demo" | `www.browserbase.com/01-section` | The arrow inside the pill that steps 4px right on hover (300ms) | Font Awesome arrow, our timing tokens |
| Header `.sw-header` | Browserbase nav | `www.browserbase.com/01-section` | Sticky white bar with an inset hairline, 3-column grid (logo, centred links, actions) 24px apart, 10px 18px links with a pale tint on hover, plain "Log in" + one pill, full-height phone panel with one hairlined row per link, Escape closes | 56/64px, sky tint, bold current page, labelled Menu with Font Awesome bars/xmark, focus returns to Menu |
| Phone header bar | UptimeRobot hero nav | `uptimerobot.com/01-section` | Main button stays visible on phones, "Log in" hides and moves into the menu | Our words and colours |
| Footer `.sw-footer` | UptimeRobot footer | `uptimerobot.com/12-section` | Dark footer, 4 equal columns 48px apart, brand column with a two-line line, headings ending in an accent full stop, roomy 18px links 16px apart | Navy, white full stops, our facts, two link columns side by side on phones, no social icons, no pulsing dot |
| Footer bottom bar `.sw-footer-bar` | Airtable footer | `www.airtable.com/09-section` | Hairline, small text left, small links right, wraps on phones | Navy, our team and project lines |
| Section rhythm `.sw-section`, `.sw-section-head`, `.sw-h2` | UptimeRobot features + FAQ | `uptimerobot.com/08-section`, `uptimerobot.com/10-section` | 80px section padding (40-48 on phones), 36/48 heading with slight negative tracking, intro (max 480px) in the right column beside the heading | Figtree 800, 48px under the head |
| Form controls `.sw-field`, `.sw-input`, `.sw-form-card`, `.sw-or` | Clerk hero sign-up card | `clerk.com/01-section` | Label above with 8px gap, plain field with small radius and 1px edge, focus darkens the edge with a soft ring, "or" divider with hairlines, card with 32px padding and 24px rows | 48px fields, 16px text, 1.5px edge (3:1), 16px semibold labels, our focus ring, hairline instead of shadow |
| Tabs `.sw-tabs` (underline) | ButterCMS capabilities tabs | `buttercms.com/07-section` | Plain 16px semibold tab words 32px apart, selected in the accent colour with a rule under it, panel on a white card, arrow/Home/End keys with roving tabindex | One 3px bar that slides (transform only) instead of a rule per tab |
| Tabs `.sw-tabs--segmented` | Clerk product switcher | `clerk.com/01-section` | Tinted track with 4px padding, options 4px apart, selected one on a lighter block | Sky track, white block with a hairline that slides |
| Tabs `.sw-tabs--vertical` | UptimeRobot "Deep insights" feature list | `uptimerobot.com/08-section` | 1px line down the left, items 16px 0 16px 39px (19px on phones), 2px accent bar on the selected item, muted unselected titles, faint half-height bar on hover | Real tabs with a sliding bar, 20px Figtree titles |
| Code stage `.sw-code-stage` | Visual Studio Code "A world-class code editor" | `code.visualstudio.com/05-section` | The editor set on a coloured stage with 40px padding and a 12px radius (20px on phones) | Flat sky. **The drawn window itself (`.sw-code`: dots, tab, counter numbers, status line, typed output) was deleted in v43**: the editor is CodeMirror 6 in shadcn/ui's Playground frame, see section 6 |
| FAQ `.sw-faq` | UptimeRobot FAQ | `uptimerobot.com/10-section` | Hairline between rows, large muted question that lights on hover and when open, plus on the right turning 45 degrees into a cross, 24px rows, side padding to 0 on phones | Native `<details>`, 20px questions, Font Awesome plus, answer fades down 4px instead of a height animation |
| Food and Parents page head `.food-cols`, `.parents-cols` | StackBlitz "What about online IDEs?" | `stackblitz.com/05-section` | Two equal columns centred on each other, copy left, wide gap (96px), stacked with 48px gap under 1024px | Light page, no gradient; the VS Code window (food) or the When and where table (parents) on the right |
| When and where table (parents) | **Replaced (v39):** shadcn/ui Table in a shadcn/ui Card | Basecoat `.table`, `.card` | | See section 8b |
| Food lists, parents bring list | **Replaced (v39):** shadcn/ui Cards with Item groups | Basecoat `.card`, `.item-group` | | See section 8b. The Baserow frames, tints and middle line are gone |
| Food drive pile of cans (`js/cans.js`: the goal band on home and food, and "Canned goods" on a student's page) | Sticker Pile, ReactHive UI | `@reacthive/components/sticker-pile` (55426) | The rain the first time it is seen, the pointer that shoves what it moves through, grab and throw (a thing keeps the hand's speed when let go), running only while something moves, a settled pile with reduced motion | Plain JavaScript on Matter.js, because cans are boxes and its own physics is for circles; one canvas; the cans are Microsoft Fluent Emoji (`assets/cans`); one can per canned good in the goal, lit when donated, and no dropping extra ones with a click, so the pile always shows the real number |
| learn: week list `.learn-toc` and page scene `.learn-scene` (learn.css) | Airtable "Workflow capabilities scroll scene" | `www.airtable.com/04-section` | Sticky list beside the content (240px, 32px gap), 16px 0 rows at 18/24 with hairlines, muted until hovered or current, an 8px square that fades in beside the current row; the scroll rule (60% on screen, else the last section past the middle; a click holds for 1s); under 1024px a sticky sideways row | Figtree, blue square, real anchor links with the week number, sits under our header, keeps the current week in view in the phone row |
| learn: week top row `.learn-week-top` | Airtable, same section, last card | `www.airtable.com/04-section` | 12-column grid, 32px gaps, heading and intro on the left, a checked list under a small bold heading on the right | No card or tint; hairline between weeks; the list is a shadcn/ui Item group with our check icon (v39) |
| learn: week bottom rows `.learn-week-build` | **Replaced (v43):** the main column of shadcn/ui's Playground example | `design/research/github/raw/shadcn-examples/playground/page.tsx` (shadcn@2.1.0, MIT) | A Label over the text area, the action row under it | The text area is the real CodeMirror 6 editor, read-only, with a real lesson sample; the action is Copy (the site's small outline pill); the code takes the whole column and the project (a small shadcn/ui Card) sits under it. The Fastify split (code 8 columns, project 4) is gone: it cut code lines short on a laptop |
| Icons (all) | Our own set, `js/sw-icons.js` | (drawn for us; traits from Raycast, Supabase, Linear, UptimeRobot, Baserow, Clerk, Phosphor: see `design/icons/README.md`) | 24 grid, 2px stroke, round caps | Replaces Font Awesome on all five public pages (v36) |
| Sign-up layout `.order-grid`, `.order-card` (order.html) | Leapsome demo request | `www.leapsome.com/13-section` | Intro left beside a fixed-width card with a centred head, stacks to one column with the card centred under 1000px | The card itself is now the shadcn/ui Card (Basecoat `.card > header, section`, v39); eyebrow, gradient, shadows, logos, badges and ticker dropped; on phones the form comes before the details. Every field, id, name, required flag and the submit, error and success behaviour are unchanged |
| Submit `.order-submit` (order.html) | Semgrep demo request form | `semgrep.dev/14-section` | Full-width pill submit after the last field | Their small grey line under the button is dropped (owner ban on meta lines under buttons); "Only the workshop leaders can see what you send" moved into the card head. The h1's "It's free." is blue-ink text, not a yellow box |
| Details list `.order-facts` (order.html, also "What happens next") | **Replaced (v42):** one shadcn/ui Card holding a shadcn/ui ItemGroup: plain Items with an ItemSeparator between them | Basecoat `.card`, `.item-group > .item, hr` (ui.shadcn.com/docs/components/item, "Item Group") | | One list, not a stack of outlined cards (owner ban on rows of identical cards). ItemMedia variant="icon" with our icons. The success screen is a shadcn/ui Card with a shadcn/ui Alert for the cans line and the same ItemGroup for "What happens next" |
| Number of students `.order-qty` (order.html) | **Replaced (v42):** the stepper in shadcn/ui's Cards example, `components/activity-goal.tsx` | `design/research/github/raw/shadcn-examples/cards/components/activity-goal.tsx` (shadcn@2.1.0, MIT) | `flex items-center space-x-2`: a round outline icon Button (`shrink-0 rounded-full`, Minus / Plus) each side of the number | The Buttons are `.sw-btn--secondary` as 44px circles with our `minus` and `plus` icons; the number is the real field `input#f-qty` (name `qty`, 1 to 10), so the form posts it as before; their small uppercase unit line is left out. The hand-made square `.order-step` buttons are gone |
| Home hero `.home-hero`, `.home-title`, `.home-act`, `.home-quiet` | The owner's chosen concept `design/hero-concepts/centered-product.html`, built from real 21st.dev site heroes (centred product hero) | see the concept's comments | White, a big centred two-line headline (navy "Learn to code.", blue "Stay safe online."), one centred sentence, a 60px blue pill and a quiet underlined link 32px apart | Figtree; no facts line under the buttons (owner ban). **v39: the hand-drawn rule under "safe" (`.home-mark`) is removed**: no copied source had it |
| Home code lab `.home-stage`, `.home-lab` | **Replaced (v40):** shadcn/ui Playground example, around CodeMirror 6 and real Python (Skulpt) | `design/research/github/raw/shadcn-examples/playground/page.tsx` (shadcn@2.1.0, MIT) | Bordered rounded frame; top bar with an h2 left and the buttons right; Separator; grid of a main column (Label over the editor, Label over the `rounded-md border bg-muted` result panel) and a sidebar of Label + description blocks | See section 8b, "Home code lab". The hand-built frame (segmented week dashes, numbered steps, yellow result box, yellow Run pill, `$ python` terminal) is gone. Still the owner's chosen concept: the product in a pale stage under the hero copy |
| Home "When and where" | **Replaced (v42):** the piece parents.html uses for the same facts: a shadcn/ui Table inside a shadcn/ui Card, beside the heading and one muted shadcn/ui Item (the food drive, with its button) | Basecoat `.card > section`, `.table`, `.item[data-variant=muted]` | | Six rows: Days, Drop-off, Pick-up, Length, Where, Supervised by. The grid of six outlined Items is gone (owner ban on rows of identical cards) |
| Home six weeks | UptimeRobot feature switcher (`.sw-tabs--vertical`) | `uptimerobot.com/08-section` | 45/55 list and panel | Each tab is one line, "Week 1: Hello, Python", as the source's list has titles only (v42: the small week line over each title is gone, owner ban on label lines above titles); panel = title, what they do, "What they learn" beside "By the end of the week" checks, project. No code window here any more (the hero shows code, so the section no longer repeats it) |
| Home "For parents" | **Replaced (v39):** two shadcn/ui Cards | Basecoat `.card` | | See section 8b. The UptimeRobot two-tone card and "Who runs it" block are gone |
| Closing band `.sw-close` (sw.css; index, learn, food, parents) | UptimeRobot final sign-up | `uptimerobot.com/11-section` | Centred 48/57 heading with -2px tracking, an 18/28 line at most 620px, actions 16px apart, buttons full width on phones | Flat blue band, Figtree 800, one yellow button and an optional text link; the Prisma tick-mark facts row was removed (owner ban); glow, gradient, screenshot, review badge, clouds and glass dropped. Replaces the earlier per-page closings (home `.home-close`, learn `.learn-cta`, Bluevine `.food-banner` / `.parents-banner`) so all four pages end the same way |

Kept from the earlier pass (already from 21st.dev, unchanged here): schedule tiles (Basecamp, `basecamp.com/09-section`). The Prezi check list (`.checklist`, a CSS-mask tick) is no longer used on any public page (v39): every tick list is a shadcn/ui Item group with our `check` icon.

Refine pass (last): the Bluevine banners (`www.bluevine.com/05-section`) on food and parents and the separate home and learn closings were replaced by the one `.sw-close` above. The food and parents heads (StackBlitz) now start both columns on one top line instead of centring them. Ask Sparky is hidden on order.html (`.page-order .sparky` in order.css) because it sat on top of the form fields on phones.

## 8b. Public pages on shadcn/ui + Basecoat (v39)

The owner's rule: nothing hand-drawn; every piece is copied from a real source and only recoloured and filled with our words. The public pages now share the app's visual system (design/APP-UI.md): **shadcn/ui components as Basecoat 1.3.0 markup, compiled with Tailwind CSS 4.3.5**, self-hosted, CSP-safe (one stylesheet, no inline styles, no CDN).

**Files**
- `css/pages/public-ui.src.css`: the Tailwind input. It lists the public files Tailwind scans (`@source`), the shadcn new-york theme variables (copied from `css/app-ui.src.css`), and a short unlayered block that sets the copied pieces in our type scale (Item, Card, Table) and the two ItemMedia styles (`.item-icon` = ItemMedia variant="icon", `.item-mark` = ItemMedia default, used for our check and cross).
- `css/pages/public-ui.css`: the build. Never edit it by hand. Linked on all five pages **right after `css/sw.css`** (`?v=43` on all five).
- Build (uses the app's packages in its build folder; does not touch `tools/`):

```sh
B=${UI_BUILD:-/tmp/claude-0/-home-user/ce54e544-e932-55df-a45d-9b579278623b/scratchpad/build/ui-build}   # run bash tools/build-ui.sh once if empty
printf '@layer theme, base, components, utilities;\n@import "tailwindcss/theme.css" layer(theme);\n@import "tailwindcss/utilities.css" layer(utilities) source(none);\n@import "basecoat-css";\n@import "%s/css/pages/public-ui.src.css";\n' "$PWD" > $B/public-ui.entry.css
$B/node_modules/.bin/tailwindcss -i $B/public-ui.entry.css -o css/pages/public-ui.css --minify
```

- **No preflight** on the public pages: `css/sw.css` stays their base (unlayered, so it wins over Basecoat's layers). Use only these Basecoat components on public pages: `.card`, `.item` / `.item-group`, `.table`, `.alert`, and in the code labs and code samples `.label`, `.kbd`, `.progress`. Buttons and form fields stay `sw.css`'s (`.sw-btn`, `.sw-field`, `.sw-input`), so the sign-up form is unchanged. Sparky's panel (`js/sparky.js`, shared with the learning site) is the one more user of `.card`, `.avatar`, `.btn` and `.input`: there `.btn` and `.input` are still `sw.css`'s pill and field, sized by the last block of `css/pages/public-ui.src.css`. Rebuild after changing a class in `js/sparky.js` too. The only places that get preflight rules are the two code labs, scoped to `.home-lab` and `.food-lab` (see "Home code lab" below).
- Write whole Tailwind class names in the HTML and page JS (`grid gap-6 md:grid-cols-2`), then rebuild.

**Icon rule.** Every icon on the public pages is from **our own SparkWrist set** (`js/sw-icons.js`, `window.SWI` / `swIcon`; sheet in `design/icons/sheet.png`). Write `<span data-icon="name" aria-hidden="true"></span>` in HTML (filled by `js/sw.js`) or `SW.icon(name, size)` in page JS. `js/sw-icons.js` is loaded on all five pages before `js/ui.js`. No Lucide, Font Awesome or CSS-mask ticks on public pages; since v43 that includes the sign-up form's error mark (`warn`), its "not sent" Alert (`warn`) and the Grade select's arrow (`angle-down`), which were pictures inside `css/sw.css`. Names: angle-down angle-right arrow award back band bars blocks book branch bug calendar can certificate chat check circle-check clipboard clock code copy cube door external eye eye-off fish flag font gears graduation hashtag home info key keyboard laptop lightbulb list login logout loop mail minus padlock people phone pin play plus print python secret shield sparkle square star terminal trophy user-plus warn xmark.

**Source of every public section**

| Page | Section | Source |
|---|---|---|
| all | Header | Browserbase (`www.browserbase.com/01-section`) + UptimeRobot (`uptimerobot.com/01-section`) |
| all | Footer | UptimeRobot (`uptimerobot.com/12-section`) + Airtable bottom bar (`www.airtable.com/09-section`) |
| index, learn, food, parents | Closing band `.sw-close` | UptimeRobot (`uptimerobot.com/11-section`) |
| all | Ask Sparky launcher | UptimeRobot-style round launcher with the owner's original Sparky head (`UI.sparky`, js/sparky.js) |
| index, learn, food, parents | Sparky's panel | shadcn/ui **chat card** (`shadcn-cards-chat/chat.tsx`): Card, Avatar, outline icon Button, message bubbles, Input + icon Button; the same markup as the learning site |
| index | Hero copy | Owner's concept `design/hero-concepts/centered-product.html` from 21st.dev site heroes; the underline under "safe" removed |
| index | Hero code lab | shadcn/ui **Playground** example (`playground/page.tsx`, `components/temperature-selector.tsx`) around CodeMirror 6 (`vendor/codemirror/cm.js`) + real Python through Skulpt (`js/pyrun.js`); shadcn/ui Label, Kbd, Separator, Progress, Alert; see "Home code lab" below |
| index | When and where | shadcn/ui **Table** inside a shadcn/ui **Card** (the same piece as parents.html), beside the heading and one muted shadcn/ui Item with ItemActions |
| index | The six weeks | UptimeRobot vertical switcher (`uptimerobot.com/08-section`); the "By the end of the week" list is a shadcn/ui Item group |
| index | For parents | Two shadcn/ui **Cards** (CardHeader, CardContent, CardFooter), 7fr / 5fr, each its own height. "For parents": an Item group (icon, title, description). "Who runs it": the three names as Items with a title only, and a footer button that emails the leaders |
| index, parents | Questions | UptimeRobot FAQ (`uptimerobot.com/10-section`) |
| learn | Head | plain h1 + lead (sw.css type) |
| learn | Week list + weeks | Airtable scroll scene (`www.airtable.com/04-section`); code sample = the main column of shadcn/ui's **Playground** (Label over a read-only CodeMirror 6 editor, Copy in the action row); checks = shadcn/ui Item group; project = shadcn/ui Card (sm) |
| food | Head | StackBlitz (`stackblitz.com/05-section`); the right column is a code lab, shadcn/ui **Playground** frame without its sidebar around CodeMirror 6 + real Python (wristband.py: Run, Start over, Output); the yellow `.hl` behind "3 canned goods" removed |
| food | What to bring | Two shadcn/ui Cards with Item groups (our check and xmark) |
| parents | Head + When and where | StackBlitz columns; the table is shadcn/ui **Table** inside a shadcn/ui Card |
| parents | Who looks after them, Privacy | UptimeRobot headings; lists are shadcn/ui Item groups |
| parents | What to bring | shadcn/ui Card with an Item group |
| order | Layout | Leapsome (`www.leapsome.com/13-section`); the form card is a shadcn/ui Card; submit Semgrep (`semgrep.dev/14-section`); fields Clerk (`clerk.com/01-section`) |
| order | Number of students | shadcn/ui Cards example, `components/activity-goal.tsx`: round outline icon Buttons each side of the number |
| order | Details, What happens next | shadcn/ui Card + ItemGroup (plain Items, ItemSeparator between, ItemMedia icon) |
| order | Grade | shadcn/ui **NativeSelect** (`native-select.tsx`): a `relative` wrapper, the select, our `angle-down` as the icon element |
| order | Field errors, "not sent" | Clerk's message under the field with our `warn` icon; a server error is a shadcn/ui **Alert** (destructive) with our `warn` icon |
| order | Success | shadcn/ui Card + shadcn/ui **Alert** (cans line, whole sentences in title and text) + Item group; no loose tick above the headline |

shadcn/ui references: ui.shadcn.com/docs/components/item, /card, /table, /alert, /native-select (MIT). Basecoat markup: basecoatui.com (MIT).

**Home code lab (v40): shadcn/ui's Playground example.** The owner asked that the lab on the home page is not hand-drawn. The editor (CodeMirror 6) and the Python (Skulpt) were already real; the frame around them is now a port of `design/research/github/raw/shadcn-examples/playground/page.tsx` (shadcn@2.1.0, MIT), same element tree and classes, as Basecoat 1.3.0 markup. `index.html` holds the markup, `js/pages/home.js` wires it, and `css/pages/home.css` has no lab looks left (the old `home-lab-bar`, `home-brief`, `home-steps`, `home-got`, `home-ide`, `home-run`, `home-term` rules are deleted).

| Playground | Ours |
|---|---|
| The example's frame on ui.shadcn.com (`overflow-hidden rounded-[0.5rem] border bg-background`) | `.home-lab overflow-hidden rounded-xl border bg-background` (12px, like the Cards on the page), inside the pale stage |
| Top bar `flex flex-col items-start justify-between space-y-2 py-4 sm:flex-row sm:items-center sm:space-y-0 md:h-16`, `h2.text-lg.font-semibold` "Playground" | Same classes; h2 "Week 3: Secret Codes". The bar holds only the h2 (the source's bar has secondary actions only: Save, View code, Share) |
| The action row right under the text area, `flex items-center space-x-2` (Submit and a secondary button) | Same row, right under the editor and above Output: **Run** (`.sw-btn--primary`, our `play` icon, shadcn/ui Kbd `Ctrl` `Enter` as Basecoat `.kbd`, shown from 768px) and **Start over** (`.sw-btn--secondary`, our `loop` icon). The site's pill buttons, so they match the hero. On a phone Run sits 16px under the code (v42; it used to be in the top bar, a screen away) |
| `<Separator />` | `<hr role="separator">` (Basecoat) |
| `grid h-full items-stretch gap-6 md:grid-cols-[1fr_200px]`, sidebar first in the source with `md:order-2` | Same grid; the sidebar is 300px and goes beside the editor from 1024px (`lg:`), because our words are sentences, not sliders. Under that it stacks above the editor, as the Playground's does |
| Sidebar `flex-col space-y-4`: "Mode" label over a control (`grid gap-2`), ModelSelector (`grid gap-2`, Label), TemperatureSelector (`grid gap-2 pt-2` > `grid gap-4` > Label row + Slider) | Same three blocks: "Build a Caesar cipher" over its description (`text-muted-foreground`); Label "What to do" over an ordered list in shadcn typography (`ml-6 list-decimal [&>li]:mt-2`, real list numbers); Label "Week 3 of 6" over a shadcn/ui **Progress** (Basecoat `.progress`, half full: `w-1/2`, no inline style) |
| Main column, "edit" mode: `flex flex-col space-y-4` > `flex flex-1 flex-col space-y-2` (Label "Input" + Textarea) and `flex flex-col space-y-2` (Label + Textarea); result panel `rounded-md border bg-muted` | Label "caesar.py" over the CodeMirror editor (`rounded-md border`, where the Textarea is); Label "Output" over the `rounded-md border bg-muted p-4` panel with what Python printed |
| (shadcn/ui Alert, `ui/alert.tsx`) | The result of a run, Basecoat `.alert` with our icons: "You wrote a secret message." (`circle-check`), "Your program was stopped" (`info`), and the destructive one only for a real Python error: "Something to fix", what Python said, what it means (`warn`; the same words and layout as the app's editor in `js/pyrun.js`) |

- Type is one step up from the example (labels and text 16px, the title 20px), like every other shadcn piece on the public pages. The Playground's Tabs (Complete / Insert / Edit) and its hidden-below-640px rule are left out: there is one mode, and phones get the real lab.
- **Scoped preflight** (the same two blocks cover `.food-lab`, with its `revert-layer` rules in `css/pages/food.css`)**.** The public build has no preflight, and `css/sw.css` is unlayered, so its element styles would beat the copied classes. Two small blocks fix that for the lab only: `@layer base { .home-lab ... }` in `css/pages/public-ui.src.css` (the preflight rules the port counts on: headings inherit their size, headings and paragraphs have no margin, lists have no bullets or indent, `hr` is a 1px line; values copied from `tailwindcss/preflight.css`), and `revert-layer` rules in `css/pages/home.css` so sw.css's own `h2`/`h3`, margin, list and `kbd` styles step back inside `.home-lab`. Nothing else on the page changes.
- Behaviour: Run or Ctrl + Enter runs the code in real Python (5 second limit). Start over puts the starter code back. With `?still=1` or reduced motion the code runs once as the page opens. Without JavaScript the buttons are hidden and the page shows a plain copy of `caesar.py` with the output Python prints for it. After a press of Run the result is scrolled into view if it is off screen (phones), clear of the Ask Sparky button. No animation of our own.
- The Output panel is capped like the app's console (`max-h-[28rem] overflow-auto`, keeps the newest line in view), so a long loop cannot push the page down. `input()` has no answer field here: a run that asks for one shows a plain Alert, "This lab can't ask questions", that says to set the value on a line instead.
- Versions (v43): all five pages link `js/sw.js?v=43`, `css/sw.css?v=43`, `css/pages/public-ui.css?v=43` and `js/site.js?v=43` (`js/sparky.js` stays `?v=42`); `index.html` also `css/pages/home.css?v=43` and `js/pages/home.js?v=43`; `learn.html` `css/pages/learn.css?v=43` and `js/pages/learn.js?v=43`; `food.html` `css/pages/food.css?v=43`, `js/pages/food.js?v=43` and now `js/pyrun.js`; `order.html` `css/pages/order.css?v=43` and `js/order.js?v=43`.

**Sparky's panel (v42).** `js/sparky.js` now draws one panel on every page: the port of shadcn/ui's chat card the learning site already had (Card; header with Avatar, name and one line, and a round outline icon Button to close; message bubbles `flex w-max max-w-[85%] flex-col gap-2 rounded-lg px-3 py-2`, the asker's in `bg-primary`; footer with Input and a round icon Button to send). The hand-made public panel in `css/sw.css` (`.sparky-panel`, `.sparky-head`, `.sparky-quick`, `.sparky-form`: square 8px buttons) is deleted. `css/pages/public-ui.src.css` scans `js/sparky.js` for its classes and ends with the three things the learning site gets from `css/app-ui.src.css`, with the same numbers: where the dialog sits (above the launcher; nearly full screen under 600px), the heading taking the card's size (`revert-layer`), and the pill buttons (`.btn` default and icon 44px, `sm` 36px, 999px radius, 16/24 Figtree 600; primary blue, outline white with a navy edge) set from `css/sw.css`'s own tokens. The field is `sw.css`'s `.input`. Words on a public page: "Ask about the workshops."; questions "When are the workshops?", "Where is it?", "Does it cost anything?", "Do they need a laptop?", "Is it safe?"; answers come from `S.session`, `S.foodItems`, `S.foodBank` and `S.faq`; anything else goes to the AI and, when that is off, to "Email the workshop leaders at" + `S.email`. In the learning site the words and answers are unchanged.

**Without JavaScript (v42).** `css/sw.css` hides every empty icon slot (`[data-icon]`, `.item-icon`, `.item-mark`), so no blank boxes show, and the wrapped header links never go wider than the page's gutter (no sideways scroll at 390). Since v43: `order.html` has a `<noscript>` block in `#order-view` (the form needs JavaScript, with the contact address); `parents.html` has its "When and where" rows written in the HTML and a `<noscript>` line under "Questions parents ask"; `css/sw.css` leaves out a card whose list a script would have filled (`html:not(.js) .card:has(> section > :empty)`); on `food.html` the plain copy of wristband.py shows and Run and Output are hidden.

**Signed-in names (v42).** The header link and the home hero use the app's own names: "My 6 weeks" / "Go to my 6 weeks" for a student, "Run sheets" / "Open the run sheets" for a leader (`js/site.js`, `js/pages/home.js`). Browser tab titles use a comma or a colon, never a separator dot: "Food drive, SparkWrist Workshops". Since v43 the header's filled button is the account link too: for a logged-in visitor `js/site.js` turns "Sign up" into "My 6 weeks" / "Run sheets" (href `app.html`) and hides the plain link beside it and its copy in the phone menu; under 480px that button goes without its arrow so the longer words never touch the logo. `order.html` has no header button, so its plain link stays.

**Font Awesome file (v43).** `js/icons.js` (the rejected Font Awesome paths) moved to `deck/icons.js`, which only the deck build scripts read (`deck/v2/lib.js`, `deck/v3/lib.js`). The server does not serve `deck/`, and the site's `js/` folder holds only our own icon set.

## 8c. Public pages, white design (v64)

- **Files.** `css/main-site.css` loads after `css/sw.css` and `css/pages/public-ui.css` and before the page's own sheet. It holds the white tokens, the navy floating bar and the parts the five pages share. `app.html` does not load it.
- **Where the layouts come from.** The comment above each section in the HTML names the site it follows.
- **The moving backgrounds.** Every page has a design of its own, taken from a third-party source (`vendor/README.md`) and rewritten in plain JavaScript in our colours. `js/pages/scene.js` is what they share: it starts them when they are first seen, stops them off screen, and shows one still picture for Reduce Motion and `?still=1`.
  - Home: slanted panels (`scene-panels.js`). What we teach: signals on circuit lines (`scene-signals.js`). Food drive: columns that climb (`scene-steps.js`). Parents: upright blinds that turn in the light, flat colours with sharp edges, one of them yellow (`scene-blinds.js`). Sign up: the stack of sheets the form lies on (`scene-sheets.js`).
  - A page has `<div class="m-fx m-fx--NAME" data-scene="NAME" aria-hidden="true"></div>` at the top and, except sign-up, one at the end (`close`), and loads `scene.js` and then its own file. The end of a page shows the page's own design again: never the design of another page.
  - Place and size: section 4 of `css/main-site.css`. The scripts read `--col`, `--low`, `--high`, `--sink`, `--free` (columns), `--slat`, `--far`, `--tall` (blinds) and `--turn` (sheets) from there.
  - Sign up: the front sheet first slips under the form and only then comes out at the back of the stack, so no sheet ever disappears in one frame. The form and the thank-you card do not fade in: the sheets would shine through them.
  - Nothing moves behind words. After changing a size, look at 320, 390, 640, 700, 768, 820, 900, 1024, 1200, 1280, 1440 and 1920 wide, and with larger letters set in the browser.
  - No JavaScript, no WebGL (parents) and print show plain white. To take a background off, delete the page's `m-fx` lines.
- **The picture a shared link shows** is `assets/share.png` (1200 x 630).

## 9. Rules for page builders

1. **Your page CSS is `css/pages/<page>.css`.** It is loaded after `sw.css`, and its classes use a page prefix (`.home-`, `.learn-`, `.food-`, `.parents-`, `.order-`). It holds layout only: grid, order and spacing from the `--s-*` scale. No new colours, durations, curves, shadows, fonts or radii. If you need a new shared thing, ask the foundation owner to add it to `sw.css`.
2. **Your page JS is `js/pages/<page>.js`** (order keeps `js/order.js`). Restyle the markup it writes, keep the data it reads, and delete the island, sea, wave, strip, lottie and mascot code.
3. Build every section on a component above, or on a real 21st.dev site section you download (`find` by query, then `curl …/code.json` into `design/research/21st/raw/`; never `find` by id). Credit it in a one-line `/* Element from: <site> (<21st id>) */` comment and add a row to section 8 here. Do not draw UI yourself.
4. Facts only from `design/FACTS.md`: 3 canned goods, Mondays and Tuesdays, drop-off 3:10 PM, pick-up 4:05 PM, Room 2008, Mr. Thomas Mosley and Mr. Rayvan Watson. No dates, no 2:55 PM, never "school-sponsored".
5. **Owner ban, strict: no fact strips.** Never a row of facts joined by separators (dots, bullets, pipes, slashes, middle dots, ticks), no small grey meta line under buttons, no row of tick-marked facts under a hero or closing band. Facts go in a real section with a heading and sentences ("When and where"), or nowhere on that screen. No yellow box behind a headline.
6. Banned everywhere: gradients, glows, blur, glass, shadows (except the one), emoji, icons in coloured circles, rows of identical cards, stock photos, mascot art, islands or maps, fake stats or testimonials, number strips, a boxed food "ticket" or numbered food steps, kicker or eyebrow lines, uppercase or letter-spaced labels, mono outside code, coloured edge stripes, pill badges on static text. Also the words unlock, journey, empower, level up, revolutionize.
7. **No `.hl` on public pages (v39: removed from food). One `.sw-btn--primary` per region. One `.sw-code--raised` per page.** The logo never sits on blue or yellow.
8. Never change a form field's name, id, type or required flag, a fetch URL, a localStorage key or a request body. Never add a field that asks for a real name, email, school, age or photo.
9. Before you hand off: load the page at 1440px and 390px with `?still=1`. Check for no console errors (the 401 from `/api/me` when logged out is expected), no sideways scroll, and a visible focus ring on every control using Tab only. Then run `mcp__21st__check` on your files.
