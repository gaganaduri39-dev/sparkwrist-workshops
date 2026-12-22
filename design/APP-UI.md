# Learning site UI (app.html): shadcn/ui through Basecoat

The owner's rule: **nothing on a screen is hand-made.** Every screen of the learning site is a port of a real
shadcn/ui example screen (shadcn@2.1.0, MIT; the JSX is in `design/research/github/raw/shadcn-examples/` and the
base components in `design/research/github/raw/shadcn-mail/ui/`), rebuilt in plain HTML with
**Basecoat 1.3.0** (MIT, https://basecoatui.com: shadcn/ui's components as HTML + Tailwind classes) and
**Tailwind CSS 4.3.5** utilities. Code editors are CodeMirror 6 (see the labs builder's notes); Python runs in
Skulpt (`js/pyrun.js`).

How to port a screen: open the shadcn example's `.tsx`, copy its element tree and its `className`s onto the same
HTML elements, swap each shadcn component (`<Button>`, `<Card>`, `<DropdownMenu>` ...) for the Basecoat markup in
the cookbook below, and put our content in. Do not invent a layout: map our content onto the closest example.

## Files

| File | What it is | Owner |
|---|---|---|
| `css/app-ui.src.css` | Tailwind input: the files to scan, the shadcn theme variables, readability overrides | shell |
| `css/app-ui.css` | The built stylesheet (Tailwind + Basecoat + theme). Never edit by hand | built |
| `tools/build-ui.sh` | Builds `css/app-ui.css`. `--watch` rebuilds while you edit | shell |
| `vendor/basecoat/basecoat.all.min.js` | Basecoat's script (dropdown menu, tabs, select, popover, dialog, sheet, toast, sidebar, command, combobox) | shell |
| `css/app.css` | Loads first: the cascade layers, `css/sw.css` in its own layer, a few frame rules | shell |
| `js/ui.js` `UI.lucide(name, cls)` | Chrome icons inside Basecoat controls. It takes a Lucide name and answers with OUR icon (`js/sw-icons.js`); the table `CHROME` in `js/ui.js` says which | shell |
| `js/app.js` `menu()`, `render()`, `authForm()`, `login()`, `signup()` | The shell and the auth screens | shell |
| `css/app-inbox.css` | The practice inbox's own scoped build (shadcn Mail port, `js/inbox.js`) | inbox |
| "Screen rules" at the end of `css/app-ui.src.css` | The little that Tailwind classes cannot say (print, the Sparky panel's place); there are no separate screen sheets any more | screen builders |

## Building the CSS

```sh
bash tools/build-ui.sh            # one minified build, about 1 second
bash tools/build-ui.sh --watch    # while you work
```

- The first run installs `tailwindcss@4.3.5`, `@tailwindcss/cli@4.3.5`, `basecoat-css@1.3.0` and
  `lucide-static@1.94.0` (exact versions) into a build folder outside the repo (`UI_BUILD`, default
  `/tmp/claude-0/-home-user/ce54e544-e932-55df-a45d-9b579278623b/scratchpad/build/ui-build`).
- Tailwind scans these files for class names: `app.html`, `js/app.js`, `js/hub.js`, `js/activities.js`,
  `js/drills.js`, `js/sparky.js`, `js/inbox.js`, `js/ui.js`, `js/pyrun.js` (the `@source` lines at the top of
  `css/app-ui.src.css`). **Add your file there if you write classes in another file.**
- Write whole class names in your strings. Tailwind finds `"text-muted-foreground"` but not
  `"text-" + tone`. For a choice, write both: `ok ? "text-success" : "text-destructive"`.
- **Rebuild after every change to classes**, then bump `?v=` on `css/app-ui.css` in `app.html` when you ship.
- The app's own files carry `?v=43` in `app.html` (`css/app.css`, `css/app-ui.css`, `css/app-inbox.css`, `js/pyrun.js`,
  `js/inbox.js`, `js/activities.js`, `js/drills.js`, `js/hub.js`, `js/app.js`); the files shared with the public pages
  (`js/sw.js`, `js/content.js`, `js/sw-icons.js`, `js/ui.js`, `js/auth.js`, `js/site.js`, `js/sparky.js`) keep the
  public pages' number: when one of them changes, bump it on all six pages together. `css/app.css` imports `sw.css?v=43`: **keep that number equal to the one the public
  pages link**, or a visitor downloads sw.css twice and can keep an old copy inside the app. Basecoat's script has
  no `?v=`.
- `app.html` loads `js/hub.js` before `js/app.js`, so a leader route can never run before `Hub` exists.

## How the CSS fits together (cascade layers)

`css/app.css` loads first and declares `@layer properties, theme, base, sw, components, utilities;` then imports
`css/sw.css` into the `sw` layer. So, from weakest to strongest:

1. `theme`, `base`: Tailwind's preflight (resets) and Basecoat's base.
2. `sw`: `css/sw.css` (tokens `--blue --navy --s-*`, the logo, the skip link, the Sparky launcher and panel, the
   footer logo). It beats preflight, so the Sparky launcher keeps its look.
3. `components`: Basecoat. It beats `sw.css`, so sw.css's old `.btn .input .select .textarea .field` (same names)
   cannot change a Basecoat control. The leftover sw.css properties Basecoat does not set (48px min-heights,
   padding, focus outlines) are reverted in `css/app.css`.
4. `utilities`: the Tailwind classes you write. They win over everything above.
5. Unlayered: the frame rules in `css/app.css` and the "Screen rules" at the end of `css/app-ui.src.css`. They beat
   all layers, so keep them to layout that utilities cannot express, and never restyle a Basecoat component there.

The theme's own component rules (the button pill, the page heading) are in `@layer components` in
`css/app-ui.src.css`, after Basecoat's, so they replace Basecoat's look but a class on the element still wins.

Links inside the app take their parent's colour with no underline (shadcn's preflight), so style each link with
classes, as the examples do. A plain `<a>` with no class inside a `<p>` or `<li>` of `#view` gets shadcn
typography's link look (`font-medium text-primary underline underline-offset-4`). Plain `<ul>`/`<ol>` inside
`#view` keep their bullets and numbers (`list-disc ml-6`).

## Theme (shadcn new-york variables, our colours)

Use the theme's names in classes (`bg-primary`, `text-muted-foreground`, `border-border`, `ring-ring` ...).
Never write a hex colour in a screen.

| Variable | Value | Use | Contrast |
|---|---|---|---|
| `--background` / `--card` / `--popover` | `#FFFFFF` | page, cards, menus | |
| `--foreground` | `#13294B` navy | text, headings | 14.5:1 on white |
| `--primary` / `--primary-foreground` | `#2F6FEB` blue / white | the main button, links, the ring | 4.6:1 |
| `--secondary`, `--accent` (+ `-foreground` navy) | `#EAF2FF` pale blue | secondary button, hover rows, selected items | navy on it 13:1 |
| `--muted` | `#F4F6FA` | quiet backgrounds, avatar fallback | |
| `--muted-foreground` | `#4B5B74` | descriptions, inactive links | 6.9:1 on white, 6.4:1 on muted |
| `--destructive` | `#B42318` | errors, delete | 6.5:1 |
| `--border` | `#D6DDE7` | hairlines (decorative) | |
| `--input` | `#7F8CA2` | edges of fields | 3.4:1 (fields need 3:1) |
| `--ring` | `#2F6FEB` | focus rings | |
| `--radius` | `0.5rem` | `rounded-lg` = 8px, `rounded-md` = 6px, `rounded-sm` = 4px | |
| `bg-brand-yellow` | `#FFD23F` | only as a fill behind navy words | navy on it 10:1 |
| `bg-brand-navy` | `#13294B` | the auth side panel, the code editor | |
| `text-success`, `bg-success-soft` | `#17703D`, `#E3F3E8` | done / correct | 6.3:1 |

- Font: Figtree (`font-sans`, the default). JetBrains Mono (`font-mono`) only inside code, 16px and up.
- Focus: every Basecoat control shows a 3px ring in full `--ring` blue (Basecoat's own is half strength, too faint;
  `css/app-ui.src.css` fixes it). Keyboard-highlighted menu rows also get a 2px blue inset edge.
- Buttons are the public site's pills (next section).
- Motion: Basecoat's 100 to 200ms transitions. `prefers-reduced-motion` and `?still=1` turn every transition and
  animation off (sw.css, `!important`). Do not add your own animations.
- Banned on screens: gradients, glows, glass, heavy shadows, emoji, mascots, cartoon maps, fake stats, big-number
  strips, eyebrow lines, UPPERCASE letter-spaced labels, mono for labels, coloured edge stripes, pill badges on
  static text, confetti, rows of facts joined by dots, bullets, pipes or ticks. That includes a muted line of
  fragments joined by full stops under a title ("7th grade. Wristband 1042. Level 2."): write one real sentence, or
  put the facts in a `<dl>` (the leader's student page).
- Facts on screens come from `design/FACTS.md`: the session is `S.session.minutes` (55), never the sum of the run
  sheet's steps, and no screen prints a calendar date (the certificate, the skills card and "Turned in" have none).
- An inactive tab is `--muted-foreground` (6.4:1 on the muted track); Basecoat's own 60% foreground is 3.96:1.
- Times in the leader tables are relative words only ("4 days ago", `ago()` in `js/hub.js`): no `title` hover text,
  because that would print a calendar date. The exact time stays in the `<time datetime>` attribute for machines.
- The browser tab title is `<screen>, SparkWrist Workshops` (`title()` in `js/app.js`), a comma as on the public
  pages. Leader screens are named Run sheets, Grade and Class; a student's first screen is Home. There is no "map"
  and no "leader hub" any more, in titles, in Sparky's answers or in the lessons.

## Buttons: the public site's pills

The owner's buttons are the public ones (`css/sw.css` section 8, `.sw-btn`: UptimeRobot's hero pills, copied through
21st.dev; the arrow that steps right on hover is Browserbase's). Every Basecoat `.btn` in the app takes that look
from the theme ("Buttons" in `css/app-ui.src.css`). Call sites do not change: keep writing Basecoat's
`class="btn"` with `data-variant` and `data-size`. The numbers were read from the computed styles of `.sw-btn` on
`index.html` and of `.btn` in the app with Playwright and are equal at rest, on hover and on keyboard focus:

| Basecoat | Same as | Looks |
|---|---|---|
| `.btn` (default, `primary`) | `.sw-btn--primary` | blue `#2F6FEB`, white words; hover `#2459C4`; pressed `#1D4AA6` |
| `data-variant="outline"` and `"secondary"` | `.sw-btn--secondary` | white, 1px navy edge; hover `#F4F6FA`; pressed `#E9EEF5` |
| `data-variant="ghost"` | `.sw-btn--ghost` | no edge; hover `#F4F6FA` |
| `data-variant="link"` | `.sw-btn--text` | blue words, 1px underline; navy and 2px on hover; no padding |
| `data-variant="destructive"` | (app only) | Basecoat's soft red fill with red words, as a pill |
| default size | `.sw-btn` | 44px tall, 24px sides, 16/24 Figtree 600, 999px radius, 8px gap, 18px icons |
| `data-size="sm"` | `.sw-btn--sm` | 36px tall, 16px sides (44px tall on touch screens) |
| `data-size="lg"` | `.sw-btn--lg` | 52px tall, 32px sides, 18px words |
| `data-size="icon"`, `icon-sm`, `icon-lg`, `icon-xs` | (app only) | circles: 44, 36 (44 on touch), 52, 28px |
| `data-size="xs"` | `.sw-input-group .sw-btn` | the button inside a field (Show, Copy): 28px, 14px words, the field's small radius |
| `disabled` | `.sw-btn:disabled` | `#E9EEF5` with `#6B778A` words |
| `:focus-visible` | sw.css's focus ring | 3px blue outline, 2px away |

- A button that ends in `UI.lucide("arrow-right")` gets Browserbase's step: the arrow moves 4px right on hover
  (not with reduced motion or `?still=1`).
- Basecoat sets a height, so a call site's own `h-8`, `size-8`, `w-8 p-0`, `px-2` still work (the leader tables keep
  shadcn's 32px toolbar): utilities are a later layer.
- `-ml-3` on a ghost or link button (shadcn's trick to line the words up with the text above) follows the new
  side padding by itself.
- Words that must wrap: add `whitespace-normal` (and `text-start` if you want); the pill grows by whole lines.
- Under 480px the default size has the small size's 16px sides (still 44px tall), and a label that is still too
  long for its row wraps instead of running off the screen. That is the one place the app differs from the
  public pill, because the app's rows are tighter than the public pages'.
- A sort button in a table's heading row keeps the table's 14px.
- Not buttons, so unchanged: menu rows, tabs, the main nav links, and the practice inbox's Mail toolbar (its
  disabled icon buttons), tabs and folder rows.
- The practice inbox has its own scoped Tailwind 3 build, so Basecoat's `.btn` does not reach it. The buttons a
  student presses there (Report phishing, Not phishing keep it, the phone's Inbox back button, and the disabled
  Send) carry the same pill as class lists in `js/inbox.js` (`PILL`, `PILL_SECONDARY`, `PILL_GHOST`, `PILL_PRIMARY`,
  `PILL_DEFAULT` 44px, `PILL_SM` 36px and 44px on touch). Rebuild `css/app-inbox.css` after changing them
  (`design/harvest/inbox.md`).

## Touch screens (44px for a finger)

The public pages grow every control to 44px for `@media (pointer: coarse)`; the app does the same and changes
nothing for a mouse.

- Theme (`css/app-ui.src.css`, "Touch screens"): text inputs, selects and input groups 44px; the button inside a
  field (Show, Copy) 40px tall and at least 44px wide; tabs 40px; menu rows 44px; breadcrumb links 44px tall.
  Small buttons were already 44px on touch.
- Leader tables (`js/hub.js`): every `h-8` (the Tasks example's 32px) has `pointer-coarse:h-11` beside it, and the
  icon buttons `pointer-coarse:w-11` too. Write both when you add a table control.
- Attendance: the checkbox sits in a 44px `<label>`, so the whole cell toggles it.
- Quiz answers and the sign-up grade are Basecoat choice-card radios (a label around a horizontal field), the
  drill's component: full width and 46 to 50px tall, so the row is the target, not the 16px dot.
- Footer links: `min-h-8 pointer-coarse:min-h-11`.

## Room for the round Sparky launcher

The launcher (`.sparky-fab`, the owner's piece) is fixed 16px from the bottom right and 60px wide. The page leaves
room for it instead of changing it:

- `#view` has `md:pr-24` (96px, as the footer has), so nothing at the right edge sits under it from 768px.
  A full-bleed row inside `#view` uses `md:-ml-8 md:-mr-24` (teach mode's bottom bar).
- On phones `#view` has `pb-24`, so the last row of any screen scrolls clear of it.
- `html { scroll-padding-bottom: 6rem }` (`css/app.css`): a control that takes keyboard focus stops above it.
- While Sparky's panel is open from 1200px the page already keeps 432px free, so `#view` goes back to 32px.

## Content-Security-Policy rules (do not loosen `server.js`)

- No `style="..."` in HTML strings and no inline `onclick=`/`onsubmit=` (Basecoat's docs use both; we cannot).
  Add listeners in JS. Open a dialog with `el.showModal()` from a listener.
- A width that depends on data (a progress bar): write `data-w="40"` on the element; `render()` sets
  `el.style.width = "40%"` after drawing (CSSOM is allowed). Or set `el.style.width` yourself.
- No `<style>`/`<script>` in templates, nothing from a CDN.

## Icons

**Every icon in the app is from OUR set** (`js/sw-icons.js`, 79 icons, `design/icons/sheet.png`). The owner chose it
over Lucide; Font Awesome is rejected.

- Chrome icons inside controls (chevrons, check, x, log-out, spinner, arrows, search, play ...): keep calling
  `UI.lucide("chevron-right")`, `UI.lucide("loader-circle", "animate-spin")` with the Lucide name the shadcn example
  uses. `UI.lucide` looks the name up in `CHROME` (`js/ui.js`, the one name map) and returns our icon in the same
  24 x 24, 2px, round-capped `<svg>` (class `ic ic-<our name>`), so Basecoat sizes it as before: 18px in buttons, 16px
  in menu rows and alerts; add `size-5` or `h-4 w-4` in the second argument to change it.
- The 65 Lucide names that work are the keys of `CHROME`. A name that is not there returns nothing: add it to
  `CHROME`, pointing at the icon of ours that means the same. Only if our set has none, add one to
  `js/sw-icons.js` the way `design/icons/README.md` says (turn or combine our own marks, or re-fit the Lucide file
  to our grid, and write the source down). Never free-hand.
- `UI.icon(name, size)` takes one of our own names directly (the week icons on Home).
- Toasts: `toast()` in `js/app.js` hands Basecoat's toaster our icon and swaps its close X for ours.
- Basecoat's CSS marks (select chevron, checkbox tick) use our paths (`--chevron-down-icon`, `--check-icon`).
- The one exception: the practice inbox (`js/inbox.js`, the shadcn Mail port) keeps its own Lucide icons.
- Never draw an icon, never use an emoji as an icon, never use a picture where the example has none.

## Cookbook: which Basecoat markup for which control

Each line is Basecoat 1.3.0 markup from basecoatui.com/components/<name>. Ids must be unique on the page.

**Button** (`<Button>`; one filled button per screen. An editor that is not the screen's main action, such as a
lesson example or a read-only editor on the grading page and the answer key, is made with `PyRun.editor(el, { main: false })`,
which draws Run as an outline pill)
```html
<button type="button" class="btn">Run</button>                                    <!-- default = primary -->
<button type="button" class="btn" data-variant="outline">Start over</button>
<button type="button" class="btn" data-variant="secondary">Hint</button>
<button type="button" class="btn" data-variant="ghost">Cancel</button>
<button type="button" class="btn" data-variant="link">Show the answer</button>
<button type="button" class="btn" data-variant="destructive">Delete my account</button>
<a class="btn" href="#/week/2">Continue</a>                                       <!-- a link that looks like a button -->
<button class="btn" data-size="sm">Small</button>   <!-- sizes: sm 36px, (default 44px), lg 52px; xs only inside a field; icon, icon-xs, icon-sm, icon-lg are circles -->
<button class="btn" data-variant="outline" data-size="icon" aria-label="Copy code" data-tooltip="Copy code">${UI.lucide("copy")}</button>
<button class="btn" disabled>${UI.lucide("loader-circle", "animate-spin")} Checking…</button>   <!-- busy -->
```

**Label, input, help and error** (`<Label>` + `<Input>`; shadcn form.tsx FormDescription / FormMessage looks)
```html
<div class="grid gap-2">
  <label class="label" for="f-x">Nickname</label>
  <input class="input" id="f-x" name="x" type="text" aria-describedby="f-x-help f-x-err">
  <p id="f-x-help" class="text-sm text-muted-foreground">Use a made-up nickname.</p>
  <p id="f-x-err" class="text-sm font-medium text-destructive" hidden></p>   <!-- + aria-invalid="true" on the input -->
</div>
```
Or Basecoat's field wrapper: `<div role="group" class="field"><label for>..</label><input ...><p>help</p></div>`
(inputs inside `.field` need no class; `data-invalid` on the field turns it red).

**Password with Show** (Basecoat input-group, end button). An icon-only button in a field (Copy on the Class page)
is the same `data-size="xs"` button with just the icon inside: the theme gives it the box of the words button beside
it (28 x 28 for a mouse, 44 x 40 for a finger) in place of Basecoat's 24px square.
```html
<div class="input-group">
  <input id="f-password" name="password" type="password">
  <button type="button" class="btn" data-variant="ghost" data-size="xs" data-align="end" aria-controls="f-password" aria-pressed="false" aria-label="Show password">Show</button>
</div>
```

**Textarea**: `<textarea class="textarea" rows="4"></textarea>` (or bare inside `.field`).

**Select**: a native one, `<select class="select w-full" aria-label="Week"><option>...</option></select>`. Basecoat's
custom select (`<div class="select">` with a listbox) exists too; prefer native for forms.

**Radio group** (`<RadioGroup>`; quiz answers, grade)
```html
<div role="radiogroup" aria-labelledby="q1" class="grid gap-3">
  <div class="flex items-center gap-3">
    <input type="radio" class="input" id="q1-a" name="q1" value="a">
    <label class="label" for="q1-a">print("Hi")</label>
  </div>
</div>
```
Answers a student taps (quiz, drill, the sign-up grade) use Basecoat's "choice card", so the whole row is the target:
```html
<label for="q1-a">
  <span class="field" data-orientation="horizontal">
    <span class="flex-1 text-base font-medium" id="q1-a-t">print("Hi")</span>
    <input type="radio" class="input" id="q1-a" name="q1" value="a" aria-labelledby="q1-a-t">
  </span>
</label>
```

**Checkbox / switch**: `<div role="group" class="field" data-orientation="horizontal"><input type="checkbox" class="input" id="c"><label for="c">I checked the link</label></div>`;
a switch adds `role="switch"` to the checkbox.

**Card** (`<Card>`)
```html
<div class="card">
  <header><h2>Week 3: Secret codes</h2><p>Three tasks left.</p></header>
  <section>...content...</section>
  <footer><button class="btn">Continue</button></footer>
</div>
```

**Alert** (`<Alert>`): `<div class="alert">${UI.lucide("info")}<h2>Saved</h2><p>Your code is saved.</p></div>`;
`data-variant="destructive"` for errors. No coloured edge stripes.

**Badge** (`<Badge>`; only for live counts or status, never on static text): `<span class="badge" data-variant="secondary">3 new</span>`
(variants: default, secondary, destructive, outline).

**Avatar** (initials only, never a photo): `<span class="avatar"><span aria-hidden="true">TK</span></span>`.

**Dropdown menu** (`<DropdownMenu>`; see `menu()` in `js/app.js` for a full one)
```html
<div id="m" class="dropdown-menu">
  <button type="button" id="m-trigger" class="btn" data-variant="outline" aria-haspopup="menu" aria-controls="m-menu" aria-expanded="false">Open</button>
  <div id="m-popover" data-popover aria-hidden="true" data-align="end" class="w-56">
    <div role="menu" id="m-menu" aria-labelledby="m-trigger">
      <a role="menuitem" href="#/account">Account</a>
      <hr role="separator">
      <div role="menuitem" data-variant="destructive">Delete</div>
    </div>
  </div>
</div>
```

**Tabs** (`<Tabs>`; Basecoat's script switches panels and handles the arrow keys)
```html
<div class="tabs" id="t">
  <nav role="tablist" aria-label="Challenges">
    <button type="button" role="tab" id="t-1" aria-controls="t-p1" aria-selected="true" tabindex="0">1. Fix the bugs</button>
    <button type="button" role="tab" id="t-2" aria-controls="t-p2" aria-selected="false" tabindex="-1">2. Ask and answer</button>
  </nav>
  <div role="tabpanel" id="t-p1" aria-labelledby="t-1" tabindex="0">...</div>
  <div role="tabpanel" id="t-p2" aria-labelledby="t-2" tabindex="0" hidden>...</div>
</div>
```
Route-based navigation stays links (the main nav), not tabs. A tab list that can be wider than a phone (the code
lab's challenges, the run sheet) gets `class="max-w-full justify-start overflow-x-auto"`: Basecoat centres a tab
list, and a centred list that overflows cuts off its first tab where it cannot be scrolled back.

**Item** (`<Item>`; a title and a line, with an optional action at the end). Used for a quoted note (the drill's
message, the leader's note in a grade card: `data-variant="muted"`) and for a status line with a button (the code
lab's "Practice inbox sorted", `data-variant="outline"`):
```html
<article class="item" data-variant="outline">
  <section><h3>Practice inbox sorted</h3><p class="line-clamp-none">The first time you sorted it, you got 7 of 8 right on the first try.</p></section>
  <aside class="max-sm:basis-full"><button type="button" class="btn" data-variant="outline" data-size="sm">Sort the inbox again</button></aside>
</article>
```

**Table** (`<Table>`; for sorting, filters and pages port tasks/data-table*.tsx onto this markup)
```html
<div class="table-container"><table class="table">
  <thead><tr><th>Nickname</th><th class="text-end">Weeks done</th></tr></thead>
  <tbody><tr><td class="font-medium">CodeFox</td><td class="text-end">3</td></tr></tbody>
</table></div>
```

**Progress** (`<Progress>`; always say the progress in words next to it)
```html
<div class="progress" role="progressbar" aria-label="Week 2" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100"><span data-w="40"></span></div>
```

**Dialog** (`<Dialog>`; open with `document.getElementById("d").showModal()` from a listener)
```html
<dialog id="d" class="dialog" aria-labelledby="d-title">
  <div class="sm:max-w-md">
    <header><h2 id="d-title">Delete your account?</h2><p>This can't be undone.</p></header>
    <section>...</section>
    <footer><button class="btn" data-variant="outline">Keep it</button><button class="btn" data-variant="destructive">Delete</button></footer>
  </div>
</dialog>
```

**Sheet** (`<Sheet>`, a side panel): `<dialog id="s" class="sheet" data-side="right" aria-labelledby="s-title"><div><header>...</header><section class="px-4">...</section><footer>...</footer></div></dialog>`, opened with `showModal()`.

**Tooltip**: `data-tooltip="Copy code"` on the control (+ `data-side="bottom"`). Icon-only buttons always get `aria-label` too.

**Toast** (Sonner look): `document.getElementById("toaster").toast({ category: "success", title: "+10 XP" })`
(categories: success, info, warning, error; the `<ol id="toaster">` is in `app.html`).

**Separator**: `<hr role="separator">`. **Skeleton**: `<div class="skeleton h-4 w-[200px]"></div>`.
**Kbd**: `<kbd class="kbd">Ctrl</kbd>`. **Breadcrumb**: `<nav class="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="#/">Home</a></li><li aria-hidden="true">${UI.lucide("chevron-right")}</li><li><span aria-current="page">Week 3</span></li></ol></nav>`.

**Pinned menus and popovers** (`data-pin`, `pinMenu()` in `js/hub.js`). shadcn's menus open in a portal above the
page; Basecoat's sit inside their parent, where a table's scroll box or a phone's edge clips them. Put `data-pin`
on the `.dropdown-menu` or `.popover` wrapper and `fixed` on its `[data-popover]` (a popover also needs `min-w-0`,
or Basecoat's `min-w-full` makes it as wide as the screen). `pinMenu()` then places it each time it opens: under
its button, above it when there is no room below, always 8px inside the screen; a menu too tall for either side
stays below and scrolls inside itself (teach mode's "All steps" on a phone). The row menus, the table filter
popovers and "All steps" are pinned. After a mouse or finger pick in a filter popover, focus goes back to its search
box, so Escape closes it as it does in shadcn.

Basecoat starts every component by itself (it watches the page), so markup written by `render()` works with no
extra call. After changing a menu's items in place, call `window.basecoat.refresh(el)`.

## The shell (what every screen sits in)

Port of the **Dashboard** example (`dashboard/page.tsx`, `main-nav.tsx`, `user-nav.tsx`):

- `header.app-bar` = `border-b` > `flex h-16 items-center px-4`: our logo (in the team switcher's place), the main
  nav (`#app-nav`, text links `text-sm font-medium`, the current one in the foreground with `aria-current="page"`,
  the rest `text-muted-foreground`, `hover:text-primary`), and on the right the user nav. Below `md` the links take
  a second row that scrolls sideways if it must. The search box is left out.
- User nav (`#user-nav`): an avatar-only round ghost button (`.btn.app-user-btn`, `data-size="icon"`: the theme's
  44px circle around the 32px avatar, id `user-nav-trigger`, `aria-label="Account menu for <nickname>"`) opening a `w-56` menu aligned to the end: the
  nickname and "Student account"/"Leader account" as the label, a separator, Home / My skills / Account (leaders:
  Run sheets / Account), a separator, Log out (`[data-out]`, signs out and goes to `#/login`).
- `#view` (`.app-view`) = the dashboard's content area: `flex-1 space-y-4 p-4 pt-6 md:p-8 md:pt-6`, full width,
  plus `pb-24 md:pr-24` for the Sparky launcher (see "Room for the round Sparky launcher").
  Its direct children are spaced 16px apart (`space-y-4`). Put a max width on your own wrapper if the screen
  reads better narrower (shadcn's forms example uses `max-w-2xl`).
- Page heading (dashboard's heading row): `<div class="app-head"><a class="app-crumb" href="#/">Home</a><h1 class="page-title">Week 3</h1><p class="page-sub">One line.</p></div>`
  (`page-title` = `text-2xl md:text-3xl font-bold tracking-tight`, `page-sub` = muted). `render()` focuses the h1.
- Footer: one muted line with a hairline on top (from `md` it keeps 96px clear on the right for the Sparky launcher).
- Toasts: Basecoat's toaster (`<ol id="toaster">` in `app.html`, `toast()` in `js/app.js`). `css/app.css` only moves
  it: 84px up, so a toast never sits under the round Sparky launcher, and in front of Sparky's open panel. On a
  phone with Sparky's panel open it sits in the strip under the panel, left of the launcher, so it never covers
  Sparky's text box.
- Sparky: the round launcher (`.sparky-fab`, `css/sw.css`) shows the owner's drawn Sparky head; the panel is a
  Basecoat card in a non-modal `<dialog>` with the same head in an avatar in its header (`js/sparky.js`).

## Log in and sign up

Port of the **Authentication** example (`authentication/page.tsx` + `user-auth-form.tsx`): two columns from `lg`
(navy panel with the logo at the top and what the workshops are at the bottom; the form column `sm:w-[350px]`),
a ghost button at the top right ("Sign up" on log in, "Log in" on sign up), a centred heading and muted line, the
form (`grid gap-4` of label + input, help line, error line; one full-width button that shows a spinning
`loader-circle` while it works), and a muted footer line with underlined links. The app bar is hidden while logged
out. Left out: the email field, "Or continue with" and the GitHub button.

Fields are unchanged: `name`, `password`, `grade` (radio values "6th grade", "7th grade", "8th grade"), `band`,
`code`, with ids `f-name`, `f-password`, `f-grade` (the radio group), `f-band`, `f-code`. The calls are unchanged:
`Auth.signIn(name, password)` then `#/`; `Auth.signUp({ role, name, grade, band, code, password })` then `#/` or `#/hub`.

## Which shadcn example each screen ports

| Screen | Port of (shadcn@2.1.0 examples) |
|---|---|
| App bar and account menu | dashboard: page.tsx top bar, main-nav.tsx, user-nav.tsx |
| Log in, sign up, leader sign up | authentication: page.tsx, user-auth-form.tsx |
| Student home | dashboard: page.tsx (heading row, Tabs, the card grid) and recent-sales.tsx (the weeks as rows) |
| Week page and its five tasks | forms: layout.tsx + sidebar-nav.tsx (tasks on the left, the task on the right) |
| Quiz, drill | forms: notifications-form.tsx (RadioGroup + Button), one Card per question, Basecoat choice-card radios for the answers, Alert for the reason and the result |
| Code lab, playground | cards (Card + Tabs) around a CodeMirror 6 editor; resizable panes from the mail example |
| Practice inbox (Week 5) | mail (`js/inbox.js`, `design/harvest/inbox.md`) |
| Talk planner | forms: profile-form.tsx (inputs, textareas, Button) |
| Project turn-in and grade | cards: report-an-issue.tsx (Card + Label + Textarea, Button in the footer); the grade is a Card |
| Password and cipher labs | cards: create-account.tsx / cookie-settings.tsx (fields and switches in a Card) |
| My skills | cards: team-members.tsx (rows with a status at the end) |
| Certificate | cards: a Card with header, content, footer button |
| Account | forms: account-form.tsx inside layout.tsx; delete = Dialog |
| Leader run sheets | dashboard: page.tsx (heading row, Tabs per week, Cards) |
| Leader grade queue, class list | tasks: data-table.tsx with toolbar, faceted filters, column sorting, pagination, row actions |
| XP and "couldn't save" messages | Basecoat toast (Sonner) |
| Sparky panel | Sheet (right); the round launcher stays `.sparky-fab` |

## Shoelace and Grid.js (gone)

`app.html` loads neither Shoelace nor Grid.js any more, and no file in `js/` writes an `<sl-` tag or calls
`gridjs`. Their folders are deleted from `vendor/` too. `toast()` in `js/app.js` uses the Basecoat toaster.

## Testing with Playwright

The auth fields are plain inputs now: fill `#f-name` and `#f-password` directly (not `#f-name input`). Pick a
grade with `p.click('label[for="f-grade-7"]')`.

```js
await p.goto("http://localhost:4173/app.html?still=1#/login");
await p.fill("#f-name", acct.name);
await p.fill("#f-password", acct.password);
await p.click(".auth-submit");                 // or press Enter in a field
await p.waitForSelector(".app-user-btn");      // logged in
await ctx.storageState({ path: "<your scratch folder>/state.json" });
// Account menu by mouse: p.click(".app-user-btn"); p.click("#user-nav-menu [data-out]")
// By keyboard: p.focus(".app-user-btn"); Enter opens (first item active); ArrowDown/ArrowUp/Home/End move; Enter picks; Escape closes.
```

Logging out ends that session on the server, so a saved `storageState` stops working after a log-out test: log
in again in a fresh context for that test. The server allows 15 log ins per 10 minutes per address.
