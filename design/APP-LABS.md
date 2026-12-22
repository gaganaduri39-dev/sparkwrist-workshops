# Labs in the learning site: code editor, code lab, drill, inbox, talk planner, Sparky

Owner's rule for labs: **every lab is real software, nothing is drawn.** The editor is CodeMirror 6, Python
runs in Skulpt (`js/pyrun.js` + `py/runner.html`), and the screens around them are ports of shadcn/ui
examples (shadcn@2.1.0, MIT) built from Basecoat 1.3.0 and Tailwind classes (design/APP-UI.md).

## The code editor: CodeMirror 6

- `vendor/codemirror/cm.js`: one self-hosted IIFE (about 380 KB, no CDN). Source `tools/codemirror/sw-editor.js`;
  build `bash tools/build-editor.sh` (installs exact versions into a build folder outside the repo, writes
  `vendor/codemirror/LICENSE`, prints the token contrast table). Packages: @codemirror/view 6.44.2, state 6.7.6,
  commands 6.11.2, language 6.13.1, lang-python 6.2.1, autocomplete 6.20.4, @lezer/highlight 1.2.5.
- API: `SWEditor.create(parent, { doc, readOnly, onRun, onChange, label, minLines, maxLines })` returns
  `{ get(), set(text), focus(), markLine(n), clearMark(), setReadOnly(on), view }`.
  `SWEditor.highlight(code)` returns highlighted HTML for code that is shown, not edited (drill questions).
- What it does: line numbers, Python highlighting (Lezer), bracket matching and auto-closing, undo/redo
  (Ctrl+Z, Ctrl+Shift+Z, Ctrl+Y), Tab types spaces to the next multiple of 4 (with a selection: indents the
  lines), Shift+Tab un-indents, Enter keeps the indent, Ctrl/Cmd+Enter runs, Esc then Tab leaves the editor,
  read-only mode (`aria-readonly`), Python's error line highlighted. Arrow keys inside the editor never
  reach page shortcuts (teach mode). `?still=1` and reduced motion: a steady cursor.
- Ligatures are off in the editor, the output, the `input()` field and code in drill questions
  (`font-variant-ligatures: none`): JetBrains Mono would join `!=`, `==`, `>=` and `->` into one sign, and a
  student must see the two characters they have to type.
- Typing over a selection is done by the editor itself (`typeOverSelection` in `tools/codemirror/sw-editor.js`).
  Chrome would replace the coloured text itself and try to write a `style` attribute, which the
  Content-Security-Policy refuses with a console error.
- Tab's new cursor is a real `EditorSelection.cursor()`. A plain `{ anchor, head }` object there made every Tab
  press throw (`this.ranges[i].eq is not a function`) and the editor stopped answering Ctrl+Enter.
- After any change to `tools/codemirror/sw-editor.js`: `bash tools/build-editor.sh`, then bump `?v=` on
  `vendor/codemirror/cm.js` in `app.html` and `index.html` when you ship.
- A full-page screenshot of a screen whose editor has never been on screen shows the line numbers squeezed
  together: CodeMirror measures its lines the first time the editor scrolls into view. Scroll the page before a
  full-page screenshot. A student never sees it.
- Theme: a CodeMirror theme extension. Navy `#13294B`, JetBrains Mono 16px, line height 1.6, blue 3px focus
  ring. Token colours are 4.5:1 or more on the editor, the active line, the selection and the error line.
- **Content-Security-Policy:** CodeMirror's style-mod normally writes a `<style>` element on a page, which our
  policy (`style-src 'self'`) blocks. `tools/codemirror/build.mjs` patches it at build time to use a
  constructed stylesheet (`document.adoptedStyleSheets`, CSSOM), which the policy allows. Nothing in
  `server.js` changed.

## PyRun.editor (js/pyrun.js, editor part only)

The Skulpt runner, `input()`, stop, timeouts, `explain()`, `test()` and `check()` are unchanged. The editor keeps
its old API and options (`code, starter, storeKey, file, label, readOnly, minRows, maxRows, onChange, onRun`)
and returns `{ get, set, run, stop, focus, note }` plus `hasError()`, `main(on)` (Run becomes a quiet button
when the screen has its own main action) and `bar` / `end` (the button row and its empty end slot, where a
screen adds its own button, e.g. Check my code).

Layout: shadcn's Playground example (`design/research/github/raw/shadcn-playground/page.tsx`, "edit" mode):
the file name as a Label over the editor, the button row under it (Run / Stop, Start over), a muted line with
the keys (`kbd`), and the Output panel (`rounded-md border bg-muted`) beside the code when its box is 48rem or
wider (a container query), under it otherwise. `input()` asks in a Label + Input + Button under the output.
Errors: a Basecoat destructive Alert with "What Python said" (mono) and "What it means" (plain words) for
real Python errors; a plain Alert when a program was stopped. Start over asks in a Basecoat alert dialog
when the code was changed. Classes are `sw-ed-*` (the old `.py-*` rules in sw.css never reach it).

## Screens

