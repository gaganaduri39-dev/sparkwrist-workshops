# SparkWrist icons

61 original stroke icons, drawn by hand for sparkwrist.xyz. They replace the Font Awesome set (`js/icons.js`, `window.FA`).
The code is in `js/sw-icons.js`. `sheet.html` and `sheet.png` show every icon at 20px and 32px on white, navy and blue.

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
- No fills, except tiny dots: `<circle r="1" to "1.4" fill="currentColor" stroke="none">`.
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

## How to add an icon

1. Sketch it on the 24 grid. Start from the closest existing icon so it shares the same corners and marks.
2. Write the inner markup by hand: `<path>`, `<rect rx="3">`, `<circle>`. Never paste paths from another icon set. Reference sets are for ideas only.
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
