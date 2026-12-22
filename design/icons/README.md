# SparkWrist icons

79 stroke icons for sparkwrist.xyz: 61 original drawings, and 18 chrome icons for the learning site's controls
(arrows, chevrons, status circles, search, download, trash; see "Chrome icons" below for where each comes from).
They replace the Font Awesome set (`js/icons.js`, `window.FA`), and in the learning site they replace Lucide too:
the owner chose this set over Lucide. The code is in `js/sw-icons.js`. `sheet.html` and `sheet.png` show every
icon at 20px and 32px on white, navy and blue.

```html
<script src="js/sw-icons.js"></script>
<script>
  el.innerHTML = swIcon("check");                 // decorative, 20px, aria-hidden
  el.innerHTML = swIcon("warn", 24, "Warning");  // labelled: role="img" + <title>
</script>
```

`window.SWI[name]` holds only the inner markup, so the helper sets the shared `<svg>` attributes in one place.

## What we took from other sites (traits only, no paths copied)

We looked at real landing-page sections on 21st.dev (their sources are saved in the git-ignored `design/research/21st/raw/`) and at Phosphor's MIT source files for its grid rules.

- **Raycast** (feature tiles, keyboard hints): small icons are drawn on a 16px grid with a 1.5 to 1.8 stroke, round caps and joins. Objects are cut down to one silhouette plus one detail. *Taken:* one silhouette and at most one inner detail per icon, such as the dot on the calendar or the tab on the can.
- **Supabase** (product grid): Lucide-style 2px strokes at 24px, with small custom icons such as a padlock with a big body radius and a shackle that starts flush with the body. *Taken:* the 2px weight at 24, and soft-cornered bodies for containers.
- **Linear** (intake and priority UI): filled 16px glyphs, three-dot menus built from dots and not lines, and rounded bars. *Taken:* tiny filled dots (r ≈ 1.1) for detail that a stroke would blur: the "i" dot, the warning dot, the door knob, the fish eye.
- **UptimeRobot** (FAQ, feature checks): very plain chevrons (`4 6 4 4 4-4` on 16) and a large, open check. *Taken:* straight two-segment marks with no curves, and a check with a short leg and a long, steep leg.
- **Baserow** (Iconoir icons, 2px): a 2px corner radius on boxes, with the calendar's ring lines rising above the box. *Taken:* calendar rings that stick out above the box. We made the radius bigger (3) to match our 6px buttons.
- **Clerk / Dub** (1.5px UI icons): the copy icon as two offset rounded squares, and arrows that leave a box for "external". *Taken:* the general shape of both ideas, redrawn on our grid.
- **Phosphor core (MIT)**: a 256 grid with a 16-unit stroke and a live area of 32 to 224, which is 3 to 21 at 24px. Circles sit a little larger than squares so the two look the same size. *Taken:* the 3 to 21 live area and the rule that circles get r = 9 while squares are 16 wide.

## Grid and stroke rules

