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
