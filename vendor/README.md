# Third-party kits used on the site

The site is built from these, not hand-made. Each one is self-hosted, so the pages do not depend on anyone
else's servers and the Content-Security-Policy in `server.js` stays as it is.

| Kit | What it does here | Where | Licence |
|---|---|---|---|
| Basecoat 1.3.0 (`basecoat-css`, https://basecoatui.com) | shadcn/ui's components for plain HTML. The learning site (`app.html`): buttons, inputs, fields, dropdown menus, avatar, cards, alerts, tabs, select, dialog, toast. The public pages: card, item, table, alert, and label, kbd and progress in the home code lab. Sparky's panel on every page: card, avatar, button, input. Its CSS is compiled into `css/app-ui.css` and `css/pages/public-ui.css`; its script (dropdown menu, tabs, select, popover, dialog, toast, sidebar) is `vendor/basecoat/basecoat.all.min.js`, loaded by `app.html` only | `vendor/basecoat/` | MIT (`vendor/basecoat/LICENSE.md`) |
| Tailwind CSS 4.3.5 (`tailwindcss`, `@tailwindcss/cli`) | Compiles the two stylesheets above (utilities + Basecoat + our theme) from the site's own files. Used at build time only; a page loads one compiled file | `css/app-ui.css`, `css/pages/public-ui.css` | MIT (licence header kept in the files) |
| CodeMirror 6 (`@codemirror/view` 6.44.2, `state` 6.7.6, `commands` 6.11.2, `language` 6.13.1, `lang-python` 6.2.1, `autocomplete` 6.20.4; with Lezer and style-mod, https://codemirror.net) | Every code editor: the learning site (`js/pyrun.js` `PyRun.editor`) and the home page's code lab. Line numbers, Python highlighting, bracket matching and closing, undo, Tab indents, Ctrl+Enter runs, read-only mode. One esbuild IIFE that sets `window.SWEditor`; built by `bash tools/build-editor.sh` from `tools/codemirror/sw-editor.js` (see `design/APP-LABS.md`) | `vendor/codemirror/cm.js` | MIT (`vendor/codemirror/LICENSE`, every bundled package's licence) |
| Skulpt (https://skulpt.org) | Real Python in the browser: every Run button on the site (`js/pyrun.js` talks to the sandboxed frame `py/runner.html`) | `py/skulpt.min.js`, `py/skulpt-stdlib.js` | MIT (`py/SKULPT-LICENSE.txt`) |
| Our own icon set | Every icon on the public pages and in the learning site's controls (`window.SWI` / `swIcon`; `UI.lucide()` in `js/ui.js` answers shadcn's Lucide names from it). The owner chose this set over Lucide and Font Awesome. Sheet and how to add one: `design/icons/` | `js/sw-icons.js` | Ours |
| Lucide (`lucide-static` 0.460.0, https://lucide.dev) | Only inside the practice inbox, the port of shadcn/ui's Mail example, which keeps the example's own icons (paths copied unchanged into the script) | `js/inbox.js` | ISC |
| Paper Shaders 0.0.84 (`@paper-design/shaders`, https://github.com/paper-design/shaders) | The moving background on the log in screens (`js/bg.js`); rebuild with `tools/paper-shaders/build.mjs`. The slanted panels on the home page (`js/pages/scene-panels.js`) are its Color Panels: the same maths, carried over to plain page elements, in our colours. | `paper-shaders/` | Apache-2.0 |
| React Bits (https://reactbits.dev, by David Haz) | The moving backgrounds of two pages, rewritten in plain JavaScript in our colours: "Gradient Blinds" on the parents page (`js/pages/scene-blinds.js`) and "Stack" on the sign-up page (`js/pages/scene-sheets.js`). | `react-bits/` (licence only) | MIT + Commons Clause (`vendor/react-bits/LICENSE.md`) |
| ScrollX UI (https://github.com/Adityakishore0/ScrollX-UI) | The columns on the food drive page (`js/pages/scene-steps.js`): its "BarsWave", rewritten in plain JavaScript in our colours. | `scrollx-ui/` (licence only) | MIT + Commons Clause (`vendor/scrollx-ui/LICENSE.md`) |
| "Orange Circuit board_02" by Max Baxter, LottieFiles (https://lottiefiles.com/animations/orange-circuit-board-02-lLHrdz0xF6) | The lines on the What we teach page (`js/pages/scene-signals.js`), in our colours and without the player. | `lottiefiles/` (licence only) | Lottie Simple License (`vendor/lottiefiles/LICENSE.md`) |
| Matter.js 0.20.0 (`matter-js`, https://github.com/liabru/matter-js) | The weight behind the food drive's cans: the pile in the goal band on the home and food drive pages, and the 3 cans on a student's own page (`js/cans.js`). `build/matter.min.js` from the npm package, unchanged. | `matter/` | MIT (`vendor/matter/LICENSE`) |
| Deep Chat 2.5.1 (`deep-chat`, https://github.com/OvidijusParsiunas/deep-chat) | Sparky's chat window (`js/sparky.js`): messages, typing dots, text box. Loaded when someone opens it; questions go only to our own `/api/sparky`. | `deep-chat/` | MIT |

shadcn/ui itself (https://ui.shadcn.com, MIT) is not a file here: its example screens and components are the
sources our pages are ported from, through Basecoat's markup. The copies we port from are in
`design/research/github/raw/` (`shadcn-examples/`, `shadcn-mail/`, `shadcn-cards-chat/`).

Removed, because no page loads them any more: Bootstrap, Splide, lottie-web and its animation, Shoelace, Grid.js,
and the two old stylesheets `css/style.css` and `css/public.css`. `js/icons.js` (Font Awesome Free 6.7.2 paths,
CC BY 4.0) is gone from the site too: no page loads it. A copy is kept as `deck/icons.js` only because the FBLA
deck's build scripts (`deck/v2/lib.js`, `deck/v3/lib.js`) read it.

## Basecoat and Tailwind CSS

The controls are shadcn/ui's, through Basecoat (plain HTML + Tailwind CSS classes, no React).
`design/APP-UI.md` explains which component to use for each control and how the theme maps to our colours;
`design/BUILD-NOTES.md` section 8b does the same for the public pages.

- **Learning site build:** `bash tools/build-ui.sh` (or `--watch`). It installs `tailwindcss@4.3.5`,
  `@tailwindcss/cli@4.3.5`, `basecoat-css@1.3.0` and `lucide-static@1.94.0` with exact versions into a build folder
  outside the repo (set `UI_BUILD` to choose it), then compiles `css/app-ui.src.css` + Tailwind + Basecoat into one
  minified, self-hosted `css/app-ui.css`, scanning `app.html` and the app scripts for class names. Run it after
  adding classes to any app file.
- **Public pages build:** the two-line command in `design/BUILD-NOTES.md` section 8b compiles
  `css/pages/public-ui.src.css` into `css/pages/public-ui.css` with the same packages. Run it after adding classes
  to a public page, its script or `js/sparky.js`.
- **Basecoat's script:** `dist/js/all.min.js` of the npm package, copied unchanged to `vendor/basecoat/basecoat.all.min.js`
  (the build script copies it again when the version changes). It writes styles only through the CSSOM
  (`element.style.setProperty`), which the policy allows.
- To update: change the versions in `tools/build-ui.sh`, delete the build folder, run both builds, and check the
  screens at 1440 and 390 with the console open (no Content-Security-Policy errors).