- `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"`, round caps, round joins.
- Live area 3 to 21. A stroke can reach 2.5 or 21.5 (for example the laptop base or the sparkle's small plus), but never further.
- Circles that fill the icon use **r = 9**. Squares that fill it are **16 × 16** (4 to 20). This keeps them optically the same size.
- No fills, except dots: `<circle r="1" to "1.4" fill="currentColor" stroke="none">` for a detail, and up to r = 2 when the dot is the icon itself (`dots`, `circle-dot`), so it still reads at 16px.
- At most one inner detail. Keep 2 units (one stroke width) of clear space between parallel strokes, or they merge into a blob at 20px.
- Prefer 0.25-unit coordinates. Use whole or half units for straight lines so they land on pixels at 24 and 48.
- Keep every icon readable at 20px. Check it on navy and on blue as well as on white.

## Our signature: soft corners, sharp sparks

1. **Soft corners.** Every box (laptop, terminal, mail, calendar, padlock, phone, copy, clipboard, login, logout, home, door, square) has a **3-unit corner radius**, or 2 to 2.5 on small boxes. At 20px that is about a 2.5px radius, the same softness as our 6px-radius buttons at their size. Lucide and Font Awesome boxes are tighter (2 units or less), so ours read a little friendlier.
2. **Sharp sparks.** Action marks (check, arrows, chevron, x, plus, play) are straight strokes with no curves. The check borrows the zig-zag of the logo's spark W: a short 45° leg, then a long leg that rises **steeper** than 45° (`M4.5 12.5 9 17l9.5-11.5`). Boxes are soft and marks are sharp, so a mark always stands out from its container.
3. **A spark where it helps.** The Sparky hint button uses `sparkle`: a four-point spark with one small plus. That is the only "decorative" glyph in the set.

Kid-friendly choices: `secret` is a spy hat and glasses, `eye-off` is a closed eye with lashes (not a slashed eye), `can` is a food can with a heart label (food drive), `band` is a wristband ring, `python` is a curly brace that turns into a snake with a head and an eye, and `fish` is the phishing fish.

## Icon names

angle-right, xmark, bars, laptop, loop, blocks, padlock, shield, star, arrow, back, check, clock, pin, people, calendar, print, mail, plus, minus, key, flag, bug, can, band, trophy, code, terminal, secret, fish, list, branch, cube, phone, certificate, circle-check, square, clipboard, python, user-plus, award, graduation, play, keyboard, gears, warn, login, hashtag, font, eye, eye-off, copy, external, info, lightbulb, chat, logout, home, book, door, sparkle.

Chrome icons: arrow-up, arrow-down, angle-left, angle-down, angle-up, angles-left, angles-right, sort, circle, circle-dot, circle-dashed, circle-x, dots, user, spinner, search, download, trash.

## Chrome icons (the learning site's controls)

The learning site (`app.html`) is built from shadcn/ui components, whose examples use Lucide for the small marks
inside controls. The owner chose our set over Lucide, so `UI.lucide(name)` in `js/ui.js` now answers every Lucide
name the app uses with one of our icons. The table `CHROME` in `js/ui.js` is the one place that says which.
(The practice inbox, `js/inbox.js`, is the shadcn Mail port and keeps its own Lucide icons.)

Most names already had an icon here (`arrow-right` is our `arrow`, `x` is `xmark`, `triangle-alert` and
`circle-alert` are `warn`, `rotate-ccw` is `loop`, `timer` is `clock`, `settings` and `sliders-horizontal`
are `gears`, `presentation` is `laptop`, `message-square` is `chat`, `undo-2` is `back` ...). Eighteen did not.
None of the eighteen is free-hand:

| Icon | Where it comes from |
|---|---|
| `arrow-up`, `arrow-down` | our `arrow`, turned a quarter turn (same 15-unit shaft, same 6-unit head) |
| `angle-left`, `angle-down`, `angle-up` | our `angle-right`, mirrored or turned a quarter turn |
| `angles-left`, `angles-right` | our `angle-left` / `angle-right` twice, 7 units apart (Lucide `chevrons-left` / `chevrons-right` spacing) |
| `circle` | the r = 9 circle that `circle-check`, `clock` and `info` are built on |
| `circle-dot` | that circle plus one filled dot (r = 2 so it still reads at 16px) |
| `user` | our `user-plus` without the plus, moved to the middle |
| `sort` | adapted from Lucide `chevrons-up-down` (`m7 15 5 5 5-5` / `m7 9 5-5 5 5`): the same two marks, on our half units (4.5-unit legs from 5 to 19) |
| `circle-x` | adapted from Lucide `circle-x`: its 6-unit cross (9 to 15), inside our r = 9 circle instead of r = 10 |
| `circle-dashed` | adapted from Lucide `circle-dashed` (eight arcs on r = 10): eight round dashes on our r = 9 circle (`stroke-dasharray="2.5 4.57"`) |
| `dots` | adapted from Lucide `ellipsis` (three r = 1 stroked circles at 5, 12, 19): three filled dots, r = 1.5, at 5.5, 12, 18.5, the way our `list` draws its dots |
| `spinner` | Lucide `loader-circle` (`M21 12a9 9 0 1 1-6.219-8.56`): it is already an arc of our r = 9 circle, so the path is kept, rounded to two decimals |
| `search` | adapted from Lucide `search` (circle r = 8 at 11,11, handle to 21,21): circle r = 7 at 10.5,10.5 and a straight handle from 15.5 to 20.5, inside the 3 to 21 live area |
| `download` | adapted from Lucide `download`: the same arrow-into-tray idea with our arrow head (5.5-unit legs) and a tray with our 3-unit corners, 3.5 to 20.5 |
| `trash` | adapted from Lucide `trash-2`: lid line, handle, bin and two inner lines, with our 3-unit bottom corners and the bin kept inside 4 to 20 |

Lucide is ISC licensed (https://lucide.dev, lucide-static 1.94.0; portions from Feather, MIT). The source files
used are `node_modules/lucide-static/icons/<name>.svg` in the UI build folder (`tools/build-ui.sh`).
Basecoat's own CSS marks (the select chevron and the checkbox tick, `--chevron-down-icon` / `--check-icon` in
`css/app-ui.src.css`) use our `angle-down` and `check` paths too.

## How to add an icon

1. Start from a real icon, never from a blank grid. First choice: turn, mirror or combine icons that are already here
   (that is how the arrows, chevrons and status circles were made). If nothing here fits, take the Lucide icon
   (`lucide-static/icons/<name>.svg`, ISC) and re-fit it to the rules above: r = 9 circles, 16-wide squares, 3-unit
   corners, the 3 to 21 live area, straight marks on half units. Write down where it came from in the table above.
2. Write the inner markup: `<path>`, `<rect rx="3">`, `<circle>`. Do not paste another set's path unchanged unless
   it already follows our grid (the `spinner` arc is the one case).
3. Add it to `SWI` in `js/sw-icons.js` under a short lowercase name, and to the name list above.
4. Add the name to `sheet.html`. Each panel lists every icon: copy one `<figure>` in each of the three panels. Then re-shoot the sheet:
   ```js
   const { chromium } = require("playwright");
   const b = await chromium.launch();
   const p = await b.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
   await p.goto("file:///home/user/sparkwrist/design/icons/sheet.html");
   await p.screenshot({ path: "design/icons/sheet.png", fullPage: true });
   await b.close();
   ```
5. Look at it at 20px on white, navy and blue. If it is darker or busier than its neighbours, remove a detail. If it is lighter, make it bigger within the 3 to 21 area.