| Screen | Port of | File |
|---|---|---|
| Code lab | playground/page.tsx (header row, Separator, Tabs; instructions beside the editor), cards/team-members.tsx rows for the checks, Basecoat Accordion for hints, Alert + Button for the result | `js/activities.js` `pylab()` |
| Example editors in Step by step and teach mode | the same editor | `js/app.js` `mountCode()` |
| Practice inbox (Week 5) | mail example; the buttons a student presses are the app's pills (design/APP-UI.md, Buttons) | `js/inbox.js` (design/harvest/inbox.md), mounted by `realfake()` |
| Talk planner (Week 6) | forms/profile-form.tsx | `js/activities.js` `showcase()` |
| Drill | forms/notifications-form.tsx (RadioGroup + Button) in a Card; Basecoat choice-card radios, left as they come: after checking, a Basecoat Badge in the row says "Right answer" (and "Your answer" on a wrong pick), with no recolouring; a message to judge (Week 5) is a Basecoat Item, muted variant (sender as the title, the words as the description); Alert for why; over the card Basecoat's field + Progress with the value at the end ("Right answers", "3 of 8"); code in a question is Basecoat's code-block (`figure.code-block > pre > code`, one `<span>` per line) coloured by `SWEditor.highlight` | `js/drills.js` `run()`, `py()` |
| Sparky's panel (app) | cards/chat.tsx (`design/research/github/raw/shadcn-cards-chat/`) in a non-modal `<dialog>` above the launcher | `js/sparky.js` |

The round launcher (`.sparky-fab`, css/sw.css) shows the owner's own Sparky head (`UI.sparky(48, { face: true,
wave: false })`) and turns into an X while open; the panel avatar is `UI.sparky(32, { face: true, dark: true,
wave: false })`. Same on the public pages, whose plain panel stays in css/sw.css. Sparky's requests, limits,
privacy check and local answers are unchanged.

Drill keys: 1, 2 and 3 answer while the drill is on screen (not while typing in a field or in Sparky's panel).

## Student screens around the labs (js/app.js)

| Piece | Port of | Where |
|---|---|---|
| "Your 6 weeks" on Home, "Your weeks" on The 6 weeks | Basecoat Item (basecoatui.com/components/item, the docs' link item): `nav.item-group` of `a.item[data-size=sm]` rows = `figure` (the week's icon from our set, `weeks[].icon` through `UI.icon`, no disc behind it) + `section` (`h3`, `p`) + a Badge for live status and a chevron. The week that is up next is the `muted` item variant | `map()` |
| Next workshop rows | Basecoat Item (`article.item`, icon + title + description) | `dashboard()` `whenRow` |
| This week's goals | Basecoat field + Progress, label at the start and the value at the end (the "Upload progress" example) | `dashboard()` `goal` |
| Project checks | rows of text + Badge (Passed / Not yet) at reading width (`max-w-2xl`), Alert for the summary | `task()` |

Rules these screens keep:

- One filled button per task. It is the task's own action until the task is done, then the week's Next button.
  Talk planner: Save my plan steps back to outline once saved. A project a leader sent back: Turn in again is
  filled and Next stays outline until it is turned in again.
- Basecoat spaces the paragraphs inside an Alert 16px apart. A label right above its value (the error alert's
  "What Python said:"), or a sentence right above a Progress, takes `mb-0`.
- A heading that only gets focus from a script (`tabindex="-1"`, the drill's "Drill complete!") takes
  `outline-none`: it is not a control, so it shows no ring.
- Headings in the code lab run h3 (Challenge 1 of 3), h4 (the challenge's title), then level 5: Basecoat's card and
  alert style their `h2`, so "What Check my code looks for" and the result title stay `h2` with `aria-level="5"`.
- Check my code (code lab and project) hands keyboard focus back to itself after a check that did not move focus
  on: a disabled button drops focus to the page.
- The Week 5 lab keeps the practice inbox score (`actData.inbox`) when the lab state is rebuilt.
- Once the inbox is sorted, the Week 5 lab starts with a Basecoat Item ("Practice inbox sorted", the saved first
  score, and an outline button "Sort the inbox again" that opens the inbox for another go). A second go never
  replaces `actData.inbox`: the leader's student page keeps showing the first score.
- No live counters side by side. The drill shows one value ("3 of 8"); "Most in a row" is one sentence at the end.

## How the student screens were tested

Playwright scripts (outside the repo) drive a fresh test student through the real sign-up screen and then:
Home, Start, all 11 steps of the Week 1 lesson (running an example and answering `input()`), the code lab
(run the buggy starter, read the error, a failed check, a hint, a question to Sparky, then all three
challenges right), the drill (one miss on purpose, the miss comes back, 8 right with the 1 2 3 keys), the quiz
(nothing picked, all wrong, all right), the project (check the starter, a note that is too short, all checks
pass, turn in), Week 5's practice inbox (one wrong pick, all 8 sorted) and Week 6's talk plan. Progress, skills,
XP and the turned-in project are then read back in a new browser that has only the session cookie.
States a test student cannot reach (certificate unlocked, a project sent back or graded, a fresh inbox at phone
width) are looked at "view only": the script changes the `/api/me` answer on its way to the page and blocks every
save, so nothing on the server changes.

