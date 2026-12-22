# Third-party kits used on the site

The public pages are built from these, not hand-made. Each one is self-hosted here so the site
does not depend on anyone else's servers.

| Kit | What it does here | Where | Licence |
|---|---|---|---|
| Bootstrap 5.3 | Layout, menu, cards, list groups, tabs, accordion, forms, footer | `vendor/bootstrap/` | MIT |
| Splide 4 + Auto Scroll | The moving strip under the homepage hero | `vendor/splide/` | MIT |
| Font Awesome Free 6.7 | Every icon (`js/icons.js` holds the ones we use) | `js/icons.js` | Icons CC BY 4.0 |
| lottie-web 5 (light build) | Plays the animation beside "How it works" | `vendor/lottie/` | MIT |
| LottieFiles animation "programing" by Radio Televisión Dominicana | The animation itself | `assets/lottie/programming.json` | Lottie Simple License |
| DiceBear "Bottts" by Pablo Stanley | The three team avatars | `assets/team-*.svg` | Free for personal and commercial use |
| Shoelace 2.20.1 (`@shoelace-style/shoelace`, https://shoelace.style) | Every control in the learning site (`app.html`): buttons, menus, avatar, inputs, radio groups, alerts, cards, tabs, progress, drawer, dialog, tooltips | `vendor/shoelace/` | MIT (`vendor/shoelace/LICENSE.md`); bundles Lit 3 (BSD-3-Clause) and Floating UI (MIT) |
| Grid.js 6.2.0 (`gridjs`, https://gridjs.io) | Data tables in the learning site: sort, search, pages (leader class table, grading queue) | `vendor/gridjs/` | MIT (`vendor/gridjs/LICENSE`) |
| Basecoat 1.3.0 (`basecoat-css`, https://basecoatui.com) | shadcn/ui's components for plain HTML in the learning site (`app.html`): buttons, inputs, fields, dropdown menus, avatar, cards, alerts, tabs, select, dialog, toast. Its CSS is compiled into `css/app-ui.css`; its script (dropdown menu, tabs, select, popover, dialog, toast, sidebar) is `vendor/basecoat/basecoat.all.min.js` | `vendor/basecoat/` | MIT (`vendor/basecoat/LICENSE.md`) |
| Tailwind CSS 4.3.5 (`tailwindcss`, `@tailwindcss/cli`) | Compiles `css/app-ui.css` (utilities + Basecoat + our theme) from the app's files. Used at build time only (`tools/build-ui.sh`); the page loads the one compiled file | `css/app-ui.css` | MIT (licence header kept in the file) |
| Lucide 1.94.0 (`lucide-static`, https://lucide.dev) | Chrome icons inside Basecoat controls in the learning site, the set shadcn/ui's examples use (`UI.lucide()` in `js/ui.js`) | `js/ui.js` | ISC |
| CodeMirror 6 (`@codemirror/view` 6.44.2, `state` 6.7.6, `commands` 6.11.2, `language` 6.13.1, `lang-python` 6.2.1, `autocomplete` 6.20.4; with Lezer and style-mod, https://codemirror.net) | Every code editor: the learning site (`js/pyrun.js` `PyRun.editor`) and the home page's code lab. Line numbers, Python highlighting, bracket matching and closing, undo, Tab indents, Ctrl+Enter runs, read-only mode. One esbuild IIFE that sets `window.SWEditor`; built by `bash tools/build-editor.sh` from `tools/codemirror/sw-editor.js` (see `design/APP-LABS.md`) | `vendor/codemirror/cm.js` | MIT (`vendor/codemirror/LICENSE`, every bundled package's licence) |

## Changing the colours or fonts

`vendor/bootstrap/theme.scss` sets our colours and fonts, then imports Bootstrap. After editing it, rebuild
`bootstrap.min.css` with the command written at the top of that file.

## Adding an icon

Icons are copied from the Font Awesome Free SVG files into `js/icons.js` as `name: [width, height, path]`.
Use the icon in a page with `UI.icon("name", size)`.

## Shoelace and Grid.js (learning site)

Both are copied from npm, unchanged, so the site loads nothing from anyone else's servers and the
Content-Security-Policy in `server.js` stays as it is.

- **Shoelace 2.20.1**: the `cdn/` folder of the npm package (the self-hostable build): `shoelace-autoloader.js`,
  `chunks/`, `components/`, `utilities/`, `themes/light.css` (and the other themes) and `LICENSE.md`. Left out: `react/`,
  the `.d.ts` type files and `assets/` (Bootstrap Icons): we register our own icons in place of its default set, so
  nothing asks for them.
- **Grid.js 6.2.0**: `dist/gridjs.umd.js` (sets `window.gridjs`), `dist/theme/mermaid.min.css` and `LICENSE`.

Set-up and theming are ours: `js/sl-setup.js` (base path, icons, a CSP fix, `?still=1`) and `css/sl-theme.css`
(colours, fonts, sizes, Grid.js look). `design/APP-NOTES.md` explains how to use them.

To update: `npm install @shoelace-style/shoelace@<version> gridjs@<version>` in a scratch folder, copy the same
files over these, run `node design/icons/make-sprite.js`, then check that `js/sl-setup.js` still finds Lit's
attribute part (see the note there: the CSP fix uses names from this exact build) and that the browser console
shows no Content-Security-Policy errors on the app screens.

## Basecoat, Tailwind CSS and Lucide (learning site)

The learning site's controls are shadcn/ui's, through Basecoat (plain HTML + Tailwind CSS classes, no React).
`design/APP-UI.md` explains which component to use for each control and how the theme maps to our colours.

- **Build:** `bash tools/build-ui.sh` (or `--watch`). It installs `tailwindcss@4.3.5`, `@tailwindcss/cli@4.3.5`,
  `basecoat-css@1.3.0` and `lucide-static@1.94.0` with exact versions into a build folder outside the repo (set
  `UI_BUILD` to choose it), then compiles `css/app-ui.src.css` + Tailwind + Basecoat into one minified, self-hosted
  `css/app-ui.css`, scanning `app.html` and the app scripts for class names. Run it after adding classes to any app
  file. Nothing is loaded from a CDN; the Content-Security-Policy in `server.js` is unchanged.
- **Basecoat's script:** `dist/js/all.min.js` of the npm package, copied unchanged to `vendor/basecoat/basecoat.all.min.js`
  (the build script copies it again when the version changes). It writes styles only through the CSSOM
  (`element.style.setProperty`), which the policy allows.
- **Lucide:** the paths of the icons we use are copied unchanged from `lucide-static/icons/<name>.svg` into `js/ui.js`.
- To update: change the versions in `tools/build-ui.sh`, delete the build folder, run the script, and check the app
  screens at 1440 and 390 with the console open (no Content-Security-Policy errors).
