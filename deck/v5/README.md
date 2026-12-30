# SparkWrist Workshops: FBLA Event Planning slides (fifth version)

13 slides for a 7 minute talk: a title, why the event exists, one slide for each row of the rating sheet (two each for Execution Summary and Evaluation & Reflection), and a close with the sources. Build with `node make.js` (writes `out/`: the PowerPoint file, a PDF, a picture of every slide, and the speaker notes).

`deck-30.js` is a longer, 30 slide telling of the same deck: `node make.js --deck=deck-30.js --out=out/30`.

## Where the layout comes from

The slide types follow a deck that placed 2nd at the 2026 FBLA nationals in another event: one big problem number with its source, the solution in three steps, a huge capital title on each slide with one part picked out in colour and a line under it, a short list beside a real picture in a frame, the same scenery in the same corners, sources and thank you at the end. That deck's made-up person and its pixel art are not used. Two slides copy one of its slides closely: the title (three centred lines that grow, the names stacked under them, three things in a row on the strip, a big thing standing at each side) and Planning Process (its "Level 1, 2, 3" slide: a tall picture standing at the left, steps that climb to the right, a hand-drawn arrow from each to the next). The 13 slide count is the earlier SparkWrist deck's.

The content follows the Event Planning rating sheet in its own order and its own words: Event Overview, Planning Process, Budget, Logistics, Marketing & Promotion, Legal & Risk Management, Execution Summary, Evaluation & Reflection.

## Where the elements come from

Nothing on the slides was drawn for this deck.

| Element | Source | Licence |
|---|---|---|
| Stickers (laptop, shield, canned goods, ticket and the rest) | OpenMoji, github.com/hfg-gmuend/openmoji. Recolored to the site's blue, yellow and navy, with a white cut-out edge added. Originals in `media/openmoji/`. | CC BY-SA 4.0 |
| Hand-drawn arrows and the marker strokes under "37%" | Handy Arrows by DaryaKro, github.com/eronred/handy-arrows. Recolored. `media/handy/`. | CC BY 4.0 |
| Yellow marker behind title words | Drawn at build time by rough-notation, github.com/rough-stuff/rough-notation. `vendor/`. | MIT |
| Circuit pattern in the bottom strip | Hero Patterns by Steve Schoger, heropatterns.com, from the `hero-patterns` package. `vendor/`. | CC BY 4.0 (package MIT) |
| Type | Figtree, the website's font. `fonts/`. | SIL Open Font Licence |
| Screenshots, flyer, logo | Our own website and files. | Ours |

The credits are on the last slide, as FBLA asks.

## Files

- `deck.js`: every slide and what is said on it (13 slides). `deck-30.js`: the long version. `kit.js`: the building blocks. `lib.js`: turns them into PowerPoint.
- `tools/bbox.js`: measures where the drawing sits inside each sticker (`media/openmoji/bbox.json`), so `place()` in `kit.js` can stand a sticker exactly on the strip or on a step. Run it again after adding a sticker: `node tools/bbox.js`.
- `SAMPLES-TO-REPLACE.md`: what the team must fill in before presenting.
