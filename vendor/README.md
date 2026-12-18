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

## Changing the colours or fonts

`vendor/bootstrap/theme.scss` sets our colours and fonts, then imports Bootstrap. After editing it, rebuild
`bootstrap.min.css` with the command written at the top of that file.

## Adding an icon

Icons are copied from the Font Awesome Free SVG files into `js/icons.js` as `name: [width, height, path]`.
Use the icon in a page with `UI.icon("name", size)`.
