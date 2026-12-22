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
| Practice inbox (Week 5) | mail example | `js/inbox.js` (design/harvest/inbox.md), mounted by `realfake()` |
| Talk planner (Week 6) | forms/profile-form.tsx | `js/activities.js` `showcase()` |
| Drill | forms/notifications-form.tsx (RadioGroup + Button) in a Card; Basecoat choice-card radios; Alert for why | `js/drills.js` `run()` |
| Sparky's panel (app) | cards/chat.tsx (`design/research/github/raw/shadcn-cards-chat/`) in a non-modal `<dialog>` above the launcher | `js/sparky.js` |

The round launcher (`.sparky-fab`, css/sw.css) shows the owner's own Sparky head (`UI.sparky(48, { face: true,
wave: false })`) and turns into an X while open; the panel avatar is `UI.sparky(32, { face: true, dark: true,
wave: false })`. Same on the public pages, whose plain panel stays in css/sw.css. Sparky's requests, limits,
privacy check and local answers are unchanged.

Drill keys: 1, 2 and 3 answer while the drill is on screen (not while typing in a field or in Sparky's panel).
