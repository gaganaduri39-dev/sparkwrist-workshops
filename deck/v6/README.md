# SparkWrist Workshops: FBLA Event Planning slides (sixth version, the final copy)

13 slides for a 7 minute talk: a title, the eight rows of the judges' rating sheet in the sheet's own order (two slides each for Event Overview, Execution Summary, and Evaluation & Reflection), and a close with the sources. Each title is the row's name and the line under it is the sheet's wording, so a judge can tick each item as it goes by.

Build with `node make.js`. It writes `out/`: the PowerPoint file, a PDF, a picture of every slide, and the speaker notes. The finished copies are in the folder above this one.

## What is different from the fifth version

- **It survives a Canva import.** Canva swaps Figtree for a plain font, drops the names under a chart's bars, and tilts straight lines. So titles, the yellow marker and the line under each title are one picture each, charts are plain rectangles with real text, and lines are thin rectangles. Everything the team has to change is still real text.
- **The stacks of identical boxes are gone.** In their place: a room plan, the route each student takes, one session drawn to scale minute by minute, sheets of paper, instant photos, speech bubbles and goal bars.
- **Places for photos are one picture each.** In Canva a photo is dropped straight onto it; in PowerPoint it is right-click, Change Picture.

## Where the layout comes from

The slide types follow a deck that placed 2nd at the 2026 FBLA nationals in another event: one big problem number with its source, the solution in three steps, a huge capital title with one part picked out in colour and a line under it, a short list beside a real picture, steps that climb to the right, the same scenery in the same corners, and sources and thank you at the end. That deck's made-up person and its pixel art are not used.

## Where the elements come from

Nothing on the slides was drawn for this deck.

| Element | Source | Licence |
|---|---|---|
| Stickers (laptop, shield, canned goods, ticket and the rest) | OpenMoji, github.com/hfg-gmuend/openmoji. Recolored to the site's blue, yellow and navy, with a white cut-out edge added. Originals in `media/openmoji/`. | CC BY-SA 4.0 |
| Hand-drawn arrows, underlines and marker strokes | Handy Arrows by DaryaKro, github.com/eronred/handy-arrows. Recolored. `media/handy/`. | CC BY 4.0 |
| Yellow marker behind title words | Drawn at build time by rough-notation, github.com/rough-stuff/rough-notation. `vendor/`. | MIT |
| Circuit pattern in the bottom strip | Hero Patterns by Steve Schoger, heropatterns.com, from the `hero-patterns` package. `vendor/`. | CC BY 4.0 (package MIT) |
| Type | Figtree, the website's font. `fonts/`. | SIL Open Font Licence |
| Screenshot, flyer, logo | Our own website and files. | Ours |

The credits are on the last slide, as FBLA asks.

## Files

- `deck.js`: every slide and what is said on it. `kit.js`: the building blocks. `lib.js`: turns them into PowerPoint.
- `tools/fit.js`: checks that every text box holds its words, in Figtree and in the plain font Canva uses. `node tools/fit.js --canva` also makes a copy of the deck as Canva will show it.
- `tools/bbox.js`: measures where the drawing sits inside each sticker, so `place()` in `kit.js` can stand it exactly on the strip. Run it again after adding a sticker.
- `../SAMPLES-TO-REPLACE.md`: what the team must fill in before presenting.
